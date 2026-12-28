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
      name: 'Euro',
      plural: 'Euro',
      singular: 'Euro',
      symbol: '€',
      fractionalUnit: {
        name: 'Centesimo',
        plural: 'Centesimi',
        singular: 'Centesimo',
        symbol: 'c',
      },
    },
    texts: {
      and: 'E',
      minus: 'Meno',
      only: '',
      point: 'Virgola',
    },
    numberWordsMapping: [
      { number: 1000000000000000, value: 'Biliardo' },
      { number: 1000000000000, value: 'Bilione' },
      { number: 1000000000, value: 'Miliardo' },
      { number: 1000000, value: 'Milione' },
      { number: 1000, value: 'Mila', singularValue: 'Mille' },
      { number: 100, value: 'Cento' },
      { number: 99, value: 'Novantanove' },
      { number: 98, value: 'Novantotto' },
      { number: 97, value: 'Novantasette' },
      { number: 96, value: 'Novantasei' },
      { number: 95, value: 'Novantacinque' },
      { number: 94, value: 'Novantaquattro' },
      { number: 93, value: 'Novantatré' },
      { number: 92, value: 'Novantadue' },
      { number: 91, value: ['Novantun', 'Novantuno'] },
      { number: 90, value: 'Novanta' },
      { number: 89, value: 'Ottantanove' },
      { number: 88, value: 'Ottantotto' },
      { number: 87, value: 'Ottantasette' },
      { number: 86, value: 'Ottantasei' },
      { number: 85, value: 'Ottantacinque' },
      { number: 84, value: 'Ottantaquattro' },
      { number: 83, value: 'Ottantatré' },
      { number: 82, value: 'Ottantadue' },
      { number: 81, value: ['Ottantun', 'Ottantuno'] },
      { number: 80, value: 'Ottanta' },
      { number: 79, value: 'Settantanove' },
      { number: 78, value: 'Settantotto' },
      { number: 77, value: 'Settantasette' },
      { number: 76, value: 'Settantasei' },
      { number: 75, value: 'Settantacinque' },
      { number: 74, value: 'Settantaquattro' },
      { number: 73, value: 'Settantatré' },
      { number: 72, value: 'Settantadue' },
      { number: 71, value: ['Settantun', 'Settantuno'] },
      { number: 70, value: 'Settanta' },
      { number: 69, value: 'Sessantanove' },
      { number: 68, value: 'Sessantotto' },
      { number: 67, value: 'Sessantasette' },
      { number: 66, value: 'Sessantasei' },
      { number: 65, value: 'Sessantacinque' },
      { number: 64, value: 'Sessantaquattro' },
      { number: 63, value: 'Sessantatré' },
      { number: 62, value: 'Sessantadue' },
      { number: 61, value: ['Sessantun', 'Sessantuno'] },
      { number: 60, value: 'Sessanta' },
      { number: 59, value: 'Cinquantanove' },
      { number: 58, value: 'Cinquantotto' },
      { number: 57, value: 'Cinquantasette' },
      { number: 56, value: 'Cinquantasei' },
      { number: 55, value: 'Cinquantacinque' },
      { number: 54, value: 'Cinquantaquattro' },
      { number: 53, value: 'Cinquantatré' },
      { number: 52, value: 'Cinquantadue' },
      { number: 51, value: ['Cinquantun', 'Cinquantuno'] },
      { number: 50, value: 'Cinquanta' },
      { number: 49, value: 'Quarantanove' },
      { number: 48, value: 'Quarantotto' },
      { number: 47, value: 'Quarantasette' },
      { number: 46, value: 'Quarantasei' },
      { number: 45, value: 'Quarantacinque' },
      { number: 44, value: 'Quarantaquattro' },
      { number: 43, value: 'Quarantatré' },
      { number: 42, value: 'Quarantadue' },
      { number: 41, value: ['Quarantun', 'Quarantuno'] },
      { number: 40, value: 'Quaranta' },
      { number: 39, value: 'Trentanove' },
      { number: 38, value: 'Trentotto' },
      { number: 37, value: 'Trentasette' },
      { number: 36, value: 'Trentasei' },
      { number: 35, value: 'Trentacinque' },
      { number: 34, value: 'Trentaquattro' },
      { number: 33, value: 'Trentatré' },
      { number: 32, value: 'Trentadue' },
      { number: 31, value: ['Trentun', 'Trentuno'] },
      { number: 30, value: 'Trenta' },
      { number: 29, value: 'Ventinove' },
      { number: 28, value: 'Ventotto' },
      { number: 27, value: 'Ventisette' },
      { number: 26, value: 'Ventisei' },
      { number: 25, value: 'Venticinque' },
      { number: 24, value: 'Ventiquattro' },
      { number: 23, value: 'Ventitré' },
      { number: 22, value: 'Ventidue' },
      { number: 21, value: ['Ventun', 'Ventuno'] },
      { number: 20, value: 'Venti' },
      { number: 19, value: 'Diciannove' },
      { number: 18, value: 'Diciotto' },
      { number: 17, value: 'Diciassette' },
      { number: 16, value: 'Sedici' },
      { number: 15, value: 'Quindici' },
      { number: 14, value: 'Quattordici' },
      { number: 13, value: 'Tredici' },
      { number: 12, value: 'Dodici' },
      { number: 11, value: 'Undici' },
      { number: 10, value: 'Dieci' },
      { number: 9, value: 'Nove' },
      { number: 8, value: 'Otto' },
      { number: 7, value: 'Sette' },
      { number: 6, value: 'Sei' },
      { number: 5, value: 'Cinque' },
      { number: 4, value: 'Quattro' },
      // tre is accented only at the end of a compound (wordJoining.finalAccent).
      { number: 3, value: 'Tre' },
      { number: 2, value: 'Due' },
      { number: 1, value: 'Uno' },
      { number: 0, value: 'Zero' },
    ],
    exactWordsMapping: [
      { number: 1000, value: 'Mille' },
      { number: 100, value: 'Cento' },
      { number: 1, value: ['Un', 'Uno'] },
    ],
    ignoreOneForWords: ['Cento', 'Mila'],
    // CLDR it: un milione, due milioni — the multiplier stays (the legacy dual form dropped it).
    pluralRule: 'one-other',
    pluralForms: {
      1000000: { other: 'Milioni' },
      1000000000: { other: 'Miliardi' },
      1000000000000: { other: 'Bilioni' },
      1000000000000000: { other: 'Biliardi' },
    },
    // CLDR it: numbers below a million are one word (centotré, quattromilatrecentoquarantanove,
    // ventunmila); milione and larger stay separate (un milione tremila). tre takes its accent
    // only at the end of a compound (centotré, milletré, but ventitremila, un milione tre), and
    // cento elides before o (centotto, centottanta).
    wordJoining: {
      compoundBelow: 1000000,
      finalAccent: { plain: 'tre', accented: 'tré' },
      elideBefore: { cento: 'o' },
      // useAnd's «e» splits the compound: mille e uno, mille e tre (a separate tre has no accent).
      separateAnd: true,
    },
    // Treccani «milione»: un milione di sterline, quattro milioni di abitanti; di joins a round
    // scale amount to the currency (no elision: un milione di euro).
    currencyScaleConnector: { word: 'Di', minScale: 1000000 },
    // CLDR it: ordinals above ten add -esimo to the whole compound; only the last word changes.
    ordinalComposition: 'last-token',
    ordinalGenderOnLastTokenOnly: true,
    ordinalGenderSuffixMapping: { masculine: 'o', feminine: 'a' },
    // Exact scale ordinals omit Un (Treccani: milionesimo). Multiples retain their multiplier.
    ordinalExactWordsMapping: [
      { number: 1000000000000000, value: 'Biliardesimo' },
      { number: 1000000000000, value: 'Bilionesimo' },
      { number: 1000000000, value: 'Miliardesimo' },
      { number: 1000000, value: 'Milionesimo' },
    ],
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'Biliardesimo' },
      { number: 1000000000000, value: 'Bilionesimo' },
      { number: 1000000000, value: 'Miliardesimo' },
      { number: 1000000, value: 'Milionesimo' },
      { number: 1000, value: 'Millesimo' },
      { number: 100, value: 'Centesimo' },
      { number: 99, value: 'Novantanovesimo' },
      { number: 98, value: 'Novantottesimo' },
      { number: 97, value: 'Novantasettesimo' },
      { number: 96, value: 'Novantaseiesimo' },
      { number: 95, value: 'Novantacinquesimo' },
      { number: 94, value: 'Novantaquattresimo' },
      { number: 93, value: 'Novantatreesimo' },
      { number: 92, value: 'Novantaduesimo' },
      { number: 91, value: 'Novantunesimo' },
      { number: 89, value: 'Ottantanovesimo' },
      { number: 88, value: 'Ottantottesimo' },
      { number: 87, value: 'Ottantasettesimo' },
      { number: 86, value: 'Ottantaseiesimo' },
      { number: 85, value: 'Ottantacinquesimo' },
      { number: 84, value: 'Ottantaquattresimo' },
      { number: 83, value: 'Ottantatreesimo' },
      { number: 82, value: 'Ottantaduesimo' },
      { number: 81, value: 'Ottantunesimo' },
      { number: 79, value: 'Settantanovesimo' },
      { number: 78, value: 'Settantottesimo' },
      { number: 77, value: 'Settantasettesimo' },
      { number: 76, value: 'Settantaseiesimo' },
      { number: 75, value: 'Settantacinquesimo' },
      { number: 74, value: 'Settantaquattresimo' },
      { number: 73, value: 'Settantatreesimo' },
      { number: 72, value: 'Settantaduesimo' },
      { number: 71, value: 'Settantunesimo' },
      { number: 69, value: 'Sessantanovesimo' },
      { number: 68, value: 'Sessantottesimo' },
      { number: 67, value: 'Sessantasettesimo' },
      { number: 66, value: 'Sessantaseiesimo' },
      { number: 65, value: 'Sessantacinquesimo' },
      { number: 64, value: 'Sessantaquattresimo' },
      { number: 63, value: 'Sessantatreesimo' },
      { number: 62, value: 'Sessantaduesimo' },
      { number: 61, value: 'Sessantunesimo' },
      { number: 59, value: 'Cinquantanovesimo' },
      { number: 58, value: 'Cinquantottesimo' },
      { number: 57, value: 'Cinquantasettesimo' },
      { number: 56, value: 'Cinquantaseiesimo' },
      { number: 55, value: 'Cinquantacinquesimo' },
      { number: 54, value: 'Cinquantaquattresimo' },
      { number: 53, value: 'Cinquantatreesimo' },
      { number: 52, value: 'Cinquantaduesimo' },
      { number: 51, value: 'Cinquantunesimo' },
      { number: 49, value: 'Quarantanovesimo' },
      { number: 48, value: 'Quarantottesimo' },
      { number: 47, value: 'Quarantasettesimo' },
      { number: 46, value: 'Quarantaseiesimo' },
      { number: 45, value: 'Quarantacinquesimo' },
      { number: 44, value: 'Quarantaquattresimo' },
      { number: 43, value: 'Quarantatreesimo' },
      { number: 42, value: 'Quarantaduesimo' },
      { number: 41, value: 'Quarantunesimo' },
      { number: 39, value: 'Trentanovesimo' },
      { number: 38, value: 'Trentottesimo' },
      { number: 37, value: 'Trentasettesimo' },
      { number: 36, value: 'Trentaseiesimo' },
      { number: 35, value: 'Trentacinquesimo' },
      { number: 34, value: 'Trentaquattresimo' },
      { number: 33, value: 'Trentatreesimo' },
      { number: 32, value: 'Trentaduesimo' },
      { number: 31, value: 'Trentunesimo' },
      { number: 29, value: 'Ventinovesimo' },
      { number: 28, value: 'Ventottesimo' },
      { number: 27, value: 'Ventisettesimo' },
      { number: 26, value: 'Ventiseiesimo' },
      { number: 25, value: 'Venticinquesimo' },
      { number: 24, value: 'Ventiquattresimo' },
      { number: 23, value: 'Ventitreesimo' },
      { number: 22, value: 'Ventiduesimo' },
      { number: 21, value: 'Ventunesimo' },
      { number: 90, value: 'Novantesimo' },
      { number: 80, value: 'Ottantesimo' },
      { number: 70, value: 'Settantesimo' },
      { number: 60, value: 'Sessantesimo' },
      { number: 50, value: 'Cinquantesimo' },
      { number: 40, value: 'Quarantesimo' },
      { number: 30, value: 'Trentesimo' },
      { number: 20, value: 'Ventesimo' },
      { number: 19, value: 'Diciannovesimo' },
      { number: 18, value: 'Diciottesimo' },
      { number: 17, value: 'Diciassettesimo' },
      { number: 16, value: 'Sedicesimo' },
      { number: 15, value: 'Quindicesimo' },
      { number: 14, value: 'Quattordicesimo' },
      { number: 13, value: 'Tredicesimo' },
      { number: 12, value: 'Dodicesimo' },
      { number: 11, value: 'Undicesimo' },
      { number: 10, value: 'Decimo' },
      { number: 9, value: 'Nono', compoundValue: 'Novesimo' },
      { number: 8, value: 'Ottavo', compoundValue: 'Ottesimo' },
      { number: 7, value: 'Settimo', compoundValue: 'Settesimo' },
      { number: 6, value: 'Sesto', compoundValue: 'Seiesimo' },
      { number: 5, value: 'Quinto', compoundValue: 'Cinquesimo' },
      { number: 4, value: 'Quarto', compoundValue: 'Quattresimo' },
      { number: 3, value: 'Terzo', compoundValue: 'Treesimo' },
      { number: 2, value: 'Secondo', compoundValue: 'Duesimo' },
      { number: 1, value: 'Primo', compoundValue: 'Unesimo' },
      { number: 0, value: 'Zero' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'Decimo', plural: 'Decimi' },
      2: { singular: 'Centesimo', plural: 'Centesimi' },
      3: { singular: 'Millesimo', plural: 'Millesimi' },
      4: { singular: 'Diecimillesimo', plural: 'Diecimillesimi' },
      5: { singular: 'Centomillesimo', plural: 'Centomillesimi' },
      6: { singular: 'Milionesimo', plural: 'Milionesimi' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/it-IT';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'it-IT');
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
