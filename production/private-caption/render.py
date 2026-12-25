"""Render subtitles and remove detected four-point overlays from a private input."""

import bisect
import json
import os
import re
import shutil
import subprocess
from collections import Counter
from fractions import Fraction
from pathlib import Path
from urllib.parse import urlparse

import av
import cv2
import numpy as np
import requests
from PIL import Image, ImageDraw, ImageFont, features
from faster_whisper import WhisperModel

cv2.setNumThreads(2)

ENGLISH = dict(part.split("=") for part in (
    "इंग्लिश=English इंग्लिश्=English सेल्स=sales कस्टमर=customer कस्टमर्स=customers "
    "मैनेजर=manager टाइम=time प्रोडक्ट=product प्रोडक्ट्स=products प्रैक्टिस=practice "
    "प्रैक्टिसिंग=practicing डाउनलोड=download शो-रूम=showroom शोरूम=showroom टेलीविजन=television "
    "पिक्चर=picture क्वालिटी=quality प्रमोशन=promotion कोचिंग=coaching क्लासेस=classes "
    "मिस्टेक्स=mistakes प्रोनन्सिएशन=pronunciation प्रनन्सिएशन=pronunciation बेसिक=basic "
    "लेवल=level जज=judge इम्प्रूवमेंट=improvement इंप्रूवमेंट=improvement "
    "स्पीकिंग=speaking डिस्प्ले=display डॉल्बी=Dolby विज़न=Vision विजन=Vision "
    "साउंड=sound स्ट्रगल=struggle फिजिकल=physical सुपरनोवा=Supernova नोवा=Nova "
    "मिस=Miss एआई=AI कम्युनिकेट=communicate नॉलेज=knowledge सेल्समैन=salesman"
).split())


def ff(*args, capture=False):
    return subprocess.run(args, check=True, stdout=subprocess.PIPE if capture else subprocess.DEVNULL,
                          stderr=subprocess.PIPE).stdout


def media(path):
    return json.loads(ff("ffprobe", "-v", "error", "-show_streams", "-show_format",
                         "-of", "json", str(path), capture=True))


def get_input(target):
    lines = os.environ.pop("BISU_RENDER_INPUT", "").splitlines()
    if not lines or not lines[0].strip():
        raise ValueError("Add the source Drive link as the input secret.")
    url = urlparse(lines[0].strip())
    match = re.fullmatch(r"/file/d/([A-Za-z0-9_-]+)/view/?", url.path)
    public_export = os.environ.get("EXPORT_PUBLIC_MP4") == "1"
    password = "" if public_export else (lines[1] if len(lines) >= 2 else "")
    if url.scheme != "https" or url.netloc != "drive.google.com" or not match or (not public_export and len(password) < 14):
        raise ValueError("Secret needs a Drive file link and a password of at least 14 characters.")
    file_id = match[1]
    for value in (file_id, password):
        if value:
            print(f"::add-mask::{value.replace('%', '%25')}", flush=True)
    try:
        with requests.get("https://drive.usercontent.google.com/download",
                          params={"id": file_id, "export": "download", "confirm": "t"},
                          stream=True, timeout=(20, 90)) as response:
            response.raise_for_status()
            if "text/html" in response.headers.get("Content-Type", ""):
                raise ValueError()
            with target.open("wb") as output:
                for chunk in response.iter_content(1 << 20):
                    output.write(chunk)
        streams = media(target)["streams"]
        if not all(any(s["codec_type"] == kind for s in streams) for kind in ("video", "audio")):
            raise ValueError()
    except Exception:
        raise RuntimeError("Could not download a playable Drive video. Check file sharing.") from None
    print("Playable video and audio downloaded.", flush=True)
    return password


def words_from_audio(source, work):
    wav = work / "analysis.wav"
    ff("ffmpeg", "-nostdin", "-v", "error", "-i", str(source), "-vn", "-ac", "1",
       "-ar", "16000", str(wav))
    model = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
    segments, _ = model.transcribe(
        str(wav), language="hi", beam_size=5, word_timestamps=True,
        vad_filter=True, condition_on_previous_text=False,
        initial_prompt="Dialogue in Hindi and English. Write Hindi in Devanagari and English in Latin letters. Hello! आप sales में काम करते हैं? Yes, I do.",
    )
    words = []
    for segment in segments:
        for word in segment.words or []:
            token = word.word.strip()
            if not token:
                continue
            token = re.sub(r"[\u0900-\u097f]+", lambda m: ENGLISH.get(m[0], m[0]), token)
            words.append((float(word.start), float(word.end), token))
    if not words:
        raise RuntimeError("Speech analysis returned no captions.")
    print(f"Timed caption tokens: {len(words)}.", flush=True)
    return words


def sparkle(size):
    axis = np.linspace(-1, 1, size)
    x, y = np.meshgrid(axis, axis)
    # Rounded concave sides and tapered tips, sampled at each candidate scale.
    radius = np.sqrt(np.abs(x)) + np.sqrt(np.abs(y))
    return np.clip((1.05 - radius) * 9, 0, 1).astype(np.float32)


def scan(source):
    samples, photos = [], []
    with av.open(str(source)) as container:
        stream = container.streams.video[0]
        w, h = stream.width, stream.height
        sw, sh = 384, round(h * 384 / w)
        templates = [(n, sparkle(n)) for n in range(15, 32, 2)]
        next_time = 0
        start = None
        for frame in container.decode(stream):
            if frame.time is None:
                continue
            start = frame.time if start is None else start
            t = frame.time - start
            if t + .001 < next_time:
                continue
            next_time += .18
            small = frame.reformat(width=sw, height=sh, format="bgr24").to_ndarray()
            gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32)
            if len(photos) < 90 and len(samples) % 4 == 0:
                photos.append(gray.max(axis=1))
            detail = gray - cv2.GaussianBlur(gray, (0, 0), 3.0)
            candidates = []
            for n, template in templates:
                filt = template - cv2.GaussianBlur(template, (0, 0), 3.0)
                score = cv2.matchTemplate(detail, filt, cv2.TM_CCOEFF_NORMED)
                for _ in range(3):
                    _, corr, _, (x, y) = cv2.minMaxLoc(score)
                    if corr < .45:
                        break
                    score[max(0,y-n//2):y+n//2+1, max(0,x-n//2):x+n//2+1] = 0
                    patch = small[y:y+n,x:x+n].astype(np.float32)
                    inner, outer = template > .7, template < .1
                    core, surround = patch[inner].mean(axis=0), patch[outer].mean(axis=0)
                    delta = (core - surround).mean()
                    if core.mean() < 110 or delta < 9 or core.min() < surround.min() + 6:
                        continue
                    cx, cy = x + n//2, y + n//2
                    candidates.append((cx, cy, n, corr))
            candidates.sort(key=lambda c: c[3], reverse=True)
            unique = []
            for c in candidates:
                if not any(abs(c[0]-d[0]) < 7 and abs(c[1]-d[1]) < 7 for d in unique):
                    unique.append(c)
            samples.append((t, unique))
    tracks = []
    for i, (t, candidates) in enumerate(samples):
        for x, y, n, score in candidates:
            nearby = [tr for tr in tracks if i-tr["last"] <= 3 and
                      abs(x-tr["x"]) <= 3 and abs(y-tr["y"]) <= 3 and abs(n-tr["n"]) <= 4]
            if nearby:
                tr = min(nearby, key=lambda tr: abs(x-tr["x"])+abs(y-tr["y"]))
                if tr["last"] != i:
                    tr["hits"].append((x,y,n,score))
                    tr["last"] = i
            else:
                tracks.append(dict(first=i,last=i,x=x,y=y,n=n,hits=[(x,y,n,score)]))
    accepted = []
    selection = Counter()
    for tr in tracks:
        hits = np.array(tr["hits"])
        x,y,n,score = np.median(hits, axis=0)
        edge = (min(x,sw-x) < sw*.18) or (min(y,sh-y) < sh*.17)
        first, last = samples[tr["first"]][0], samples[tr["last"]][0]
        if (len(hits) >= (3 if edge else 5) and score >= (.56 if edge else .64)
                and np.std(hits[:,:2],axis=0).max() <= 1.8):
            accepted.append((max(0,first-.09),last+.10,x/sw,y/sh,n/sw))
            selection["target" if first <= 115 and last >= 95 else "other"] += 1
    if not accepted:
        raise RuntimeError("No four-point overlay tracks reached the detection confidence threshold.")
    active = np.flatnonzero(np.median(photos, axis=0) > 45)
    top, bottom = (active[0]/sh, (active[-1]+1)/sh) if active.size else (0, 1)
    print(f"Detected overlay tracks: {len(accepted)}; overlapping 1:35–1:55: {selection['target']}.", flush=True)
    if not selection["target"]:
        raise RuntimeError("Overlay detection did not confirm a track in the requested focus window.")
    return sorted(accepted), top, bottom


def font_path(name):
    path = ff("fc-match", "-f", "%{file}", name + ":style=Bold", capture=True).decode()
    if name.lower().replace(" ", "") not in Path(path).name.lower().replace("-", ""):
        raise RuntimeError("Expected caption font was not found.")
    return path


def make_captions(words, width):
    if not features.check("raqm"):
        raise RuntimeError("Complex-script shaping is unavailable.")
    size = max(18, round(width*.045))
    fonts = [
        ImageFont.truetype(font_path("Noto Sans"),size,layout_engine=ImageFont.Layout.RAQM),
        ImageFont.truetype(font_path("Noto Sans Devanagari"),size,layout_engine=ImageFont.Layout.RAQM),
    ]
    group, groups = [], []
    for start, end, token in words:
        font = fonts[bool(re.search(r"[\u0900-\u097f]", token))]
        item = (start,end,token,font,font.getlength(token))
        if group and (len(group) == 6 or start-group[-1][1] > .38 or
                sum(u[4] for u in group) + item[4] + len(group)*size*.28 > width*.84 or
                group[-1][2].endswith(("।","?","!", ".")) or start-group[0][0] > 2.15):
            groups.append(group)
            group = []
        group.append(item)
    if group:
        groups.append(group)
    captions = []
    for i, group in enumerate(groups):
        baseline = round(size*1.15)
        height = round(size*1.7)
        pad = round(size*.38)
        gap = size*.25
        box_width = round(sum(u[4] for u in group) + gap*(len(group)-1) + 2*pad)
        sprites = []
        for spoken in range(len(group)):
            image = Image.new("RGBA",(box_width,height))
            draw = ImageDraw.Draw(image)
            draw.rounded_rectangle((0,0,box_width-1,height-1), radius=round(size*.30),
                                   fill=(255,255,253,255))
            x = pad
            for j, (_,_,token,font,length) in enumerate(group):
                color = (18,18,18,255) if j <= spoken else (147,147,147,255)
                draw.text((x,baseline),token,font=font,fill=color,anchor="ls")
                x += length + gap
            sprites.append(np.array(image))
        end = group[-1][1]+.10
        if i+1 < len(groups):
            end = min(end,groups[i+1][0][0])
        captions.append((group[0][0],end,[u[0] for u in group],sprites))
    return captions


def inpaint(bgr, x, y, n):
    h,w = bgr.shape[:2]
    cx,cy = round(x*w),round(y*h)
    diameter=max(7,round(n*w))
    radius=diameter//2+8
    x0,x1=max(0,cx-radius),min(w,cx+radius+1)
    y0,y1=max(0,cy-radius),min(h,cy+radius+1)
    tile=bgr[y0:y1,x0:x1]
    yy,xx=np.indices(tile.shape[:2],dtype=np.float32)
    mask = ((np.sqrt(abs(xx-(cx-x0))/(diameter*.54)) +
             np.sqrt(abs(yy-(cy-y0))/(diameter*.54))) < 1.17).astype(np.uint8)*255
    mask=cv2.dilate(mask,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
    bgr[y0:y1,x0:x1]=cv2.inpaint(tile,mask,4,cv2.INPAINT_TELEA)


def animate(source, dest, words, tracks, top, bottom):
    with av.open(str(source)) as incoming, av.open(str(dest),"w") as outgoing:
        stream = incoming.streams.video[0]
        w,h=stream.width,stream.height
        video=outgoing.add_stream("libx264", rate=stream.average_rate or Fraction(30))
        video.width,video.height,video.pix_fmt=w,h,"yuv420p"
        video.options={"preset":"fast","crf":"17"}
        video.time_base=stream.time_base
        captions=make_captions(words,w)
        starts=[cue[0] for cue in captions]
        active=[]
        next_track=0
        start=None
        count=covered=masked=0
        for frame in incoming.decode(stream):
            start=frame.pts if start is None else start
            pts=frame.pts-start
            t=float(pts*stream.time_base)
            bgr=frame.to_ndarray(format="bgr24")
            while next_track<len(tracks) and tracks[next_track][0]<=t:
                active.append(tracks[next_track])
                next_track+=1
            active=[track for track in active if track[1]>=t]
            for _,_,x,y,n in active:
                inpaint(bgr,x,y,n)
            masked+=bool(active)
            ix=bisect.bisect_right(starts,t)-1
            if ix>=0 and t<captions[ix][1]:
                _,_,token_times,sprites=captions[ix]
                rgba=sprites[bisect.bisect_right(token_times,t)-1]
                bh,bw=rgba.shape[:2]
                x=(w-bw)//2
                y=int(h*(top+(bottom-top)*.84))-bh//2
                roi=bgr[y:y+bh,x:x+bw]
                alpha=rgba[:,:,3:4].astype(np.float32)/255
                roi[:]=np.rint(roi*(1-alpha)+rgba[:,:,:3][:,:,::-1]*alpha).astype(np.uint8)
                covered+=1
            rendered=av.VideoFrame.from_ndarray(bgr,format="bgr24")
            rendered.pts,rendered.time_base=pts,stream.time_base
            for packet in video.encode(rendered):
                outgoing.mux(packet)
            count+=1
        for packet in video.encode():
            outgoing.mux(packet)
    print(f"Rendered {count} frames; captions on {covered}; overlays patched on {masked}.",flush=True)
    if count==0 or covered==0 or masked==0:
        raise RuntimeError("Rendered frame coverage failed.")


def main():
    work=Path(os.environ["RUNNER_TEMP"])/"caption-work"
    work.mkdir(mode=0o700,exist_ok=True)
    source, picture, dest = [work/name for name in ("input.mp4","picture.mp4","Edited-Video.mp4")]
    password=get_input(source)
    tracks,top,bottom=scan(source)
    words=words_from_audio(source,work)
    animate(source,picture,words,tracks,top,bottom)
    ff("ffmpeg","-nostdin","-v","error","-i",str(picture),"-i",str(source),
       "-map","0:v:0","-map","1:a:0","-c","copy","-map_metadata","-1",
       "-movflags","+faststart",str(dest))
    ff("ffmpeg","-nostdin","-v","error","-xerror","-i",str(dest),"-f","null","-")
    before,after=media(source),media(dest)
    if abs(float(before["format"]["duration"])-float(after["format"]["duration"])) > .12:
        raise RuntimeError("Output duration differs from source.")
    def audio_hash(file):
        return ff("ffmpeg","-nostdin","-v","error","-i",str(file),"-map","0:a:0",
                  "-c","copy","-f","hash","-hash","sha256","-",capture=True)
    if audio_hash(source) != audio_hash(dest):
        raise RuntimeError("Original audio stream did not match the export.")
    if not password:
        published = Path(os.environ["RUNNER_TEMP"])/"Edited-Video.mp4"
        dest.replace(published)
        print("Full decode and source audio verified.", flush=True)
        return
    archive=Path(os.environ["RUNNER_TEMP"])/"Edited-Video.zip"
    zipper=shutil.which("7zz") or shutil.which("7z")
    subprocess.run([zipper,"a","-tzip","-mem=AES256",f"-p{password}",str(archive),dest.name],
                   cwd=work, check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    ff(zipper,"t",f"-p{password}",str(archive))
    failed=subprocess.run([zipper,"t","-pIncorrectPasswordForArchiveVerification",str(archive)],
                          stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    if failed.returncode == 0:
        archive.unlink()
        raise RuntimeError("Encrypted archive verification failed.")
    print("Full decode, source audio and encrypted archive verified.",flush=True)


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError,ValueError) as exc:
        print(str(exc),flush=True)
        raise SystemExit(1) from None
    except Exception as exc:
        print("Render stopped: "+type(exc).__name__,flush=True)
        raise SystemExit(1) from None
