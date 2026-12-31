import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import mlIn from '../src/locales/ml-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/ml-IN.js';

const localeCode = 'ml-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(mlIn);
  });

  describe('Test Locale ToWords', () => {
    test('ToWords from locale file works correctly', () => {
      const tw = new LocaleToWords();
      expect(tw.convert(1)).toBeDefined();
      expect(typeof tw.convert(123)).toBe('string');
    });
  });

  const wrongLocaleCode = localeCode + '-wrong';
  test(`Wrong Locale: ${wrongLocaleCode}`, () => {
    expect(() => new ToWords({ localeCode: wrongLocaleCode as never }).convert(1)).toThrow(/Unknown Locale/);
  });
});

const testIntegers: [number, string][] = [
  [0, 'പൂജ്യം'],
  [137, 'നൂറ്റി മുപ്പത്തി ഏഴ്'],
  [700, 'എഴുനൂറ്'],
  [4680, 'നാലായിരത്തി അറുനൂറ്റി എൺപത്'],
  [63892, 'അറുപത്തി മൂന്ന് ആയിരത്തി എണ്ണൂറ്റി തൊണ്ണൂറ്റി രണ്ട്'],
  [792581, 'ഏഴ് ലക്ഷത്തി തൊണ്ണൂറ്റി രണ്ട് ആയിരത്തി അഞ്ഞൂറ്റി എൺപത്തി ഒന്ന്'],
  [2741034, 'ഇരുപത്തി ഏഴ് ലക്ഷത്തി നാൽപത്തി ഒന്ന് ആയിരത്തി മുപ്പത്തി നാല്'],
  [86429753, 'എട്ട് കോടി അറുപത്തി നാല് ലക്ഷത്തി ഇരുപത്തി ഒൻപത് ആയിരത്തി എഴുനൂറ്റി അമ്പത്തി മൂന്ന്'],
  [975310864, 'തൊണ്ണൂറ്റി ഏഴ് കോടി അമ്പത്തി മൂന്ന് ലക്ഷത്തി പതിനായിരത്തി എണ്ണൂറ്റി അറുപത്തി നാല്'],
];

describe('Test Integers with options = {}', () => {
  test.each(testIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Negative Integers with options = {}', () => {
  const testNegativeIntegers = cloneDeep(testIntegers);
  testNegativeIntegers.map((row, i) => {
    if (i === 0) {
      return;
    }
    row[0] = -row[0];
    row[1] = `മൈനസ് ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} രൂപ`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} രൂപ`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = '';
      return;
    }
    row[1] = `${row[1]} രൂപ`;
  });

  test.each(testIntegersWithCurrencyAndIgnoreZeroCurrency)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreZeroCurrency: true,
      }),
    ).toBe(expected);
  });
});

const testFloats: [number, string][] = [
  [0.0, 'പൂജ്യം'],
  [0.04, 'പൂജ്യം പോയിന്റ് പൂജ്യം നാല്'],
  [0.0468, 'പൂജ്യം പോയിന്റ് പൂജ്യം നാല് ആറ് എട്ട്'],
  [0.4, 'പൂജ്യം പോയിന്റ് നാല്'],
  [0.63, 'പൂജ്യം പോയിന്റ് അറുപത്തി മൂന്ന്'],
  [0.973, 'പൂജ്യം പോയിന്റ് തൊള്ളായിരത്തി എഴുപത്തി മൂന്ന്'],
  [0.999, 'പൂജ്യം പോയിന്റ് തൊള്ളായിരത്തി തൊണ്ണൂറ്റി ഒൻപത്'],
  [37.06, 'മുപ്പത്തി ഏഴ് പോയിന്റ് പൂജ്യം ആറ്'],
  [37.068, 'മുപ്പത്തി ഏഴ് പോയിന്റ് പൂജ്യം ആറ് എട്ട്'],
  [37.68, 'മുപ്പത്തി ഏഴ് പോയിന്റ് അറുപത്തി എട്ട്'],
  [37.683, 'മുപ്പത്തി ഏഴ് പോയിന്റ് അറുനൂറ്റി എൺപത്തി മൂന്ന്'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `നൂറ്റി ഇരുപത്തി മൂന്ന് രൂപ`],
    ['123', `നൂറ്റി ഇരുപത്തി മൂന്ന് രൂപ`],
    ['123.0', `നൂറ്റി ഇരുപത്തി മൂന്ന് രൂപ പൂജ്യം പൈസ`],
    ['123.00', `നൂറ്റി ഇരുപത്തി മൂന്ന് രൂപ പൂജ്യം പൈസ`],
    ['0.00', `പൂജ്യം രൂപ പൂജ്യം പൈസ`],
    ['-123.00', `മൈനസ് നൂറ്റി ഇരുപത്തി മൂന്ന് രൂപ പൂജ്യം പൈസ`],
    ['37.68', `മുപ്പത്തി ഏഴ് രൂപ അറുപത്തി എട്ട് പൈസ`],
  ];

  test.concurrent.each(testIncludeZeroFractional)('convert %s => %s', (input, expected) => {
    expect(
      toWords.convert(input, {
        currency: true,
        includeZeroFractional: true,
      }),
    ).toBe(expected);
  });
});

describe('Test Floats with options = {}', () => {
  test.each(testFloats)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testFloatsWithCurrency: [number, string, string][] = [
  // Input, rounded amount, truncated amount
  [0.0, 'പൂജ്യം രൂപ', 'പൂജ്യം രൂപ'],
  [0.04, 'പൂജ്യം രൂപ നാല് പൈസ', 'പൂജ്യം രൂപ'],
  [0.0468, 'പൂജ്യം രൂപ അഞ്ച് പൈസ', 'പൂജ്യം രൂപ'],
  [0.4, 'പൂജ്യം രൂപ നാൽപത് പൈസ', 'പൂജ്യം രൂപ'],
  [0.63, 'പൂജ്യം രൂപ അറുപത്തി മൂന്ന് പൈസ', 'പൂജ്യം രൂപ'],
  [0.973, 'പൂജ്യം രൂപ തൊണ്ണൂറ്റി ഏഴ് പൈസ', 'പൂജ്യം രൂപ'],
  [0.999, 'ഒരു രൂപ', 'പൂജ്യം രൂപ'],
  [37.06, 'മുപ്പത്തി ഏഴ് രൂപ ആറ് പൈസ', 'മുപ്പത്തി ഏഴ് രൂപ'],
  [37.068, 'മുപ്പത്തി ഏഴ് രൂപ ഏഴ് പൈസ', 'മുപ്പത്തി ഏഴ് രൂപ'],
  [37.68, 'മുപ്പത്തി ഏഴ് രൂപ അറുപത്തി എട്ട് പൈസ', 'മുപ്പത്തി ഏഴ് രൂപ'],
  [37.683, 'മുപ്പത്തി ഏഴ് രൂപ അറുപത്തി എട്ട് പൈസ', 'മുപ്പത്തി ഏഴ് രൂപ'],
];

describe.each([false, true])('Currency with ignoreZeroCurrency = %s', (ignoreZeroCurrency) => {
  const options = { currency: true, ignoreZeroCurrency };
  const format = (amount: string) => (ignoreZeroCurrency ? amount.replace(/^പൂജ്യം രൂപ ?/, '') : amount);

  test.each(testFloatsWithCurrency)('rounds %d to the nearest paisa', (input, rounded) => {
    expect(toWords.convert(input, options)).toBe(format(rounded));
  });

  test.each(testFloatsWithCurrency)('truncates %d with ignoreDecimal', (input, _rounded, truncated) => {
    expect(toWords.convert(input, { ...options, ignoreDecimal: true })).toBe(format(truncated));
  });
});

describe('Malayalam rupees and paise', () => {
  test.each([
    ['1', 'ഒരു രൂപ'],
    ['1.01', 'ഒരു രൂപ ഒരു പൈസ'],
    ['2.01', 'രണ്ട് രൂപ ഒരു പൈസ'],
    ['-1.50', 'മൈനസ് ഒരു രൂപ അമ്പത് പൈസ'],
    ['0.01', 'പൂജ്യം രൂപ ഒരു പൈസ'],
    ['21.32', 'ഇരുപത്തി ഒന്ന് രൂപ മുപ്പത്തി രണ്ട് പൈസ'],
    ['101.21', 'നൂറ്റി ഒന്ന് രൂപ ഇരുപത്തി ഒന്ന് പൈസ'],
    ['1.005', 'ഒരു രൂപ ഒരു പൈസ'],
    ['1.995', 'രണ്ട് രൂപ'],
  ])('converts %s using the rounded unit amounts', (input, expected) => {
    expect(localeToCurrency(input)).toBe(expected);
    expect(toWords.convert(input, { currency: true })).toBe(expected);
  });

  test('keeps standalone one and uses the singular form for one paisa alone', () => {
    expect(localeToWords(1)).toBe('ഒന്ന്');
    expect(localeToCurrency('0.01', { ignoreZeroCurrency: true })).toBe('ഒരു പൈസ');
    expect(localeToCurrency('1.01', { ignoreDecimal: true })).toBe('ഒരു രൂപ');
  });

  test('includes zero paise without a conjunction when requested', () => {
    expect(localeToCurrency('1.00', { includeZeroFractional: true })).toBe('ഒരു രൂപ പൂജ്യം പൈസ');
    expect(localeToCurrency('0.999', { includeZeroFractional: 'always' })).toBe('ഒരു രൂപ പൂജ്യം പൈസ');
  });

  test('keeps caller-supplied currency forms and the default connector', () => {
    const currencyOptions = {
      name: 'Token',
      plural: 'Tokens',
      symbol: '',
      numberSpecificForms: { 1: 'One Token' },
      fractionalUnit: { name: 'Part', plural: 'Parts', symbol: '', numberSpecificForms: { 1: 'One Part' } },
    };
    expect(localeToCurrency('1.01', { currencyOptions })).toBe('One Token ഉം One Part');
  });
});

const testOrdinals: [number, string][] = [
  [0, 'പൂജ്യത്താം'],
  [1, 'ഒന്നാം'],
  [2, 'രണ്ടാം'],
  [3, 'മൂന്നാം'],
  [4, 'നാലാം'],
  [5, 'അഞ്ചാം'],
  [6, 'ആറാം'],
  [7, 'ഏഴാം'],
  [8, 'എട്ടാം'],
  [9, 'ഒൻപതാം'],
  [10, 'പത്താം'],
  [11, 'പതിനൊന്നാം'],
  [12, 'പന്ത്രണ്ടാം'],
  [13, 'പതിമൂന്നാം'],
  [14, 'പതിനാലാം'],
  [15, 'പതിനഞ്ചാം'],
  [16, 'പതിനാറാം'],
  [17, 'പതിനേഴാം'],
  [18, 'പതിനെട്ടാം'],
  [19, 'പത്തൊൻപതാം'],
  [20, 'ഇരുപതാം'],
  [21, 'ഇരുപത്തി ഒന്നാം'],
  [22, 'ഇരുപത്തി രണ്ടാം'],
  [23, 'ഇരുപത്തി മൂന്നാം'],
  [24, 'ഇരുപത്തി നാലാം'],
  [25, 'ഇരുപത്തി അഞ്ചാം'],
  [30, 'മുപ്പതാം'],
  [40, 'നാൽപതാം'],
  [50, 'അമ്പതാം'],
  [60, 'അറുപതാം'],
  [70, 'എഴുപതാം'],
  [80, 'എൺപതാം'],
  [90, 'തൊണ്ണൂറാം'],
  [99, 'തൊണ്ണൂറ്റി ഒൻപതാം'],
  [100, 'നൂറാം'],
  [101, 'നൂറ്റി ഒന്നാം'],
  [111, 'നൂറ്റി പതിനൊന്നാം'],
  [123, 'നൂറ്റി ഇരുപത്തി മൂന്നാം'],
  [199, 'നൂറ്റി തൊണ്ണൂറ്റി ഒൻപതാം'],
  [200, 'ഇരുന്നൂറാം'],
  [500, 'അഞ്ഞൂറാം'],
  [899, 'എണ്ണൂറ്റി തൊണ്ണൂറ്റി ഒൻപതാം'],
  [900, 'തൊള്ളായിരത്താം'],
  [901, 'തൊള്ളായിരത്തി ഒന്നാം'],
  [1000, 'ആയിരത്താം'],
  [1001, 'ആയിരത്തി ഒന്നാം'],
  [1100, 'ആയിരത്തി നൂറാം'],
  [1234, 'ആയിരത്തി ഇരുന്നൂറ്റി മുപ്പത്തി നാലാം'],
  [1900, 'ആയിരത്തി തൊള്ളായിരത്താം'],
  [2000, 'രണ്ടായിരത്താം'],
  [2001, 'രണ്ടായിരത്തി ഒന്നാം'],
  [3000, 'മൂവായിരത്താം'],
  [4000, 'നാലായിരത്താം'],
  [5000, 'അയ്യായിരത്താം'],
  [6000, 'ആറായിരത്താം'],
  [7000, 'ഏഴായിരത്താം'],
  [8000, 'എണ്ണായിരത്താം'],
  [9000, 'ഒൻപതിനായിരത്താം'],
  [10000, 'പതിനായിരത്താം'],
  [12000, 'പന്ത്രണ്ട് ആയിരത്താം'],
  [20000, 'ഇരുപതിനായിരത്താം'],
  [90000, 'തൊണ്ണൂറായിരത്താം'],
  [100000, 'ഒരു ലക്ഷത്താം'],
  [100001, 'ഒരു ലക്ഷത്തി ഒന്നാം'],
  [100900, 'ഒരു ലക്ഷത്തി തൊള്ളായിരത്താം'],
  [102000, 'ഒരു ലക്ഷത്തി രണ്ടായിരത്താം'],
  [1000000, 'പത്ത് ലക്ഷത്താം'],
  [10000000, 'ഒരു കോടിയാം'],
];

describe('Test Ordinals', () => {
  test.each(testOrdinals)('toOrdinal(%d) => %s', (input, expected) => {
    expect(toWords.toOrdinal(input)).toBe(expected);
  });
});

describe('Test Ordinal Error Cases', () => {
  test('should throw error for negative numbers', () => {
    expect(() => toWords.toOrdinal(-1)).toThrow(/must be non-negative/);
  });

  test('should throw error for decimal numbers', () => {
    expect(() => toWords.toOrdinal(1.5)).toThrow(/must be non-negative integers/);
  });
});

const testPowersOfTen: [number, string][] = [
  [10, 'പത്ത്'],
  [100, 'നൂറ്'],
  [1000, 'ആയിരം'],
  [10000, 'പതിനായിരം'],
  [100000, 'ഒരു ലക്ഷം'],
  [1000000, 'പത്ത് ലക്ഷം'],
  [10000000, 'ഒരു കോടി'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'പൂജ്യം'],
  [1n, 'ഒന്ന്'],
  [100n, 'നൂറ്'],
  [1000n, 'ആയിരം'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'മൈനസ് ഒന്ന്'],
  [-100n, 'മൈനസ് നൂറ്'],
  [-1000n, 'മൈനസ് ആയിരം'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'പൂജ്യം'],
  ['1', 'ഒന്ന്'],
  ['100', 'നൂറ്'],
  ['-100', 'മൈനസ് നൂറ്'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInputs)('convert "%s" => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test.concurrent.each([
    [0, 'പൂജ്യം'],
    [-0, 'പൂജ്യം'],
    [0.0, 'പൂജ്യം'],
  ] as [number, string][])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('convert 0n => പൂജ്യം', () => {
    expect(toWords.convert(0n)).toBe('പൂജ്യം');
  });

  test('convert "0" => പൂജ്യം', () => {
    expect(toWords.convert('0')).toBe('പൂജ്യം');
  });

  test('convert 0 with currency => പൂജ്യം രൂപ', () => {
    expect(toWords.convert(0, { currency: true })).toBe('പൂജ്യം രൂപ');
  });
});

describe('Test Invalid Input', () => {
  test.concurrent.each([
    [Number.NaN, 'Invalid Number "NaN"'],
    [Infinity, 'Invalid Number "Infinity"'],
    [-Infinity, 'Invalid Number "-Infinity"'],
  ] as [number, string][])('convert %s throws error', (input, expectedMessage) => {
    expect(() => toWords.convert(input)).toThrow(expectedMessage);
  });

  test.concurrent.each([
    ['', 'Invalid Number ""'],
    ['abc', 'Invalid Number "abc"'],
  ] as [string, string][])('convert "%s" throws error', (input, expectedMessage) => {
    expect(() => toWords.convert(input)).toThrow(expectedMessage);
  });
});

describe('Functional helpers (locale-level)', () => {
  test('toWords() matches new ToWords().convert()', () => {
    const tw = new LocaleToWords();
    expect(localeToWords(1)).toBe(tw.convert(1));
    expect(localeToWords(100)).toBe(tw.convert(100));
  });

  test('changes only the ordinal ending of 900, including in larger numbers', () => {
    expect(localeToWords(900)).toBe('തൊള്ളായിരം');
    expect(localeToOrdinal('900')).toBe('തൊള്ളായിരത്താം');
    expect(localeToOrdinal(10000900n)).toBe('ഒരു കോടി തൊള്ളായിരത്താം');
  });

  test('toOrdinal() matches new ToWords().toOrdinal()', () => {
    const tw = new LocaleToWords();
    expect(localeToOrdinal(1)).toBe(tw.toOrdinal(1));
  });

  test('toCurrency() matches new ToWords().convert() with currency:true', () => {
    const tw = new LocaleToWords();
    expect(localeToCurrency(1)).toBe(tw.convert(1, { currency: true }));
    expect(localeToCurrency(100)).toBe(tw.convert(100, { currency: true }));
  });
});

const testFractionStyleMlIN: [number, string][] = [
  [1.1, 'ഒന്ന് ഉം ഒന്ന് ദശാംശം'],
  [2.5, 'രണ്ട് ഉം അഞ്ച് ദശാംശം'],
  [1.01, 'ഒന്ന് ഉം ഒന്ന് ശതാംശം'],
  [1.45, 'ഒന്ന് ഉം നാൽപത്തി അഞ്ച് ശതാംശം'],
  [0.05, 'പൂജ്യം ഉം അഞ്ച് ശതാംശം'],
  [1.001, 'ഒന്ന് ഉം ഒന്ന് സഹസ്രാംശം'],
  [1.005, 'ഒന്ന് ഉം അഞ്ച് സഹസ്രാംശം'],
  [1.0001, 'ഒന്ന് ഉം ഒന്ന് ദശ-സഹസ്രാംശം'],
  [1.0005, 'ഒന്ന് ഉം അഞ്ച് ദശ-സഹസ്രാംശം'],
  [1.00001, 'ഒന്ന് ഉം ഒന്ന് ശത-സഹസ്രാംശം'],
  [1.00005, 'ഒന്ന് ഉം അഞ്ച് ശത-സഹസ്രാംശം'],
  [1.000001, 'ഒന്ന് ഉം ഒന്ന് ദശ-ലക്ഷാംശം'],
  [1.000005, 'ഒന്ന് ഉം അഞ്ച് ദശ-ലക്ഷാംശം'],
  [123.45, 'നൂറ്റി ഇരുപത്തി മൂന്ന് ഉം നാൽപത്തി അഞ്ച് ശതാംശം'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleMlIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to the default grouped reading for 7 decimal places', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'ഒന്ന് പോയിന്റ് പന്ത്രണ്ട് ലക്ഷത്തി മുപ്പത്തി നാല് ആയിരത്തി അഞ്ഞൂറ്റി അറുപത്തി ഏഴ്',
    );
    expect(toWords.convert(1.1234567)).toBe('ഒന്ന് പോയിന്റ് പന്ത്രണ്ട് ലക്ഷത്തി മുപ്പത്തി നാല് ആയിരത്തി അഞ്ഞൂറ്റി അറുപത്തി ഏഴ്');
  });
});

describe('Output style options', () => {
  test('groups decimal digits by default and preserves leading zeros', () => {
    expect(toWords.convert(2.35)).toBe('രണ്ട് പോയിന്റ് മുപ്പത്തി അഞ്ച്');
    expect(toWords.convert(2.35, { decimalStyle: 'digit-by-digit' })).toBe('രണ്ട് പോയിന്റ് മൂന്ന് അഞ്ച്');
    expect(toWords.convert(1.5)).toBe('ഒന്ന് പോയിന്റ് അഞ്ച്');
    expect(toWords.convert(0.05)).toBe('പൂജ്യം പോയിന്റ് പൂജ്യം അഞ്ച്');
  });

  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'ഇരുപത്തി ഒന്ന്'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'ഇരുപത്തി ഒന്ന്'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'ഇരുപത്തി ഒന്ന് രൂപ അമ്പത് പൈസ'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'ഇരുപത്തി ഒന്ന് രൂപ അമ്പത് പൈസ'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'ഇരുപത്തി ഒന്ന് രൂപ അമ്പത് പൈസ'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'ഇരുപത്തി ഒന്ന് രൂപ അമ്പത് പൈസ'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'ഇരുപത്തി ഒന്ന് രൂപ അമ്പത് പൈസ',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'ഇരുപത്തി ഒന്നാം'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'ഇരുപത്തി ഒന്നാം',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'ഒന്ന് പോയിന്റ് ഇരുപത്തി അഞ്ച്'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'ഒന്ന് പോയിന്റ് രണ്ട് അഞ്ച്',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
