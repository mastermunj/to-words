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
      name: 'Гривня',
      plural: 'Гривень',
      singular: 'Гривня',
      symbol: '₴',
      gender: 'feminine',
      pluralForms: { one: 'Гривня', few: 'Гривні', many: 'Гривень' },
      fractionalUnit: {
        name: 'Копійка',
        singular: 'Копійка',
        plural: 'Копійок',
        symbol: 'коп.',
        gender: 'feminine',
        pluralForms: { one: 'Копійка', few: 'Копійки', many: 'Копійок' },
      },
    },
    texts: {
      and: 'І',
      minus: 'Мінус',
      only: 'Тільки',
      point: 'Цілих',
    },
    numberWordsMapping: [
      { number: 1000000000000000000000n, value: 'Секстильйон' },
      { number: 1000000000000000000n, value: 'Квінтильйон' },
      { number: 1000000000000000, value: 'Квадрильйон' },
      { number: 1000000000000, value: 'Трильйон' },
      { number: 1000000000, value: 'Мільярд' },
      { number: 1000000, value: 'Мільйон' },
      { number: 1000, value: 'Тисяча', singularValue: 'Тисяча', gender: 'feminine' },
      { number: 900, value: "Дев'ятсот" },
      { number: 800, value: 'Вісімсот' },
      { number: 700, value: 'Сімсот' },
      { number: 600, value: 'Шістсот' },
      { number: 500, value: "П'ятсот" },
      { number: 400, value: 'Чотириста' },
      { number: 300, value: 'Триста' },
      { number: 200, value: 'Двісті' },
      { number: 100, value: 'Сто' },
      { number: 90, value: "Дев'яносто" },
      { number: 80, value: 'Вісімдесят' },
      { number: 70, value: 'Сімдесят' },
      { number: 60, value: 'Шістдесят' },
      { number: 50, value: "П'ятдесят" },
      { number: 40, value: 'Сорок' },
      { number: 30, value: 'Тридцять' },
      { number: 20, value: 'Двадцять' },
      { number: 19, value: "Дев'ятнадцять" },
      { number: 18, value: 'Вісімнадцять' },
      { number: 17, value: 'Сімнадцять' },
      { number: 16, value: 'Шістнадцять' },
      { number: 15, value: "П'ятнадцять" },
      { number: 14, value: 'Чотирнадцять' },
      { number: 13, value: 'Тринадцять' },
      { number: 12, value: 'Дванадцять' },
      { number: 11, value: 'Одинадцять' },
      { number: 10, value: 'Десять' },
      { number: 9, value: "Дев'ять" },
      { number: 8, value: 'Вісім' },
      { number: 7, value: 'Сім' },
      { number: 6, value: 'Шість' },
      { number: 5, value: "П'ять" },
      { number: 4, value: 'Чотири' },
      { number: 3, value: 'Три' },
      { number: 2, value: 'Два', feminineValue: 'Дві' },
      { number: 1, value: 'Один', feminineValue: 'Одна' },
      { number: 0, value: 'Нуль' },
    ],
    exactWordsMapping: [{ number: 100, value: 'Сто' }],
    pluralForms: {
      1000: {
        paucal: 'Тисячі',
        plural: 'Тисяч',
      },
      1000000: {
        paucal: 'Мільйони',
        plural: 'Мільйонів',
      },
      1000000000: {
        paucal: 'Мільярди',
        plural: 'Мільярдів',
      },
      1000000000000: {
        paucal: 'Трильйони',
        plural: 'Трильйонів',
      },
      1000000000000000: {
        paucal: 'Квадрильйони',
        plural: 'Квадрильйонів',
      },
      1000000000000000000: {
        paucal: 'Квінтильйони',
        plural: 'Квінтильйонів',
      },
      1000000000000000000000: {
        paucal: 'Секстильйони',
        plural: 'Секстильйонів',
      },
    },
    pluralRule: 'east-slavic',
    keepOneBeforeInnerScales: true,
    ordinalWordsMapping: [
      { number: 1000000000000000000000n, value: 'Секстильйонний' },
      { number: 1000000000000000000n, value: 'Квінтильйонний' },
      { number: 1000000000000000, value: 'Квадрильйонний' },
      { number: 1000000000000, value: 'Трильйонний' },
      { number: 1000000000, value: 'Мільярдний' },
      { number: 1000000, value: 'Мільйонний' },
      { number: 1000, value: 'Тисячний' },
      { number: 900, value: "Дев'ятисотий" },
      { number: 800, value: 'Восьмисотий' },
      { number: 700, value: 'Семисотий' },
      { number: 600, value: 'Шестисотий' },
      { number: 500, value: "П'ятисотий" },
      { number: 400, value: 'Чотирьохсотий' },
      { number: 300, value: 'Трьохсотий' },
      { number: 200, value: 'Двохсотий' },
      { number: 100, value: 'Сотий' },
      { number: 90, value: "Дев'яностий" },
      { number: 80, value: 'Вісімдесятий' },
      { number: 70, value: 'Сімдесятий' },
      { number: 60, value: 'Шістдесятий' },
      { number: 50, value: "П'ятдесятий" },
      { number: 40, value: 'Сороковий' },
      { number: 30, value: 'Тридцятий' },
      { number: 20, value: 'Двадцятий' },
      { number: 19, value: "Дев'ятнадцятий" },
      { number: 18, value: 'Вісімнадцятий' },
      { number: 17, value: 'Сімнадцятий' },
      { number: 16, value: 'Шістнадцятий' },
      { number: 15, value: "П'ятнадцятий" },
      { number: 14, value: 'Чотирнадцятий' },
      { number: 13, value: 'Тринадцятий' },
      { number: 12, value: 'Дванадцятий' },
      { number: 11, value: 'Одинадцятий' },
      { number: 10, value: 'Десятий' },
      { number: 9, value: "Дев'ятий" },
      { number: 8, value: 'Восьмий' },
      { number: 7, value: 'Сьомий' },
      { number: 6, value: 'Шостий' },
      { number: 5, value: "П'ятий" },
      { number: 4, value: 'Четвертий' },
      { number: 3, value: 'Третій' },
      { number: 2, value: 'Другий' },
      { number: 1, value: 'Перший' },
      { number: 0, value: 'Нульовий' },
    ],
    ordinalExactWordsMapping: [{ number: 100, value: 'Сотий' }],
    ordinalScaleStems: {
      900: "дев'ятисот",
      800: 'восьмисот',
      700: 'семисот',
      600: 'шестисот',
      500: "п'ятисот",
      400: 'чотирьохсот',
      300: 'трьохсот',
      200: 'двохсот',
      100: 'сто',
      90: "дев'яносто",
      80: 'вісімдесяти',
      70: 'сімдесяти',
      60: 'шістдесяти',
      50: "п'ятдесяти",
      40: 'сорока',
      30: 'тридцяти',
      20: 'двадцяти',
      19: "дев'ятнадцяти",
      18: 'вісімнадцяти',
      17: 'сімнадцяти',
      16: 'шістнадцяти',
      15: "п'ятнадцяти",
      14: 'чотирнадцяти',
      13: 'тринадцяти',
      12: 'дванадцяти',
      11: 'одинадцяти',
      10: 'десяти',
      9: "дев'яти",
      8: 'восьми',
      7: 'семи',
      6: 'шести',
      5: "п'яти",
      4: 'чотирьох',
      3: 'трьох',
      2: 'двох',
      1: 'одно',
    },
    // Український правопис 2019 §38: п'ятсоттридцятитисячний (530 000th).
    ordinalScaleStemsBeforeMore: {
      900: "дев'ятсот",
      800: 'вісімсот',
      700: 'сімсот',
      600: 'шістсот',
      500: "п'ятсот",
    },
    ignoreOneForWords: [
      'Сто',
      'Двісті',
      'Триста',
      'Чотириста',
      "П'ятсот",
      'Шістсот',
      'Сімсот',
      'Вісімсот',
      "Дев'ятсот",
      'Тисяча',
      'Мільйон',
      'Мільярд',
      'Трильйон',
      'Квадрильйон',
      'Квінтильйон',
      'Секстильйон',
    ],
    fractionDenominatorMapping: {
      1: { singular: 'Десята', plural: 'Десятих' },
      2: { singular: 'Сота', plural: 'Сотих' },
      3: { singular: 'Тисячна', plural: 'Тисячних' },
      4: { singular: 'Десятитисячна', plural: 'Десятитисячних' },
      5: { singular: 'Стотисячна', plural: 'Стотисячних' },
      6: { singular: 'Мільйонна', plural: 'Мільйонних' },
      7: { singular: 'Десятимільйонна', plural: 'Десятимільйонних' },
      8: { singular: 'Стомільйонна', plural: 'Стомільйонних' },
      9: { singular: 'Мільярдна', plural: 'Мільярдних' },
      10: { singular: 'Десятимільярдна', plural: 'Десятимільярдних' },
      11: { singular: 'Стомільярдна', plural: 'Стомільярдних' },
      12: { singular: 'Трильйонна', plural: 'Трильйонних' },
      13: { singular: 'Десятитрильйонна', plural: 'Десятитрильйонних' },
      14: { singular: 'Стотрильйонна', plural: 'Стотрильйонних' },
      15: { singular: 'Квадрильйонна', plural: 'Квадрильйонних' },
    },
    fractionSingularRule: 'slavic',
    fractionReading: {
      isDefault: true,
      wholeForms: { one: 'Ціла', other: 'Цілих' },
      gender: 'feminine',
      // The digit styles keep the agreement and drop the denominator.
      appliesToDigits: true,
    },
  };
}

/**
 * ToWords class pre-configured for this locale.
 * This is a lightweight version that only bundles this specific locale.
 *
 * @example
 * import { ToWords } from 'to-words/uk-UA';
 * const tw = new ToWords();
 * tw.convert(1234);
 */
export class ToWords extends ToWordsCore {
  constructor(options: ToWordsOptions = {}) {
    super(options);
    this.setLocale(Locale, 'uk-UA');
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
