import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import idId from '../src/locales/id-ID.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/id-ID.js';

const localeCode = 'id-ID';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(idId);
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
  [0, 'Nol'],
  [1, 'Satu'],
  [2, 'Dua'],
  [3, 'Tiga'],
  [4, 'Empat'],
  [5, 'Lima'],
  [6, 'Enam'],
  [7, 'Tujuh'],
  [8, 'Delapan'],
  [9, 'Sembilan'],
  [10, 'Sepuluh'],
  [11, 'Sebelas'],
  [12, 'Dua Belas'],
  [13, 'Tiga Belas'],
  [14, 'Empat Belas'],
  [15, 'Lima Belas'],
  [16, 'Enam Belas'],
  [17, 'Tujuh Belas'],
  [18, 'Delapan Belas'],
  [19, 'Sembilan Belas'],
  [20, 'Dua Puluh'],
  [21, 'Dua Puluh Satu'],
  [25, 'Dua Puluh Lima'],
  [30, 'Tiga Puluh'],
  [35, 'Tiga Puluh Lima'],
  [50, 'Lima Puluh'],
  [99, 'Sembilan Puluh Sembilan'],
  [100, 'Seratus'],
  [101, 'Seratus Satu'],
  [111, 'Seratus Sebelas'],
  [137, 'Seratus Tiga Puluh Tujuh'],
  [200, 'Dua Ratus'],
  [500, 'Lima Ratus'],
  [700, 'Tujuh Ratus'],
  [999, 'Sembilan Ratus Sembilan Puluh Sembilan'],
  [1000, 'Seribu'],
  [1001, 'Seribu Satu'],
  [1100, 'Seribu Seratus'],
  [1111, 'Seribu Seratus Sebelas'],
  [2000, 'Dua Ribu'],
  [4680, 'Empat Ribu Enam Ratus Delapan Puluh'],
  [10000, 'Sepuluh Ribu'],
  [11000, 'Sebelas Ribu'],
  [21000, 'Dua Puluh Satu Ribu'],
  [63892, 'Enam Puluh Tiga Ribu Delapan Ratus Sembilan Puluh Dua'],
  [86100, 'Delapan Puluh Enam Ribu Seratus'],
  [100000, 'Seratus Ribu'],
  [123456, 'Seratus Dua Puluh Tiga Ribu Empat Ratus Lima Puluh Enam'],
  [792581, 'Tujuh Ratus Sembilan Puluh Dua Ribu Lima Ratus Delapan Puluh Satu'],
  [1000000, 'Satu Juta'],
  [2000000, 'Dua Juta'],
  [2741034, 'Dua Juta Tujuh Ratus Empat Puluh Satu Ribu Tiga Puluh Empat'],
  [10000000, 'Sepuluh Juta'],
  [86429753, 'Delapan Puluh Enam Juta Empat Ratus Dua Puluh Sembilan Ribu Tujuh Ratus Lima Puluh Tiga'],
  [100000000, 'Seratus Juta'],
  [975310864, 'Sembilan Ratus Tujuh Puluh Lima Juta Tiga Ratus Sepuluh Ribu Delapan Ratus Enam Puluh Empat'],
  [1000000000, 'Satu Miliar'],
  [
    9876543210,
    'Sembilan Miliar Delapan Ratus Tujuh Puluh Enam Juta Lima Ratus Empat Puluh Tiga Ribu Dua Ratus Sepuluh',
  ],
  [1000000000000, 'Satu Triliun'],
];

describe('Test Integers with options = {}', () => {
  test.concurrent.each(testIntegers)('convert %d => %s', (input, expected) => {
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
    row[1] = `Minus ${row[1]}`;
  });

  test.concurrent.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} Rupiah Saja`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} Rupiah`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Negative Integers with options = { currency: true }', () => {
  const testNegativeIntegersWithCurrency = cloneDeep(testIntegers);
  testNegativeIntegersWithCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = `${row[1]} Rupiah Saja`;
      return;
    }
    row[0] = -row[0];
    row[1] = `Minus ${row[1]} Rupiah Saja`;
  });

  test.concurrent.each(testNegativeIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    row[1] = i === 0 ? '' : `${row[1]} Rupiah Saja`;
  });

  test.concurrent.each(testIntegersWithCurrencyAndIgnoreZeroCurrency)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreZeroCurrency: true,
      }),
    ).toBe(expected);
  });
});

const testFloats: [number, string][] = [
  [0.0, 'Nol'],
  [0.04, 'Nol Koma Nol Empat'],
  [0.0468, 'Nol Koma Nol Empat Enam Delapan'],
  [0.4, 'Nol Koma Empat'],
  [0.63, 'Nol Koma Enam Tiga'],
  [0.973, 'Nol Koma Sembilan Tujuh Tiga'],
  [0.999, 'Nol Koma Sembilan Sembilan Sembilan'],
  [37.06, 'Tiga Puluh Tujuh Koma Nol Enam'],
  [37.068, 'Tiga Puluh Tujuh Koma Nol Enam Delapan'],
  [37.68, 'Tiga Puluh Tujuh Koma Enam Delapan'],
  [37.683, 'Tiga Puluh Tujuh Koma Enam Delapan Tiga'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Seratus Dua Puluh Tiga Rupiah Saja`],
    ['123', `Seratus Dua Puluh Tiga Rupiah Saja`],
    ['123.0', `Seratus Dua Puluh Tiga Rupiah Dan Nol Sen Saja`],
    ['123.00', `Seratus Dua Puluh Tiga Rupiah Dan Nol Sen Saja`],
    ['0.00', `Nol Rupiah Dan Nol Sen Saja`],
    ['-123.00', `Minus Seratus Dua Puluh Tiga Rupiah Dan Nol Sen Saja`],
    ['37.68', `Tiga Puluh Tujuh Rupiah Dan Enam Puluh Delapan Sen Saja`],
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
  test.concurrent.each(testFloats)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testFloatsWithCurrency: [number, string][] = [
  [0.0, 'Nol Rupiah Saja'],
  [0.04, 'Nol Rupiah Dan Empat Sen Saja'],
  [0.0468, 'Nol Rupiah Dan Lima Sen Saja'],
  [0.4, 'Nol Rupiah Dan Empat Puluh Sen Saja'],
  [0.63, 'Nol Rupiah Dan Enam Puluh Tiga Sen Saja'],
  [0.973, 'Nol Rupiah Dan Sembilan Puluh Tujuh Sen Saja'],
  [0.999, 'Satu Rupiah Saja'],
  [37.06, 'Tiga Puluh Tujuh Rupiah Dan Enam Sen Saja'],
  [37.068, 'Tiga Puluh Tujuh Rupiah Dan Tujuh Sen Saja'],
  [37.68, 'Tiga Puluh Tujuh Rupiah Dan Enam Puluh Delapan Sen Saja'],
  [37.683, 'Tiga Puluh Tujuh Rupiah Dan Enam Puluh Delapan Sen Saja'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.concurrent.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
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
      row[1] = (row[1] as string).replace('Nol Rupiah Dan ', '');
    }
  });

  test.concurrent.each(testFloatsWithCurrencyAndIgnoreZeroCurrency)('convert %d => %s', (input, expected) => {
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
      row[1] = 'Nol Rupiah Saja';
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` Dan [\\w ]+ Sen`), '');
    }
  });

  test.concurrent.each(testFloatsWithCurrencyAndIgnoreDecimal)('convert %d => %s', (input, expected) => {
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
    row[1] = (row[1] as string).replace(new RegExp(` Dan [\\w ]+ Sen`), '');
  });

  test.concurrent.each(testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals)(
    'convert %d => %s',
    (input, expected) => {
      expect(
        toWords.convert(input as number, {
          currency: true,
          ignoreZeroCurrency: true,
          ignoreDecimal: true,
        }),
      ).toBe(expected);
    },
  );
});

// Comprehensive Ordinal Tests
const testOrdinalNumbers: [number, string][] = [
  // Numbers 1-20 (special ordinal forms)
  [0, 'Kenol'],
  [1, 'Pertama'],
  [2, 'Kedua'],
  [3, 'Ketiga'],
  [4, 'Keempat'],
  [5, 'Kelima'],
  [6, 'Keenam'],
  [7, 'Ketujuh'],
  [8, 'Kedelapan'],
  [9, 'Kesembilan'],
  [10, 'Kesepuluh'],
  [11, 'Kesebelas'],
  [12, 'Kedua Belas'],
  [13, 'Ketiga Belas'],
  [14, 'Keempat Belas'],
  [15, 'Kelima Belas'],
  [16, 'Keenam Belas'],
  [17, 'Ketujuh Belas'],
  [18, 'Kedelapan Belas'],
  [19, 'Kesembilan Belas'],
  [20, 'Kedua Puluh'],

  // Composite numbers (21-29, 30, 40, 50, etc.)
  [21, 'Kedua Puluh Satu'],
  [22, 'Kedua Puluh Dua'],
  [23, 'Kedua Puluh Tiga'],
  [30, 'Ketiga Puluh'],
  [40, 'Keempat Puluh'],
  [50, 'Kelima Puluh'],
  [60, 'Keenam Puluh'],
  [70, 'Ketujuh Puluh'],
  [80, 'Kedelapan Puluh'],
  [90, 'Kesembilan Puluh'],

  // Numbers ending in 1, 2, 3 (various decades)
  [31, 'Ketiga Puluh Satu'],
  [32, 'Ketiga Puluh Dua'],
  [33, 'Ketiga Puluh Tiga'],
  [41, 'Keempat Puluh Satu'],
  [42, 'Keempat Puluh Dua'],
  [43, 'Keempat Puluh Tiga'],
  [51, 'Kelima Puluh Satu'],
  [52, 'Kelima Puluh Dua'],
  [53, 'Kelima Puluh Tiga'],

  // Round numbers (100, 200, 1000, etc.)
  [100, 'Keseratus'],
  [200, 'Kedua Ratus'],
  [1000, 'Keseribu'],
  [10000, 'Kesepuluh Ribu'],
  [100000, 'Keseratus Ribu'],
  [1000000, 'Kesatu Juta'],
  [10000000, 'Kesepuluh Juta'],

  // Numbers in the hundreds with endings
  [101, 'Keseratus Satu'],
  [102, 'Keseratus Dua'],
  [103, 'Keseratus Tiga'],
  [111, 'Keseratus Sebelas'],
  [112, 'Keseratus Dua Belas'],
  [113, 'Keseratus Tiga Belas'],
  [123, 'Keseratus Dua Puluh Tiga'],

  // Complex numbers
  [1001, 'Keseribu Satu'],
  [1111, 'Keseribu Seratus Sebelas'],
  [1234, 'Keseribu Dua Ratus Tiga Puluh Empat'],
  [12345, 'Kedua Belas Ribu Tiga Ratus Empat Puluh Lima'],
];

describe('Test Ordinal Numbers', () => {
  test.concurrent.each(testOrdinalNumbers)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input as number)).toBe(expected);
  });
});

describe('Test Ordinal Error Cases', () => {
  test('should throw error for negative numbers', () => {
    expect(() => toWords.toOrdinal(-1)).toThrow('Ordinal numbers must be non-negative integers');
  });

  test('should throw error for negative large numbers', () => {
    expect(() => toWords.toOrdinal(-100)).toThrow('Ordinal numbers must be non-negative integers');
  });

  test('should throw error for decimal numbers', () => {
    expect(() => toWords.toOrdinal(1.5)).toThrow('Ordinal numbers must be non-negative integers');
  });

  test('should throw error for decimal numbers with small fraction', () => {
    expect(() => toWords.toOrdinal(10.01)).toThrow('Ordinal numbers must be non-negative integers');
  });

  test('should throw error for decimal numbers with large fraction', () => {
    expect(() => toWords.toOrdinal(99.99)).toThrow('Ordinal numbers must be non-negative integers');
  });
});

// Powers of Ten Tests
const testPowersOfTen: [number, string][] = [
  [10, 'Sepuluh'],
  [100, 'Seratus'],
  [1000, 'Seribu'],
  [10000, 'Sepuluh Ribu'],
  [100000, 'Seratus Ribu'],
  [1000000, 'Satu Juta'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

// BigInt Tests
const testBigInts: [bigint, string][] = [
  [0n, 'Nol'],
  [1n, 'Satu'],
  [100n, 'Seratus'],
  [1000n, 'Seribu'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

// Negative BigInt Tests
const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'Minus Satu'],
  [-100n, 'Minus Seratus'],
  [-1000n, 'Minus Seribu'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

// String Input Tests
const testStringInputs: [string, string][] = [
  ['0', 'Nol'],
  ['1', 'Satu'],
  ['100', 'Seratus'],
  ['-100', 'Minus Seratus'],
];

describe('Test String Inputs', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

// Zero Variants Tests
describe('Test Zero Variants', () => {
  test('convert 0 => Nol', () => {
    expect(toWords.convert(0)).toBe('Nol');
  });

  test('convert -0 => Nol', () => {
    expect(toWords.convert(-0)).toBe('Nol');
  });

  test('convert 0.0 => Nol', () => {
    expect(toWords.convert(0.0)).toBe('Nol');
  });

  test('convert 0n => Nol', () => {
    expect(toWords.convert(0n)).toBe('Nol');
  });

  test('convert "0" => Nol', () => {
    expect(toWords.convert('0')).toBe('Nol');
  });

  test('convert 0 with currency => Nol Rupiah Saja', () => {
    expect(toWords.convert(0, { currency: true })).toBe('Nol Rupiah Saja');
  });
});

// Invalid Input Tests
describe('Test Invalid Inputs', () => {
  test('convert NaN throws error', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow('Invalid Number "NaN"');
  });

  test('convert Infinity throws error', () => {
    expect(() => toWords.convert(Infinity)).toThrow('Invalid Number "Infinity"');
  });

  test('convert -Infinity throws error', () => {
    expect(() => toWords.convert(-Infinity)).toThrow('Invalid Number "-Infinity"');
  });

  test('convert empty string throws error', () => {
    expect(() => toWords.convert('')).toThrow('Invalid Number ""');
  });

  test('convert "abc" throws error', () => {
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

const testFractionStyleIdID: [number, string][] = [
  [1.1, 'Satu Dan Satu Persepuluh'],
  [2.5, 'Dua Dan Lima Persepuluh'],
  [1.01, 'Satu Dan Satu Perseratus'],
  [1.45, 'Satu Dan Empat Puluh Lima Perseratus'],
  [0.05, 'Nol Dan Lima Perseratus'],
  [1.001, 'Satu Dan Satu Perseribu'],
  [1.005, 'Satu Dan Lima Perseribu'],
  [1.0001, 'Satu Dan Satu Persepuluh Ribu'],
  [1.0005, 'Satu Dan Lima Persepuluh Ribu'],
  [1.00001, 'Satu Dan Satu Perseratus Ribu'],
  [1.00005, 'Satu Dan Lima Perseratus Ribu'],
  [1.000001, 'Satu Dan Satu Persejuta'],
  [1.000005, 'Satu Dan Lima Persejuta'],
  [123.45, 'Seratus Dua Puluh Tiga Dan Empat Puluh Lima Perseratus'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleIdID)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'Satu Koma Satu Dua Tiga Empat Lima Enam Tujuh',
    );
    expect(toWords.convert(1.1234567)).toBe('Satu Koma Satu Dua Tiga Empat Lima Enam Tujuh');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('Satu Koma Lima');
    expect(toWords.convert(0.05)).toBe('Nol Koma Nol Lima');
  });
});

describe('Decimal pronunciation', () => {
  test.each([
    [0.375, 'Nol Koma Tiga Tujuh Lima'],
    [-3.101, 'Minus Tiga Koma Satu Nol Satu'],
    ['2.50', 'Dua Koma Lima Nol'],
  ] as [number | string, string][])('reads each decimal digit in %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('keeps the numerator grouped for mapped fractions', () => {
    expect(toWords.convert(3.14, { decimalStyle: 'fraction' })).toBe('Tiga Dan Empat Belas Perseratus');
  });

  test('keeps the currency subunit grouped', () => {
    expect(toWords.convert(3.14, { currency: true })).toBe('Tiga Rupiah Dan Empat Belas Sen Saja');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'Dua Puluh Satu'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'Dua Puluh Satu'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'Dua Puluh Satu Rupiah Dan Lima Puluh Sen Saja',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'dua puluh satu rupiah dan lima puluh sen saja',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'DUA PULUH SATU RUPIAH DAN LIMA PULUH SEN SAJA',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'dua puluh satu rupiah dan lima puluh sen saja',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Dua puluh satu rupiah dan lima puluh sen saja',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Kedua Puluh Satu'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'kedua puluh satu',
    ],
    ["decimalStyle 'digit'", () => styled.convert(1.25, { decimalStyle: 'digit' }), 'Satu Koma Dua Puluh Lima'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'Satu Koma Dua Lima',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
