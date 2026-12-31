import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import paIn from '../src/locales/pa-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/pa-IN.js';

const localeCode = 'pa-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(paIn);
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
  [0, 'ਸਿਫ਼ਰ'],
  [137, 'ਇੱਕ ਸੌ ਸੈਂਤੀ'],
  [700, 'ਸੱਤ ਸੌ'],
  [4680, 'ਚਾਰ ਹਜ਼ਾਰ ਛੇ ਸੌ ਅੱਸੀ'],
  [63892, 'ਤਰੇਹਠ ਹਜ਼ਾਰ ਅੱਠ ਸੌ ਬਾਨਵੇਂ'],
  [792581, 'ਸੱਤ ਲੱਖ ਬਾਨਵੇਂ ਹਜ਼ਾਰ ਪੰਜ ਸੌ ਇਕਾਸੀ'],
  [2741034, 'ਸਤਾਈ ਲੱਖ ਇਕਤਾਲੀ ਹਜ਼ਾਰ ਚੌਂਤੀ'],
  [86429753, 'ਅੱਠ ਕਰੋੜ ਚੌਂਹਠ ਲੱਖ ਉਣੱਤੀ ਹਜ਼ਾਰ ਸੱਤ ਸੌ ਤਿਰਵੰਜਾ'],
  [975310864, 'ਸਤਾਨਵੇਂ ਕਰੋੜ ਤਿਰਵੰਜਾ ਲੱਖ ਦਸ ਹਜ਼ਾਰ ਅੱਠ ਸੌ ਚੌਂਹਠ'],
  [9876543210, 'ਨੌਂ ਸੌ ਸਤਾਸੀ ਕਰੋੜ ਪੈਂਹਠ ਲੱਖ ਤਰਤਾਲੀ ਹਜ਼ਾਰ ਦੋ ਸੌ ਦਸ'],
  [98765432101, 'ਨੌਂ ਹਜ਼ਾਰ ਅੱਠ ਸੌ ਛਿਹੱਤਰ ਕਰੋੜ ਚੁਰੰਜਾ ਲੱਖ ਬੱਤੀ ਹਜ਼ਾਰ ਇੱਕ ਸੌ ਇੱਕ'],
  [987654321012, 'ਅਠਾਨਵੇਂ ਹਜ਼ਾਰ ਸੱਤ ਸੌ ਪੈਂਹਠ ਕਰੋੜ ਤਰਤਾਲੀ ਲੱਖ ਇੱਕੀ ਹਜ਼ਾਰ ਬਾਰਾਂ'],
  [9876543210123, 'ਨੌਂ ਲੱਖ ਸਤਾਸੀ ਹਜ਼ਾਰ ਛੇ ਸੌ ਚੁਰੰਜਾ ਕਰੋੜ ਬੱਤੀ ਲੱਖ ਦਸ ਹਜ਼ਾਰ ਇੱਕ ਸੌ ਤੇਈ'],
  [98765432101234, 'ਅਠਾਨਵੇਂ ਲੱਖ ਛਿਹੱਤਰ ਹਜ਼ਾਰ ਪੰਜ ਸੌ ਤਰਤਾਲੀ ਕਰੋੜ ਇੱਕੀ ਲੱਖ ਇੱਕ ਹਜ਼ਾਰ ਦੋ ਸੌ ਚੌਂਤੀ'],
];

describe('Test Integers with options = {}', () => {
  test.each(testIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Punjabi number spellings', () => {
  const spellings: [number, string, string][] = [
    [19, 'ਉਨੀ', 'ਉਨੀਵਾਂ'],
    [53, 'ਤਿਰਵੰਜਾ', 'ਤਿਰਵੰਜਵਾਂ'],
    [59, 'ਉਣਾਹਠ', 'ਉਣਾਹਠਵਾਂ'],
    [63, 'ਤਰੇਹਠ', 'ਤਰੇਹਠਵਾਂ'],
    [64, 'ਚੌਂਹਠ', 'ਚੌਂਹਠਵਾਂ'],
    [69, 'ਉਣੱਤਰ', 'ਉਣੱਤਰਵਾਂ'],
    [71, 'ਇਕੱਤਰ', 'ਇਕੱਤਰਵਾਂ'],
    [74, 'ਚੌਹੱਤਰ', 'ਚੌਹੱਤਰਵਾਂ'],
    [77, 'ਸਤੱਤਰ', 'ਸਤੱਤਰਵਾਂ'],
    [83, 'ਤਿਰਾਸੀ', 'ਤਿਰਾਸੀਵਾਂ'],
    [84, 'ਚੌਰਾਸੀ', 'ਚੌਰਾਸੀਵਾਂ'],
    [89, 'ਉਣਾਨਵੇਂ', 'ਉਣਾਨਵਾਂ'],
    [90, 'ਨੱਬੇ', 'ਨੱਬੇਵਾਂ'],
    [91, 'ਇਕਾਨਵੇਂ', 'ਇਕਾਨਵਾਂ'],
    [92, 'ਬਾਨਵੇਂ', 'ਬਾਨਵਾਂ'],
    [93, 'ਤਰਾਨਵੇਂ', 'ਤਰਾਨਵਾਂ'],
    [94, 'ਚੁਰਾਨਵੇਂ', 'ਚੁਰਾਨਵਾਂ'],
    [95, 'ਪਚਾਨਵੇਂ', 'ਪਚਾਨਵਾਂ'],
    [96, 'ਛਿਆਨਵੇਂ', 'ਛਿਆਨਵਾਂ'],
    [97, 'ਸਤਾਨਵੇਂ', 'ਸਤਾਨਵਾਂ'],
    [98, 'ਅਠਾਨਵੇਂ', 'ਅਠਾਨਵਾਂ'],
    [99, 'ਨੜਿੰਨਵੇਂ', 'ਨੜਿੰਨਵਾਂ'],
  ];

  test.each(spellings)('cardinal and ordinal forms of %d', (input, cardinal, ordinal) => {
    expect(toWords.convert(input)).toBe(cardinal);
    expect(toWords.toOrdinal(input)).toBe(ordinal);
  });

  test('only the final word becomes ordinal in a compound', () => {
    expect(localeToWords('91089')).toBe('ਇਕਾਨਵੇਂ ਹਜ਼ਾਰ ਉਣਾਨਵੇਂ');
    expect(localeToOrdinal(91089n)).toBe('ਇਕਾਨਵੇਂ ਹਜ਼ਾਰ ਉਣਾਨਵਾਂ');
  });

  test('uses cardinal forms for rupees and paise', () => {
    expect(localeToCurrency('59.89')).toBe('ਉਣਾਹਠ ਰੁਪਏ ਅਤੇ ਉਣਾਨਵੇਂ ਪੈਸੇ');
    expect(localeToCurrency('1.99')).toBe('ਇੱਕ ਰੁਪਇਆ ਅਤੇ ਨੜਿੰਨਵੇਂ ਪੈਸੇ');
    expect(localeToCurrency('0.91', { ignoreZeroCurrency: true })).toBe('ਇਕਾਨਵੇਂ ਪੈਸੇ');
  });
});

describe('Test Negative Integers with options = {}', () => {
  const testNegativeIntegers = cloneDeep(testIntegers);
  testNegativeIntegers.map((row, i) => {
    if (i === 0) {
      return;
    }
    row[0] = -row[0];
    row[1] = `ਰਿਣ ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ਰੁਪਏ`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ਰੁਪਏ`;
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
    row[1] = `${row[1]} ਰੁਪਏ`;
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
  [0.0, 'ਸਿਫ਼ਰ'],
  [0.04, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਸਿਫ਼ਰ ਚਾਰ'],
  [0.0468, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਸਿਫ਼ਰ ਚਾਰ ਛੇ ਅੱਠ'],
  [0.4, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਚਾਰ'],
  [0.63, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਤਰੇਹਠ'],
  [0.973, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਨੌਂ ਸੌ ਤਿਹੱਤਰ'],
  [0.999, 'ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਨੌਂ ਸੌ ਨੜਿੰਨਵੇਂ'],
  [37.06, 'ਸੈਂਤੀ ਦਸ਼ਮਲਵ ਸਿਫ਼ਰ ਛੇ'],
  [37.068, 'ਸੈਂਤੀ ਦਸ਼ਮਲਵ ਸਿਫ਼ਰ ਛੇ ਅੱਠ'],
  [37.68, 'ਸੈਂਤੀ ਦਸ਼ਮਲਵ ਅਠਾਹਠ'],
  [37.683, 'ਸੈਂਤੀ ਦਸ਼ਮਲਵ ਛੇ ਸੌ ਤਿਰਾਸੀ'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `ਇੱਕ ਸੌ ਤੇਈ ਰੁਪਏ`],
    ['123', `ਇੱਕ ਸੌ ਤੇਈ ਰੁਪਏ`],
    ['123.0', `ਇੱਕ ਸੌ ਤੇਈ ਰੁਪਏ ਅਤੇ ਸਿਫ਼ਰ ਪੈਸੇ`],
    ['123.00', `ਇੱਕ ਸੌ ਤੇਈ ਰੁਪਏ ਅਤੇ ਸਿਫ਼ਰ ਪੈਸੇ`],
    ['0.00', `ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਸਿਫ਼ਰ ਪੈਸੇ`],
    ['-123.00', `ਰਿਣ ਇੱਕ ਸੌ ਤੇਈ ਰੁਪਏ ਅਤੇ ਸਿਫ਼ਰ ਪੈਸੇ`],
    ['37.68', `ਸੈਂਤੀ ਰੁਪਏ ਅਤੇ ਅਠਾਹਠ ਪੈਸੇ`],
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

const testFloatsWithCurrency: [number, string][] = [
  [0.0, 'ਸਿਫ਼ਰ ਰੁਪਏ'],
  [0.04, 'ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਚਾਰ ਪੈਸੇ'],
  [0.0468, 'ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਪੰਜ ਪੈਸੇ'],
  [0.4, 'ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਚਾਲੀ ਪੈਸੇ'],
  [0.63, 'ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਤਰੇਹਠ ਪੈਸੇ'],
  [0.973, 'ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ ਸਤਾਨਵੇਂ ਪੈਸੇ'],
  [0.999, 'ਇੱਕ ਰੁਪਇਆ'],
  [37.06, 'ਸੈਂਤੀ ਰੁਪਏ ਅਤੇ ਛੇ ਪੈਸੇ'],
  [37.068, 'ਸੈਂਤੀ ਰੁਪਏ ਅਤੇ ਸੱਤ ਪੈਸੇ'],
  [37.68, 'ਸੈਂਤੀ ਰੁਪਏ ਅਤੇ ਅਠਾਹਠ ਪੈਸੇ'],
  [37.683, 'ਸੈਂਤੀ ਰੁਪਏ ਅਤੇ ਅਠਾਹਠ ਪੈਸੇ'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testFloatsWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testFloatsWithCurrency);
  testFloatsWithCurrencyAndIgnoreZeroCurrency[0][1] = '';
  testFloatsWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = '';
      return;
    }
    if (row[0] > 0 && row[0] < 1) {
      row[1] = (row[1] as string).replace(`ਸਿਫ਼ਰ ਰੁਪਏ ਅਤੇ `, '');
    }
  });

  test.each(testFloatsWithCurrencyAndIgnoreZeroCurrency)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreZeroCurrency: true,
      }),
    ).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreDecimal: true }', () => {
  const testFloatsWithCurrencyAndIgnoreDecimal = cloneDeep(testFloatsWithCurrency);
  testFloatsWithCurrencyAndIgnoreDecimal.map((row) => {
    if (row[0] === 0.999) {
      row[1] = `ਸਿਫ਼ਰ ਰੁਪਏ`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` ਅਤੇ [\u0A00-\u0A7F ]+ ਪੈਸੇ`), '');
    }
  });

  test.each(testFloatsWithCurrencyAndIgnoreDecimal)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreDecimal: true,
      }),
    ).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreZeroCurrency: true, ignoreDecimal: true }', () => {
  const testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals = cloneDeep(testFloatsWithCurrency);
  testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals[0][1] = '';
  testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals.map((row) => {
    if (row[0] > 0 && row[0] < 1) {
      row[1] = '';
    }
    row[1] = (row[1] as string).replace(new RegExp(` ਅਤੇ [\u0A00-\u0A7F ]+ ਪੈਸੇ`), '');
  });

  test.each(testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreZeroCurrency: true,
        ignoreDecimal: true,
      }),
    ).toBe(expected);
  });
});

const testOrdinals: [number, string][] = [
  [0, 'ਸਿਫ਼ਰਵਾਂ'],
  [1, 'ਪਹਿਲਾ'],
  [2, 'ਦੂਜਾ'],
  [3, 'ਤੀਜਾ'],
  [4, 'ਚੌਥਾ'],
  [5, 'ਪੰਜਵਾਂ'],
  [6, 'ਛੇਵਾਂ'],
  [7, 'ਸੱਤਵਾਂ'],
  [8, 'ਅੱਠਵਾਂ'],
  [9, 'ਨੌਂਵਾਂ'],
  [10, 'ਦਸਵਾਂ'],
  [11, 'ਗਿਆਰ੍ਹਵਾਂ'],
  [12, 'ਬਾਰ੍ਹਵਾਂ'],
  [13, 'ਤੇਰ੍ਹਵਾਂ'],
  [14, 'ਚੌਦ੍ਹਵਾਂ'],
  [15, 'ਪੰਦਰ੍ਹਵਾਂ'],
  [16, 'ਸੋਲ੍ਹਵਾਂ'],
  [17, 'ਸਤਾਰ੍ਹਵਾਂ'],
  [18, 'ਅਠਾਰ੍ਹਵਾਂ'],
  [20, 'ਵੀਹਵਾਂ'],
  [21, 'ਇੱਕੀਵਾਂ'],
  [22, 'ਬਾਈਵਾਂ'],
  [23, 'ਤੇਈਵਾਂ'],
  [24, 'ਚੌਵੀਵਾਂ'],
  [25, 'ਪੱਚੀਵਾਂ'],
  [30, 'ਤੀਹਵਾਂ'],
  [40, 'ਚਾਲੀਵਾਂ'],
  [49, 'ਉਣੰਜਵਾਂ'],
  [50, 'ਪੰਜਾਹਵਾਂ'],
  [51, 'ਇਕਵੰਜਵਾਂ'],
  [52, 'ਬਵੰਜਵਾਂ'],
  [54, 'ਚੁਰੰਜਵਾਂ'],
  [55, 'ਪਚਵੰਜਵਾਂ'],
  [56, 'ਛਪੰਜਵਾਂ'],
  [57, 'ਸਤਵੰਜਵਾਂ'],
  [58, 'ਅਠਵੰਜਵਾਂ'],
  [60, 'ਸੱਠਵਾਂ'],
  [70, 'ਸੱਤਰਵਾਂ'],
  [80, 'ਅੱਸੀਵਾਂ'],
  [100, 'ਸੌਵਾਂ'],
  [101, 'ਇੱਕ ਸੌ ਇੱਕਵਾਂ'],
  [102, 'ਇੱਕ ਸੌ ਦੋਵਾਂ'],
  [103, 'ਇੱਕ ਸੌ ਤਿੰਨਵਾਂ'],
  [104, 'ਇੱਕ ਸੌ ਚਾਰਵਾਂ'],
  [105, 'ਇੱਕ ਸੌ ਪੰਜਵਾਂ'],
  [111, 'ਇੱਕ ਸੌ ਗਿਆਰ੍ਹਵਾਂ'],
  [123, 'ਇੱਕ ਸੌ ਤੇਈਵਾਂ'],
  [149, 'ਇੱਕ ਸੌ ਉਣੰਜਵਾਂ'],
  [152, 'ਇੱਕ ਸੌ ਬਵੰਜਵਾਂ'],
  [191, 'ਇੱਕ ਸੌ ਇਕਾਨਵਾਂ'],
  [199, 'ਇੱਕ ਸੌ ਨੜਿੰਨਵਾਂ'],
  [200, 'ਦੋ ਸੌਵਾਂ'],
  [500, 'ਪੰਜ ਸੌਵਾਂ'],
  [1000, 'ਇੱਕ ਹਜ਼ਾਰਵਾਂ'],
  [1001, 'ਇੱਕ ਹਜ਼ਾਰ ਇੱਕਵਾਂ'],
  [1100, 'ਇੱਕ ਹਜ਼ਾਰ ਸੌਵਾਂ'],
  [1234, 'ਇੱਕ ਹਜ਼ਾਰ ਦੋ ਸੌ ਚੌਂਤੀਵਾਂ'],
  [10000, 'ਦਸ ਹਜ਼ਾਰਵਾਂ'],
  [100000, 'ਇੱਕ ਲੱਖਵਾਂ'],
  [100001, 'ਇੱਕ ਲੱਖ ਇੱਕਵਾਂ'],
  [1000000, 'ਦਸ ਲੱਖਵਾਂ'],
  [10000000, 'ਇੱਕ ਕਰੋੜਵਾਂ'],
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
  [10, 'ਦਸ'],
  [100, 'ਸੌ'],
  [1000, 'ਇੱਕ ਹਜ਼ਾਰ'],
  [10000, 'ਦਸ ਹਜ਼ਾਰ'],
  [100000, 'ਇੱਕ ਲੱਖ'],
  [1000000, 'ਦਸ ਲੱਖ'],
  [10000000, 'ਇੱਕ ਕਰੋੜ'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInt: [bigint, string][] = [
  [0n, 'ਸਿਫ਼ਰ'],
  [1n, 'ਇੱਕ'],
  [100n, 'ਸੌ'],
  [1000n, 'ਇੱਕ ਹਜ਼ਾਰ'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInt: [bigint, string][] = [
  [-1n, 'ਰਿਣ ਇੱਕ'],
  [-100n, 'ਰਿਣ ਸੌ'],
  [-1000n, 'ਰਿਣ ਇੱਕ ਹਜ਼ਾਰ'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInput: [string, string][] = [
  ['0', 'ਸਿਫ਼ਰ'],
  ['1', 'ਇੱਕ'],
  ['100', 'ਸੌ'],
  ['-100', 'ਰਿਣ ਸੌ'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInput)('convert "%s" => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test.concurrent.each([
    [0, 'ਸਿਫ਼ਰ'],
    [-0, 'ਸਿਫ਼ਰ'],
    [0.0, 'ਸਿਫ਼ਰ'],
  ] as [number, string][])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('convert 0n => ਸਿਫ਼ਰ', () => {
    expect(toWords.convert(0n)).toBe('ਸਿਫ਼ਰ');
  });

  test('convert "0" => ਸਿਫ਼ਰ', () => {
    expect(toWords.convert('0')).toBe('ਸਿਫ਼ਰ');
  });

  test('convert 0 with currency => ਸਿਫ਼ਰ ਰੁਪਏ', () => {
    expect(toWords.convert(0, { currency: true })).toBe('ਸਿਫ਼ਰ ਰੁਪਏ');
  });
});

describe('Test Invalid Input', () => {
  test.concurrent.each([
    [Number.NaN, /Invalid Number/],
    [Infinity, /Invalid Number/],
    [-Infinity, /Invalid Number/],
    ['', /Invalid Number/],
    ['abc', /Invalid Number/],
  ] as [number | string, RegExp][])('convert %s throws error', (input, expectedError) => {
    expect(() => toWords.convert(input as number)).toThrow(expectedError);
  });
});

describe('Functional helpers (locale-level)', () => {
  test('toWords() matches new ToWords().convert()', () => {
    const tw = new LocaleToWords();
    expect(localeToWords(1)).toBe(tw.convert(1));
    expect(localeToWords(100)).toBe(tw.convert(100));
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

const testFractionStylePaIN: [number, string][] = [
  [1.1, 'ਇੱਕ ਅਤੇ ਇੱਕ ਦਸਵਾਂ'],
  [2.5, 'ਦੋ ਅਤੇ ਪੰਜ ਦਸਵੇਂ'],
  [1.01, 'ਇੱਕ ਅਤੇ ਇੱਕ ਸੌਵਾਂ'],
  [1.45, 'ਇੱਕ ਅਤੇ ਪੰਤਾਲੀ ਸੌਵੇਂ'],
  [0.05, 'ਸਿਫ਼ਰ ਅਤੇ ਪੰਜ ਸੌਵੇਂ'],
  [1.001, 'ਇੱਕ ਅਤੇ ਇੱਕ ਹਜ਼ਾਰਵਾਂ'],
  [1.005, 'ਇੱਕ ਅਤੇ ਪੰਜ ਹਜ਼ਾਰਵੇਂ'],
  [1.0001, 'ਇੱਕ ਅਤੇ ਇੱਕ ਦਸ-ਹਜ਼ਾਰਵਾਂ'],
  [1.0005, 'ਇੱਕ ਅਤੇ ਪੰਜ ਦਸ-ਹਜ਼ਾਰਵੇਂ'],
  [1.00001, 'ਇੱਕ ਅਤੇ ਇੱਕ ਸੌ-ਹਜ਼ਾਰਵਾਂ'],
  [1.00005, 'ਇੱਕ ਅਤੇ ਪੰਜ ਸੌ-ਹਜ਼ਾਰਵੇਂ'],
  [1.000001, 'ਇੱਕ ਅਤੇ ਇੱਕ ਦਸ-ਲੱਖਵਾਂ'],
  [1.000005, 'ਇੱਕ ਅਤੇ ਪੰਜ ਦਸ-ਲੱਖਵੇਂ'],
  [123.45, 'ਇੱਕ ਸੌ ਤੇਈ ਅਤੇ ਪੰਤਾਲੀ ਸੌਵੇਂ'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStylePaIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to the default grouped reading for 7 decimal places', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe('ਇੱਕ ਦਸ਼ਮਲਵ ਬਾਰਾਂ ਲੱਖ ਚੌਂਤੀ ਹਜ਼ਾਰ ਪੰਜ ਸੌ ਸਤਾਹਠ');
    expect(toWords.convert(1.1234567)).toBe('ਇੱਕ ਦਸ਼ਮਲਵ ਬਾਰਾਂ ਲੱਖ ਚੌਂਤੀ ਹਜ਼ਾਰ ਪੰਜ ਸੌ ਸਤਾਹਠ');
  });

  test('the default reading preserves leading zeros after the decimal point', () => {
    expect(toWords.convert(1.5)).toBe('ਇੱਕ ਦਸ਼ਮਲਵ ਪੰਜ');
    expect(toWords.convert(0.05)).toBe('ਸਿਫ਼ਰ ਦਸ਼ਮਲਵ ਸਿਫ਼ਰ ਪੰਜ');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'ਇੱਕੀ'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'ਇੱਕੀ'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'ਇੱਕੀ ਰੁਪਏ ਅਤੇ ਪੰਜਾਹ ਪੈਸੇ'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'ਇੱਕੀ ਰੁਪਏ ਅਤੇ ਪੰਜਾਹ ਪੈਸੇ'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'ਇੱਕੀ ਰੁਪਏ ਅਤੇ ਪੰਜਾਹ ਪੈਸੇ'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'ਇੱਕੀ ਰੁਪਏ ਅਤੇ ਪੰਜਾਹ ਪੈਸੇ'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'ਇੱਕੀ ਰੁਪਏ ਅਤੇ ਪੰਜਾਹ ਪੈਸੇ',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'ਇੱਕੀਵਾਂ'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'ਇੱਕੀਵਾਂ',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'ਇੱਕ ਦਸ਼ਮਲਵ ਪੱਚੀ'],
    ["decimalStyle 'digit-by-digit'", () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }), 'ਇੱਕ ਦਸ਼ਮਲਵ ਦੋ ਪੰਜ'],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
