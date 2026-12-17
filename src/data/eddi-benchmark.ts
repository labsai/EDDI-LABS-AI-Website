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
 * "N times" ratios are left out because each setup ran once.
 */
export const REPO = 'https://github.com/labsai/eddi-benchmarks';
export const COMMIT = '2da491131c4e91e73cd185c08f3ac3cde97329cc';
export const MEASURED_ON = '2026-12-15';
export const PUBLISHED_ON = new Date('2026-12-17');
export const UPDATED_ON = new Date('2026-12-17');
export const EDDI_TESTED = '6.7.1';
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
	/** Virtual users at the level with the most turns per second. */
	peakUsers: number;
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

/** EDDI's whole run (results/eddi-1). No turn failed at any level. */
export const EDDI_LEVELS: LoadLevel[] = [
	{ users: 10, turnsPerSecond: 779.5, cpuMs: 11.7, machinePercent: 57, p50: 8, p95: 16, max: 51 },
	{ users: 50, turnsPerSecond: 1406.8, cpuMs: 10.5, machinePercent: 92, p50: 23, p95: 49, max: 161 },
	{ users: 100, turnsPerSecond: 1474.7, cpuMs: 10.4, machinePercent: 96, p50: 48, p95: 95, max: 264 },
	{ users: 200, turnsPerSecond: 1468.0, cpuMs: 10.4, machinePercent: 96, p50: 97, p95: 233, max: 800 },
	{ users: 400, turnsPerSecond: 1433.3, cpuMs: 10.6, machinePercent: 95, p50: 158, p95: 705, max: 2498 },
	{ users: 800, turnsPerSecond: 1419.1, cpuMs: 10.7, machinePercent: 95, p50: 276, p95: 1672, max: 6091 },
];

/** Conversations finished per second at the peak level (results/eddi-1). */
export const EDDI_CONVERSATIONS_PER_SECOND = 294.9;

/**
 * Share of all 16 vCPUs in use during the EDDI run, in percent: five-second averages of
 * results/eddi-1/cpu.log from the START time in start.txt, ramps included.
 */
export const CPU_STEP_SECONDS = 5;
export const CPU_TIMELINE = [15, 58, 76, 79, 65, 59, 56, 55, 54, 60, 60, 56, 55, 55, 55, 72, 88, 92, 92, 93, 91, 92, 92, 93, 93, 93, 92, 92, 93, 93, 93, 95, 95, 96, 93, 96, 96, 96, 96, 95, 96, 96, 96, 96, 96, 95, 94, 97, 97, 97, 96, 97, 94, 97, 96, 97, 97, 96, 97, 90, 97, 97, 97, 96, 97, 92, 95, 97, 97, 97, 95, 89, 97, 96, 96, 97, 96, 96, 93, 96, 96, 96, 96, 96, 86, 96, 97, 96, 96, 96, 96, 91]; // check-stats-ignore: measured series

/** Median reply time per turn with 10 users, in ms (turn_duration{level:10,turn:n}). */
export const TURN_TIMES = [8.0, 7.2, 14.6, 8.0, 7.9];

/** Ordered by CPU per turn, lowest first. */
export const RESULTS: PlatformResult[] = [
	{ id: 'eddi', name: 'EDDI', version: '6.7.1', label: 'eddi-1', cpuMs: 10.4, cpuRange: [10.4, 11.7], turnsPerSecond: 1474.7, machinePercent: 96, peakUsers: 100, levels: [10, 50, 100, 200, 400, 800], turns: 602155 },
	{ id: 'rasa', name: 'Rasa Open Source', version: '3.6.21', label: 'rasa-8w', cpuMs: 35.2, cpuRange: [35.1, 35.6], turnsPerSecond: 299.5, machinePercent: 66, peakUsers: 50, levels: [10, 25, 50, 100, 200], turns: 111850 },
	{ id: 'n8n2', name: 'n8n', version: '3.6.4', label: 'n8n-1', cpuMs: 56.2, cpuRange: [55.7, 65.2], turnsPerSecond: 88.3, machinePercent: 31, peakUsers: 10, levels: [5, 10, 20, 40, 80], turns: 32550 }, // check-stats-ignore: measured values
	{ id: 'n8n6', name: 'n8n', version: '3.6.4', label: 'n8n-6w', cpuMs: 90.6, cpuRange: [87.1, 124.5], turnsPerSecond: 110.4, machinePercent: 63, peakUsers: 20, levels: [10, 20, 40, 80, 160], turns: 38095 },
	{ id: 'dify', name: 'Dify', version: '1.21.0', label: 'dify-1', cpuMs: 132.9, cpuRange: [114.6, 143.8], turnsPerSecond: 117.8, machinePercent: 98, peakUsers: 50, levels: [10, 25, 50, 100, 200], turns: 39695 },
	{ id: 'openclaw', name: 'OpenClaw', version: '2026.12.12', label: 'openclaw-8gw', cpuMs: 378.2, cpuRange: [371.6, 396.5], turnsPerSecond: 34.0, machinePercent: 81, peakUsers: 64, levels: [8, 16, 32, 64, 128], turns: 11840 },
];

export const RESULT = Object.fromEntries(RESULTS.map((r) => [r.id, r])) as Record<SetupId, PlatformResult>;
export const TOTAL_TURNS = RESULTS.reduce((sum, r) => sum + r.turns, 0);
