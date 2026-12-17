/**
 * First results of the public platform benchmark (labsai/eddi-benchmarks).
 *
 * Single source for every figure on /benchmarks/ai-agent-platforms/. The numbers come
 * from results/{label}/report.json and {label}.md at COMMIT. Do not edit them by hand
 * without changing COMMIT: each table row links to the raw files of that commit.
 *
 * Deliberately left out of the page: response times (EDDI 6.7.1 replies before the turn
 * is stored, see STORE_FIX_PR) and "N times" ratios (one run per setup).
 */
export const REPO = 'https://github.com/labsai/eddi-benchmarks';
export const COMMIT = '2da491131c4e91e73cd185c08f3ac3cde97329cc';
export const MEASURED_ON = '2026-12-15';
export const PUBLISHED_ON = new Date('2026-12-17');
export const UPDATED_ON = new Date('2026-12-17');
export const EDDI_TESTED = '6.7.1';
/** EDDI answers only after the turn is stored: merged 2026-12-05, not in 6.7.1. */
export const STORE_FIX_PR = 'https://github.com/labsai/EDDI/pull/1478';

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
	turnsPerSecond: number;
	/** Share of all 16 vCPUs in use at the peak level. */
	machinePercent: number;
	/** Virtual users at the level with the most turns per second. */
	peakUsers: number;
	levels: number[];
	/** Turns answered over the whole run; none failed the checks. */
	turns: number;
}

/** Ordered by CPU per turn, lowest first. */
export const RESULTS: PlatformResult[] = [
	{ id: 'eddi', name: 'EDDI', version: '6.7.1', label: 'eddi-1', cpuMs: 10.4, turnsPerSecond: 1474.7, machinePercent: 96, peakUsers: 100, levels: [10, 50, 100, 200, 400, 800], turns: 602155 },
	{ id: 'rasa', name: 'Rasa Open Source', version: '3.6.21', label: 'rasa-8w', cpuMs: 35.2, turnsPerSecond: 299.5, machinePercent: 66, peakUsers: 50, levels: [10, 25, 50, 100, 200], turns: 111850 },
	{ id: 'n8n2', name: 'n8n', version: '3.6.4', label: 'n8n-1', cpuMs: 56.2, turnsPerSecond: 88.3, machinePercent: 31, peakUsers: 10, levels: [5, 10, 20, 40, 80], turns: 32550 },
	{ id: 'n8n6', name: 'n8n', version: '3.6.4', label: 'n8n-6w', cpuMs: 90.6, turnsPerSecond: 110.4, machinePercent: 63, peakUsers: 20, levels: [10, 20, 40, 80, 160], turns: 38095 },
	{ id: 'dify', name: 'Dify', version: '1.21.0', label: 'dify-1', cpuMs: 132.9, turnsPerSecond: 117.8, machinePercent: 98, peakUsers: 50, levels: [10, 25, 50, 100, 200], turns: 39695 },
	{ id: 'openclaw', name: 'OpenClaw', version: '2026.12.12', label: 'openclaw-8gw', cpuMs: 378.2, turnsPerSecond: 34.0, machinePercent: 81, peakUsers: 64, levels: [8, 16, 32, 64, 128], turns: 11840 },
];

export const RESULT = Object.fromEntries(RESULTS.map((r) => [r.id, r])) as Record<SetupId, PlatformResult>;
export const TOTAL_TURNS = RESULTS.reduce((sum, r) => sum + r.turns, 0);
