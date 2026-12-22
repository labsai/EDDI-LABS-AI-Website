/** Copy for /benchmarks/ and /{locale}/benchmarks/. */
import type { Locale } from '..';
import { en, type BenchmarkCopy } from './en';
import { ar } from './ar';
import { de } from './de';
import { es } from './es';
import { fr } from './fr';
import { hi } from './hi';
import { ja } from './ja';
import { ko } from './ko';
import { pt } from './pt';
import { th } from './th';
import { zh } from './zh';

export const BENCHMARK_COPY: Record<Locale, BenchmarkCopy> = { en, ar, de, es, fr, hi, ja, ko, pt, th, zh };
