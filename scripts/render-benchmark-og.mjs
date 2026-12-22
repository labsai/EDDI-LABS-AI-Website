#!/usr/bin/env node
/**
 * render-benchmark-og.mjs: draws public/og-benchmark.png (1200x630), the link preview of
 * /benchmarks/, from src/data/eddi-benchmark.ts. Run it again whenever those figures change:
 *
 *   node scripts/render-benchmark-og.mjs          (CHROME=/path/to/chrome if not found)
 *
 * The image is shared without the page around it, so the test conditions and the sender are
 * part of it. Feeds show it at about half size, so no text is smaller than 25px. n8n is shown with its better (lower) result. OpenClaw is left out: it is a
 * personal agent, and its bar would make every other difference look small.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { EDDI_TESTED, MEASURED_ON, RESULT } from '../src/data/eddi-benchmark.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'public', 'og-benchmark.png');
const chrome = [
	process.env.CHROME,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('No Chrome or Edge found. Set CHROME to its path.');

const n = (v) => Math.round(v).toLocaleString('en-US');
const month = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(MEASURED_ON));
const logo = readFileSync(join(ROOT, 'src/assets/eddi-logo-dark.svg'), 'utf8');
const font = readFileSync(join(ROOT, 'node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2')).toString('base64');
const rows = [
	{ r: RESULT.eddi, note: 'as shipped' },
	{ r: RESULT.rasa, name: 'Rasa', note: 'no language model' },
	{ r: RESULT.n8n2, note: '2 workers' },
	{ r: RESULT.dify, note: '16 workers' },
];
const top = Math.max(...rows.map(({ r }) => r.cpuMs));

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Outfit; font-weight: 100 900; src: url(data:font/woff2;base64,${font}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; color: #fff; font-family: Outfit; padding: 44px 64px 40px; display: flex; flex-direction: column; justify-content: space-between;
	background: radial-gradient(circle at 100% 100%, #f59e0b38, transparent 45%), linear-gradient(#ffffff0a 1px, transparent 1px) 0 0/42px 42px, linear-gradient(90deg, #ffffff0a 1px, transparent 1px) 0 0/42px 42px, #0c0b0a; }
header { display: flex; align-items: center; justify-content: space-between; }
header svg { height: 48px; width: auto; display: block; }
header p { font-size: 32px; font-weight: 600; color: #fbb024; }
main { display: grid; grid-template-columns: 380px 1fr; gap: 44px; align-items: center; }
.big { font-size: 150px; font-weight: 700; line-height: 0.9; letter-spacing: -5px; margin-left: -6px; color: #fbb024; text-shadow: 0 0 60px #f59e0b66; }
.what { font-size: 37px; font-weight: 600; line-height: 1.2; margin-top: 20px; }
.ok { font-size: 28px; font-weight: 500; color: #e7e5e4; margin-top: 18px; white-space: nowrap; }
.panel { background: #1c1917; border: 1px solid #ffffff26; border-radius: 22px; padding: 20px 28px 22px; }
.panel h2 { font-size: 32px; font-weight: 600; display: flex; justify-content: space-between; align-items: baseline; }
.panel h2 span { font-size: 25px; font-weight: 400; color: #d6d3d1; }
.row { display: grid; grid-template-columns: 212px 1fr; gap: 20px; align-items: center; margin-top: 13px; }
.row b { display: block; font-size: 33px; font-weight: 600; line-height: 1.1; }
.row small { font-size: 25px; line-height: 1.15; color: #d6d3d1; white-space: nowrap; }
.bar { display: flex; align-items: center; gap: 14px; }
.bar i { display: block; height: 42px; border-radius: 0 8px 8px 0; background: #78716c; flex: none; }
.bar em { font-style: normal; font-size: 34px; font-weight: 600; white-space: nowrap; }
.own b, .own em { color: #fbb024; }
.own .bar i { background: #f59e0b; box-shadow: 0 0 32px #f59e0b99; }
.own .bar em { font-size: 46px; font-weight: 700; }
footer { font-size: 26px; white-space: nowrap; color: #e7e5e4; display: flex; justify-content: space-between; }
footer b { font-weight: 600; color: #fbb024; }
</style>
<header>${logo}<p>EDDI ${EDDI_TESTED} performance benchmark</p></header>
<main>
	<div><p class="big">${n(RESULT.eddi.turnsPerSecond)}</p><p class="what">conversation turns per second on one 16 vCPU machine</p><p class="ok">${n(RESULT.eddi.turns)} turns, none failed</p></div>
	<div class="panel"><h2>CPU per conversation turn <span>lower is better</span></h2>
		${rows.map(({ r, name, note }, i) => `<div class="row${i === 0 ? ' own' : ''}"><div><b>${name ?? r.name}</b><small>${note}</small></div><div class="bar"><i style="width:${((r.cpuMs / top) * 224).toFixed(0)}px"></i><em>${n(r.cpuMs)} ms</em></div></div>`).join('')}
	</div>
</main>
<footer><span>Simulated model, one run each. Our test, ${month}.</span><b>eddi.technology/benchmarks</b></footer>`;

const dir = mkdtempSync(join(tmpdir(), 'eddi-og-'));
try {
	const page = join(dir, 'og.html');
	const shot = join(dir, 'og.png');
	writeFileSync(page, html);
	execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,800', '--virtual-time-budget=2000', `--user-data-dir=${join(dir, 'profile')}`, `--screenshot=${shot}`, pathToFileURL(page).href], { stdio: 'ignore' });
	await sharp(shot).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ compressionLevel: 9, palette: true, quality: 95 }).toFile(OUT);
	console.log(`wrote ${OUT}`);
} finally {
	try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* the browser may still hold its profile */ }
}
