/**
 * Shared by every language file of /benchmarks/: the figures from src/data/eddi-benchmark.ts
 * in the number format of the language, and the link helper. Copy files interpolate these and
 * never type a measured figure as plain text where one of these exists.
 */
import type { Locale } from '..';
import { RESULT, EDDI_LEVELS, EDDI_CONVERSATIONS_PER_SECOND, TURN_TIMES, TOTAL_TURNS, FIRST_RUN, FIRST_RUN_EDDI_TPS, DEV_BUILD, OPENCLAW_REPO_CPU_MS, type SetupId } from '../../data/eddi-benchmark';

/**
 * Formatting tags. Western digits and the Gregorian calendar everywhere, as on the rest of
 * the site: plain ar-SA would give Arabic-Indic digits and the Hijri calendar, plain th-TH
 * the Buddhist year.
 */
export const FORMAT_TAG: Record<Locale, string> = {
	en: 'en-GB',
	de: 'de-DE',
	es: 'es-ES',
	fr: 'fr-FR',
	pt: 'pt-BR',
	ar: 'ar-u-ca-gregory-nu-latn',
	zh: 'zh-CN',
	ja: 'ja-JP',
	ko: 'ko-KR',
	hi: 'hi-IN-u-nu-latn',
	th: 'th-TH-u-ca-gregory-nu-latn',
};

export function figures(locale: Locale) {
	const whole = new Intl.NumberFormat(FORMAT_TAG[locale], { maximumFractionDigits: 0 });
	const one = new Intl.NumberFormat(FORMAT_TAG[locale], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
	const last = EDDI_LEVELS[EDDI_LEVELS.length - 1];
	return {
		/** CPU per turn in ms, rounded: 8, 32, 59, 76, 113, 342. */
		ms: (id: SetupId) => whole.format(RESULT[id].cpuMs),
		/** Most turns per second, rounded: EDDI 1,862. */
		tps: (id: SetupId) => whole.format(RESULT[id].turnsPerSecond),
		/** 8.1 */
		cpuExact: one.format(RESULT.eddi.cpuMs),
		/** 372.5, as in the benchmark repository */
		conversations: one.format(EDDI_CONVERSATIONS_PER_SECOND),
		/** 755,315 */
		eddiTurns: whole.format(RESULT.eddi.turns),
		/** 1,007,610 */
		totalTurns: whole.format(TOTAL_TURNS),
		/** 2,307,490, with the two runs of the development build */
		allTurns: whole.format(TOTAL_TURNS + DEV_BUILD.turns),
		/** 345.7, OpenClaw in RESULTS.md, at its 64-user level */
		openclawRepo: one.format(OPENCLAW_REPO_CPU_MS),
		/** 800 */
		lastUsers: whole.format(last.users),
		/** 1,790 */
		lastTps: whole.format(last.turnsPerSecond),
		/** 52, with 10 users, in percent */
		lowBusy: whole.format(EDDI_LEVELS[0].machinePercent),
		/** 13.0, the turn with the tool call, in ms */
		toolTurn: one.format(TURN_TIMES[2]),
		/** First run, 15 December: 1,475 turns per second, 10.4 ms */
		firstTps: whole.format(FIRST_RUN_EDDI_TPS),
		firstCpu: one.format(FIRST_RUN.eddi),
		/** The two runs of the development build: 1,648 and 1,619 turns per second, 9.1 and 9.5 ms */
		devTps: DEV_BUILD.turnsPerSecond.map((v) => whole.format(v)),
		devCpu: DEV_BUILD.cpuMs.map((v) => one.format(v)),
	};
}

/** Link that opens in a new tab. */
export const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
