import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import mrIn from '../src/locales/mr-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/mr-IN.js';

const localeCode = 'mr-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(mrIn);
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
  [33, 'तेहतीस'],
  [41, 'एकेचाळीस'],
  [46, 'शेहेचाळीस'],
  [51, 'एकावन्न'],
  [54, 'चौपन्न'],
  [61, 'एकसष्ट'],
  [62, 'बासष्ट'],
  [63, 'त्रेसष्ट'],
  [64, 'चौसष्ट'],
  [65, 'पासष्ट'],
  [66, 'सहासष्ट'],
  [67, 'सदुसष्ट'],
  [68, 'अडुसष्ट'],
  [71, 'एकाहत्तर'],
  [75, 'पंचाहत्तर'],
  [77, 'सत्त्याहत्तर'],
  [81, 'एक्याऐंशी'],
  [91, 'एक्याण्णव'],
  [95, 'पंच्याण्णव'],
  [97, 'सत्त्याण्णव'],
  [99, 'नव्व्याण्णव'],
  [137, 'एकशे सदतीस'],
  [700, 'सातशे'],
  [1100, 'एक हजार शंभर'],
  [2100, 'दोन हजार शंभर'],
  [4680, 'चार हजार सहाशे ऐंशी'],
  [33791, 'तेहतीस हजार सातशे एक्याण्णव'],
  [63892, 'त्रेसष्ट हजार आठशे ब्याण्णव'],
  [792581, 'सात लाख ब्याण्णव हजार पाचशे एक्याऐंशी'],
  [2741034, 'सत्तावीस लाख एकेचाळीस हजार चौतीस'],
  [86429753, 'आठ कोटी चौसष्ट लाख एकोणतीस हजार सातशे त्रेपन्न'],
  [975310864, 'सत्त्याण्णव कोटी त्रेपन्न लाख दहा हजार आठशे चौसष्ट'],
  [9876543210, 'नऊशे सत्त्याऐंशी कोटी पासष्ट लाख त्रेचाळीस हजार दोनशे दहा'],
  [98765432101, 'नऊ हजार आठशे शहात्तर कोटी चौपन्न लाख बत्तीस हजार एकशे एक'],
  [987654321012, 'अठ्ठ्याण्णव हजार सातशे पासष्ट कोटी त्रेचाळीस लाख एकवीस हजार बारा'],
  [9876543210123, 'नऊ लाख सत्त्याऐंशी हजार सहाशे चौपन्न कोटी बत्तीस लाख दहा हजार एकशे तेवीस'],
  [98765432101234, 'अठ्ठ्याण्णव लाख शहात्तर हजार पाचशे त्रेचाळीस कोटी एकवीस लाख एक हजार दोनशे चौतीस'],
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
    row[1] = `वजा ${row[1]}`;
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
    row[1] = i === 0 ? '' : `${row[1]} रुपये`;
  });
  testIntegersWithCurrencyAndIgnoreZeroCurrency[0][1] = '';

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
  [0.04, 'शून्य पूर्णांक शून्य चार'],
  [0.0468, 'शून्य पूर्णांक शून्य चार सहा आठ'],
  [0.4, 'शून्य पूर्णांक चार'],
  [0.63, 'शून्य पूर्णांक त्रेसष्ट'],
  [0.973, 'शून्य पूर्णांक नऊशे त्र्याहत्तर'],
  [0.999, 'शून्य पूर्णांक नऊशे नव्व्याण्णव'],
  [37.06, 'सदतीस पूर्णांक शून्य सहा'],
  [37.068, 'सदतीस पूर्णांक शून्य सहा आठ'],
  [37.68, 'सदतीस पूर्णांक अडुसष्ट'],
  [37.683, 'सदतीस पूर्णांक सहाशे त्र्याऐंशी'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `एकशे तेवीस रुपये`],
    ['123', `एकशे तेवीस रुपये`],
    ['123.0', `एकशे तेवीस रुपये आणि शून्य पैसे`],
    ['123.00', `एकशे तेवीस रुपये आणि शून्य पैसे`],
    ['0.00', `शून्य रुपये आणि शून्य पैसे`],
    ['-123.00', `वजा एकशे तेवीस रुपये आणि शून्य पैसे`],
    ['37.68', `सदतीस रुपये आणि अडुसष्ट पैसे`],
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
  [0.04, 'शून्य रुपये आणि चार पैसे'],
  [0.0468, 'शून्य रुपये आणि पाच पैसे'],
  [0.4, 'शून्य रुपये आणि चाळीस पैसे'],
  [0.63, 'शून्य रुपये आणि त्रेसष्ट पैसे'],
  [0.973, 'शून्य रुपये आणि सत्त्याण्णव पैसे'],
  [0.999, 'एक रुपया'],
  [37.06, 'सदतीस रुपये आणि सहा पैसे'],
  [37.068, 'सदतीस रुपये आणि सात पैसे'],
  [37.68, 'सदतीस रुपये आणि अडुसष्ट पैसे'],
  [37.683, 'सदतीस रुपये आणि अडुसष्ट पैसे'],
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
      row[1] = (row[1] as string).replace(`शून्य रुपये आणि `, '');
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
      row[1] = (row[1] as string).replace(new RegExp(` आणि [\u0900-\u097F ]+ पैसे`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` आणि [\u0900-\u097F ]+ पैसे`), '');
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
  [0, 'शून्यावा'],
  [1, 'पहिला'],
  [2, 'दुसरा'],
  [3, 'तिसरा'],
  [4, 'चौथा'],
  [5, 'पाचवा'],
  [10, 'दहावा'],
  [20, 'विसावा'],
  [21, 'एकवीसावा'],
  [23, 'तेवीसावा'],
  [33, 'तेहतीसावा'],
  [41, 'एकेचाळिसावा'],
  [46, 'शेहेचाळिसावा'],
  [50, 'पन्नासावा'],
  [51, 'एकावन्नावा'],
  [54, 'चौपन्नावा'],
  [61, 'एकसष्टावा'],
  [71, 'एकाहत्तरावा'],
  [75, 'पंचाहत्तरावा'],
  [77, 'सत्त्याहत्तरावा'],
  [81, 'एक्याऐंशीवा'],
  [91, 'एक्याण्णवावा'],
  [95, 'पंच्याण्णवावा'],
  [97, 'सत्त्याण्णवावा'],
  [99, 'नव्व्याण्णवावा'],
  [100, 'शंभरावा'],
  [101, 'एकशे पहिला'],
  [123, 'एकशे तेवीसावा'],
  [500, 'पाचशेवा'],
  [1000, 'एक हजारावा'],
  [1234, 'एक हजार दोनशे चौतीसावा'],
  [51075, 'एकावन्न हजार पंचाहत्तरावा'],
  [77091, 'सत्त्याहत्तर हजार एक्याण्णवावा'],
  [100000, 'एक लाखावा'],
  [10000000, 'एक कोटीवा'],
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
  [10, 'दहा'],
  [100, 'शंभर'],
  [1000, 'एक हजार'],
  [10000, 'दहा हजार'],
  [100000, 'एक लाख'],
  [1000000, 'दहा लाख'],
  [10000000, 'एक कोटी'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'शून्य'],
  [1n, 'एक'],
  [100n, 'शंभर'],
  [1000n, 'एक हजार'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'वजा एक'],
  [-100n, 'वजा शंभर'],
  [-1000n, 'वजा एक हजार'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'शून्य'],
  ['1', 'एक'],
  ['100', 'शंभर'],
  ['-100', 'वजा शंभर'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test('convert 0 => शून्य', () => {
    expect(toWords.convert(0)).toBe('शून्य');
  });

  test('convert -0 => शून्य', () => {
    expect(toWords.convert(-0)).toBe('शून्य');
  });

  test('convert 0.0 => शून्य', () => {
    expect(toWords.convert(0.0)).toBe('शून्य');
  });

  test('convert 0n => शून्य', () => {
    expect(toWords.convert(0n)).toBe('शून्य');
  });

  test('convert "0" => शून्य', () => {
    expect(toWords.convert('0')).toBe('शून्य');
  });

  test('convert 0 with currency => शून्य रुपये', () => {
    expect(toWords.convert(0, { currency: true })).toBe('शून्य रुपये');
  });
});

describe('Test Invalid Inputs', () => {
  test('convert NaN should throw', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow('Invalid Number "NaN"');
  });

  test('convert Infinity should throw', () => {
    expect(() => toWords.convert(Infinity)).toThrow('Invalid Number "Infinity"');
  });

  test('convert -Infinity should throw', () => {
    expect(() => toWords.convert(-Infinity)).toThrow('Invalid Number "-Infinity"');
  });

  test('convert "" should throw', () => {
    expect(() => toWords.convert('')).toThrow('Invalid Number ""');
  });

  test('convert "abc" should throw', () => {
    expect(() => toWords.convert('abc')).toThrow('Invalid Number "abc"');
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

const testFractionStyleMrIN: [number, string][] = [
  [1.1, 'एक आणि एक दशांश'],
  [2.5, 'दोन आणि पाच दशांश'],
  [1.01, 'एक आणि एक शतांश'],
  [1.45, 'एक आणि पंचेचाळीस शतांश'],
  [0.05, 'शून्य आणि पाच शतांश'],
  [1.001, 'एक आणि एक सहस्रांश'],
  [1.005, 'एक आणि पाच सहस्रांश'],
  [1.0001, 'एक आणि एक दश-सहस्रांश'],
  [1.0005, 'एक आणि पाच दश-सहस्रांश'],
  [1.00001, 'एक आणि एक शत-सहस्रांश'],
  [1.00005, 'एक आणि पाच शत-सहस्रांश'],
  [1.000001, 'एक आणि एक दशलक्षांश'],
  [1.000005, 'एक आणि पाच दशलक्षांश'],
  [123.45, 'एकशे तेवीस आणि पंचेचाळीस शतांश'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleMrIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe('एक पूर्णांक बारा लाख चौतीस हजार पाचशे सदुसष्ट');
    expect(toWords.convert(1.1234567)).toBe('एक पूर्णांक बारा लाख चौतीस हजार पाचशे सदुसष्ट');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('एक पूर्णांक पाच');
    expect(toWords.convert(0.05)).toBe('शून्य पूर्णांक शून्य पाच');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'एकवीस'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'एकवीस'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'एकवीस रुपये आणि पन्नास पैसे'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'एकवीस रुपये आणि पन्नास पैसे'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'एकवीस रुपये आणि पन्नास पैसे'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'एकवीस रुपये आणि पन्नास पैसे'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'एकवीस रुपये आणि पन्नास पैसे',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'एकवीसावा'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'एकवीसावा',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'एक पूर्णांक पंचवीस'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'एक पूर्णांक दोन पाच',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
