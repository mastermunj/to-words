import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import bnBd from '../src/locales/bn-BD.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/bn-BD.js';

const localeCode = 'bn-BD';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(bnBd);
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
  [0, 'শূন্য'],
  [28, 'আঠাশ'],
  [52, 'বায়ান্ন'],
  [137, 'এক শত সাঁইত্রিশ'],
  [700, 'সাত শত'],
  [4680, 'চার হাজার ছয় শত আশি'],
  [63892, 'তেষট্টি হাজার আট শত বিরানব্বই'],
  [792581, 'সাত লাখ বিরানব্বই হাজার পাঁচ শত একাশি'],
  [2741034, 'সাতাশ লাখ একচল্লিশ হাজার চৌত্রিশ'],
  [86429753, 'আট কোটি চৌষট্টি লাখ উনত্রিশ হাজার সাত শত তিপ্পান্ন'],
  [975310864, 'সাতানব্বই কোটি তিপ্পান্ন লাখ দশ হাজার আট শত চৌষট্টি'],
  [9876543210, 'নয় শত সাতাশি কোটি পঁয়ষট্টি লাখ তেতাল্লিশ হাজার দুই শত দশ'],
  [98765432101, 'নয় হাজার আট শত ছিয়াত্তর কোটি চুয়ান্ন লাখ বত্রিশ হাজার এক শত এক'],
  [987654321012, 'আটানব্বই হাজার সাত শত পঁয়ষট্টি কোটি তেতাল্লিশ লাখ একুশ হাজার বারো'],
  [9876543210123, 'নয় লাখ সাতাশি হাজার ছয় শত চুয়ান্ন কোটি বত্রিশ লাখ দশ হাজার এক শত তেইশ'],
  [98765432101234, 'আটানব্বই লাখ ছিয়াত্তর হাজার পাঁচ শত তেতাল্লিশ কোটি একুশ লাখ এক হাজার দুই শত চৌত্রিশ'],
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
    row[1] = `ঋণ ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

test('uses the Bangladeshi taka symbol with Bengali currency words', () => {
  expect(toWords.getLocale().config.currency.symbol).toBe('৳');
  expect(localeToCurrency('1.01')).toBe('এক টাকা এবং এক পয়সা');
  expect(localeToCurrency('2.02')).toBe('দুই টাকা এবং দুই পয়সা');
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} টাকা`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} টাকা`;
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
    row[1] = `${row[1]} টাকা`;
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
  [0.0, 'শূন্য'],
  [0.04, 'শূন্য দশমিক শূন্য চার'],
  [0.0468, 'শূন্য দশমিক শূন্য চার ছয় আট'],
  [0.4, 'শূন্য দশমিক চার'],
  [0.63, 'শূন্য দশমিক তেষট্টি'],
  [0.973, 'শূন্য দশমিক নয় শত তিয়াত্তর'],
  [0.999, 'শূন্য দশমিক নয় শত নিরানব্বই'],
  [37.06, 'সাঁইত্রিশ দশমিক শূন্য ছয়'],
  [37.068, 'সাঁইত্রিশ দশমিক শূন্য ছয় আট'],
  [37.68, 'সাঁইত্রিশ দশমিক আটষট্টি'],
  [37.683, 'সাঁইত্রিশ দশমিক ছয় শত তিরাশি'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `এক শত তেইশ টাকা`],
    ['123', `এক শত তেইশ টাকা`],
    ['123.0', `এক শত তেইশ টাকা এবং শূন্য পয়সা`],
    ['123.00', `এক শত তেইশ টাকা এবং শূন্য পয়সা`],
    ['0.00', `শূন্য টাকা এবং শূন্য পয়সা`],
    ['-123.00', `ঋণ এক শত তেইশ টাকা এবং শূন্য পয়সা`],
    ['37.68', `সাঁইত্রিশ টাকা এবং আটষট্টি পয়সা`],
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
  [0.0, 'শূন্য টাকা'],
  [0.04, 'শূন্য টাকা এবং চার পয়সা'],
  [0.0468, 'শূন্য টাকা এবং পাঁচ পয়সা'],
  [0.4, 'শূন্য টাকা এবং চল্লিশ পয়সা'],
  [0.63, 'শূন্য টাকা এবং তেষট্টি পয়সা'],
  [0.973, 'শূন্য টাকা এবং সাতানব্বই পয়সা'],
  [0.999, 'এক টাকা'],
  [37.06, 'সাঁইত্রিশ টাকা এবং ছয় পয়সা'],
  [37.068, 'সাঁইত্রিশ টাকা এবং সাত পয়সা'],
  [37.68, 'সাঁইত্রিশ টাকা এবং আটষট্টি পয়সা'],
  [37.683, 'সাঁইত্রিশ টাকা এবং আটষট্টি পয়সা'],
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
      row[1] = (row[1] as string).replace(`শূন্য টাকা এবং `, '');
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
      row[1] = `শূন্য টাকা`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` এবং [\u0980-\u09FF ]+ পয়সা`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` এবং [\u0980-\u09FF ]+ পয়সা`), '');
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
  [0, 'শূন্যতম'],
  [1, 'প্রথম'],
  [2, 'দ্বিতীয়'],
  [3, 'তৃতীয়'],
  [4, 'চতুর্থ'],
  [5, 'পঞ্চম'],
  [6, 'ষষ্ঠ'],
  [7, 'সপ্তম'],
  [8, 'অষ্টম'],
  [9, 'নবম'],
  [10, 'দশম'],
  [11, 'এগারোতম'],
  [12, 'বারোতম'],
  [15, 'পনেরোতম'],
  [20, 'বিশতম'],
  [21, 'একুশতম'],
  [23, 'তেইশতম'],
  [25, 'পঁচিশতম'],
  [28, 'আটাশতম'],
  [30, 'ত্রিশতম'],
  [50, 'পঞ্চাশতম'],
  [52, 'বাহান্নতম'],
  [99, 'নিরানব্বইতম'],
  [100, 'শততম'],
  [101, 'এক শত একতম'],
  [102, 'এক শত দুইতম'],
  [103, 'এক শত তিনতম'],
  [104, 'এক শত চারতম'],
  [105, 'এক শত পাঁচতম'],
  [106, 'এক শত ছয়তম'],
  [107, 'এক শত সাততম'],
  [108, 'এক শত আটতম'],
  [109, 'এক শত নয়তম'],
  [110, 'এক শত দশতম'],
  [111, 'এক শত এগারোতম'],
  [123, 'এক শত তেইশতম'],
  [128, 'এক শত আটাশতম'],
  [152, 'এক শত বাহান্নতম'],
  [201, 'দুই শত একতম'],
  [500, 'পাঁচ শততম'],
  [1000, 'এক সহস্রতম'],
  [1001, 'এক হাজার একতম'],
  [1010, 'এক হাজার দশতম'],
  [1234, 'এক হাজার দুই শত চৌত্রিশতম'],
  [100000, 'এক লক্ষতম'],
  [100005, 'এক লাখ পাঁচতম'],
  [10000000, 'এক কোটিতম'],
  [10000008, 'এক কোটি আটতম'],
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
  [10, 'দশ'],
  [100, 'এক শত'],
  [1000, 'এক হাজার'],
  [10000, 'দশ হাজার'],
  [100000, 'এক লাখ'],
  [1000000, 'দশ লাখ'],
  [10000000, 'এক কোটি'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testBigInt: [bigint, string][] = [
  [0n, 'শূন্য'],
  [1n, 'এক'],
  [100n, 'এক শত'],
  [1000n, 'এক হাজার'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testNegativeBigInt: [bigint, string][] = [
  [-1n, 'ঋণ এক'],
  [-100n, 'ঋণ এক শত'],
  [-1000n, 'ঋণ এক হাজার'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testStringInput: [string, string][] = [
  ['0', 'শূন্য'],
  ['1', 'এক'],
  ['100', 'এক শত'],
  ['-100', 'ঋণ এক শত'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInput)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test('convert 0 => শূন্য', () => {
    expect(toWords.convert(0)).toBe('শূন্য');
  });

  test('convert -0 => শূন্য', () => {
    expect(toWords.convert(-0)).toBe('শূন্য');
  });

  test('convert 0.0 => শূন্য', () => {
    expect(toWords.convert(0.0)).toBe('শূন্য');
  });

  test('convert 0n => শূন্য', () => {
    expect(toWords.convert(0n)).toBe('শূন্য');
  });

  test('convert "0" => শূন্য', () => {
    expect(toWords.convert('0')).toBe('শূন্য');
  });

  test('convert 0 with currency => শূন্য টাকা', () => {
    expect(toWords.convert(0, { currency: true })).toBe('শূন্য টাকা');
  });
});

describe('Test Invalid Input', () => {
  test('should throw error for NaN', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow(/Invalid Number "NaN"/);
  });

  test('should throw error for Infinity', () => {
    expect(() => toWords.convert(Infinity)).toThrow(/Invalid Number "Infinity"/);
  });

  test('should throw error for -Infinity', () => {
    expect(() => toWords.convert(-Infinity)).toThrow(/Invalid Number "-Infinity"/);
  });

  test('should throw error for empty string', () => {
    expect(() => toWords.convert('' as unknown as number)).toThrow(/Invalid Number ""/);
  });

  test('should throw error for non-numeric string', () => {
    expect(() => toWords.convert('abc' as unknown as number)).toThrow(/Invalid Number "abc"/);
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

const testFractionStyleBnBD: [number, string][] = [
  [1.1, 'এক এবং এক দশমাংশ'],
  [2.5, 'দুই এবং পাঁচ দশমাংশ'],
  [1.01, 'এক এবং এক শতাংশ'],
  [1.45, 'এক এবং পঁয়তাল্লিশ শতাংশ'],
  [0.05, 'শূন্য এবং পাঁচ শতাংশ'],
  [1.001, 'এক এবং এক সহস্রাংশ'],
  [1.005, 'এক এবং পাঁচ সহস্রাংশ'],
  [1.0001, 'এক এবং এক দশ-সহস্রাংশ'],
  [1.0005, 'এক এবং পাঁচ দশ-সহস্রাংশ'],
  [1.00001, 'এক এবং এক শত-সহস্রাংশ'],
  [1.00005, 'এক এবং পাঁচ শত-সহস্রাংশ'],
  [1.000001, 'এক এবং এক দশলক্ষাংশ'],
  [1.000005, 'এক এবং পাঁচ দশলক্ষাংশ'],
  [123.45, 'এক শত তেইশ এবং পঁয়তাল্লিশ শতাংশ'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleBnBD)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to the default decimal style for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe('এক দশমিক বারো লাখ চৌত্রিশ হাজার পাঁচ শত সাতষট্টি');
    expect(toWords.convert(1.1234567)).toBe('এক দশমিক বারো লাখ চৌত্রিশ হাজার পাঁচ শত সাতষট্টি');
  });

  test('reads each digit after the decimal point with the digit-by-digit option', () => {
    expect(toWords.convert(5.82, { decimalStyle: 'digit-by-digit' })).toBe('পাঁচ দশমিক আট দুই');
  });

  test('the default decimal style preserves leading fractional zeros', () => {
    expect(toWords.convert(1.5)).toBe('এক দশমিক পাঁচ');
    expect(toWords.convert(0.05)).toBe('শূন্য দশমিক শূন্য পাঁচ');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'একুশ'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'একুশ'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'একুশ টাকা এবং পঞ্চাশ পয়সা'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'একুশ টাকা এবং পঞ্চাশ পয়সা'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'একুশ টাকা এবং পঞ্চাশ পয়সা'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'একুশ টাকা এবং পঞ্চাশ পয়সা'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'একুশ টাকা এবং পঞ্চাশ পয়সা',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'একুশতম'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'একুশতম',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'এক দশমিক পঁচিশ'],
    ["decimalStyle 'digit-by-digit'", () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }), 'এক দশমিক দুই পাঁচ'],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
