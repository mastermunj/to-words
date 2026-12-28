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
      name: 'تومان',
      plural: '',
      singular: '',
      symbol: 'تومان',
      fractionalUnit: {
        name: '',
        singular: 'ریال',
        plural: 'تومان',
        symbol: '',
      },
    },
    texts: {
      and: 'و',
      minus: 'منفی',
      only: '',
      point: 'و',
    },
    numberWordsMapping: [
      { number: 1000000000000000, value: 'کوادریلیون' },
      // fa.wikipedia «تریلیون»: 10¹² (library had «تیلیارد», not a Persian word).
      { number: 1000000000000, value: 'تریلیون' },
      { number: 1000000000, value: 'میلیارد' },
      { number: 1000000, value: 'میلیون' },
      { number: 1000, value: 'هزار' },
      { number: 900, value: 'نهصد' },
      { number: 800, value: 'هشتصد' },
      { number: 700, value: 'هفتصد' },
      { number: 600, value: 'ششصد' },
      { number: 500, value: 'پانصد' },
      { number: 400, value: 'چهارصد' },
      { number: 300, value: 'سیصد' },
      { number: 200, value: 'دویست' },
      { number: 100, value: 'صد' },
      { number: 90, value: 'نود' },
      { number: 80, value: 'هشتاد' },
      { number: 70, value: 'هفتاد' },
      { number: 60, value: 'شصت' },
      { number: 50, value: 'پنجاه' },
      { number: 40, value: 'چهل' },
      { number: 30, value: 'سی' },
      { number: 20, value: 'بیست' },
      { number: 19, value: 'نوزده' },
      { number: 18, value: 'هجده' },
      { number: 17, value: 'هفده' },
      { number: 16, value: 'شانزده' },
      { number: 15, value: 'پانزده' },
      { number: 14, value: 'چهارده' },
      { number: 13, value: 'سیزده' },
      { number: 12, value: 'دوازده' },
      { number: 11, value: 'یازده' },
      { number: 10, value: 'ده' },
      { number: 9, value: 'نه' },
      { number: 8, value: 'هشت' },
      { number: 7, value: 'هفت' },
      { number: 6, value: 'شش' },
      { number: 5, value: 'پنج' },
      { number: 4, value: 'چهار' },
      { number: 3, value: 'سه' },
      { number: 2, value: 'دو' },
      { number: 1, value: 'یک' },
      { number: 0, value: 'صفر' },
    ],
    // Only the last word turns ordinal (بیست و یکم).
    ordinalComposition: 'last-token',
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'کوادریلیونم' },
      { number: 1000000000000, value: 'تریلیونم' },
      { number: 1000000000, value: 'میلیاردم' },
      { number: 1000000, value: 'میلیونم' },
      { number: 1000, value: 'هزارم' },
      { number: 900, value: 'نهصدم' },
      { number: 800, value: 'هشتصدم' },
      { number: 700, value: 'هفتصدم' },
      { number: 600, value: 'ششصدم' },
      { number: 500, value: 'پانصدم' },
      { number: 400, value: 'چهارصدم' },
      { number: 300, value: 'سیصدم' },
      { number: 200, value: 'دویستم' },
      { number: 100, value: 'صدم' },
      { number: 90, value: 'نودم' },
      { number: 80, value: 'هشتادم' },
      { number: 70, value: 'هفتادم' },
      { number: 60, value: 'شصتم' },
      { number: 50, value: 'پنجاهم' },
      { number: 40, value: 'چهلم' },
      { number: 30, value: 'سی‌ام' },
      { number: 20, value: 'بیستم' },
      { number: 19, value: 'نوزدهم' },
      { number: 18, value: 'هجدهم' },
      { number: 17, value: 'هفدهم' },
      { number: 16, value: 'شانزدهم' },
      { number: 15, value: 'پانزدهم' },
      { number: 14, value: 'چهاردهم' },
      { number: 13, value: 'سیزدهم' },
      { number: 12, value: 'دوازدهم' },
      { number: 11, value: 'یازدهم' },
      { number: 10, value: 'دهم' },
      { number: 9, value: 'نهم' },
      { number: 8, value: 'هشتم' },
      { number: 7, value: 'هفتم' },
      { number: 6, value: 'ششم' },
      { number: 5, value: 'پنجم' },
      { number: 4, value: 'چهارم' },
      { number: 3, value: 'سوم' },
      { number: 2, value: 'دوم' },
      // 1st alone is اول, in compounds the regular یکم (21st بیست و یکم).
      { number: 1, value: 'اول', compoundValue: 'یکم' },
      { number: 0, value: 'صفرم' },
    ],
    namedLessThan1000: true,
    splitWord: 'و',
    ignoreZeroInDecimals: true,
    decimalLengthWordMapping: {
      1: 'دهم',
      2: 'صدم',
      3: 'هزارم',
      4: 'ده‌هزارم',
      5: 'صد‌هزارم',
      6: 'میلیونیوم',
      7: 'ده‌میلیونیوم',
      8: 'صد‌میلیونیوم',
      9: 'میلیاردیوم',
    },
    fractionDenominatorMapping: {
      1: { singular: 'دهم', plural: 'دهم' },
      2: { singular: 'صدم', plural: 'صدم' },
      3: { singular: 'هزارم', plural: 'هزارم' },
      4: { singular: 'ده‌هزارم', plural: 'ده‌هزارم' },
      5: { singular: 'صدهزارم', plural: 'صدهزارم' },
      6: { singular: 'میلیونم', plural: 'میلیونم' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/fa-IR';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'fa-IR');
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
