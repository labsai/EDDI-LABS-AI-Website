#!/usr/bin/env node
/**
 * render-benchmark-og.mjs: draws public/og-benchmark.png (1200x630), the link preview of
 * /benchmarks/, from src/data/eddi-benchmark.ts. Run it again whenever those figures change:
 *
 *   node scripts/render-benchmark-og.mjs          (CHROME=/path/to/chrome if not found)
 *
 * The image is shared without the page around it, so the test conditions are part of it and
 * it shows EDDI's own result only, no comparison.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { EDDI_LEVELS, EDDI_TESTED, MEASURED_ON, RESULT } from '../src/data/eddi-benchmark.ts';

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
const top = Math.max(...EDDI_LEVELS.map((l) => l.turnsPerSecond));

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Outfit; font-weight: 100 900; src: url(data:font/woff2;base64,${font}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; color: #fff; font-family: Outfit; padding: 56px 64px 48px; display: flex; flex-direction: column; justify-content: space-between;
	background: radial-gradient(circle at 100% 100%, #f59e0b38, transparent 45%), linear-gradient(#ffffff0a 1px, transparent 1px) 0 0/42px 42px, linear-gradient(90deg, #ffffff0a 1px, transparent 1px) 0 0/42px 42px, #0c0b0a; }
header { display: flex; align-items: center; justify-content: space-between; }
header svg { height: 52px; width: auto; display: block; }
header p { font-size: 30px; font-weight: 600; color: #fbb024; }
main { display: grid; grid-template-columns: 590px 1fr; gap: 40px; align-items: center; }
.big { font-size: 196px; font-weight: 700; line-height: 0.9; letter-spacing: -6px; margin-left: -8px; }
.what { font-size: 42px; font-weight: 600; line-height: 1.15; margin-top: 20px; }
.cpu { font-size: 32px; color: #d6d3d1; margin-top: 14px; }
.panel { background: #1c1917; border: 1px solid #ffffff26; border-radius: 22px; padding: 24px 28px 20px; }
.panel h2 { font-size: 25px; font-weight: 600; color: #d6d3d1; }
.bars { display: grid; grid-template-columns: repeat(${EDDI_LEVELS.length}, 1fr); gap: 12px; height: 190px; align-items: end; margin-top: 20px; }
.bars i { display: block; background: #f59e0b; border-radius: 5px 5px 0 0; }
.users { display: grid; grid-template-columns: repeat(${EDDI_LEVELS.length}, 1fr); gap: 12px; text-align: center; font-size: 24px; font-weight: 600; padding-top: 8px; border-top: 2px solid #78716c; }
.panel p { font-size: 22px; color: #a8a29e; text-align: center; margin-top: 4px; }
footer { font-size: 27px; color: #d6d3d1; }
footer b { color: #fff; font-weight: 600; }
</style>
<header>${logo}<p>Performance benchmark</p></header>
<main>
	<div><p class="big">${n(RESULT.eddi.turnsPerSecond)}</p><p class="what">conversation turns per second on one 16 vCPU machine</p><p class="cpu">${n(RESULT.eddi.cpuMs)} ms of CPU per turn</p></div>
	<div class="panel"><h2>Turns per second under load</h2>
		<div class="bars">${EDDI_LEVELS.map((l) => `<i style="height:${((l.turnsPerSecond / top) * 100).toFixed(1)}%"></i>`).join('')}</div>
		<div class="users">${EDDI_LEVELS.map((l) => `<span>${l.users}</span>`).join('')}</div><p>simulated users</p></div>
</main>
<footer><b>EDDI ${EDDI_TESTED}</b> with a simulated language model, measured in ${month}.</footer>`;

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
