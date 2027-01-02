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
      name: 'Rupiah',
      plural: 'Rupiah',
      singular: 'Rupiah',
      symbol: 'Rp',
      fractionalUnit: {
        name: 'Sen',
        plural: 'Sen',
        singular: 'Sen',
        symbol: '',
      },
    },
    texts: {
      and: 'Dan',
      minus: 'Minus',
      only: 'Saja',
      point: 'Koma',
    },
    // Sukayati, Pembelajaran Operasi Penjumlahan Pecahan di SD (0,25 → nol koma dua lima).
    defaultDecimalStyle: 'digit-by-digit',
    numberWordsMapping: [
      { number: 1000000000000000, value: 'Kuadriliun' },
      { number: 1000000000000, value: 'Triliun' },
      { number: 1000000000, value: 'Miliar' },
      { number: 1000000, value: 'Juta' },
      { number: 1000, value: 'Ribu', singularValue: 'Seribu' },
      { number: 100, value: 'Ratus', singularValue: 'Seratus' },
      { number: 90, value: 'Sembilan Puluh' },
      { number: 80, value: 'Delapan Puluh' },
      { number: 70, value: 'Tujuh Puluh' },
      { number: 60, value: 'Enam Puluh' },
      { number: 50, value: 'Lima Puluh' },
      { number: 40, value: 'Empat Puluh' },
      { number: 30, value: 'Tiga Puluh' },
      { number: 20, value: 'Dua Puluh' },
      { number: 19, value: 'Sembilan Belas' },
      { number: 18, value: 'Delapan Belas' },
      { number: 17, value: 'Tujuh Belas' },
      { number: 16, value: 'Enam Belas' },
      { number: 15, value: 'Lima Belas' },
      { number: 14, value: 'Empat Belas' },
      { number: 13, value: 'Tiga Belas' },
      { number: 12, value: 'Dua Belas' },
      { number: 11, value: 'Sebelas' },
      { number: 10, value: 'Sepuluh' },
      { number: 9, value: 'Sembilan' },
      { number: 8, value: 'Delapan' },
      { number: 7, value: 'Tujuh' },
      { number: 6, value: 'Enam' },
      { number: 5, value: 'Lima' },
      { number: 4, value: 'Empat' },
      { number: 3, value: 'Tiga' },
      { number: 2, value: 'Dua' },
      { number: 1, value: 'Satu' },
      { number: 0, value: 'Nol' },
    ],
    exactWordsMapping: [
      { number: 1000, value: 'Seribu' },
      { number: 100, value: 'Seratus' },
    ],
    ignoreOneForWords: ['Ribu', 'Ratus'],
    // CLDR id: «ke-» joins the whole number (kedua puluh satu, keseratus).
    ordinalPrefix: 'Ke',
    ordinalComposition: 'fused-prefix',
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'Kekuadriliun' },
      { number: 1000000000000, value: 'Ketriliun' },
      { number: 1000000000, value: 'Kemiliar' },
      { number: 1000000, value: 'Kejuta' },
      { number: 1000, value: 'Keribu' },
      { number: 100, value: 'Keratus' },
      { number: 90, value: 'Kesembilan Puluh' },
      { number: 80, value: 'Kedelapan Puluh' },
      { number: 70, value: 'Ketujuh Puluh' },
      { number: 60, value: 'Keenam Puluh' },
      { number: 50, value: 'Kelima Puluh' },
      { number: 40, value: 'Keempat Puluh' },
      { number: 30, value: 'Ketiga Puluh' },
      { number: 20, value: 'Kedua Puluh' },
      { number: 19, value: 'Kesembilan Belas' },
      { number: 18, value: 'Kedelapan Belas' },
      { number: 17, value: 'Ketujuh Belas' },
      { number: 16, value: 'Keenam Belas' },
      { number: 15, value: 'Kelima Belas' },
      { number: 14, value: 'Keempat Belas' },
      { number: 13, value: 'Ketiga Belas' },
      { number: 12, value: 'Kedua Belas' },
      { number: 11, value: 'Kesebelas' },
      { number: 10, value: 'Kesepuluh' },
      { number: 9, value: 'Kesembilan' },
      { number: 8, value: 'Kedelapan' },
      { number: 7, value: 'Ketujuh' },
      { number: 6, value: 'Keenam' },
      { number: 5, value: 'Kelima' },
      { number: 4, value: 'Keempat' },
      { number: 3, value: 'Ketiga' },
      { number: 2, value: 'Kedua' },
      // Standalone first is «pertama» (id.wikipedia 193,060 vs «kesatu» 159); compounds keep ke- (Kedua Puluh Satu).
      { number: 1, value: 'Pertama' },
      { number: 0, value: 'Kenol' },
    ],
    ordinalExactWordsMapping: [
      { number: 1000, value: 'Keseribu' },
      { number: 100, value: 'Keseratus' },
    ],
    fractionDenominatorMapping: {
      1: { singular: 'Persepuluh', plural: 'Persepuluh' },
      2: { singular: 'Perseratus', plural: 'Perseratus' },
      3: { singular: 'Perseribu', plural: 'Perseribu' },
      4: { singular: 'Persepuluh Ribu', plural: 'Persepuluh Ribu' },
      5: { singular: 'Perseratus Ribu', plural: 'Perseratus Ribu' },
      6: { singular: 'Persejuta', plural: 'Persejuta' },
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/id-ID';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'id-ID');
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
