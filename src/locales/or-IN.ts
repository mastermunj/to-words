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
      name: 'ଟଙ୍କା',
      plural: 'ଟଙ୍କା',
      singular: 'ଟଙ୍କା',
      symbol: '₹',
      fractionalUnit: {
        name: 'ପଇସା',
        singular: 'ପଇସା',
        plural: 'ପଇସା',
        symbol: '',
      },
    },
    texts: {
      and: 'ଏବଂ',
      minus: 'ଋଣ',
      only: '',
      point: 'ଦଶମିକ',
    },
    // Above a crore, official Indian usage composes crore-based amounts (Union Budget 2026-27:
    // «₹53.5 lakh crore», no arab/kharab). The range keeps its earlier ceiling, composing «Crore Crore» above.
    maximumSupportedValues: {
      cardinal: '9999999999999999999',
      ordinal: '9999999999999999999',
      currency: '9999999999999999999',
    },
    numberWordsMapping: [
      { number: 10000000, value: 'କୋଟି' },
      { number: 100000, value: 'ଲକ୍ଷ' },
      { number: 1000, value: 'ହଜାର' },
      { number: 100, value: 'ଶହ' },
      { number: 99, value: 'ଅନେଶତ' },
      { number: 98, value: 'ଅଠାନବେ' },
      { number: 97, value: 'ସତାନବେ' },
      { number: 96, value: 'ଛୟାନବେ' },
      { number: 95, value: 'ପଞ୍ଚାନବେ' },
      { number: 94, value: 'ଚଉରାନବେ' },
      { number: 93, value: 'ତେୟାନବେ' },
      { number: 92, value: 'ବୟାନବେ' },
      { number: 91, value: 'ଏକାନବେ' },
      { number: 90, value: 'ନବେ' },
      { number: 89, value: 'ଅଣାନବେ' },
      { number: 88, value: 'ଅଠାଅଶୀ' },
      { number: 87, value: 'ସତାଅଶୀ' },
      { number: 86, value: 'ଛୟାଅଶୀ' },
      { number: 85, value: 'ପଞ୍ଚାଅଶୀ' },
      { number: 84, value: 'ଚଉରାଅଶୀ' },
      { number: 83, value: 'ତେୟାଅଶୀ' },
      { number: 82, value: 'ବୟାଅଶୀ' },
      { number: 81, value: 'ଏକାଅଶୀ' },
      { number: 80, value: 'ଅଶୀ' },
      { number: 79, value: 'ଅଣାଅଶୀ' },
      { number: 78, value: 'ଅଠସ୍ତରି' },
      { number: 77, value: 'ସତସ୍ତରି' },
      { number: 76, value: 'ଛଅସ୍ତରି' },
      { number: 75, value: 'ପଞ୍ଚସ୍ତରି' },
      { number: 74, value: 'ଚଉସ୍ତରି' },
      { number: 73, value: 'ତେସ୍ତରି' },
      { number: 72, value: 'ବାସ୍ତରି' },
      { number: 71, value: 'ଏକସ୍ତରି' },
      { number: 70, value: 'ସତୁରି' },
      { number: 69, value: 'ଅଣସ୍ତରି' },
      { number: 68, value: 'ଅଠଷଠି' },
      { number: 67, value: 'ସତଷଠି' },
      { number: 66, value: 'ଛଅଷଠି' },
      { number: 65, value: 'ପଞ୍ଚଷଠି' },
      { number: 64, value: 'ଚଉଷଠି' },
      { number: 63, value: 'ତେଷଠି' },
      { number: 62, value: 'ବାଷଠି' },
      { number: 61, value: 'ଏକଷଠି' },
      { number: 60, value: 'ଷାଠିଏ' },
      { number: 59, value: 'ଅଣଷଠି' },
      { number: 58, value: 'ଅଠାବନ' },
      { number: 57, value: 'ସତାବନ' },
      { number: 56, value: 'ଛପନ' },
      { number: 55, value: 'ପଞ୍ଚାବନ' },
      { number: 54, value: 'ଚଉବନ' },
      { number: 53, value: 'ତେପନ' },
      { number: 52, value: 'ବାଉନ' },
      { number: 51, value: 'ଏକାବନ' },
      { number: 50, value: 'ପଚାଶ' },
      { number: 49, value: 'ଅଣଚାଶ' },
      { number: 48, value: 'ଅଠଚାଳିଶି' },
      { number: 47, value: 'ସତଚାଳିଶି' },
      { number: 46, value: 'ଛୟାଳିଶି' },
      { number: 45, value: 'ପଞ୍ଚଚାଳିଶି' },
      { number: 44, value: 'ଚଉରାଳିଶି' },
      { number: 43, value: 'ତେୟାଳିଶି' },
      { number: 42, value: 'ବୟାଳିଶି' },
      { number: 41, value: 'ଏକଚାଳିଶି' },
      { number: 40, value: 'ଚାଳିଶ' },
      { number: 39, value: 'ଅଣଚାଳିଶି' },
      { number: 38, value: 'ଅଠତିରିଶି' },
      { number: 37, value: 'ସଇଁତିରିଶି' },
      { number: 36, value: 'ଛତିଶି' },
      { number: 35, value: 'ପଞ୍ଚତିରିଶି' },
      { number: 34, value: 'ଚଉତିରିଶି' },
      { number: 33, value: 'ତେତିଶି' },
      { number: 32, value: 'ବତିଶି' },
      { number: 31, value: 'ଏକତିରିଶି' },
      { number: 30, value: 'ତିରିଶ' },
      { number: 29, value: 'ଅଣତିରିଶି' },
      { number: 28, value: 'ଅଠେଇଶି' },
      { number: 27, value: 'ସତେଇଶି' },
      { number: 26, value: 'ଛବିଶି' },
      { number: 25, value: 'ପଚିଶି' },
      { number: 24, value: 'ଚବିଶି' },
      { number: 23, value: 'ତେଇଶି' },
      { number: 22, value: 'ବାଇଶି' },
      { number: 21, value: 'ଏକୋଇଶି' },
      { number: 20, value: 'କୋଡ଼ିଏ' },
      { number: 19, value: 'ଉଣେଇଶି' },
      { number: 18, value: 'ଅଠର' },
      { number: 17, value: 'ସତର' },
      { number: 16, value: 'ଷୋହଳ' },
      { number: 15, value: 'ପନ୍ଦର' },
      { number: 14, value: 'ଚଉଦ' },
      { number: 13, value: 'ତେର' },
      { number: 12, value: 'ବାର' },
      { number: 11, value: 'ଏଗାର' },
      { number: 10, value: 'ଦଶ' },
      { number: 9, value: 'ନଅ' },
      { number: 8, value: 'ଆଠ' },
      { number: 7, value: 'ସାତ' },
      { number: 6, value: 'ଛଅ' },
      { number: 5, value: 'ପାଞ୍ଚ' },
      { number: 4, value: 'ଚାରି' },
      { number: 3, value: 'ତିନି' },
      { number: 2, value: 'ଦୁଇ' },
      { number: 1, value: 'ଏକ' },
      { number: 0, value: 'ଶୂନ' },
    ],
    // An exact group of 100 is ଶହେ. Keep ଶହ in ଏକ ଶହ ଏକ (101) and ଦୁଇ ଶହ (200).
    exactWordsMapping: [{ number: 100, value: 'ଶହେ' }],
    // Only standalone 1–10 use irregular forms. Compounds take ତମ (101st → ଏକ ଶହ ଏକତମ).
    ordinalSuffix: 'ତମ',
    ordinalExactWordsMapping: [
      { number: 10, value: 'ଦଶମ' },
      { number: 9, value: 'ନବମ' },
      { number: 8, value: 'ଅଷ୍ଟମ' },
      { number: 7, value: 'ସପ୍ତମ' },
      { number: 6, value: 'ଷଷ୍ଠ' },
      { number: 5, value: 'ପଞ୍ଚମ' },
      { number: 4, value: 'ଚତୁର୍ଥ' },
      { number: 3, value: 'ତୃତୀୟ' },
      { number: 2, value: 'ଦ୍ୱିତୀୟ' },
      { number: 1, value: 'ପ୍ରଥମ' },
    ],
    ordinalWordsMapping: [
      { number: 10000000, value: 'କୋଟିତମ' },
      { number: 100000, value: 'ଲକ୍ଷତମ' },
      { number: 1000, value: 'ସହସ୍ରତମ' },
      { number: 100, value: 'ଶତତମ' },
      { number: 99, value: 'ଅନେଶତତମ' },
      { number: 98, value: 'ଅଠାନବେତମ' },
      { number: 97, value: 'ସତାନବେତମ' },
      { number: 96, value: 'ଛୟାନବେତମ' },
      { number: 95, value: 'ପଞ୍ଚାନବେତମ' },
      { number: 94, value: 'ଚଉରାନବେତମ' },
      { number: 93, value: 'ତେୟାନବେତମ' },
      { number: 92, value: 'ବୟାନବେତମ' },
      { number: 91, value: 'ଏକାନବେତମ' },
      { number: 90, value: 'ନବେତମ' },
      { number: 89, value: 'ଅଣାନବେତମ' },
      { number: 88, value: 'ଅଠାଅଶୀତମ' },
      { number: 87, value: 'ସତାଅଶୀତମ' },
      { number: 86, value: 'ଛୟାଅଶୀତମ' },
      { number: 85, value: 'ପଞ୍ଚାଅଶୀତମ' },
      { number: 84, value: 'ଚଉରାଅଶୀତମ' },
      { number: 83, value: 'ତେୟାଅଶୀତମ' },
      { number: 82, value: 'ବୟାଅଶୀତମ' },
      { number: 81, value: 'ଏକାଅଶୀତମ' },
      { number: 80, value: 'ଅଶୀତମ' },
      { number: 79, value: 'ଅଣାଅଶୀତମ' },
      { number: 78, value: 'ଅଠସ୍ତରିତମ' },
      { number: 77, value: 'ସତସ୍ତରିତମ' },
      { number: 76, value: 'ଛଅସ୍ତରିତମ' },
      { number: 75, value: 'ପଞ୍ଚସ୍ତରିତମ' },
      { number: 74, value: 'ଚଉସ୍ତରିତମ' },
      { number: 73, value: 'ତେସ୍ତରିତମ' },
      { number: 72, value: 'ବାସ୍ତରିତମ' },
      { number: 71, value: 'ଏକସ୍ତରିତମ' },
      { number: 70, value: 'ସତୁରିତମ' },
      { number: 69, value: 'ଅଣସ୍ତରିତମ' },
      { number: 68, value: 'ଅଠଷଠିତମ' },
      { number: 67, value: 'ସତଷଠିତମ' },
      { number: 66, value: 'ଛଅଷଠିତମ' },
      { number: 65, value: 'ପଞ୍ଚଷଠିତମ' },
      { number: 64, value: 'ଚଉଷଠିତମ' },
      { number: 63, value: 'ତେଷଠିତମ' },
      { number: 62, value: 'ବାଷଠିତମ' },
      { number: 61, value: 'ଏକଷଠିତମ' },
      { number: 60, value: 'ଷାଠିଏତମ' },
      { number: 59, value: 'ଅଣଷଠିତମ' },
      { number: 58, value: 'ଅଠାବନତମ' },
      { number: 57, value: 'ସତାବନତମ' },
      { number: 56, value: 'ଛପନତମ' },
      { number: 55, value: 'ପଞ୍ଚାବନତମ' },
      { number: 54, value: 'ଚଉବନତମ' },
      { number: 53, value: 'ତେପନତମ' },
      { number: 52, value: 'ବାଉନତମ' },
      { number: 51, value: 'ଏକାବନତମ' },
      { number: 50, value: 'ପଚାଶତମ' },
      { number: 49, value: 'ଅଣଚାଶତମ' },
      { number: 48, value: 'ଅଠଚାଳିଶିତମ' },
      { number: 47, value: 'ସତଚାଳିଶିତମ' },
      { number: 46, value: 'ଛୟାଳିଶିତମ' },
      { number: 45, value: 'ପଞ୍ଚଚାଳିଶିତମ' },
      { number: 44, value: 'ଚଉରାଳିଶିତମ' },
      { number: 43, value: 'ତେୟାଳିଶିତମ' },
      { number: 42, value: 'ବୟାଳିଶିତମ' },
      { number: 41, value: 'ଏକଚାଳିଶିତମ' },
      { number: 40, value: 'ଚାଳିଶତମ' },
      { number: 39, value: 'ଅଣଚାଳିଶିତମ' },
      { number: 38, value: 'ଅଠତିରିଶିତମ' },
      { number: 37, value: 'ସଇଁତିରିଶିତମ' },
      { number: 36, value: 'ଛତିଶିତମ' },
      { number: 35, value: 'ପଞ୍ଚତିରିଶିତମ' },
      { number: 34, value: 'ଚଉତିରିଶିତମ' },
      { number: 33, value: 'ତେତିଶିତମ' },
      { number: 32, value: 'ବତିଶିତମ' },
      { number: 31, value: 'ଏକତିରିଶିତମ' },
      { number: 30, value: 'ତିରିଶତମ' },
      { number: 29, value: 'ଅଣତିରିଶିତମ' },
      { number: 28, value: 'ଅଠେଇଶିତମ' },
      { number: 27, value: 'ସତେଇଶିତମ' },
      { number: 26, value: 'ଛବିଶିତମ' },
      { number: 25, value: 'ପଚିଶିତମ' },
      { number: 24, value: 'ଚବିଶିତମ' },
      { number: 23, value: 'ତେଇଶିତମ' },
      { number: 22, value: 'ବାଇଶିତମ' },
      { number: 21, value: 'ଏକୋଇଶିତମ' },
      { number: 20, value: 'କୋଡ଼ିଏତମ' },
      { number: 19, value: 'ଉଣେଇଶିତମ' },
      { number: 18, value: 'ଅଠରତମ' },
      { number: 17, value: 'ସତରତମ' },
      { number: 16, value: 'ଷୋହଳତମ' },
      { number: 15, value: 'ପନ୍ଦରତମ' },
      { number: 14, value: 'ଚଉଦତମ' },
      { number: 13, value: 'ତେରତମ' },
      { number: 12, value: 'ବାରତମ' },
      { number: 11, value: 'ଏଗାରତମ' },
      { number: 0, value: 'ଶୂନତମ' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'ଦଶାଂଶ', plural: 'ଦଶାଂଶ' },
      2: { singular: 'ଶତାଂଶ', plural: 'ଶତାଂଶ' },
      3: { singular: 'ସହସ୍ରାଂଶ', plural: 'ସହସ୍ରାଂଶ' },
      4: { singular: 'ଦଶ-ସହସ୍ରାଂଶ', plural: 'ଦଶ-ସହସ୍ରାଂଶ' },
      5: { singular: 'ଶତ-ସହସ୍ରାଂଶ', plural: 'ଶତ-ସହସ୍ରାଂଶ' },
      6: { singular: 'ଦଶ-ଲକ୍ଷାଂଶ', plural: 'ଦଶ-ଲକ୍ଷାଂଶ' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/or-IN';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'or-IN');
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
