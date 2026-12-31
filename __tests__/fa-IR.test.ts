import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import faIr from '../src/locales/fa-IR.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/fa-IR.js';

const localeCode = 'fa-IR';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(faIr);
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
  [0, 'صفر'],
  [137, 'صد و سی و هفت'],
  [700, 'هفتصد'],
  [4680, 'چهار هزار و ششصد و هشتاد'],
  [63892, 'شصت و سه هزار و هشتصد و نود و دو'],
  [792581, 'هفتصد و نود و دو هزار و پانصد و هشتاد و یک'],
  [2741034, 'دو میلیون و هفتصد و چهل و یک هزار و سی و چهار'],
  [86429753, 'هشتاد و شش میلیون و چهارصد و بیست و نه هزار و هفتصد و پنجاه و سه'],
  [975310864, 'نهصد و هفتاد و پنج میلیون و سیصد و ده هزار و هشتصد و شصت و چهار'],
  [9876543210, 'نه میلیارد و هشتصد و هفتاد و شش میلیون و پانصد و چهل و سه هزار و دویست و ده'],
  [98765432101, 'نود و هشت میلیارد و هفتصد و شصت و پنج میلیون و چهارصد و سی و دو هزار و صد و یک'],
  [987654321012, 'نهصد و هشتاد و هفت میلیارد و ششصد و پنجاه و چهار میلیون و سیصد و بیست و یک هزار و دوازده'],
  [
    9876543210123,
    'نه تریلیون و هشتصد و هفتاد و شش میلیارد و پانصد و چهل و سه میلیون و دویست و ده هزار و صد و بیست و سه',
  ],
  [
    98765432101234,
    'نود و هشت تریلیون و هفتصد و شصت و پنج میلیارد و چهارصد و سی و دو میلیون و صد و یک هزار و دویست و سی و چهار',
  ],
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
    row[1] = `منفی ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} تومان`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} تومان`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    row[1] = i === 0 ? '' : `${row[1]} تومان`;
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
  [0.0, 'صفر'],
  [0.04, 'چهار صدم'],
  [0.0468, 'چهارصد و شصت و هشت ده‌هزارم'],
  [0.4, 'چهار دهم'],
  [0.63, 'شصت و سه صدم'],
  [0.973, 'نهصد و هفتاد و سه هزارم'],
  [0.999, 'نهصد و نود و نه هزارم'],
  [37.06, 'سی و هفت و شش صدم'],
  [37.068, 'سی و هفت و شصت و هشت هزارم'],
  [37.68, 'سی و هفت و شصت و هشت صدم'],
  [37.683, 'سی و هفت و ششصد و هشتاد و سه هزارم'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `صد و بیست و سه تومان`],
    ['123', `صد و بیست و سه تومان`],
    ['123.0', `صد و بیست و سه تومان`],
    ['123.00', `صد و بیست و سه تومان`],
    ['0.00', `صفر تومان`],
    ['-123.00', `منفی صد و بیست و سه تومان`],
    ['37.68', `سی و هفت و شصت و هشت صدم تومان`],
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

  test.each([-0.5, '-0.5'])('preserves the sign for negative sub-unit input %s', (input) => {
    expect(toWords.convert(input)).toBe('منفی پنج دهم');
  });
});

const testFloatsWithCurrency: [number, string][] = [
  [0.0, 'صفر تومان'],
  [0.04, 'چهار صدم تومان'],
  [0.0468, 'پنج صدم تومان'],
  [0.4, 'چهار دهم تومان'],
  [0.63, 'شصت و سه صدم تومان'],
  [0.973, 'نود و هفت صدم تومان'],
  [0.999, 'یک تومان'],
  [37.06, 'سی و هفت و شش صدم تومان'],
  [37.068, 'سی و هفت و هفت صدم تومان'],
  [37.68, 'سی و هفت و شصت و هشت صدم تومان'],
  [37.683, 'سی و هفت و شصت و هشت صدم تومان'],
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
      row[1] = (row[1] as string).replace(`صفر تومان`, '');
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
  const testFloatsWithCurrencyAndIgnoreDecimal = cloneDeep(testFloatsWithCurrency).map((row) => {
    if (row[0] >= 0 && row[0] < 1) {
      return [row[0], 'صفر تومان'];
    }
    return [row[0], 'سی و هفت تومان'];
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
  const testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals = cloneDeep(testFloatsWithCurrency).map((row) => {
    if (row[0] >= 0 && row[0] < 1) {
      return [row[0], ''];
    }
    return [row[0], 'سی و هفت تومان'];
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
  [0, 'صفرم'],
  [1, 'اول'],
  [2, 'دوم'],
  [3, 'سوم'],
  [4, 'چهارم'],
  [5, 'پنجم'],
  [6, 'ششم'],
  [7, 'هفتم'],
  [8, 'هشتم'],
  [9, 'نهم'],
  [10, 'دهم'],
  [11, 'یازدهم'],
  [12, 'دوازدهم'],
  [13, 'سیزدهم'],
  [14, 'چهاردهم'],
  [15, 'پانزدهم'],
  [16, 'شانزدهم'],
  [17, 'هفدهم'],
  [18, 'هجدهم'],
  [19, 'نوزدهم'],
  [20, 'بیستم'],
  [21, 'بیست و یکم'],
  [22, 'بیست و دوم'],
  [23, 'بیست و سوم'],
  [30, 'سی‌ام'],
  [31, 'سی و یکم'],
  [40, 'چهلم'],
  [50, 'پنجاهم'],
  [60, 'شصتم'],
  [70, 'هفتادم'],
  [80, 'هشتادم'],
  [90, 'نودم'],
  [99, 'نود و نهم'],
  [100, 'صدم'],
  [101, 'صد و یکم'],
  [111, 'صد و یازدهم'],
  [123, 'صد و بیست و سوم'],
  [200, 'دویستم'],
  [500, 'پانصدم'],
  [1000, 'یک هزارم'],
  [1001, 'یک هزار و یکم'],
  [10000, 'ده هزارم'],
  [100000, 'صد هزارم'],
  [1000000, 'یک میلیونم'],
  [1000000000, 'یک میلیاردم'],
  [1000001, 'یک میلیون و یکم'],
  [1000000000000, 'یک تریلیونم'],
  [1000000000000000, 'یک کوادریلیونم'],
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
  [10, 'ده'],
  [100, 'صد'],
  [1000, 'یک هزار'],
  [10000, 'ده هزار'],
  [100000, 'صد هزار'],
  [1000000, 'یک میلیون'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'صفر'],
  [1n, 'یک'],
  [100n, 'صد'],
  [1000n, 'یک هزار'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'منفی یک'],
  [-100n, 'منفی صد'],
  [-1000n, 'منفی یک هزار'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'صفر'],
  ['1', 'یک'],
  ['100', 'صد'],
  ['-100', 'منفی صد'],
];

describe('Test String Inputs', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  const testZeroVariants: [number | bigint | string, string][] = [
    [0, 'صفر'],
    [-0, 'صفر'],
    [0.0, 'صفر'],
    [0n, 'صفر'],
    ['0', 'صفر'],
  ];

  test.concurrent.each(testZeroVariants)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('zero with currency', () => {
    expect(toWords.convert(0, { currency: true })).toBe('صفر تومان');
  });
});

describe('Test Invalid Inputs', () => {
  const testInvalidInputs: [number | string, string][] = [
    [Number.NaN, 'Invalid Number "NaN"'],
    [Infinity, 'Invalid Number "Infinity"'],
    [-Infinity, 'Invalid Number "-Infinity"'],
    ['', 'Invalid Number ""'],
    ['abc', 'Invalid Number "abc"'],
  ];

  test.concurrent.each(testInvalidInputs)('convert %s throws error', (input, expectedMessage) => {
    expect(() => toWords.convert(input)).toThrow(expectedMessage);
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

const testFractionStyleFaIR: [number, string][] = [
  [1.1, 'یک و یک دهم'],
  [2.5, 'دو و پنج دهم'],
  [1.01, 'یک و یک صدم'],
  [1.45, 'یک و چهل و پنج صدم'],
  [0.05, 'پنج صدم'],
  [1.001, 'یک و یک هزارم'],
  [1.005, 'یک و پنج هزارم'],
  [1.0001, 'یک و یک ده‌هزارم'],
  [1.0005, 'یک و پنج ده‌هزارم'],
  [1.00001, 'یک و یک صدهزارم'],
  [1.00005, 'یک و پنج صدهزارم'],
  [1.000001, 'یک و یک میلیونم'],
  [1.000005, 'یک و پنج میلیونم'],
  [123.45, 'صد و بیست و سه و چهل و پنج صدم'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleFaIR)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'یک و یک میلیون و دویست و سی و چهار هزار و پانصد و شصت و هفت ده‌میلیونیوم',
    );
    expect(toWords.convert(1.1234567)).toBe('یک و یک میلیون و دویست و سی و چهار هزار و پانصد و شصت و هفت ده‌میلیونیوم');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('یک و پنج دهم');
    expect(toWords.convert(0.05)).toBe('پنج صدم');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'بیست و یک'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'بیست و یک'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'بیست و یک و پنج دهم تومان'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'بیست و یک و پنج دهم تومان'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'بیست و یک و پنج دهم تومان'],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'بیست و یک و پنج دهم تومان',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'بیست و یک و پنج دهم تومان',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'بیست و یکم'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'بیست و یکم',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'یک و بیست و پنج صدم'],
    ["decimalStyle 'digit-by-digit'", () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }), 'یک و دو پنج'],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});

describe('Custom currencies in Persian', () => {
  const currencyOptions = {
    name: 'دلار',
    singular: 'دلار',
    plural: 'دلار',
    symbol: '$',
    fractionalUnit: { name: 'سنت', singular: 'سنت', plural: 'سنت', symbol: '' },
  };

  test.each([
    ['1', 'یک دلار'],
    ['1.50', 'یک دلار و پنجاه سنت'],
    ['0.05', 'پنج سنت'],
    ['-1.005', 'منفی یک دلار و یک سنت'],
    ['1.999', 'دو دلار'],
  ])('uses the supplied currency for %s', (amount, expected) => {
    expect(localeToCurrency(amount, { currencyOptions })).toBe(expected);
  });

  test('respects explicit zero subunits and custom precision', () => {
    expect(localeToCurrency('1.00', { currencyOptions, includeZeroFractional: true })).toBe('یک دلار و صفر سنت');
    expect(localeToCurrency('1.05', { currencyOptions: { ...currencyOptions, precision: 3 } })).toBe(
      'یک دلار و پنجاه سنت',
    );
  });
});
