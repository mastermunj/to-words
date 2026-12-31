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
      name: 'रुपया',
      plural: 'रुपये',
      singular: 'रुपया',
      symbol: '₹',
      fractionalUnit: {
        name: 'पैसा',
        singular: 'पैसा',
        plural: 'पैसे',
        symbol: '',
      },
    },
    texts: {
      and: 'और',
      minus: 'ऋण',
      only: '',
      point: 'दशांश',
    },
    // Above a crore, official Indian usage composes crore-based amounts (Union Budget 2026-27:
    // «₹53.5 lakh crore», no arab/kharab). The range keeps its earlier ceiling, composing «Crore Crore» above.
    maximumSupportedValues: {
      cardinal: '9999999999999999999',
      ordinal: '9999999999999999999',
      currency: '9999999999999999999',
    },
    numberWordsMapping: [
      { number: 10000000, value: 'करोड़' },
      { number: 100000, value: 'लाख' },
      { number: 1000, value: 'हज़ार' },
      { number: 100, value: 'सौ' },
      { number: 99, value: 'निन्यानवे' },
      { number: 98, value: 'अट्ठानवे' },
      { number: 97, value: 'सत्तानवे' },
      { number: 96, value: 'छियानवे' },
      { number: 95, value: 'पचानवे' },
      { number: 94, value: 'चौरानवे' },
      { number: 93, value: 'तिरानवे' },
      { number: 92, value: 'बानवे' },
      // Central Hindi Directorate §4.1 uses इक्यानवे (CLDR uses इक्यानबे).
      { number: 91, value: 'इक्यानवे' },
      { number: 90, value: 'नब्बे' },
      { number: 89, value: 'नवासी' },
      { number: 88, value: 'अठासी' },
      { number: 87, value: 'सतासी' },
      { number: 86, value: 'छियासी' },
      { number: 85, value: 'पचासी' },
      { number: 84, value: 'चौरासी' },
      { number: 83, value: 'तिरासी' },
      { number: 82, value: 'बयासी' },
      { number: 81, value: 'इक्यासी' },
      { number: 80, value: 'अस्सी' },
      { number: 79, value: 'उनासी' },
      { number: 78, value: 'अठहत्तर' },
      { number: 77, value: 'सतहत्तर' },
      { number: 76, value: 'छिहत्तर' },
      { number: 75, value: 'पचहत्तर' },
      { number: 74, value: 'चौहत्तर' },
      { number: 73, value: 'तिहत्तर' },
      { number: 72, value: 'बहत्तर' },
      { number: 71, value: 'इकहत्तर' },
      { number: 70, value: 'सत्तर' },
      { number: 69, value: 'उनहत्तर' },
      { number: 68, value: 'अड़सठ' },
      { number: 67, value: 'सड़सठ' },
      { number: 66, value: 'छियासठ' },
      { number: 65, value: 'पैंसठ' },
      { number: 64, value: 'चौंसठ' },
      { number: 63, value: 'तिरसठ' },
      { number: 62, value: 'बासठ' },
      { number: 61, value: 'इकसठ' },
      { number: 60, value: 'साठ' },
      { number: 59, value: 'उनसठ' },
      { number: 58, value: 'अट्ठावन' },
      { number: 57, value: 'सत्तावन' },
      { number: 56, value: 'छप्पन' },
      { number: 55, value: 'पचपन' },
      { number: 54, value: 'चौवन' },
      { number: 53, value: 'तिरेपन' },
      { number: 52, value: 'बावन' },
      { number: 51, value: 'इक्यावन' },
      { number: 50, value: 'पचास' },
      { number: 49, value: 'उनचास' },
      { number: 48, value: 'अड़तालीस' },
      { number: 47, value: 'सैंतालीस' },
      { number: 46, value: 'छियालीस' },
      { number: 45, value: 'पैंतालीस' },
      { number: 44, value: 'चौवालीस' },
      { number: 43, value: 'तैंतालीस' },
      { number: 42, value: 'बयालीस' },
      { number: 41, value: 'इकतालीस' },
      { number: 40, value: 'चालीस' },
      { number: 39, value: 'उनतालीस' },
      { number: 38, value: 'अड़तीस' },
      { number: 37, value: 'सैंतीस' },
      { number: 36, value: 'छत्तीस' },
      { number: 35, value: 'पैंतीस' },
      { number: 34, value: 'चौंतीस' },
      { number: 33, value: 'तैंतीस' },
      { number: 32, value: 'बत्तीस' },
      { number: 31, value: 'इकतीस' },
      { number: 30, value: 'तीस' },
      { number: 29, value: 'उनतीस' },
      { number: 28, value: 'अट्ठाईस' },
      { number: 27, value: 'सत्ताईस' },
      { number: 26, value: 'छब्बीस' },
      { number: 25, value: 'पच्चीस' },
      { number: 24, value: 'चौबीस' },
      { number: 23, value: 'तेईस' },
      { number: 22, value: 'बाईस' },
      { number: 21, value: 'इक्कीस' },
      { number: 20, value: 'बीस' },
      { number: 19, value: 'उन्नीस' },
      { number: 18, value: 'अठारह' },
      { number: 17, value: 'सत्रह' },
      { number: 16, value: 'सोलह' },
      { number: 15, value: 'पंद्रह' },
      { number: 14, value: 'चौदह' },
      { number: 13, value: 'तेरह' },
      { number: 12, value: 'बारह' },
      { number: 11, value: 'ग्यारह' },
      { number: 10, value: 'दस' },
      { number: 9, value: 'नौ' },
      { number: 8, value: 'आठ' },
      { number: 7, value: 'सात' },
      { number: 6, value: 'छह' },
      { number: 5, value: 'पाँच' },
      { number: 4, value: 'चार' },
      { number: 3, value: 'तीन' },
      { number: 2, value: 'दो' },
      { number: 1, value: 'एक' },
      { number: 0, value: 'शून्य' },
    ],
    // Central Hindi Directorate §4.2: पाँचवाँ, सातवाँ. The irregular forms stand alone
    // (पहला), while compounds take the regular suffix (एक सौ एकवाँ).
    ordinalSuffix: 'वाँ',
    ordinalExactWordsMapping: [
      { number: 6, value: 'छठा' },
      { number: 4, value: 'चौथा' },
      { number: 3, value: 'तीसरा' },
      { number: 2, value: 'दूसरा' },
      { number: 1, value: 'पहला' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'दशांश', plural: 'दशांश' },
      2: { singular: 'शतांश', plural: 'शतांश' },
      3: { singular: 'सहस्रांश', plural: 'सहस्रांश' },
      4: { singular: 'दश-सहस्रांश', plural: 'दश-सहस्रांश' },
      5: { singular: 'शत-सहस्रांश', plural: 'शत-सहस्रांश' },
      6: { singular: 'दशलक्षांश', plural: 'दशलक्षांश' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/hi-IN';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'hi-IN');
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
