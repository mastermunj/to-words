import {
  type ConverterOptions,
  type LocaleConfig,
  type LocaleInterface,
  type NumberInput,
  type OrdinalOptions,
  type ToWordsOptions,
} from '../types.js';
import { ToWordsCore } from '../ToWordsCoreBase.js';

export default class Locale implements LocaleInterface {
  public config: LocaleConfig = {
    currency: {
      name: 'ਰੁਪਇਆ',
      plural: 'ਰੁਪਏ',
      singular: 'ਰੁਪਇਆ',
      symbol: '₹',
      fractionalUnit: {
        name: 'ਪੈਸਾ',
        singular: 'ਪੈਸਾ',
        plural: 'ਪੈਸੇ',
        symbol: '',
      },
    },
    texts: {
      and: 'ਅਤੇ',
      minus: 'ਰਿਣ',
      only: '',
      point: 'ਦਸ਼ਮਲਵ',
    },
    // Above a crore, official Indian usage composes crore-based amounts (Union Budget 2026-27:
    // «₹53.5 lakh crore», no arab/kharab). The range keeps its earlier ceiling, composing «Crore Crore» above.
    maximumSupportedValues: {
      cardinal: '9999999999999999999',
      ordinal: '9999999999999999999',
      currency: '9999999999999999999',
    },
    numberWordsMapping: [
      { number: 10000000, value: 'ਕਰੋੜ' },
      { number: 100000, value: 'ਲੱਖ' },
      { number: 1000, value: 'ਹਜ਼ਾਰ' },
      { number: 100, value: 'ਸੌ' },
      { number: 99, value: 'ਨੜਿੰਨਵੇਂ' },
      { number: 98, value: 'ਅਠਾਨਵੇਂ' },
      { number: 97, value: 'ਸਤਾਨਵੇਂ' },
      { number: 96, value: 'ਛਿਆਨਵੇਂ' },
      { number: 95, value: 'ਪਚਾਨਵੇਂ' },
      { number: 94, value: 'ਚੁਰਾਨਵੇਂ' },
      { number: 93, value: 'ਤਰਾਨਵੇਂ' },
      { number: 92, value: 'ਬਾਨਵੇਂ' },
      { number: 91, value: 'ਇਕਾਨਵੇਂ' },
      { number: 90, value: 'ਨੱਬੇ' },
      { number: 89, value: 'ਉਣਾਨਵੇਂ' },
      { number: 88, value: 'ਅਠਾਸੀ' },
      { number: 87, value: 'ਸਤਾਸੀ' },
      { number: 86, value: 'ਛਿਆਸੀ' },
      { number: 85, value: 'ਪਚਾਸੀ' },
      { number: 84, value: 'ਚੌਰਾਸੀ' },
      { number: 83, value: 'ਤਿਰਾਸੀ' },
      { number: 82, value: 'ਬਿਆਸੀ' },
      { number: 81, value: 'ਇਕਾਸੀ' },
      { number: 80, value: 'ਅੱਸੀ' },
      { number: 79, value: 'ਉਣਾਸੀ' },
      { number: 78, value: 'ਅਠੱਤਰ' },
      { number: 77, value: 'ਸਤੱਤਰ' },
      { number: 76, value: 'ਛਿਹੱਤਰ' },
      { number: 75, value: 'ਪੰਝੱਤਰ' },
      { number: 74, value: 'ਚੌਹੱਤਰ' },
      { number: 73, value: 'ਤਿਹੱਤਰ' },
      { number: 72, value: 'ਬਹੱਤਰ' },
      { number: 71, value: 'ਇਕੱਤਰ' },
      { number: 70, value: 'ਸੱਤਰ' },
      { number: 69, value: 'ਉਣੱਤਰ' },
      { number: 68, value: 'ਅਠਾਹਠ' },
      { number: 67, value: 'ਸਤਾਹਠ' },
      { number: 66, value: 'ਛਿਆਹਠ' },
      { number: 65, value: 'ਪੈਂਹਠ' },
      { number: 64, value: 'ਚੌਂਹਠ' },
      { number: 63, value: 'ਤਰੇਹਠ' },
      { number: 62, value: 'ਬਾਹਠ' },
      { number: 61, value: 'ਇਕਾਹਠ' },
      { number: 60, value: 'ਸੱਠ' },
      { number: 59, value: 'ਉਣਾਹਠ' },
      { number: 58, value: 'ਅਠਵੰਜਾ' },
      { number: 57, value: 'ਸਤਵੰਜਾ' },
      { number: 56, value: 'ਛਪੰਜਾ' },
      { number: 55, value: 'ਪਚਵੰਜਾ' },
      { number: 54, value: 'ਚੁਰੰਜਾ' },
      { number: 53, value: 'ਤਿਰਵੰਜਾ' },
      { number: 52, value: 'ਬਵੰਜਾ' },
      { number: 51, value: 'ਇਕਵੰਜਾ' },
      { number: 50, value: 'ਪੰਜਾਹ' },
      { number: 49, value: 'ਉਣੰਜਾ' },
      { number: 48, value: 'ਅਠਤਾਲੀ' },
      { number: 47, value: 'ਸੰਤਾਲੀ' },
      { number: 46, value: 'ਛਿਆਲੀ' },
      { number: 45, value: 'ਪੰਤਾਲੀ' },
      { number: 44, value: 'ਚੁਤਾਲੀ' },
      { number: 43, value: 'ਤਰਤਾਲੀ' },
      { number: 42, value: 'ਬਿਆਲੀ' },
      { number: 41, value: 'ਇਕਤਾਲੀ' },
      { number: 40, value: 'ਚਾਲੀ' },
      { number: 39, value: 'ਉਣਤਾਲੀ' },
      { number: 38, value: 'ਅਠੱਤੀ' },
      { number: 37, value: 'ਸੈਂਤੀ' },
      { number: 36, value: 'ਛੱਤੀ' },
      { number: 35, value: 'ਪੈਂਤੀ' },
      { number: 34, value: 'ਚੌਂਤੀ' },
      { number: 33, value: 'ਤੇਤੀ' },
      { number: 32, value: 'ਬੱਤੀ' },
      { number: 31, value: 'ਇਕੱਤੀ' },
      { number: 30, value: 'ਤੀਹ' },
      { number: 29, value: 'ਉਣੱਤੀ' },
      { number: 28, value: 'ਅਠਾਈ' },
      { number: 27, value: 'ਸਤਾਈ' },
      { number: 26, value: 'ਛੱਬੀ' },
      { number: 25, value: 'ਪੱਚੀ' },
      { number: 24, value: 'ਚੌਵੀ' },
      { number: 23, value: 'ਤੇਈ' },
      { number: 22, value: 'ਬਾਈ' },
      { number: 21, value: 'ਇੱਕੀ' },
      { number: 20, value: 'ਵੀਹ' },
      { number: 19, value: 'ਉਨੀ' },
      { number: 18, value: 'ਅਠਾਰਾਂ' },
      { number: 17, value: 'ਸਤਾਰਾਂ' },
      { number: 16, value: 'ਸੋਲਾਂ' },
      { number: 15, value: 'ਪੰਦਰਾਂ' },
      { number: 14, value: 'ਚੌਦਾਂ' },
      { number: 13, value: 'ਤੇਰਾਂ' },
      { number: 12, value: 'ਬਾਰਾਂ' },
      { number: 11, value: 'ਗਿਆਰਾਂ' },
      { number: 10, value: 'ਦਸ' },
      { number: 9, value: 'ਨੌਂ' },
      { number: 8, value: 'ਅੱਠ' },
      { number: 7, value: 'ਸੱਤ' },
      { number: 6, value: 'ਛੇ' },
      { number: 5, value: 'ਪੰਜ' },
      { number: 4, value: 'ਚਾਰ' },
      { number: 3, value: 'ਤਿੰਨ' },
      { number: 2, value: 'ਦੋ' },
      { number: 1, value: 'ਇੱਕ' },
      { number: 0, value: 'ਸਿਫ਼ਰ' },
    ],
    // Only standalone 1–4 have special forms. Compounds take ਵਾਂ (101st → ਇੱਕ ਸੌ ਇੱਕਵਾਂ).
    ordinalSuffix: 'ਵਾਂ',
    ordinalExactWordsMapping: [
      { number: 4, value: 'ਚੌਥਾ' },
      { number: 3, value: 'ਤੀਜਾ' },
      { number: 2, value: 'ਦੂਜਾ' },
      { number: 1, value: 'ਪਹਿਲਾ' },
    ],
    ordinalWordsMapping: [
      { number: 10000000, value: 'ਕਰੋੜਵਾਂ' },
      { number: 100000, value: 'ਲੱਖਵਾਂ' },
      { number: 1000, value: 'ਹਜ਼ਾਰਵਾਂ' },
      { number: 100, value: 'ਸੌਵਾਂ' },
      { number: 99, value: 'ਨੜਿੰਨਵਾਂ' },
      { number: 98, value: 'ਅਠਾਨਵਾਂ' },
      { number: 97, value: 'ਸਤਾਨਵਾਂ' },
      { number: 96, value: 'ਛਿਆਨਵਾਂ' },
      { number: 95, value: 'ਪਚਾਨਵਾਂ' },
      { number: 94, value: 'ਚੁਰਾਨਵਾਂ' },
      { number: 93, value: 'ਤਰਾਨਵਾਂ' },
      { number: 92, value: 'ਬਾਨਵਾਂ' },
      { number: 91, value: 'ਇਕਾਨਵਾਂ' },
      { number: 90, value: 'ਨੱਬੇਵਾਂ' },
      { number: 89, value: 'ਉਣਾਨਵਾਂ' },
      { number: 88, value: 'ਅਠਾਸੀਵਾਂ' },
      { number: 87, value: 'ਸਤਾਸੀਵਾਂ' },
      { number: 86, value: 'ਛਿਆਸੀਵਾਂ' },
      { number: 85, value: 'ਪਚਾਸੀਵਾਂ' },
      { number: 84, value: 'ਚੌਰਾਸੀਵਾਂ' },
      { number: 83, value: 'ਤਿਰਾਸੀਵਾਂ' },
      { number: 82, value: 'ਬਿਆਸੀਵਾਂ' },
      { number: 81, value: 'ਇਕਾਸੀਵਾਂ' },
      { number: 80, value: 'ਅੱਸੀਵਾਂ' },
      { number: 79, value: 'ਉਣਾਸੀਵਾਂ' },
      { number: 78, value: 'ਅਠੱਤਰਵਾਂ' },
      { number: 77, value: 'ਸਤੱਤਰਵਾਂ' },
      { number: 76, value: 'ਛਿਹੱਤਰਵਾਂ' },
      { number: 75, value: 'ਪੰਝੱਤਰਵਾਂ' },
      { number: 74, value: 'ਚੌਹੱਤਰਵਾਂ' },
      { number: 73, value: 'ਤਿਹੱਤਰਵਾਂ' },
      { number: 72, value: 'ਬਹੱਤਰਵਾਂ' },
      { number: 71, value: 'ਇਕੱਤਰਵਾਂ' },
      { number: 70, value: 'ਸੱਤਰਵਾਂ' },
      { number: 69, value: 'ਉਣੱਤਰਵਾਂ' },
      { number: 68, value: 'ਅਠਾਹਠਵਾਂ' },
      { number: 67, value: 'ਸਤਾਹਠਵਾਂ' },
      { number: 66, value: 'ਛਿਆਹਠਵਾਂ' },
      { number: 65, value: 'ਪੈਂਹਠਵਾਂ' },
      { number: 64, value: 'ਚੌਂਹਠਵਾਂ' },
      { number: 63, value: 'ਤਰੇਹਠਵਾਂ' },
      { number: 62, value: 'ਬਾਹਠਵਾਂ' },
      { number: 61, value: 'ਇਕਾਹਠਵਾਂ' },
      { number: 60, value: 'ਸੱਠਵਾਂ' },
      { number: 59, value: 'ਉਣਾਹਠਵਾਂ' },
      { number: 58, value: 'ਅਠਵੰਜਵਾਂ' },
      { number: 57, value: 'ਸਤਵੰਜਵਾਂ' },
      { number: 56, value: 'ਛਪੰਜਵਾਂ' },
      { number: 55, value: 'ਪਚਵੰਜਵਾਂ' },
      { number: 54, value: 'ਚੁਰੰਜਵਾਂ' },
      { number: 53, value: 'ਤਿਰਵੰਜਵਾਂ' },
      { number: 52, value: 'ਬਵੰਜਵਾਂ' },
      { number: 51, value: 'ਇਕਵੰਜਵਾਂ' },
      { number: 50, value: 'ਪੰਜਾਹਵਾਂ' },
      { number: 49, value: 'ਉਣੰਜਵਾਂ' },
      { number: 48, value: 'ਅਠਤਾਲੀਵਾਂ' },
      { number: 47, value: 'ਸੰਤਾਲੀਵਾਂ' },
      { number: 46, value: 'ਛਿਆਲੀਵਾਂ' },
      { number: 45, value: 'ਪੰਤਾਲੀਵਾਂ' },
      { number: 44, value: 'ਚੁਤਾਲੀਵਾਂ' },
      { number: 43, value: 'ਤਰਤਾਲੀਵਾਂ' },
      { number: 42, value: 'ਬਿਆਲੀਵਾਂ' },
      { number: 41, value: 'ਇਕਤਾਲੀਵਾਂ' },
      { number: 40, value: 'ਚਾਲੀਵਾਂ' },
      { number: 39, value: 'ਉਣਤਾਲੀਵਾਂ' },
      { number: 38, value: 'ਅਠੱਤੀਵਾਂ' },
      { number: 37, value: 'ਸੈਂਤੀਵਾਂ' },
      { number: 36, value: 'ਛੱਤੀਵਾਂ' },
      { number: 35, value: 'ਪੈਂਤੀਵਾਂ' },
      { number: 34, value: 'ਚੌਂਤੀਵਾਂ' },
      { number: 33, value: 'ਤੇਤੀਵਾਂ' },
      { number: 32, value: 'ਬੱਤੀਵਾਂ' },
      { number: 31, value: 'ਇਕੱਤੀਵਾਂ' },
      { number: 30, value: 'ਤੀਹਵਾਂ' },
      { number: 29, value: 'ਉਣੱਤੀਵਾਂ' },
      { number: 28, value: 'ਅਠਾਈਵਾਂ' },
      { number: 27, value: 'ਸਤਾਈਵਾਂ' },
      { number: 26, value: 'ਛੱਬੀਵਾਂ' },
      { number: 25, value: 'ਪੱਚੀਵਾਂ' },
      { number: 24, value: 'ਚੌਵੀਵਾਂ' },
      { number: 23, value: 'ਤੇਈਵਾਂ' },
      { number: 22, value: 'ਬਾਈਵਾਂ' },
      { number: 21, value: 'ਇੱਕੀਵਾਂ' },
      { number: 20, value: 'ਵੀਹਵਾਂ' },
      { number: 19, value: 'ਉਨੀਵਾਂ' },
      { number: 18, value: 'ਅਠਾਰ੍ਹਵਾਂ' },
      { number: 17, value: 'ਸਤਾਰ੍ਹਵਾਂ' },
      { number: 16, value: 'ਸੋਲ੍ਹਵਾਂ' },
      { number: 15, value: 'ਪੰਦਰ੍ਹਵਾਂ' },
      { number: 14, value: 'ਚੌਦ੍ਹਵਾਂ' },
      { number: 13, value: 'ਤੇਰ੍ਹਵਾਂ' },
      { number: 12, value: 'ਬਾਰ੍ਹਵਾਂ' },
      { number: 11, value: 'ਗਿਆਰ੍ਹਵਾਂ' },
      { number: 10, value: 'ਦਸਵਾਂ' },
      { number: 9, value: 'ਨੌਂਵਾਂ' },
      { number: 8, value: 'ਅੱਠਵਾਂ' },
      { number: 7, value: 'ਸੱਤਵਾਂ' },
      { number: 6, value: 'ਛੇਵਾਂ' },
      { number: 5, value: 'ਪੰਜਵਾਂ' },
      { number: 0, value: 'ਸਿਫ਼ਰਵਾਂ' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'ਦਸਵਾਂ', plural: 'ਦਸਵੇਂ' },
      2: { singular: 'ਸੌਵਾਂ', plural: 'ਸੌਵੇਂ' },
      3: { singular: 'ਹਜ਼ਾਰਵਾਂ', plural: 'ਹਜ਼ਾਰਵੇਂ' },
      4: { singular: 'ਦਸ-ਹਜ਼ਾਰਵਾਂ', plural: 'ਦਸ-ਹਜ਼ਾਰਵੇਂ' },
      5: { singular: 'ਸੌ-ਹਜ਼ਾਰਵਾਂ', plural: 'ਸੌ-ਹਜ਼ਾਰਵੇਂ' },
      6: { singular: 'ਦਸ-ਲੱਖਵਾਂ', plural: 'ਦਸ-ਲੱਖਵੇਂ' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/pa-IN';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'pa-IN');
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
