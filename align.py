"""Word-level timestamps for jobs/NAME/voice.mp3 -> jobs/NAME/words.json"""
import sys,json
from faster_whisper import WhisperModel
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
for job in sys.argv[1:]:
    segs,_=m.transcribe(f"jobs/{job}/voice.mp3",language="hi",word_timestamps=True,condition_on_previous_text=False,beam_size=5)
    w=[]
    for s in segs:
        for x in s.words: w.append([round(x.start,2),round(x.end,2),x.word.strip()])
        print(round(s.end,1),s.text,flush=True)
    json.dump(w,open(f"jobs/{job}/words.json","w"),ensure_ascii=False)
