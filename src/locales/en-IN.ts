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
      name: 'Rupee',
      plural: 'Rupees',
      singular: 'Rupee',
      symbol: '₹',
      fractionalUnit: {
        name: 'Paisa',
        plural: 'Paise',
        singular: 'Paisa',
        symbol: '',
      },
    },
    texts: {
      and: 'And',
      minus: 'Minus',
      only: 'Only',
      point: 'Point',
    },
    // Above a crore, official Indian usage composes crore-based amounts (Union Budget 2026-27:
    // «₹53.5 lakh crore», no arab/kharab). The range keeps its earlier ceiling, composing «Crore Crore» above.
    maximumSupportedValues: {
      cardinal: '9999999999999999999',
      ordinal: '9999999999999999999',
      currency: '9999999999999999999',
    },
    // hyphenate: true joins compound tens and units (Twenty-One, Ninety-Ninth).
    compoundHyphen: '-',
    numberWordsMapping: [
      { number: 10000000, value: 'Crore' },
      { number: 100000, value: 'Lakh' },
      { number: 1000, value: 'Thousand' },
      { number: 100, value: 'Hundred' },
      { number: 90, value: 'Ninety' },
      { number: 80, value: 'Eighty' },
      { number: 70, value: 'Seventy' },
      { number: 60, value: 'Sixty' },
      { number: 50, value: 'Fifty' },
      { number: 40, value: 'Forty' },
      { number: 30, value: 'Thirty' },
      { number: 20, value: 'Twenty' },
      { number: 19, value: 'Nineteen' },
      { number: 18, value: 'Eighteen' },
      { number: 17, value: 'Seventeen' },
      { number: 16, value: 'Sixteen' },
      { number: 15, value: 'Fifteen' },
      { number: 14, value: 'Fourteen' },
      { number: 13, value: 'Thirteen' },
      { number: 12, value: 'Twelve' },
      { number: 11, value: 'Eleven' },
      { number: 10, value: 'Ten' },
      { number: 9, value: 'Nine' },
      { number: 8, value: 'Eight' },
      { number: 7, value: 'Seven' },
      { number: 6, value: 'Six' },
      { number: 5, value: 'Five' },
      { number: 4, value: 'Four' },
      { number: 3, value: 'Three' },
      { number: 2, value: 'Two' },
      { number: 1, value: 'One' },
      { number: 0, value: 'Zero' },
    ],
    exactWordsMapping: [{ number: 100, value: 'One Hundred' }],
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'Quadrillionth' },
      { number: 1000000000000, value: 'Trillionth' },
      { number: 1000000000, value: 'Billionth' },
      { number: 1000000, value: 'Millionth' },
      // en.wiktionary «croreth», «lakhth» (South Asia).
      { number: 10000000, value: 'Croreth' },
      { number: 100000, value: 'Lakhth' },
      { number: 1000, value: 'Thousandth' },
      { number: 100, value: 'Hundredth' },
      { number: 90, value: 'Ninetieth' },
      { number: 80, value: 'Eightieth' },
      { number: 70, value: 'Seventieth' },
      { number: 60, value: 'Sixtieth' },
      { number: 50, value: 'Fiftieth' },
      { number: 40, value: 'Fortieth' },
      { number: 30, value: 'Thirtieth' },
      { number: 20, value: 'Twentieth' },
      { number: 19, value: 'Nineteenth' },
      { number: 18, value: 'Eighteenth' },
      { number: 17, value: 'Seventeenth' },
      { number: 16, value: 'Sixteenth' },
      { number: 15, value: 'Fifteenth' },
      { number: 14, value: 'Fourteenth' },
      { number: 13, value: 'Thirteenth' },
      { number: 12, value: 'Twelfth' },
      { number: 11, value: 'Eleventh' },
      { number: 10, value: 'Tenth' },
      { number: 9, value: 'Ninth' },
      { number: 8, value: 'Eighth' },
      { number: 7, value: 'Seventh' },
      { number: 6, value: 'Sixth' },
      { number: 5, value: 'Fifth' },
      { number: 4, value: 'Fourth' },
      { number: 3, value: 'Third' },
      { number: 2, value: 'Second' },
      { number: 1, value: 'First' },
      { number: 0, value: 'Zeroth' },
    ],
    ordinalExactWordsMapping: [{ number: 100, value: 'One Hundredth' }],
    fractionDenominatorMapping: {
      1: { singular: 'Tenth', plural: 'Tenths' },
      2: { singular: 'Hundredth', plural: 'Hundredths' },
      3: { singular: 'Thousandth', plural: 'Thousandths' },
      4: { singular: 'Ten-Thousandth', plural: 'Ten-Thousandths' },
      5: { singular: 'Hundred-Thousandth', plural: 'Hundred-Thousandths' },
      6: { singular: 'Millionth', plural: 'Millionths' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/en-IN';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'en-IN');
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
