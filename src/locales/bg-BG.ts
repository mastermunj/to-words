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
    // Bulgaria adopted the euro on 2026-01-01 (ECB, BNB); the lev stopped being legal tender on 2026-02-01.
    // «евро» is an invariable neuter noun, so the numeral takes its default (neuter) form: едно евро, две евро.
    // BNB names the subunit «евроцент»; after a numeral it takes the count form «евроцента» (5 евроцента).
    currency: {
      name: 'Евро',
      plural: 'Евро',
      singular: 'Евро',
      symbol: '€',
      pluralForms: { one: 'Евро', other: 'Евро' },
      fractionalUnit: {
        name: 'Евроцент',
        singular: 'Евроцент',
        plural: 'Евроцента',
        symbol: 'ct',
        gender: 'masculine',
        pluralForms: { one: 'Евроцент', other: 'Евроцента' },
      },
    },
    texts: {
      and: 'И',
      minus: 'Минус',
      only: 'Само',
      point: 'Цяло',
    },
    numberWordsMapping: [
      { number: 1000000000000000, value: 'Квадрилион', gender: 'masculine' },
      { number: 1000000000000, value: 'Трилион', gender: 'masculine' },
      { number: 1000000000, value: 'Милиард', gender: 'masculine' },
      { number: 1000000, value: 'Милион', gender: 'masculine' },
      { number: 1000, value: 'Хиляда', singularValue: 'Хиляда', gender: 'feminine' },
      { number: 900, value: 'Деветстотин' },
      { number: 800, value: 'Осемстотин' },
      { number: 700, value: 'Седемстотин' },
      { number: 600, value: 'Шестстотин' },
      { number: 500, value: 'Петстотин' },
      { number: 400, value: 'Четиристотин' },
      { number: 300, value: 'Триста' },
      { number: 200, value: 'Двеста' },
      { number: 100, value: 'Сто' },
      { number: 90, value: 'Деветдесет' },
      { number: 80, value: 'Осемдесет' },
      { number: 70, value: 'Седемдесет' },
      { number: 60, value: 'Шестдесет' },
      { number: 50, value: 'Петдесет' },
      { number: 40, value: 'Четиридесет' },
      { number: 30, value: 'Тридесет' },
      { number: 20, value: 'Двадесет' },
      { number: 19, value: 'Деветнадесет' },
      { number: 18, value: 'Осемнадесет' },
      { number: 17, value: 'Седемнадесет' },
      { number: 16, value: 'Шестнадесет' },
      { number: 15, value: 'Петнадесет' },
      { number: 14, value: 'Четиринадесет' },
      { number: 13, value: 'Тринадесет' },
      { number: 12, value: 'Дванадесет' },
      { number: 11, value: 'Единадесет' },
      { number: 10, value: 'Десет' },
      { number: 9, value: 'Девет' },
      { number: 8, value: 'Осем' },
      { number: 7, value: 'Седем' },
      { number: 6, value: 'Шест' },
      { number: 5, value: 'Пет' },
      { number: 4, value: 'Четири' },
      { number: 3, value: 'Три' },
      { number: 2, value: 'Две', masculineValue: 'Два' },
      { number: 1, value: 'Едно', feminineValue: 'Една', masculineValue: 'Един' },
      { number: 0, value: 'Нула' },
    ],
    exactWordsMapping: [{ number: 100, value: 'Сто' }],
    pluralForms: {
      1000: {
        paucal: 'Хиляди',
        plural: 'Хиляди',
      },
      1000000: {
        paucal: 'Милиона',
        plural: 'Милиона',
      },
      1000000000: {
        paucal: 'Милиарда',
        plural: 'Милиарда',
      },
      1000000000000: {
        paucal: 'Трилиона',
        plural: 'Трилиона',
      },
      1000000000000000: {
        paucal: 'Квадрилиона',
        plural: 'Квадрилиона',
      },
    },
    pluralRule: 'one-other',
    // «и» before the last component (bg.wikipedia: сто и едно, сто и двадесет, сто двадесет и едно, хиляда и едно).
    andBeforeLastComponent: true,
    ignoreOneForWords: [
      'Сто',
      'Двеста',
      'Триста',
      'Четиристотин',
      'Петстотин',
      'Шестстотин',
      'Седемстотин',
      'Осемстотин',
      'Деветстотин',
      'Хиляда',
      'Милион',
      'Милиард',
      'Трилион',
      'Квадрилион',
    ],
    ordinalWordsMapping: [
      { number: 1000000000000000, value: 'Квадрилионен' },
      { number: 1000000000000, value: 'Трилионен' },
      { number: 1000000000, value: 'Милиарден' },
      { number: 1000000, value: 'Милионен' },
      { number: 1000, value: 'Хиляден' },
      { number: 900, value: 'Деветстотен' },
      { number: 800, value: 'Осемстотен' },
      { number: 700, value: 'Седемстотен' },
      { number: 600, value: 'Шестстотен' },
      { number: 500, value: 'Петстотен' },
      { number: 400, value: 'Четиристотен' },
      { number: 300, value: 'Тристотен' },
      { number: 200, value: 'Двестотен' },
      { number: 100, value: 'Стотен' },
      { number: 90, value: 'Деветдесети' },
      { number: 80, value: 'Осемдесети' },
      { number: 70, value: 'Седемдесети' },
      { number: 60, value: 'Шестдесети' },
      { number: 50, value: 'Петдесети' },
      { number: 40, value: 'Четиридесети' },
      { number: 30, value: 'Тридесети' },
      { number: 20, value: 'Двадесети' },
      { number: 19, value: 'Деветнадесети' },
      { number: 18, value: 'Осемнадесети' },
      { number: 17, value: 'Седемнадесети' },
      { number: 16, value: 'Шестнадесети' },
      { number: 15, value: 'Петнадесети' },
      { number: 14, value: 'Четиринадесети' },
      { number: 13, value: 'Тринадесети' },
      { number: 12, value: 'Дванадесети' },
      { number: 11, value: 'Единадесети' },
      { number: 10, value: 'Десети' },
      { number: 9, value: 'Девети' },
      { number: 8, value: 'Осми' },
      { number: 7, value: 'Седми' },
      { number: 6, value: 'Шести' },
      { number: 5, value: 'Пети' },
      { number: 4, value: 'Четвърти' },
      { number: 3, value: 'Трети' },
      { number: 2, value: 'Втори' },
      { number: 1, value: 'Първи' },
      { number: 0, value: 'Нулев' },
    ],
    ordinalExactWordsMapping: [{ number: 100, value: 'Стотен' }],
    fractionDenominatorMapping: {
      1: { singular: 'Десета', plural: 'Десети' },
      2: { singular: 'Стотна', plural: 'Стотни' },
      3: { singular: 'Хилядна', plural: 'Хилядни' },
      4: { singular: 'Десетхилядна', plural: 'Десетхилядни' },
      5: { singular: 'Стохилядна', plural: 'Стохилядни' },
      6: { singular: 'Милионна', plural: 'Милионни' },
    },
    // en.wiktionary «цяло»: пет цяло и две десети (5.2); the digit reading «Едно Цяло Пет» is ungrammatical.
    fractionReading: {
      isDefault: true,
      wholeForms: { one: 'Цяло И', other: 'Цяло И' },
      gender: 'feminine',
      wholeUsesDefaultGender: true,
    },
    // A round scale ordinal fuses a single-word multiplier (двухиляден, десетхиляден, стохиляден).
    ordinalScaleStems: {
      2: 'дву',
      3: 'три',
      4: 'четири',
      5: 'пет',
      6: 'шест',
      7: 'седем',
      8: 'осем',
      9: 'девет',
      10: 'десет',
      100: 'сто',
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/bg-BG';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'bg-BG');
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
