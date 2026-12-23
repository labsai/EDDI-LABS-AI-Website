/** Homepage copy per locale. English is the source, see ./en.ts. Only the requested locale is loaded. */
import type { Locale } from '../index';
import { en, type HomeCopy } from './en';

export type { HomeCopy } from './en';

const imports: Record<Exclude<Locale, 'en'>, () => Promise<{ default: HomeCopy }>> = {
	de: () => import('./de'),
	es: () => import('./es'),
	fr: () => import('./fr'),
	pt: () => import('./pt'),
	ar: () => import('./ar'),
	zh: () => import('./zh'),
	ja: () => import('./ja'),
	ko: () => import('./ko'),
	hi: () => import('./hi'),
	th: () => import('./th'),
};

export async function getHomeCopy(locale: Locale): Promise<HomeCopy> {
	return locale === 'en' ? en : (await imports[locale]()).default;
}
