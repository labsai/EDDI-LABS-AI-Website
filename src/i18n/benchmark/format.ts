/**
 * Shared by every language file of /benchmarks/: the figures from src/data/eddi-benchmark.ts
 * in the number format of the language, and the link helper. Copy files interpolate these and
 * never type a measured figure as plain text where one of these exists.
 */
import type { Locale } from '..';
import { RESULT, EDDI_LEVELS, EDDI_CONVERSATIONS_PER_SECOND, TURN_TIMES, TOTAL_TURNS, type SetupId } from '../../data/eddi-benchmark';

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
		/** CPU per turn in ms, rounded: 10, 35, 56, 91, 133, 378. */
		ms: (id: SetupId) => whole.format(RESULT[id].cpuMs),
		/** Most turns per second, rounded: EDDI 1,475. */
		tps: (id: SetupId) => whole.format(RESULT[id].turnsPerSecond),
		/** 10.4 */
		cpuExact: one.format(RESULT.eddi.cpuMs),
		/** 295 */
		conversations: whole.format(EDDI_CONVERSATIONS_PER_SECOND),
		/** 602,155 */
		eddiTurns: whole.format(RESULT.eddi.turns),
		/** 836,185 */
		totalTurns: whole.format(TOTAL_TURNS),
		/** 800 */
		lastUsers: whole.format(last.users),
		/** 1,419 */
		lastTps: whole.format(last.turnsPerSecond),
		/** 57, with 10 users, in percent */
		lowBusy: whole.format(EDDI_LEVELS[0].machinePercent),
		/** 14.6, the turn with the tool call, in ms */
		toolTurn: one.format(TURN_TIMES[2]),
	};
}

/** Link that opens in a new tab. */
export const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
