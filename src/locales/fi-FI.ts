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
      plural: 'Euroa',
      singular: 'Euro',
      symbol: '€',
      fractionalUnit: {
        name: 'Sentti',
        singular: 'Sentti',
        plural: 'Senttiä',
        symbol: 'c',
      },
    },
    texts: {
      and: 'Ja',
      minus: 'Miinus',
      only: '',
      point: 'Pilkku',
    },
    numberWordsMapping: [
      { number: 1000000000000000, value: 'Biljardi' },
      { number: 1000000000000, value: 'Biljoona' },
      { number: 1000000000, value: 'Miljardi' },
      { number: 1000000, value: 'Miljoona' },
      { number: 1000, value: 'Tuhat' },
      { number: 900, value: 'Yhdeksänsataa' },
      { number: 800, value: 'Kahdeksansataa' },
      { number: 700, value: 'Seitsemänsataa' },
      { number: 600, value: 'Kuusisataa' },
      { number: 500, value: 'Viisisataa' },
      { number: 400, value: 'Neljäsataa' },
      { number: 300, value: 'Kolmesataa' },
      { number: 200, value: 'Kaksisataa' },
      { number: 100, value: 'Sata' },
      { number: 90, value: 'Yhdeksänkymmentä' },
      { number: 80, value: 'Kahdeksankymmentä' },
      { number: 70, value: 'Seitsemänkymmentä' },
      { number: 60, value: 'Kuusikymmentä' },
      { number: 50, value: 'Viisikymmentä' },
      { number: 40, value: 'Neljäkymmentä' },
      { number: 30, value: 'Kolmekymmentä' },
      { number: 20, value: 'Kaksikymmentä' },
      { number: 19, value: 'Yhdeksäntoista' },
      { number: 18, value: 'Kahdeksantoista' },
      { number: 17, value: 'Seitsemäntoista' },
      { number: 16, value: 'Kuusitoista' },
      { number: 15, value: 'Viisitoista' },
      { number: 14, value: 'Neljätoista' },
      { number: 13, value: 'Kolmetoista' },
      { number: 12, value: 'Kaksitoista' },
      { number: 11, value: 'Yksitoista' },
      { number: 10, value: 'Kymmenen' },
      { number: 9, value: 'Yhdeksän' },
      { number: 8, value: 'Kahdeksan' },
      { number: 7, value: 'Seitsemän' },
      { number: 6, value: 'Kuusi' },
      { number: 5, value: 'Viisi' },
      { number: 4, value: 'Neljä' },
      { number: 3, value: 'Kolme' },
      { number: 2, value: 'Kaksi' },
      { number: 1, value: 'Yksi' },
      { number: 0, value: 'Nolla' },
    ],
    exactWordsMapping: [
      { number: 100, value: 'Sata' },
      { number: 200, value: 'Kaksisataa' },
      { number: 300, value: 'Kolmesataa' },
      { number: 400, value: 'Neljäsataa' },
      { number: 500, value: 'Viisisataa' },
      { number: 600, value: 'Kuusisataa' },
      { number: 700, value: 'Seitsemänsataa' },
      { number: 800, value: 'Kahdeksansataa' },
      { number: 900, value: 'Yhdeksänsataa' },
    ],
    // CLDR fi: after 2+ the scale words take the partitive (kaksi tuhatta, kaksi miljoonaa).
    pluralRule: 'one-other',
    pluralForms: {
      1000: { other: 'Tuhatta' },
      1000000: { other: 'Miljoonaa' },
      1000000000: { other: 'Miljardia' },
      1000000000000: { other: 'Biljoonaa' },
      1000000000000000: { other: 'Biljardia' },
    },
    // Kielitoimiston ohjepankki «Numeroiden ryhmittely»: the part below a thousand is one word and so
    // are the thousands, with a space between them (neljätoistatuhatta kuusisataa); miljoona and
    // larger stay separate (kolme miljoonaa).
    wordJoining: { compoundBelow: 1000000, separateAfter: [1000], separateAnd: true },
    // CLDR fi: every part of an ordinal is ordinal, multipliers included (kahdes tuhannes).
    ordinalComposition: 'every-component',
    ordinalMultipliers: true,
    ignoreOneForWords: [
      'Sata',
      'Kaksisataa',
      'Kolmesataa',
      'Neljäsataa',
      'Viisisataa',
      'Kuusisataa',
      'Seitsemänsataa',
      'Kahdeksansataa',
      'Yhdeksänsataa',
      'Tuhat',
    ],
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'Biljardis' },
      { number: 1000000000000, value: 'Biljoonas' },
      { number: 1000000000, value: 'Miljardis' },
      { number: 1000000, value: 'Miljoonas' },
      { number: 1000, value: 'Tuhannes' },
      { number: 900, value: 'Yhdeksässadas' },
      { number: 800, value: 'Kahdeksassadas' },
      { number: 700, value: 'Seitsemässadas' },
      { number: 600, value: 'Kuudessadas' },
      { number: 500, value: 'Viidessadas' },
      { number: 400, value: 'Neljässadas' },
      { number: 300, value: 'Kolmassadas' },
      { number: 200, value: 'Kahdessadas' },
      { number: 100, value: 'Sadas' },
      { number: 90, value: 'Yhdeksäskymmenes' },
      { number: 80, value: 'Kahdeksaskymmenes' },
      { number: 70, value: 'Seitsemäskymmenes' },
      { number: 60, value: 'Kuudeskymmenes' },
      { number: 50, value: 'Viideskymmenes' },
      { number: 40, value: 'Neljäskymmenes' },
      { number: 30, value: 'Kolmaskymmenes' },
      { number: 20, value: 'Kahdeskymmenes' },
      { number: 19, value: 'Yhdeksästoista' },
      { number: 18, value: 'Kahdeksastoista' },
      { number: 17, value: 'Seitsemästoista' },
      { number: 16, value: 'Kuudestoista' },
      { number: 15, value: 'Viidestoista' },
      { number: 14, value: 'Neljästoista' },
      { number: 13, value: 'Kolmastoista' },
      { number: 12, value: 'Kahdestoista' },
      { number: 11, value: 'Yhdestoista' },
      { number: 10, value: 'Kymmenes' },
      { number: 9, value: 'Yhdeksäs' },
      { number: 8, value: 'Kahdeksas' },
      { number: 7, value: 'Seitsemäs' },
      { number: 6, value: 'Kuudes' },
      { number: 5, value: 'Viides' },
      { number: 4, value: 'Neljäs' },
      { number: 3, value: 'Kolmas' },
      // As a multiplier 2 is kahdes (kahdes tuhannes; CLDR fi).
      { number: 2, value: 'Toinen', compoundValue: 'Kahdes' },
      { number: 1, value: 'Ensimmäinen' },
      { number: 0, value: 'Nollas' },
    ],
    ordinalExactWordsMapping: [{ number: 100, value: 'Sadas' }],
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/fi-FI';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'fi-FI');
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
