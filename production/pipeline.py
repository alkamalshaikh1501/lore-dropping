"""Small, engine-independent timing and quality gates for documentary production."""
import argparse
import json
import subprocess
from pathlib import Path


def process(argv):
    return subprocess.run(argv, capture_output=True, check=True)


def media_probe(path):
    return json.loads(process(["ffprobe", "-v", "error", "-show_streams", "-show_format",
                               "-of", "json", str(path)]).stdout)


def transcribe(args):
    from faster_whisper import WhisperModel
    model = WhisperModel(args.model, device="cpu", compute_type="int8", cpu_threads=2)
    rows, info = model.transcribe(str(args.audio), language=args.language,
                                  word_timestamps=True, vad_filter=False)
    result={"language":info.language,"segments":[]}
    for row in rows:
        result["segments"].append({"start":row.start,"end":row.end,"text":row.text,
            "words":[{"start":w.start,"end":w.end,"text":w.word,"confidence":w.probability}
                     for w in row.words]})
    args.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")


def validate(plan):
    shots=plan["shots"]
    assert shots and plan["fps"] in (24,25,30,50,60)
    assert plan["orientation"] in ("16:9","9:16")
    cursor=0
    for i,shot in enumerate(shots):
        assert shot["start_frame"]==cursor,(i,"gap/overlap",cursor)
        assert shot["end_frame"]>cursor,(i,"empty shot")
        for key in ("spoken_cue","visual_action","camera_intent","continuity","source_status"):
            assert shot[key].strip(),(i,key)
        for reveal in shot.get("reveals",[]):
            assert reveal["first_frame"]>=reveal["spoken_frame"],(i,"premature event",reveal["name"])
        if plan.get("islamic"):
            depiction=shot["prophet_depiction"]
            assert depiction is False or depiction=="faceless_silhouette",(i,"Use a faceless silhouette for a prophet appearance")
        cursor=shot["end_frame"]
    assert cursor==plan["frames"]
    return cursor


def verify(args):
    plan=json.loads(args.plan.read_text())
    total=validate(plan)
    stats=media_probe(args.video)
    video=next(x for x in stats["streams"] if x["codec_type"]=="video")
    audio=next(x for x in stats["streams"] if x["codec_type"]=="audio")
    expected=total/plan["fps"]
    assert int(video["nb_frames"])==total
    assert abs(float(video["duration"])-expected)<.04
    assert abs(float(audio["duration"])-expected)<.05
    x,y=video["width"],video["height"]
    assert x*9==y*16 if plan["orientation"]=="16:9" else x*16==y*9
    report=process(["ffmpeg","-nostdin","-hide_banner","-xerror","-i",str(args.video),
          "-vf","blackdetect=d=0.35:pic_th=0.98,freezedetect=n=-60dB:d=0.65",
          "-af","volumedetect","-f","null","-"]).stderr.decode(errors="replace")
    flags=[line.strip() for line in report.splitlines() if any(w in line for w in
        ("black_start:","freeze_start:","max_volume:","mean_volume:"))]
    print(json.dumps({"frames":total,"duration":expected,"dimensions":[x,y],
                      "flags":flags,"semantic_review_required":True},indent=2))


parser=argparse.ArgumentParser()
sub=parser.add_subparsers(dest="action",required=True)
p=sub.add_parser("transcribe")
p.add_argument("audio",type=Path);p.add_argument("output",type=Path)
p.add_argument("--model",required=True);p.add_argument("--language")
p=sub.add_parser("plan")
p.add_argument("plan",type=Path)
p=sub.add_parser("verify")
p.add_argument("plan",type=Path);p.add_argument("video",type=Path)
if __name__=="__main__":
    opt=parser.parse_args()
    if opt.action=="transcribe":transcribe(opt)
    elif opt.action=="verify":verify(opt)
    else:print(f"Validated {validate(json.loads(opt.plan.read_text()))} planned frames.")
