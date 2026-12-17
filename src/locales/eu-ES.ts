import {
  type ConverterOptions,
  type LocaleConfig,
  type LocaleInterface,
  type NumberInput,
  type OrdinalOptions,
  type ToWordsOptions,
} from '../types.js';
import { ToWordsCore } from '../ToWordsCoreBase.js';

// Basque, following Euskaltzaindia norm 7 «Zenbakien idazkeraz» (1994) and norm 203
// «EBO (VI). Zenbakizko adierazpenak» (2025).
export default class Locale implements LocaleInterface {
  public config: LocaleConfig = {
    // Nouns after a numeral are invariable (bi euro); one unit puts «bat» after the noun
    // (euro bat), any larger number precedes it (hogeita bat euro, milioi bat euro — norm 203 §4).
    currency: {
      name: 'Euro',
      plural: 'Euro',
      singular: 'Euro',
      symbol: '€',
      numberSpecificForms: { 1: 'Euro Bat' },
      fractionalUnit: {
        name: 'Zentimo',
        plural: 'Zentimo',
        singular: 'Zentimo',
        symbol: 'c',
        numberSpecificForms: { 1: 'Zentimo Bat' },
      },
    },
    texts: {
      and: 'Eta',
      minus: 'Minus',
      only: '',
      point: 'Koma',
    },
    numberWordsMapping: [
      // Long scale (norm 203 §4.1): 10⁹ = mila milioi, bilioi 10¹², trilioi 10¹⁸. A scale word
      // counted once takes a following «bat»: milioi bat.
      { number: 1000000000000000000n, value: 'Trilioi', multiplierPhrases: { 1: 'Trilioi Bat' } },
      { number: 1000000000000, value: 'Bilioi', multiplierPhrases: { 1: 'Bilioi Bat' } },
      { number: 1000000, value: 'Milioi', multiplierPhrases: { 1: 'Milioi Bat' } },
      { number: 1000, value: 'Mila' },
      { number: 900, value: 'Bederatziehun' },
      { number: 800, value: 'Zortziehun' },
      { number: 700, value: 'Zazpiehun' },
      { number: 600, value: 'Seiehun' },
      { number: 500, value: 'Bostehun' },
      { number: 400, value: 'Laurehun' },
      { number: 300, value: 'Hirurehun' },
      { number: 200, value: 'Berrehun' },
      { number: 100, value: 'Ehun' },
      // Vigesimal tens: the score takes «-ta» before the remainder 1–19 (Hogeita Bat, Laurogeita Hemeretzi).
      { number: 80, value: 'Laurogei', beforeRemainderValue: 'Laurogeita' },
      { number: 60, value: 'Hirurogei', beforeRemainderValue: 'Hirurogeita' },
      { number: 40, value: 'Berrogei', beforeRemainderValue: 'Berrogeita' },
      { number: 20, value: 'Hogei', beforeRemainderValue: 'Hogeita' },
      { number: 19, value: 'Hemeretzi' },
      { number: 18, value: 'Hemezortzi' },
      { number: 17, value: 'Hamazazpi' },
      { number: 16, value: 'Hamasei' },
      { number: 15, value: 'Hamabost' },
      { number: 14, value: 'Hamalau' },
      { number: 13, value: 'Hamahiru' },
      { number: 12, value: 'Hamabi' },
      { number: 11, value: 'Hamaika' },
      { number: 10, value: 'Hamar' },
      { number: 9, value: 'Bederatzi' },
      { number: 8, value: 'Zortzi' },
      { number: 7, value: 'Zazpi' },
      { number: 6, value: 'Sei' },
      { number: 5, value: 'Bost' },
      { number: 4, value: 'Lau' },
      { number: 3, value: 'Hiru' },
      { number: 2, value: 'Bi' },
      { number: 1, value: 'Bat' },
      { number: 0, value: 'Zero' },
    ],
    ignoreOneForWords: [
      'Ehun',
      'Berrehun',
      'Hirurehun',
      'Laurehun',
      'Bostehun',
      'Seiehun',
      'Zazpiehun',
      'Zortziehun',
      'Bederatziehun',
      'Mila',
    ],
    // «eta» once, before the last component, unless that component carries its own (norm 203 §4:
    // ehun eta bat, mila eta ehun, but mila ehun eta zazpi; bi milioi eta zazpiehun mila).
    andBeforeLastComponent: true,
    // Below 100 the number is one component: «-ta» already joins tens and units (Hogeita Bost).
    tensAndUnitsAsOneComponent: true,
    // Ordinals add «-garren» to the cardinal (norm 203 §5); bost drops its t (bosgarren), and a scale
    // word counted once drops its «bat» (milioigarren). 1st is «lehen», but 21st is hogeita batgarren.
    ordinalSuffix: 'garren',
    ordinalExactWordsMapping: [{ number: 1, value: 'Lehen' }],
    // Keyed by the last word, since tens and units are vigesimal (95 ends in Hamabost, not Bost).
    ordinalComposition: 'last-token',
    ordinalLastTokenForms: { Bost: 'Bosgarren', Hamabost: 'Hamabosgarren' },
    ordinalWordsMapping: [
      { number: 1000000000000000000n, value: 'Trilioigarren' },
      { number: 1000000000000, value: 'Bilioigarren' },
      { number: 1000000, value: 'Milioigarren' },
    ],
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/eu-ES';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'eu-ES');
  }
}

// Lazily initialized module-level singleton — reused across calls
let instance: ToWords | undefined;

/**
 * Convert a number to words for this locale (functional style).
 */
export function toWords(number: NumberInput, options?: ConverterOptions): string {
  return (instance ??= new ToWords()).convert(number, options);
}

/**
 * Convert a number to ordinal words for this locale (functional style).
 */
export function toOrdinal(number: NumberInput, options?: OrdinalOptions): string {
  return (instance ??= new ToWords()).toOrdinal(number, options);
}

/**
 * Convert a number to currency words for this locale (functional style).
 * Equivalent to `toWords(number, { ...options, currency: true })`, even when `options.currency` is `false`.
 */
export function toCurrency(number: NumberInput, options?: ConverterOptions): string {
  return (instance ??= new ToWords()).convert(number, { ...options, currency: true });
}
