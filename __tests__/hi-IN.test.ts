import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import hiIn from '../src/locales/hi-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/hi-IN.js';

const localeCode = 'hi-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(hiIn);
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
  [0, 'शून्य'],
  [5, 'पाँच'],
  [44, 'चौवालीस'],
  [51, 'इक्यावन'],
  [91, 'इक्यानवे'],
  [544, 'पाँच सौ चौवालीस'],
  [91005, 'इक्यानवे हज़ार पाँच'],
  [137, 'एक सौ सैंतीस'],
  [700, 'सात सौ'],
  [4680, 'चार हज़ार छह सौ अस्सी'],
  [63892, 'तिरसठ हज़ार आठ सौ बानवे'],
  [792581, 'सात लाख बानवे हज़ार पाँच सौ इक्यासी'],
  [2741034, 'सत्ताईस लाख इकतालीस हज़ार चौंतीस'],
  [86429753, 'आठ करोड़ चौंसठ लाख उनतीस हज़ार सात सौ तिरेपन'],
  [975310864, 'सत्तानवे करोड़ तिरेपन लाख दस हज़ार आठ सौ चौंसठ'],
  [9876543210, 'नौ सौ सतासी करोड़ पैंसठ लाख तैंतालीस हज़ार दो सौ दस'],
  [98765432101, 'नौ हज़ार आठ सौ छिहत्तर करोड़ चौवन लाख बत्तीस हज़ार एक सौ एक'],
  [987654321012, 'अट्ठानवे हज़ार सात सौ पैंसठ करोड़ तैंतालीस लाख इक्कीस हज़ार बारह'],
  [9876543210123, 'नौ लाख सतासी हज़ार छह सौ चौवन करोड़ बत्तीस लाख दस हज़ार एक सौ तेईस'],
  [98765432101234, 'अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस करोड़ इक्कीस लाख एक हज़ार दो सौ चौंतीस'],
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
    row[1] = `ऋण ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} रुपये`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} रुपये`;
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
    row[1] = `${row[1]} रुपये`;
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
  [0.0, 'शून्य'],
  [0.04, 'शून्य दशांश शून्य चार'],
  [0.0468, 'शून्य दशांश शून्य चार छह आठ'],
  [0.4, 'शून्य दशांश चार'],
  [0.63, 'शून्य दशांश तिरसठ'],
  [0.973, 'शून्य दशांश नौ सौ तिहत्तर'],
  [0.999, 'शून्य दशांश नौ सौ निन्यानवे'],
  [44.91, 'चौवालीस दशांश इक्यानवे'],
  [37.06, 'सैंतीस दशांश शून्य छह'],
  [37.068, 'सैंतीस दशांश शून्य छह आठ'],
  [37.68, 'सैंतीस दशांश अड़सठ'],
  [37.683, 'सैंतीस दशांश छह सौ तिरासी'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `एक सौ तेईस रुपये`],
    ['123', `एक सौ तेईस रुपये`],
    ['123.0', `एक सौ तेईस रुपये और शून्य पैसे`],
    ['123.00', `एक सौ तेईस रुपये और शून्य पैसे`],
    ['0.00', `शून्य रुपये और शून्य पैसे`],
    ['-123.00', `ऋण एक सौ तेईस रुपये और शून्य पैसे`],
    ['37.68', `सैंतीस रुपये और अड़सठ पैसे`],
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
  [0.0, 'शून्य रुपये'],
  [0.04, 'शून्य रुपये और चार पैसे'],
  [0.0468, 'शून्य रुपये और पाँच पैसे'],
  [0.4, 'शून्य रुपये और चालीस पैसे'],
  [0.63, 'शून्य रुपये और तिरसठ पैसे'],
  [0.973, 'शून्य रुपये और सत्तानवे पैसे'],
  [0.999, 'एक रुपया'],
  [44.91, 'चौवालीस रुपये और इक्यानवे पैसे'],
  [37.06, 'सैंतीस रुपये और छह पैसे'],
  [37.068, 'सैंतीस रुपये और सात पैसे'],
  [37.68, 'सैंतीस रुपये और अड़सठ पैसे'],
  [37.683, 'सैंतीस रुपये और अड़सठ पैसे'],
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
      row[1] = (row[1] as string).replace(`शून्य रुपये और `, '');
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
      row[1] = `शून्य रुपये`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` और [\u0900-\u097F ]+ पैसे`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` और [\u0900-\u097F ]+ पैसे`), '');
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
  [0, 'शून्यवाँ'],
  [1, 'पहला'],
  [2, 'दूसरा'],
  [3, 'तीसरा'],
  [4, 'चौथा'],
  [5, 'पाँचवाँ'],
  [6, 'छठा'],
  [7, 'सातवाँ'],
  [8, 'आठवाँ'],
  [9, 'नौवाँ'],
  [10, 'दसवाँ'],
  [11, 'ग्यारहवाँ'],
  [12, 'बारहवाँ'],
  [13, 'तेरहवाँ'],
  [14, 'चौदहवाँ'],
  [15, 'पंद्रहवाँ'],
  [16, 'सोलहवाँ'],
  [17, 'सत्रहवाँ'],
  [18, 'अठारहवाँ'],
  [19, 'उन्नीसवाँ'],
  [20, 'बीसवाँ'],
  [21, 'इक्कीसवाँ'],
  [22, 'बाईसवाँ'],
  [23, 'तेईसवाँ'],
  [24, 'चौबीसवाँ'],
  [25, 'पच्चीसवाँ'],
  [30, 'तीसवाँ'],
  [40, 'चालीसवाँ'],
  [44, 'चौवालीसवाँ'],
  [50, 'पचासवाँ'],
  [51, 'इक्यावनवाँ'],
  [60, 'साठवाँ'],
  [70, 'सत्तरवाँ'],
  [80, 'अस्सीवाँ'],
  [90, 'नब्बेवाँ'],
  [91, 'इक्यानवेवाँ'],
  [99, 'निन्यानवेवाँ'],
  [100, 'सौवाँ'],
  [101, 'एक सौ एकवाँ'],
  [102, 'एक सौ दोवाँ'],
  [103, 'एक सौ तीनवाँ'],
  [104, 'एक सौ चारवाँ'],
  [105, 'एक सौ पाँचवाँ'],
  [106, 'एक सौ छहवाँ'],
  [111, 'एक सौ ग्यारहवाँ'],
  [123, 'एक सौ तेईसवाँ'],
  [199, 'एक सौ निन्यानवेवाँ'],
  [200, 'दो सौवाँ'],
  [500, 'पाँच सौवाँ'],
  [1000, 'एक हज़ारवाँ'],
  [1001, 'एक हज़ार एकवाँ'],
  [1100, 'एक हज़ार सौवाँ'],
  [1234, 'एक हज़ार दो सौ चौंतीसवाँ'],
  [10000, 'दस हज़ारवाँ'],
  [100000, 'एक लाखवाँ'],
  [100001, 'एक लाख एकवाँ'],
  [1000000, 'दस लाखवाँ'],
  [10000000, 'एक करोड़वाँ'],
];

describe('Test Ordinals', () => {
  test('uses the regular suffix for compound BigInt and string inputs', () => {
    expect(toWords.toOrdinal(44001n)).toBe('चौवालीस हज़ार एकवाँ');
    expect(toWords.toOrdinal('91005')).toBe('इक्यानवे हज़ार पाँचवाँ');
  });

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

// ============================================================
// COMPREHENSIVE TEST ADDITIONS FOR hi-IN
// ============================================================

// Powers of Ten (Indian System: लाख, करोड़, अरब, खरब)
const testPowersOfTen: [number, string][] = [
  [10, 'दस'],
  [100, 'सौ'],
  [1000, 'एक हज़ार'],
  [10000, 'दस हज़ार'],
  [100000, 'एक लाख'],
  [1000000, 'दस लाख'],
  [10000000, 'एक करोड़'],
  [100000000, 'दस करोड़'],
  [1000000000, 'सौ करोड़'],
  [10000000000, 'एक हज़ार करोड़'],
  [100000000000, 'दस हज़ार करोड़'],
];

describe('Test Powers of Ten (Indian System)', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

// BigInt Tests
const testBigInts: [bigint, string][] = [
  [0n, 'शून्य'],
  [1n, 'एक'],
  [100n, 'सौ'],
  [1000n, 'एक हज़ार'],
  [100000n, 'एक लाख'],
  [10000000n, 'एक करोड़'],
  [1000000000n, 'सौ करोड़'],
];

describe('Test BigInt Values', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

// Negative BigInt Tests
const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'ऋण एक'],
  [-100n, 'ऋण सौ'],
  [-1000n, 'ऋण एक हज़ार'],
  [-100000n, 'ऋण एक लाख'],
  [-10000000n, 'ऋण एक करोड़'],
];

describe('Test Negative BigInt Values', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

// String Input Tests
const testStringInputs: [string, string][] = [
  ['0', 'शून्य'],
  ['1', 'एक'],
  ['100', 'सौ'],
  ['1000', 'एक हज़ार'],
  ['-100', 'ऋण सौ'],
  ['  100  ', 'सौ'],
  ['100000', 'एक लाख'],
];

describe('Test String Number Inputs', () => {
  test.concurrent.each(testStringInputs)('convert "%s" => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

// Zero Variants
describe('Test Zero Variants', () => {
  test('converts 0 correctly', () => {
    expect(toWords.convert(0)).toBe('शून्य');
  });

  test('converts -0 as शून्य', () => {
    expect(toWords.convert(-0)).toBe('शून्य');
  });

  test('converts 0.0 as शून्य', () => {
    expect(toWords.convert(0.0)).toBe('शून्य');
  });

  test('converts 0n as शून्य', () => {
    expect(toWords.convert(0n)).toBe('शून्य');
  });

  test('converts "0" as शून्य', () => {
    expect(toWords.convert('0')).toBe('शून्य');
  });

  test('converts 0 with currency', () => {
    expect(toWords.convert(0, { currency: true })).toBe('शून्य रुपये');
  });

  test('converts 0 with currency and ignoreZeroCurrency', () => {
    expect(toWords.convert(0, { currency: true, ignoreZeroCurrency: true })).toBe('');
  });
});

// Invalid Input Tests
describe('Test Invalid Inputs for hi-IN', () => {
  test('throws for NaN', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow(/Invalid Number/);
  });

  test('throws for Infinity', () => {
    expect(() => toWords.convert(Infinity)).toThrow(/Invalid Number/);
  });

  test('throws for -Infinity', () => {
    expect(() => toWords.convert(-Infinity)).toThrow(/Invalid Number/);
  });

  test('throws for empty string', () => {
    expect(() => toWords.convert('')).toThrow(/Invalid Number/);
  });

  test('throws for invalid string', () => {
    expect(() => toWords.convert('abc')).toThrow(/Invalid Number/);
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

const testFractionStyleHiIN: [number, string][] = [
  [1.1, 'एक और एक दशांश'],
  [1.5, 'एक और पाँच दशांश'],
  [0.001, 'शून्य और एक सहस्रांश'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleHiIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input, { decimalStyle: 'fraction' })).toBe(expected);
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'इक्कीस'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'इक्कीस'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'इक्कीस रुपये और पचास पैसे'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'इक्कीस रुपये और पचास पैसे'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'इक्कीस रुपये और पचास पैसे'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'इक्कीस रुपये और पचास पैसे'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'इक्कीस रुपये और पचास पैसे',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'इक्कीसवाँ'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'इक्कीसवाँ',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'एक दशांश पच्चीस'],
    ["decimalStyle 'digit-by-digit'", () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }), 'एक दशांश दो पाँच'],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
