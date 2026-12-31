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
      name: 'টাকা',
      plural: 'টাকা',
      singular: 'টাকা',
      symbol: '₹',
      fractionalUnit: {
        name: 'পয়সা',
        singular: 'পয়সা',
        plural: 'পয়সা',
        symbol: '',
      },
    },
    texts: {
      and: 'এবং',
      minus: 'ঋণ',
      only: '',
      point: 'দশমিক',
    },
    // Above a crore, official Indian usage composes crore-based amounts (Union Budget 2026-27:
    // «₹53.5 lakh crore», no arab/kharab). The range keeps its earlier ceiling, composing «Crore Crore» above.
    maximumSupportedValues: {
      cardinal: '9999999999999999999',
      ordinal: '9999999999999999999',
      currency: '9999999999999999999',
    },
    numberWordsMapping: [
      { number: 10000000, value: 'কোটি' },
      { number: 100000, value: 'লাখ' },
      { number: 1000, value: 'হাজার' },
      { number: 100, value: 'শত' },
      { number: 99, value: 'নিরানব্বই' },
      { number: 98, value: 'আটানব্বই' },
      { number: 97, value: 'সাতানব্বই' },
      { number: 96, value: 'ছিয়ানব্বই' },
      { number: 95, value: 'পঁচানব্বই' },
      { number: 94, value: 'চুরানব্বই' },
      { number: 93, value: 'তিরানব্বই' },
      { number: 92, value: 'বিরানব্বই' },
      { number: 91, value: 'একানব্বই' },
      { number: 90, value: 'নব্বই' },
      { number: 89, value: 'উননব্বই' },
      { number: 88, value: 'আটাশি' },
      { number: 87, value: 'সাতাশি' },
      { number: 86, value: 'ছিয়াশি' },
      { number: 85, value: 'পঁচাশি' },
      { number: 84, value: 'চুরাশি' },
      { number: 83, value: 'তিরাশি' },
      { number: 82, value: 'বিরাশি' },
      { number: 81, value: 'একাশি' },
      { number: 80, value: 'আশি' },
      { number: 79, value: 'উনআশি' },
      { number: 78, value: 'আটাত্তর' },
      { number: 77, value: 'সাতাত্তর' },
      { number: 76, value: 'ছিয়াত্তর' },
      { number: 75, value: 'পঁচাত্তর' },
      { number: 74, value: 'চুয়াত্তর' },
      { number: 73, value: 'তিয়াত্তর' },
      { number: 72, value: 'বাহাত্তর' },
      { number: 71, value: 'একাত্তর' },
      { number: 70, value: 'সত্তর' },
      { number: 69, value: 'উনসত্তর' },
      { number: 68, value: 'আটষট্টি' },
      { number: 67, value: 'সাতষট্টি' },
      { number: 66, value: 'ছেষট্টি' },
      { number: 65, value: 'পঁয়ষট্টি' },
      { number: 64, value: 'চৌষট্টি' },
      { number: 63, value: 'তেষট্টি' },
      { number: 62, value: 'বাষট্টি' },
      { number: 61, value: 'একষট্টি' },
      { number: 60, value: 'ষাট' },
      { number: 59, value: 'উনষাট' },
      { number: 58, value: 'আটান্ন' },
      { number: 57, value: 'সাতান্ন' },
      { number: 56, value: 'ছাপ্পান্ন' },
      { number: 55, value: 'পঞ্চান্ন' },
      { number: 54, value: 'চুয়ান্ন' },
      { number: 53, value: 'তিপ্পান্ন' },
      { number: 52, value: 'বায়ান্ন' },
      { number: 51, value: 'একান্ন' },
      { number: 50, value: 'পঞ্চাশ' },
      { number: 49, value: 'উনপঞ্চাশ' },
      { number: 48, value: 'আটচল্লিশ' },
      { number: 47, value: 'সাতচল্লিশ' },
      { number: 46, value: 'ছেচল্লিশ' },
      { number: 45, value: 'পঁয়তাল্লিশ' },
      { number: 44, value: 'চুয়াল্লিশ' },
      { number: 43, value: 'তেতাল্লিশ' },
      { number: 42, value: 'বিয়াল্লিশ' },
      { number: 41, value: 'একচল্লিশ' },
      { number: 40, value: 'চল্লিশ' },
      { number: 39, value: 'উনচল্লিশ' },
      { number: 38, value: 'আটত্রিশ' },
      { number: 37, value: 'সাঁইত্রিশ' },
      { number: 36, value: 'ছত্রিশ' },
      { number: 35, value: 'পঁয়ত্রিশ' },
      { number: 34, value: 'চৌত্রিশ' },
      { number: 33, value: 'তেত্রিশ' },
      { number: 32, value: 'বত্রিশ' },
      { number: 31, value: 'একত্রিশ' },
      { number: 30, value: 'ত্রিশ' },
      { number: 29, value: 'উনত্রিশ' },
      { number: 28, value: 'আঠাশ' },
      { number: 27, value: 'সাতাশ' },
      { number: 26, value: 'ছাব্বিশ' },
      { number: 25, value: 'পঁচিশ' },
      { number: 24, value: 'চব্বিশ' },
      { number: 23, value: 'তেইশ' },
      { number: 22, value: 'বাইশ' },
      { number: 21, value: 'একুশ' },
      { number: 20, value: 'বিশ' },
      { number: 19, value: 'উনিশ' },
      { number: 18, value: 'আঠারো' },
      { number: 17, value: 'সতেরো' },
      { number: 16, value: 'ষোলো' },
      { number: 15, value: 'পনেরো' },
      { number: 14, value: 'চৌদ্দ' },
      { number: 13, value: 'তেরো' },
      { number: 12, value: 'বারো' },
      { number: 11, value: 'এগারো' },
      { number: 10, value: 'দশ' },
      { number: 9, value: 'নয়' },
      { number: 8, value: 'আট' },
      { number: 7, value: 'সাত' },
      { number: 6, value: 'ছয়' },
      { number: 5, value: 'পাঁচ' },
      { number: 4, value: 'চার' },
      { number: 3, value: 'তিন' },
      { number: 2, value: 'দুই' },
      { number: 1, value: 'এক' },
      { number: 0, value: 'শূন্য' },
    ],
    // en.wiktionary bn: 100 is said with its «one» (একশ); formal written style keeps শত.
    exactWordsMapping: [{ number: 100, value: 'এক শত' }],
    // Only standalone 1–10 use irregular forms. Compounds take তম (প্রথম → এক শত একতম).
    ordinalSuffix: 'তম',
    ordinalExactWordsMapping: [
      { number: 10, value: 'দশম' },
      { number: 9, value: 'নবম' },
      { number: 8, value: 'অষ্টম' },
      { number: 7, value: 'সপ্তম' },
      { number: 6, value: 'ষষ্ঠ' },
      { number: 5, value: 'পঞ্চম' },
      { number: 4, value: 'চতুর্থ' },
      { number: 3, value: 'তৃতীয়' },
      { number: 2, value: 'দ্বিতীয়' },
      { number: 1, value: 'প্রথম' },
    ],
    ordinalWordsMapping: [
      { number: 10000000, value: 'কোটিতম' },
      { number: 100000, value: 'লক্ষতম' },
      { number: 1000, value: 'সহস্রতম' },
      { number: 100, value: 'শততম' },
      { number: 99, value: 'নিরানব্বইতম' },
      { number: 98, value: 'আটানব্বইতম' },
      { number: 97, value: 'সাতানব্বইতম' },
      { number: 96, value: 'ছিয়ানব্বইতম' },
      { number: 95, value: 'পঁচানব্বইতম' },
      { number: 94, value: 'চুরানব্বইতম' },
      { number: 93, value: 'তিরানব্বইতম' },
      { number: 92, value: 'বিরানব্বইতম' },
      { number: 91, value: 'একানব্বইতম' },
      { number: 90, value: 'নব্বইতম' },
      { number: 89, value: 'উননব্বইতম' },
      { number: 88, value: 'আটাশিতম' },
      { number: 87, value: 'সাতাশিতম' },
      { number: 86, value: 'ছিয়াশিতম' },
      { number: 85, value: 'পঁচাশিতম' },
      { number: 84, value: 'চুরাশিতম' },
      { number: 83, value: 'তিরাশিতম' },
      { number: 82, value: 'বিরাশিতম' },
      { number: 81, value: 'একাশিতম' },
      { number: 80, value: 'আশিতম' },
      { number: 79, value: 'উনআশিতম' },
      { number: 78, value: 'আটাত্তরতম' },
      { number: 77, value: 'সাতাত্তরতম' },
      { number: 76, value: 'ছিয়াত্তরতম' },
      { number: 75, value: 'পঁচাত্তরতম' },
      { number: 74, value: 'চুয়াত্তরতম' },
      { number: 73, value: 'তিয়াত্তরতম' },
      { number: 72, value: 'বাহাত্তরতম' },
      { number: 71, value: 'একাত্তরতম' },
      { number: 70, value: 'সত্তরতম' },
      { number: 69, value: 'উনসত্তরতম' },
      { number: 68, value: 'আটষট্টিতম' },
      { number: 67, value: 'সাতষট্টিতম' },
      { number: 66, value: 'ছেষট্টিতম' },
      { number: 65, value: 'পঁয়ষট্টিতম' },
      { number: 64, value: 'চৌষট্টিতম' },
      { number: 63, value: 'তেষট্টিতম' },
      { number: 62, value: 'বাষট্টিতম' },
      { number: 61, value: 'একষট্টিতম' },
      { number: 60, value: 'ষাটতম' },
      { number: 59, value: 'উনষাটতম' },
      { number: 58, value: 'আটান্নতম' },
      { number: 57, value: 'সাতান্নতম' },
      { number: 56, value: 'ছাপ্পান্নতম' },
      { number: 55, value: 'পঞ্চান্নতম' },
      { number: 54, value: 'চুয়ান্নতম' },
      { number: 53, value: 'তিপ্পান্নতম' },
      { number: 52, value: 'বাহান্নতম' },
      { number: 51, value: 'একান্নতম' },
      { number: 50, value: 'পঞ্চাশতম' },
      { number: 49, value: 'উনপঞ্চাশতম' },
      { number: 48, value: 'আটচল্লিশতম' },
      { number: 47, value: 'সাতচল্লিশতম' },
      { number: 46, value: 'ছেচল্লিশতম' },
      { number: 45, value: 'পঁয়তাল্লিশতম' },
      { number: 44, value: 'চুয়াল্লিশতম' },
      { number: 43, value: 'তেতাল্লিশতম' },
      { number: 42, value: 'বিয়াল্লিশতম' },
      { number: 41, value: 'একচল্লিশতম' },
      { number: 40, value: 'চল্লিশতম' },
      { number: 39, value: 'উনচল্লিশতম' },
      { number: 38, value: 'আটত্রিশতম' },
      { number: 37, value: 'সাঁইত্রিশতম' },
      { number: 36, value: 'ছত্রিশতম' },
      { number: 35, value: 'পঁয়ত্রিশতম' },
      { number: 34, value: 'চৌত্রিশতম' },
      { number: 33, value: 'তেত্রিশতম' },
      { number: 32, value: 'বত্রিশতম' },
      { number: 31, value: 'একত্রিশতম' },
      { number: 30, value: 'ত্রিশতম' },
      { number: 29, value: 'উনত্রিশতম' },
      { number: 28, value: 'আটাশতম' },
      { number: 27, value: 'সাতাশতম' },
      { number: 26, value: 'ছাব্বিশতম' },
      { number: 25, value: 'পঁচিশতম' },
      { number: 24, value: 'চব্বিশতম' },
      { number: 23, value: 'তেইশতম' },
      { number: 22, value: 'বাইশতম' },
      { number: 21, value: 'একুশতম' },
      { number: 20, value: 'বিশতম' },
      { number: 19, value: 'উনিশতম' },
      { number: 18, value: 'আঠারোতম' },
      { number: 17, value: 'সতেরোতম' },
      { number: 16, value: 'ষোলোতম' },
      { number: 15, value: 'পনেরোতম' },
      { number: 14, value: 'চৌদ্দতম' },
      { number: 13, value: 'তেরোতম' },
      { number: 12, value: 'বারোতম' },
      { number: 11, value: 'এগারোতম' },
      { number: 0, value: 'শূন্যতম' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'দশমাংশ', plural: 'দশমাংশ' },
      2: { singular: 'শতাংশ', plural: 'শতাংশ' },
      3: { singular: 'সহস্রাংশ', plural: 'সহস্রাংশ' },
      4: { singular: 'দশ-সহস্রাংশ', plural: 'দশ-সহস্রাংশ' },
      5: { singular: 'শত-সহস্রাংশ', plural: 'শত-সহস্রাংশ' },
      6: { singular: 'দশলক্ষাংশ', plural: 'দশলক্ষাংশ' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/bn-IN';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'bn-IN');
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
