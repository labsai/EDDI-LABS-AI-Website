#!/usr/bin/env node
/**
 * check-stats.mjs: build gate against stale marketing stats.
 *
 * Scans src/i18n/locales/*.ts, src/components/** (*.astro) and README.md
 * for forbidden renderings of outdated numbers and exits 1 listing every
 * file:line match. Companion to src/i18n/stats.ts: when a stat changes
 * there, add the OLD rendering to the FORBIDDEN list below.
 *
 * Zero dependencies. Run via `npm run check:stats` (part of `npm run build`).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** Forbidden stale patterns, each with the reason it is banned. */
const FORBIDDEN = [
	// Old test counts in any locale rendering: "9,000+", "Über 9.000", "9 000", "+9,000",
	// and the later "9,600"/"9.600"/"9 600" — no trailing "+" required, since several
	// locales phrase "more than" in words. Current: 50,000+
	{ pattern: /(?<!\d)9[,.\s]?000(?!\d)/, reason: 'stale test count, use 50,000+ (TESTS in src/i18n/stats.ts)' },
	{ pattern: /(?<!\d)9[,.\s]?600(?!\d)/, reason: 'stale test count, use 50,000+ (TESTS in src/i18n/stats.ts)' },
	// Pre-v6 test count. Current: 50,000+
	{ pattern: /5,100/, reason: 'stale test count, use 50,000+ (TESTS in src/i18n/stats.ts)' },
	// Pre-6.2.0 test count. NBSP + narrow NBSP cover the fr-style "10 000" renderings.
	{ pattern: /(?<!\d)10[,.  \s]?000(?!\d)/, reason: 'stale test count (pre-6.2.0), use 50,000+ (TESTS in src/i18n/stats.ts)' },
	// 84 was the count at EDDI 6.5.0, 89 at 6.6.0, 108 from 6.7.0. Same MCP-adjacent matching as the 42 rule.
	{ pattern: /(?<![\d.,])84(?![\d%.])(?=.{0,40}MCP)|MCP.{0,40}(?<![\d.,])84(?![\d%.])/, reason: 'stale MCP tool count (6.5.0), use 108 (MCP_TOOLS in src/i18n/stats.ts)' },
	{ pattern: /(?<![\d.,])89(?![\d%.])(?=.{0,40}MCP)|MCP.{0,40}(?<![\d.,])89(?![\d%.])/, reason: 'stale MCP tool count (6.6.0), use 108 (MCP_TOOLS in src/i18n/stats.ts)' },
	// Old MCP tool count near "MCP" in either order, so localized word orders ("Alle 42 integrierten
	// MCP Tools", "42 outils MCP") match too. Current: 108. "42 Integration Tests" stays legit.
	{ pattern: /\b42\b.{0,40}MCP|MCP.{0,40}\b42\b/, reason: 'stale MCP tool count, use 108 (MCP_TOOLS in src/i18n/stats.ts)' },
	// 65 was the tool count up to EDDI 6.1.2. The lookbehind rejects a preceding digit
	// OR dot, so 365 / 650 / 1650 and CSS decimals (line-height: 1.65) stay safe.
	{ pattern: /(?<![\d.])65(?!\d)/, reason: 'stale MCP tool count (6.1.2), use 108 (MCP_TOOLS in src/i18n/stats.ts)' },
	// EDDI 6.2.0 counts, superseded by 6.4.0. Same lookarounds as the 65 rule; "Art 77" is a GDPR article.
	{ pattern: /(?<!\d)11[,.  \s]?000(?!\d)/, reason: 'stale test count (6.2.0), use 50,000+ (TESTS in src/i18n/stats.ts)' },
	// 20,000+ was the count from EDDI 6.4.0 until 50,000+ was confirmed in November 2026.
	{ pattern: /(?<![\d.,])20[,.  \s]?000(?!\d)/, reason: 'stale test count (6.4.0 to 6.7), use 50,000+ (TESTS in src/i18n/stats.ts)' },
	{ pattern: /(?<![\d.]|Art\.? )77(?![\d%])/, reason: 'stale MCP tool count (6.2.0), use 108 (MCP_TOOLS in src/i18n/stats.ts)' },
	// Six discussion styles was correct up to EDDI 6.2.0; NEGOTIATION made it seven in 6.3.0.
	{ pattern: /\b6 (built-in )?(group )?discussion styles/i, reason: 'stale discussion style count, EDDI 6.3.0+ has 7 built-in styles' },
	// Old regulatory framework count. Current: 15+
	{ pattern: /17\+ (regulatory )?frameworks/, reason: 'stale framework count, use 15+ (FRAMEWORKS in src/i18n/stats.ts)' },
	// Vague age claim. Canonical history: in continuous development since 2006, open source since 2018
	{ pattern: /18-year-old/, reason: 'stale history claim, anchor to "since 2006, open source since 2018"' },
	// Old LLM provider count. Current: 19 (6.5.0 added eight first-class OpenAI-compatible providers)
	{ pattern: /20\+ LLM provider/, reason: 'stale LLM provider count, use 19 (LLM_PROVIDERS in src/i18n/stats.ts)' },
	// 12 was the count up to 6.4.0. Matched near "LLM" in either order so localized word orders
	// ("12 LLM-Anbieter", "LLM 12") match too; "12 ready-to-use tools" has no LLM nearby.
	{ pattern: /(?<![\d.])12\b.{0,30}LLM|LLM.{0,30}(?<![\d.])12(?![\d.])/, reason: 'stale LLM provider count (6.4.0), use LLM_PROVIDERS (19)' },
	// Embedding providers were 7 until Gemini embeddings; now 8.
	{ pattern: /(?<!\d)7 (embedding|Embedding)/, reason: 'stale embedding provider count, use EMBEDDING_PROVIDERS (8)' },
	// The cascade saving had no source. Cite the /benchmarks/research/ range instead.
	{ pattern: /60\s?[-–]\s?80\s?%/, reason: 'unsourced cascade saving, cite the /benchmarks/research/ range instead' },
	// Hybrid search is a RAG "future enhancement" in EDDI's docs, not a shipped feature.
	{ pattern: /Hybrid Search/, reason: 'hybrid search is not shipped (EDDI docs/rag.md, Future Enhancements)' },
	// ZAP was removed from EDDI's CI; there is deliberately no DAST job.
	{ pattern: /\bZAP\b/, reason: 'EDDI CI has no ZAP/DAST job any more' },
	// Vector store count. Current: 6 (pgvector, Chroma, In-Memory, MongoDB Atlas,
	// Elasticsearch, Qdrant). Added after guide and comparison copy shipped saying 5.
	{ pattern: /(?<!\d)[0-5]( supported)? vector stores/, reason: 'wrong vector store count, use 6 (see pages.rag in src/i18n/locales/en.ts)' },
];

/** Recursively collect files under dir whose names end with one of the given extensions. */
function collect(dir, extensions) {
	if (!existsSync(dir)) return [];
	const files = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...collect(full, extensions));
		} else if (extensions.some((ext) => entry.name.endsWith(ext))) {
			files.push(full);
		}
	}
	return files;
}

/**
 * Positive checks: every locale file must render the canonical numbers at
 * least once (any separator format, or via ${TESTS}/${MCP_TOOLS} interpolation
 * from src/i18n/stats.ts). Forbidden patterns cannot anticipate every stale
 * re-translation; this catches a stat silently disappearing or drifting in a
 * single locale.
 */
const REQUIRED_IN_LOCALES = [
	{ pattern: /(?<!\d)50[,.  \s]?000|\$\{TESTS\}/, reason: 'canonical test count (50,000+) missing from this locale' },
	{ pattern: /(?<![\d.])108(?!\d)|\$\{MCP_TOOLS\}/, reason: 'canonical MCP tool count (108) missing from this locale' },
];

const localeFiles = collect(join(ROOT, 'src', 'i18n', 'locales'), ['.ts']);
// English-only page copy that lives outside the i18n system (src/data/comparisons.ts).
// It carries the same marketing claims, so it gets the same stale-stat and
// em-dash guards as the locale files.
const dataFiles = [...collect(join(ROOT, 'src', 'data'), ['.ts']), ...collect(join(ROOT, 'src', 'i18n', 'benchmark'), ['.ts'])];
// Guide markdown in src/content: user-facing prose carrying the same claims,
// so it gets the same stale-stat and em-dash guards.
const contentFiles = collect(join(ROOT, 'src', 'content'), ['.md']);
const targets = [
	...localeFiles,
	...dataFiles,
	...contentFiles,
	...collect(join(ROOT, 'src', 'components'), ['.astro']),
	...collect(join(ROOT, 'src', 'layouts'), ['.astro']),
	...collect(join(ROOT, 'src', 'pages'), ['.astro']),
	...(existsSync(join(ROOT, 'README.md')) ? [join(ROOT, 'README.md')] : []),
	// public/llms*.txt are agent-facing copies of the same claims. They were missed
	// by an earlier sweep (still said "65 MCP tools" after the 6.2.0 bump), so they
	// are scanned here too.
	...collect(join(ROOT, 'public'), ['.txt']),
];

const violations = [];
for (const file of targets) {
	const lines = readFileSync(file, 'utf8').split(/\r?\n/);
	lines.forEach((line, index) => {
		// Raw measurement series may contain any number. Mark such a line, never alter the data.
		if (line.includes('check-stats-ignore')) return;
		for (const { pattern, reason } of FORBIDDEN) {
			const match = line.match(pattern);
			if (match) {
				violations.push(`${relative(ROOT, file)}:${index + 1}: "${match[0]}" (${reason})`);
			}
		}
	});
}

for (const file of localeFiles) {
	const content = readFileSync(file, 'utf8');
	for (const { pattern, reason } of REQUIRED_IN_LOCALES) {
		if (!pattern.test(content)) {
			violations.push(`${relative(ROOT, file)}: ${reason}`);
		}
	}
}

// Em-dash guard: locale string values must not contain thinking dashes (site
// owner dislikes them). Matches the literal — and its — escape. The JSDoc
// header comment line is allowed.
const EM_DASH = String.fromCharCode(0x2014);
const EM_DASH_ESC = String.fromCharCode(92) + 'u2014';
for (const file of [...localeFiles, ...dataFiles, ...contentFiles]) {
	const lines = readFileSync(file, 'utf8').split(/\r?\n/);
	lines.forEach((line, index) => {
		const trimmed = line.trimStart();
		if (trimmed.startsWith('*') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return;
		if (line.includes(EM_DASH) || line.includes(EM_DASH_ESC)) {
			violations.push(`${relative(ROOT, file)}:${index + 1}: em dash in copy (use a colon, comma, or period)`);
		}
	});
}

// Release-version guard: agent-facing files state the latest release in prose
// ("Latest release: 6.6.0"), which the EDDI_LATEST_VERSION constant cannot
// reach. llms.txt said 6.6.0 for a release after 6.7.0 shipped.
const LATEST = readFileSync(join(ROOT, 'src', 'i18n', 'version.ts'), 'utf8').match(/EDDI_LATEST_VERSION\s*=\s*'([^']+)'/)?.[1];
if (!LATEST) {
	violations.push('src/i18n/version.ts: could not read EDDI_LATEST_VERSION');
} else {
	const RELEASE_CLAIM = /latest release[:\s]+(\d+\.\d+\.\d+)/gi;
	for (const file of [...collect(join(ROOT, 'public'), ['.txt']), ...(existsSync(join(ROOT, 'README.md')) ? [join(ROOT, 'README.md')] : [])]) {
		const lines = readFileSync(file, 'utf8').split(/\r?\n/);
		lines.forEach((line, index) => {
			for (const m of line.matchAll(RELEASE_CLAIM)) {
				if (m[1] !== LATEST) {
					violations.push(`${relative(ROOT, file)}:${index + 1}: "${m[0]}" (latest release is ${LATEST}, see src/i18n/version.ts)`);
				}
			}
		});
	}
}

if (violations.length > 0) {
	console.error(`check-stats: found ${violations.length} stale stat(s):\n`);
	for (const violation of violations) {
		console.error(`  ${violation}`);
	}
	console.error('\nFix the copy above. Canonical values live in src/i18n/stats.ts.');
	process.exit(1);
}

console.log(`check-stats: OK, ${targets.length} files scanned, no stale stats found.`);
