from pathlib import Path

HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
ScaledBorderAndShadow: yes
WrapStyle: 2
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Hero,DejaVu Serif,86,&H00DAEFFF,&H00DAEFFF,&H37201A16,&H551D1710,-1,0,0,0,100,100,3,0,1,1.4,1,7,0,0,0,1
Style: Main,DejaVu Serif,54,&H00E4F2FF,&H00E4F2FF,&H382A2019,&H621D1710,-1,0,0,0,100,100,0.8,0,1,0.8,0.8,7,0,0,0,1
Style: Detail,DejaVu Sans,24,&H0099D4F4,&H0099D4F4,&H70221B14,&H551D1710,-1,0,0,0,100,100,3.0,0,1,0.55,0,7,0,0,0,1
Style: Art,DejaVu Sans,28,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
CUES = [
    (33.35, 38.85, "HAZRAT IDRIS AS", "PROPHET OF ALLAH", 1),
    (66.95, 74.25, "Truthfulness", "SURAH MARYAM  /  19:56", 0),
    (161.05, 167.85, "A High Station", "SURAH MARYAM  /  19:57", 0),
    (274.15, 281.05, "Among the Patient", "SURAH AL-ANBIYA  /  21:85", 0),
    (405.00, 411.50, "Included in His Mercy", "SURAH AL-ANBIYA  /  21:86", 0),
    (468.10, 476.20, "The Night Journey and Ascension", "SAHIH AL-BUKHARI  /  3887", 0),
    (531.52, 537.00, "The First Heaven", "ADAM (AS)", 0),
    (546.03, 551.62, "The Second Heaven", "ISA (AS) AND YAHYA (AS)", 0),
    (551.90, 556.40, "The Third Heaven", "YUSUF (AS)", 0),
    (579.48, 586.65, "The Fourth Heaven", "HAZRAT IDRIS AS", 0),
    (602.70, 608.05, "A Greeting of Peace", "THE MEETING WITH IDRIS (AS)", 0),
    (758.80, 766.65, "Truth. Patience. Peace.", "", 0),
    (861.18, 868.85, "The Call of Nuh (AS)", "SURAH NUH  /  71:5–7", 0),
]

def stamp(seconds):
    c = round(seconds * 100)
    h, c = divmod(c,360000)
    m, c = divmod(c,6000)
    s, c = divmod(c,100)
    return f'{h}:{m:02}:{s:02}.{c:02}'

def event(layer,start,end,style,text):
    return f'Dialogue: {layer},{stamp(start)},{stamp(end)},{style},,0,0,0,,{text}'

def rect(x,y,w,h):
    return f'm {x} {y} l {x+w} {y} {x+w} {y+h} {x} {y+h} {x} {y}'

def vector(layer,start,end,x,y,color,shape,transition=r'\fad(350,500)'):
    tags = rf'{{\an7\pos({x},{y})\1c&H{color}&{transition}\p1}}'
    return event(layer,start,end,'Art',tags+shape+r'{\p0}')

def card(start,end,title,detail,hero):
    # A broad, graduated veil leaves the shot visible behind the title.
    x,y = (112,278) if hero else (100,115)
    width = 935 if hero else 1110 if len(title)>25 else 850
    height = 200 if hero else 137 if detail else 106
    veil = r'\1a&HB8&\fad(320,470)\blur52' if hero else r'\1a&H8E&\fad(320,470)\blur33'
    yield vector(0,start,end,x-32,y-15,'19201B',rect(0,0,width,height),veil)
    yield vector(1,start,end,x,y,'9BCFEF',rect(0,0,60 if hero else 38,2),
                 r'\fad(270,400)\fscx35\t(0,680,\fscx100)')
    fade = r'\fad(310,480)' if hero else r'\fad(270,430)'
    top = y + (47 if hero else 22)
    scale = r'\fscx95\fscy95\t(0,760,0.7,\fscx100\fscy100)' if hero else ''
    yield event(3,start+.06,end,'Hero' if hero else 'Main',
                rf'{{\an7\move({x},{top+13},{x},{top},0,520){fade}{scale}}}'+title)
    if detail:
        detail_y = y+15 if hero else y+91
        yield event(3,start+.21,end,'Detail',
                    rf'{{\an7\move({x},{detail_y+8},{x},{detail_y},0,500)\fad(320,390)}}'+detail)
    if hero:
        yield vector(1,start+.08,end,x,y+143,'9BCFEF',rect(0,0,818,1),
                     r'\1a&H66&\fad(440,500)\fscx10\t(0,780,\fscx100)')
        for k, (dx,dy,size) in enumerate([(771,36,8),(801,92,5),(753,129,4)]):
            spark=f'm 0 -{size} l {size} 0 0 {size} -{size} 0 0 -{size}'
            yield vector(2,start+.14+k*.12,min(end,start+1.58+k*.13),
                         x+dx,y+dy,'AFF0FF',spark,r'\fad(310,740)\blur1.2')

if __name__ == '__main__':
    events=[line for cue in CUES for line in card(*cue)]
    Path('editorial.ass').write_text(HEADER+'\n'.join(events)+'\n')
