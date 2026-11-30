"""Render one shard of a job: python3 render.py jobs/NAME SHARD NSHARDS -> chunk mp4 in out/"""
import sys,os,json,asyncio,subprocess
from playwright.async_api import async_playwright
job,shard,ns=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
m=json.load(open(f'{job}/meta.json'));FPS=m['fps'];N=int(m['dur']*FPS)
a=N*shard//ns;b=N*(shard+1)//ns;K=int(os.environ.get('WORKERS','3'))
os.makedirs('f',exist_ok=True);os.makedirs('out',exist_ok=True)
async def w(k,br):
    p=await br.new_page(viewport={'width':m['w'],'height':m['h']})
    await p.goto('file://'+os.path.abspath(job)+'/index.html')
    p.on('pageerror',lambda e:print('E',e))
    for i in range(a+k,b,K):
        await p.evaluate(f'renderAt({i/FPS})')
        await p.evaluate("Promise.all([...document.images].map(i=>i.decode?i.decode().catch(()=>0):0))")
        await p.screenshot(path=f'f/{i:05d}.jpg',type='jpeg',quality=90)
async def main():
    async with async_playwright() as pw:
        br=await pw.chromium.launch();await asyncio.gather(*[w(k,br) for k in range(K)]);await br.close()
asyncio.run(main())
subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-start_number',str(a),'-i','f/%05d.jpg','-frames:v',str(b-a),'-c:v','libx264','-crf','22','-preset','veryfast','-pix_fmt','yuv420p','-g','30','-an',f'out/chunk_{shard:03d}.mp4'],check=True)
print('shard',shard,'frames',a,b)
