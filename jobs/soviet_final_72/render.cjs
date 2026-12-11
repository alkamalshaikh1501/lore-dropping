const fs = require('node:fs');
const { once } = require('node:events');
const { spawn } = require('node:child_process');
const vm = require('node:vm');
const path = require('node:path');
const { Resvg } = require('@resvg/resvg-js');

const [shardArg, countArg, ffmpeg, target] = process.argv.slice(2);
const shard = Number(shardArg), count = Number(countArg);
const { frames, fps, w, h } = JSON.parse(fs.readFileSync(path.join(__dirname, 'meta.json'), 'utf8'));
if (!ffmpeg || !target || !Number.isInteger(shard) || !Number.isInteger(count) || shard < 0 || shard >= count) {
  throw Error('Expected valid shard, count, FFmpeg path and target MP4');
}
const start = Math.floor(frames * shard / count), end = Math.floor(frames * (shard + 1) / count);
const logoHref = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'logo.png')).toString('base64');
const root = { innerHTML: '' };
const context = vm.createContext({ logoHref, document: { getElementById: () => root } });
for (const name of ['art.js', 'map.js', 'timeline.js', 'story.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, name), 'utf8'), context, { filename: name });
}
const draw = vm.runInContext('renderAt', context);
const fontFolder = path.join(__dirname, 'fonts');
const fontFiles = fs.readdirSync(fontFolder).filter(name => name.endsWith('.ttf')).map(name => path.join(fontFolder, name));
const renderOptions = { font: { loadSystemFonts: false, fontFiles, defaultFontFamily: 'DejaVu Sans' } };
const proc = spawn(ffmpeg, [
  '-nostdin', '-v', 'warning', '-y', '-f', 'rawvideo', '-pixel_format', 'rgba', '-video_size', w + 'x' + h,
  '-framerate', String(fps), '-i', 'pipe:0', '-c:v', 'libx264', '-threads', '3', '-preset', 'veryfast',
  '-crf', '20', '-pix_fmt', 'yuv420p', '-g', '60', '-video_track_timescale', '90000', '-an', target
], { stdio: ['pipe', 'ignore', 'inherit'] });
const exited = once(proc, 'exit');
proc.stdin.on('error', error => {
  if (error.code !== 'EPIPE') throw error;
});
(async () => {
  try {
    for (let frame = start; frame < end; frame++) {
      draw(frame / fps);
      const image = new Resvg(root.innerHTML, renderOptions).render();
      if (!proc.stdin.write(image.pixels)) await once(proc.stdin, 'drain');
      if ((frame - start) % 300 === 0) console.log('Frame', frame, 'of', end);
    }
    proc.stdin.end();
    const [code] = await exited;
    if (code !== 0) throw Error('FFmpeg exited with ' + code);
    console.log('Completed frame range', start, end);
  } catch(error) {
    proc.kill();
    console.error(error);
    process.exitCode = 1;
  }
})();
