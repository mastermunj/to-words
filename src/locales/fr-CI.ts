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
      name: 'Franc CFA',
      plural: 'Francs CFA',
      singular: 'Franc CFA',
      symbol: 'XOF',
      numberSpecificForms: { 0: 'Zéro Franc CFA' },
      fractionalUnit: {
        numberSpecificForms: { 0: 'Zéro Centime' },
        name: 'Centime',
        singular: 'Centime',
        plural: 'Centimes',
        symbol: 'Cts',
      },
    },
    texts: {
      and: 'Et',
      minus: 'Moins',
      only: '',
      point: 'Virgule',
    },
    // casing natural/sentence keeps the acronym (francs CFA).
    naturalCaseWords: ['CFA'],
    numberWordsMapping: [
      { number: 1000000000000000000000000000n, value: 'Quadrilliard' },
      { number: 1000000000000000000000000n, value: 'Quadrillion' },
      { number: 1000000000000000000000n, value: 'Trilliard' },
      { number: 1000000000000000000n, value: 'Trillion' },
      { number: 1000000000000000, value: 'Billiard' },
      { number: 1000000000000, value: 'Billion' },
      { number: 1000000000, value: 'Milliard' },
      { number: 1000000, value: 'Million' },
      { number: 1000, value: 'Mille' },
      { number: 100, value: 'Cent' },
      { number: 99, value: 'Quatre-Vingt-Dix-Neuf' },
      { number: 98, value: 'Quatre-Vingt-Dix-Huit' },
      { number: 97, value: 'Quatre-Vingt-Dix-Sept' },
      { number: 96, value: 'Quatre-Vingt-Seize' },
      { number: 95, value: 'Quatre-Vingt-Quinze' },
      { number: 94, value: 'Quatre-Vingt-Quatorze' },
      { number: 93, value: 'Quatre-Vingt-Treize' },
      { number: 92, value: 'Quatre-Vingt-Douze' },
      { number: 91, value: 'Quatre-Vingt-Onze' },
      { number: 90, value: 'Quatre-Vingt-Dix' },
      { number: 89, value: 'Quatre-Vingt-Neuf' },
      { number: 88, value: 'Quatre-Vingt-Huit' },
      { number: 87, value: 'Quatre-Vingt-Sept' },
      { number: 86, value: 'Quatre-Vingt-Six' },
      { number: 85, value: 'Quatre-Vingt-Cinq' },
      { number: 84, value: 'Quatre-Vingt-Quatre' },
      { number: 83, value: 'Quatre-Vingt-Trois' },
      { number: 82, value: 'Quatre-Vingt-Deux' },
      { number: 81, value: 'Quatre-Vingt-Un' },
      { number: 80, value: ['Quatre-Vingt', 'Quatre-Vingts'] },
      { number: 79, value: 'Soixante-Dix-Neuf' },
      { number: 78, value: 'Soixante-Dix-Huit' },
      { number: 77, value: 'Soixante-Dix-Sept' },
      { number: 76, value: 'Soixante-Seize' },
      { number: 75, value: 'Soixante-Quinze' },
      { number: 74, value: 'Soixante-Quatorze' },
      { number: 73, value: 'Soixante-Treize' },
      { number: 72, value: 'Soixante-Douze' },
      { number: 71, value: 'Soixante Et Onze' },
      { number: 70, value: 'Soixante-Dix' },
      { number: 69, value: 'Soixante-Neuf' },
      { number: 68, value: 'Soixante-Huit' },
      { number: 67, value: 'Soixante-Sept' },
      { number: 66, value: 'Soixante-Six' },
      { number: 65, value: 'Soixante-Cinq' },
      { number: 64, value: 'Soixante-Quatre' },
      { number: 63, value: 'Soixante-Trois' },
      { number: 62, value: 'Soixante-Deux' },
      { number: 61, value: 'Soixante Et Un' },
      { number: 60, value: 'Soixante' },
      { number: 59, value: 'Cinquante-Neuf' },
      { number: 58, value: 'Cinquante-Huit' },
      { number: 57, value: 'Cinquante-Sept' },
      { number: 56, value: 'Cinquante-Six' },
      { number: 55, value: 'Cinquante-Cinq' },
      { number: 54, value: 'Cinquante-Quatre' },
      { number: 53, value: 'Cinquante-Trois' },
      { number: 52, value: 'Cinquante-Deux' },
      { number: 51, value: 'Cinquante Et Un' },
      { number: 50, value: 'Cinquante' },
      { number: 49, value: 'Quarante-Neuf' },
      { number: 48, value: 'Quarante-Huit' },
      { number: 47, value: 'Quarante-Sept' },
      { number: 46, value: 'Quarante-Six' },
      { number: 45, value: 'Quarante-Cinq' },
      { number: 44, value: 'Quarante-Quatre' },
      { number: 43, value: 'Quarante-Trois' },
      { number: 42, value: 'Quarante-Deux' },
      { number: 41, value: 'Quarante Et Un' },
      { number: 40, value: 'Quarante' },
      { number: 39, value: 'Trente-Neuf' },
      { number: 38, value: 'Trente-Huit' },
      { number: 37, value: 'Trente-Sept' },
      { number: 36, value: 'Trente-Six' },
      { number: 35, value: 'Trente-Cinq' },
      { number: 34, value: 'Trente-Quatre' },
      { number: 33, value: 'Trente-Trois' },
      { number: 32, value: 'Trente-Deux' },
      { number: 31, value: 'Trente Et Un' },
      { number: 30, value: 'Trente' },
      { number: 29, value: 'Vingt-Neuf' },
      { number: 28, value: 'Vingt-Huit' },
      { number: 27, value: 'Vingt-Sept' },
      { number: 26, value: 'Vingt-Six' },
      { number: 25, value: 'Vingt-Cinq' },
      { number: 24, value: 'Vingt-Quatre' },
      { number: 23, value: 'Vingt-Trois' },
      { number: 22, value: 'Vingt-Deux' },
      { number: 21, value: 'Vingt Et Un' },
      { number: 20, value: 'Vingt' },
      { number: 19, value: 'Dix-Neuf' },
      { number: 18, value: 'Dix-Huit' },
      { number: 17, value: 'Dix-Sept' },
      { number: 16, value: 'Seize' },
      { number: 15, value: 'Quinze' },
      { number: 14, value: 'Quatorze' },
      { number: 13, value: 'Treize' },
      { number: 12, value: 'Douze' },
      { number: 11, value: 'Onze' },
      { number: 10, value: 'Dix' },
      { number: 9, value: 'Neuf' },
      { number: 8, value: 'Huit' },
      { number: 7, value: 'Sept' },
      { number: 6, value: 'Six' },
      { number: 5, value: 'Cinq' },
      { number: 4, value: 'Quatre' },
      { number: 3, value: 'Trois' },
      { number: 2, value: 'Deux' },
      { number: 1, value: 'Un' },
      { number: 0, value: 'Zéro' },
    ],
    ignoreOneForWords: ['Cent', 'Mille'],
    pluralMark: 's',
    pluralWords: ['Billiard', 'Billion', 'Milliard', 'Million'],
    pluralWordsOnlyWhenTrailing: ['Cent'],
    useTrailingForCurrency: true,
    // fr.wiktionary «million»: un million d’euros; de joins a round scale amount to the currency.
    currencyScaleConnector: { word: 'De', minScale: 1000000, elidedWord: "D'" },
    // Only the last word turns ordinal (vingt-quatre → vingt-quatrième).
    ordinalComposition: 'last-token',
    // fr.wiktionary «cent»: cent/vingt take -s when multiplied and ending the numeral; million and
    // milliard are nouns (deux cents millions), mille is not (deux cent mille).
    trailingBeforeScales: [1000000, 1000000000, 1000000000000, 1000000000000000],
    ordinalWordsMapping: [
      { number: 10n ** 27n, value: 'Quadrilliardième' },
      { number: 10n ** 24n, value: 'Quadrillionième' },
      { number: 10n ** 21n, value: 'Trilliardième' },
      { number: 10n ** 18n, value: 'Trillionième' },
      { number: 1000000000000000, value: 'Billiardième' },
      { number: 1000000000000, value: 'Billionième' },
      { number: 1000000000, value: 'Milliardième' },
      { number: 1000000, value: 'Millionième' },
      { number: 1000, value: 'Millième' },
      { number: 100, value: 'Centième' },
      { number: 90, value: 'Quatre-Vingt-Dixième' },
      { number: 80, value: 'Quatre-Vingtième' },
      { number: 70, value: 'Soixante-Dixième' },
      { number: 60, value: 'Soixantième' },
      { number: 50, value: 'Cinquantième' },
      { number: 40, value: 'Quarantième' },
      { number: 30, value: 'Trentième' },
      { number: 20, value: 'Vingtième' },
      { number: 19, value: 'Dix-Neuvième' },
      { number: 18, value: 'Dix-Huitième' },
      { number: 17, value: 'Dix-Septième' },
      { number: 16, value: 'Seizième' },
      { number: 15, value: 'Quinzième' },
      { number: 14, value: 'Quatorzième' },
      { number: 13, value: 'Treizième' },
      { number: 12, value: 'Douzième' },
      { number: 11, value: 'Onzième' },
      { number: 10, value: 'Dixième' },
      { number: 9, value: 'Neuvième' },
      { number: 8, value: 'Huitième' },
      { number: 7, value: 'Septième' },
      { number: 6, value: 'Sixième' },
      { number: 5, value: 'Cinquième' },
      { number: 4, value: 'Quatrième' },
      { number: 3, value: 'Troisième' },
      { number: 2, value: 'Deuxième' },
      // en.wiktionary «unième»: ordinal of un used in compounds (vingt et unième, cent unième).
      { number: 1, value: 'Premier', feminineValue: 'Première', compoundValue: 'Unième' },
      { number: 0, value: 'Zéroième' },
    ],
    // TLFi «millionième»: «qui occupe le rang marqué par le nombre d'un million», so no Un before it.
    ordinalExactWordsMapping: [
      { number: 10n ** 27n, value: 'Quadrilliardième' },
      { number: 10n ** 24n, value: 'Quadrillionième' },
      { number: 10n ** 21n, value: 'Trilliardième' },
      { number: 10n ** 18n, value: 'Trillionième' },
      { number: 1000000000000000, value: 'Billiardième' },
      { number: 1000000000000, value: 'Billionième' },
      { number: 1000000000, value: 'Milliardième' },
      { number: 1000000, value: 'Millionième' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'Dixième', plural: 'Dixièmes' },
      2: { singular: 'Centième', plural: 'Centièmes' },
      3: { singular: 'Millième', plural: 'Millièmes' },
      4: { singular: 'Dix-Millième', plural: 'Dix-Millièmes' },
      5: { singular: 'Cent-Millième', plural: 'Cent-Millièmes' },
      6: { singular: 'Millionième', plural: 'Millionièmes' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/fr-CI';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'fr-CI');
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
