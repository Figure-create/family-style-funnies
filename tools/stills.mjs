// Quick check pictures, one bundle for all of them: node tools/stills.mjs CompId outDir scale t1 t2 ... (seconds; no times = every 4 s)
import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill, openBrowser} from '@remotion/renderer';
import fs from 'fs'; import path from 'path';
const [id, out, scale, ...ts] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const opts = {browserExecutable: fs.readFileSync('remotion.config.ts', 'utf8').match(/setBrowserExecutable\('([^']+)'/)[1]};
const browser = await openBrowser('chrome', opts);
const comp = await selectComposition({serveUrl, id, puppeteerInstance: browser, ...opts});
const times = ts.length ? ts.map(Number) : Array.from({length: Math.ceil(comp.durationInFrames / comp.fps / 4)}, (_, i) => i * 4 + 1);
console.log('duration', comp.durationInFrames / comp.fps);
const q = [...times];
await Promise.all(Array.from({length: 4}, async () => { while (q.length) { const t = q.shift(); await renderStill({composition: comp, serveUrl, frame: Math.min(comp.durationInFrames - 1, Math.round(t * comp.fps)), output: `${out}/${String(t.toFixed(1)).padStart(5, '0')}.jpg`, imageFormat: 'jpeg', scale: Number(scale), puppeteerInstance: browser, ...opts}); } }));
await browser.close({silent: true}); process.exit(0);
