/**
 * EDDI's first public benchmark results, and the same test on other platforms
 * (labsai/eddi-benchmarks).
 *
 * Single source for every figure on /benchmarks/. The numbers come
 * from results/{label}/report.json and {label}.md at COMMIT. Do not edit them by hand
 * without changing COMMIT: each table row links to the raw files of that commit. After a
 * change, also run scripts/render-benchmark-og.mjs: the link preview shows these figures.
 *
 * EDDI's response times carry a note on the page: 6.7.1 replies before the turn is stored
 * (STORE_FIX_PR). For the same reason they are never compared with other platforms.
 * "N times" ratios are left out: each setup ran once, and the first run (FIRST_RUN) shows that
 * the ratios change with the machine.
 */
export const REPO = 'https://github.com/labsai/eddi-benchmarks';
export const COMMIT = '970cb34e5e2ac9f94e3506acdd5abc5a9d69af8c';
export const MEASURED_ON = '2026-12-17';
export const PUBLISHED_ON = new Date('2026-12-22');
export const UPDATED_ON = new Date('2026-12-22');
export const EDDI_TESTED = '6.7.1';
/** How the test was built, by the EDDI developer who ran it (English). */
export const ARTICLE = 'https://medium.com/@roland.pickl/is-eddi-fast-enough-for-the-enterprise-i-load-tested-it-against-dify-n8n-rasa-and-openclaw-242cf148ec42';
/** EDDI answers only after the turn is stored: merged 2026-12-05, not in 6.7.1. */
export const STORE_FIX_PR = 'https://github.com/labsai/EDDI/pull/1478';

/** The measurement plan as first published, before any results. */
export const PLAN_COMMIT = 'https://github.com/labsai/EDDI-LABS-AI-Website/commit/c799817';

export const repoFile = (path: string) => `${REPO}/blob/${COMMIT}/${path}`;
export const repoDir = (path: string) => `${REPO}/tree/${COMMIT}/${path}`;

export type SetupId = 'eddi' | 'rasa' | 'n8n2' | 'n8n6' | 'dify' | 'openclaw';

export interface PlatformResult {
	id: SetupId;
	name: string;
	version: string;
	/** Run label: directory under results/ in the benchmark repository. */
	label: string;
	/** Whole-machine CPU time per answered turn at the peak level, in ms. */
	cpuMs: number;
	/** Lowest and highest CPU per turn over all load levels of the run, in ms. */
	cpuRange: [number, number];
	turnsPerSecond: number;
	/** Share of all 16 vCPUs in use at the peak level. */
	machinePercent: number;
	levels: number[];
	/** Turns answered over the whole run; none failed the checks. */
	turns: number;
}

export interface LoadLevel {
	/** Simulated users, each holding one conversation and never pausing. */
	users: number;
	turnsPerSecond: number;
	cpuMs: number;
	machinePercent: number;
	/** Reply time in ms: median, 95th percentile and the slowest single reply. */
	p50: number;
	p95: number;
	max: number;
}

/** EDDI's whole run (results/dec17-eddi-6.7.1). No turn failed at any level. */
export const EDDI_LEVELS: LoadLevel[] = [
	{ users: 10, turnsPerSecond: 909.1, cpuMs: 9.2, machinePercent: 52, p50: 7, p95: 14, max: 104 },
	{ users: 50, turnsPerSecond: 1770.9, cpuMs: 8.3, machinePercent: 92, p50: 18, p95: 39, max: 164 },
	{ users: 100, turnsPerSecond: 1862.48, cpuMs: 8.1, machinePercent: 95, p50: 37, p95: 76, max: 341 },
	{ users: 200, turnsPerSecond: 1862.17, cpuMs: 8.2, machinePercent: 96, p50: 77, p95: 180, max: 589 }, // check-stats-ignore: measured values
	{ users: 400, turnsPerSecond: 1804.1, cpuMs: 8.4, machinePercent: 94, p50: 127, p95: 555, max: 2268 },
	{ users: 800, turnsPerSecond: 1790.0, cpuMs: 8.4, machinePercent: 94, p50: 223, p95: 1304, max: 5542 },
];

/** Conversations finished per second at the peak level (results/dec17-eddi-6.7.1). */
export const EDDI_CONVERSATIONS_PER_SECOND = 372.52;

/**
 * Share of all 16 vCPUs in use during the EDDI run, in percent: five-second averages of
 * results/dec17-eddi-6.7.1/cpu.log from the START time in start.txt, ramps included.
 */
export const CPU_STEP_SECONDS = 5;
export const CPU_TIMELINE = [20, 56, 64, 68, 53, 53, 50, 51, 54, 56, 50, 52, 51, 53, 53, 74, 88, 92, 90, 92, 92, 92, 92, 88, 91, 92, 92, 92, 92, 92, 92, 94, 95, 95, 95, 89, 95, 95, 95, 95, 95, 95, 95, 96, 94, 93, 95, 92, 95, 97, 96, 96, 96, 93, 96, 95, 96, 94, 96, 95, 88, 96, 96, 96, 96, 96, 90, 96, 96, 94, 95, 96, 85, 96, 96, 96, 95, 96, 96, 87, 96, 96, 93, 96, 96, 83, 95, 96, 95, 96]; // check-stats-ignore: measured series

/** Median reply time per turn with 10 users, in ms (turn_duration{level:10,turn:n}). */
export const TURN_TIMES = [6.9, 6.2, 13.0, 6.7, 6.7];

/**
 * Ordered by CPU per turn, lowest first. The peak is the level with the most turns per second
 * in report.json. For OpenClaw that is 128 users (37.6 turns/s, 342.2 ms); RESULTS.md in the
 * benchmark repository shows its 64-user level (37.1 turns/s, 345.7 ms), which completed the
 * most conversations.
 */
export const RESULTS: PlatformResult[] = [
	{ id: 'eddi', name: 'EDDI', version: '6.7.1', label: 'dec17-eddi-6.7.1', cpuMs: 8.1, cpuRange: [8.1, 9.2], turnsPerSecond: 1862.48, machinePercent: 95, levels: [10, 50, 100, 200, 400, 800], turns: 755315 },
	{ id: 'rasa', name: 'Rasa Open Source', version: '3.6.21', label: 'dec17-rasa-8w', cpuMs: 32.3, cpuRange: [31.5, 32.8], turnsPerSecond: 315.7, machinePercent: 64, levels: [10, 25, 50, 100, 200], turns: 116590 },
	{ id: 'n8n2', name: 'n8n', version: '3.6.4', label: 'dec17-n8n-2w', cpuMs: 59.3, cpuRange: [57.2, 66.7], turnsPerSecond: 87.6, machinePercent: 32, levels: [5, 10, 20, 40, 80], turns: 32110 }, // check-stats-ignore: measured values
	{ id: 'n8n6', name: 'n8n', version: '3.6.4', label: 'dec17-n8n-6w', cpuMs: 75.8, cpuRange: [69.1, 88.9], turnsPerSecond: 120.4, machinePercent: 57, levels: [10, 20, 40, 80, 160], turns: 43755 },
	{ id: 'dify', name: 'Dify', version: '1.21.0', label: 'dec17-dify', cpuMs: 112.9, cpuRange: [96.8, 119.0], turnsPerSecond: 138.1, machinePercent: 97, levels: [10, 25, 50, 100, 200], turns: 46560 },
	{ id: 'openclaw', name: 'OpenClaw', version: '2026.12.12', label: 'dec17-openclaw-8gw', cpuMs: 342.2, cpuRange: [341.9, 352.0], turnsPerSecond: 37.6, machinePercent: 80, levels: [8, 16, 32, 64, 128], turns: 13280 },
];

/**
 * The first run, 15 December 2026 (RESULTS-2026-12-15.md): same versions and settings, but the
 * machines had no fixed processor type. CPU per turn in ms at the level with the most turns.
 */
export const FIRST_RUN: Record<SetupId, number> = { eddi: 10.4, rasa: 35.2, n8n2: 56.2, n8n6: 90.6, dify: 132.9, openclaw: 378.2 };
export const FIRST_RUN_EDDI_TPS = 1474.7;

/**
 * EDDI 6.7.0-b6475, built from main on 2026-12-16 (commit 6144986c, STORE_FIX_PR included).
 * Two runs, on the same machine before and after 6.7.1. Peak values, in run order.
 */
export const DEV_BUILD = { turnsPerSecond: [1648.3, 1619.4], cpuMs: [9.1, 9.5], turns: 1_299_880 };
/** OpenClaw in RESULTS.md: its 64-user level, chosen by finished conversations. Ours is the 128-user level, with the most turns. */
export const OPENCLAW_REPO_CPU_MS = 345.7;
export const DEV_RUN = `${repoFile('RESULTS.md')}#eddi-671-and-the-development-build-670-b6475`;

export const RESULT = Object.fromEntries(RESULTS.map((r) => [r.id, r])) as Record<SetupId, PlatformResult>;
export const TOTAL_TURNS = RESULTS.reduce((sum, r) => sum + r.turns, 0);
