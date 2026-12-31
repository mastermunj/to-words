import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import knIn from '../src/locales/kn-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/kn-IN.js';

const localeCode = 'kn-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(knIn);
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
  [0, 'ಶೂನ್ಯ'],
  [137, 'ನೂರ ಮೂವತ್ತೇಳು'],
  [700, 'ಏಳುನೂರು'],
  [4680, 'ನಾಲ್ಕು ಸಾವಿರದ ಆರುನೂರ ಎಂಭತ್ತು'],
  [63892, 'ಅರುವತ್ತಮೂರು ಸಾವಿರದ ಎಂಟುನೂರ ತೊಂಬತ್ತೆರಡು'],
  [792581, 'ಏಳು ಲಕ್ಷದ ತೊಂಬತ್ತೆರಡು ಸಾವಿರದ ಐನೂರ ಎಂಭತ್ತೊಂದು'],
  [2741034, 'ಇಪ್ಪತ್ತೇಳು ಲಕ್ಷದ ನಲವತ್ತೊಂದು ಸಾವಿರದ ಮೂವತ್ತನಾಲ್ಕು'],
  [86429753, 'ಎಂಟು ಕೋಟಿ ಅರುವತ್ತನಾಲ್ಕು ಲಕ್ಷದ ಇಪ್ಪತ್ತೊಂಬತ್ತು ಸಾವಿರದ ಏಳುನೂರ ಐವತ್ತಮೂರು'],
  [975310864, 'ತೊಂಬತ್ತೇಳು ಕೋಟಿ ಐವತ್ತಮೂರು ಲಕ್ಷದ ಹತ್ತು ಸಾವಿರದ ಎಂಟುನೂರ ಅರುವತ್ತನಾಲ್ಕು'],
  [9876543210, 'ಒಂಬೈನೂರ ಎಂಭತ್ತೇಳು ಕೋಟಿ ಅರುವತ್ತೈದು ಲಕ್ಷದ ನಲವತ್ತಮೂರು ಸಾವಿರದ ಇನ್ನೂರ ಹತ್ತು'],
  [98765432101, 'ಒಂಬತ್ತು ಸಾವಿರದ ಎಂಟುನೂರ ಎಪ್ಪತ್ತಾರು ಕೋಟಿ ಐವತ್ತನಾಲ್ಕು ಲಕ್ಷದ ಮೂವತ್ತೆರಡು ಸಾವಿರದ ನೂರ ಒಂದು'],
  [987654321012, 'ತೊಂಬತ್ತೆಂಟು ಸಾವಿರದ ಏಳುನೂರ ಅರುವತ್ತೈದು ಕೋಟಿ ನಲವತ್ತಮೂರು ಲಕ್ಷದ ಇಪ್ಪತ್ತೊಂದು ಸಾವಿರದ ಹನ್ನೆರಡು'],
  [9876543210123, 'ಒಂಬತ್ತು ಲಕ್ಷದ ಎಂಭತ್ತೇಳು ಸಾವಿರದ ಆರುನೂರ ಐವತ್ತನಾಲ್ಕು ಕೋಟಿ ಮೂವತ್ತೆರಡು ಲಕ್ಷದ ಹತ್ತು ಸಾವಿರದ ನೂರ ಇಪ್ಪತ್ತಮೂರು'],
  [98765432101234, 'ತೊಂಬತ್ತೆಂಟು ಲಕ್ಷದ ಎಪ್ಪತ್ತಾರು ಸಾವಿರದ ಐನೂರ ನಲವತ್ತಮೂರು ಕೋಟಿ ಇಪ್ಪತ್ತೊಂದು ಲಕ್ಷದ ಸಾವಿರದ ಇನ್ನೂರ ಮೂವತ್ತನಾಲ್ಕು'],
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
    row[1] = `ಋಣ ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ರೂಪಾಯಿಗಳು`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ರೂಪಾಯಿಗಳು`;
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
    row[1] = `${row[1]} ರೂಪಾಯಿಗಳು`;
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
  [0.0, 'ಶೂನ್ಯ'],
  [0.04, 'ಶೂನ್ಯ ದಶಾಂಶ ಶೂನ್ಯ ನಾಲ್ಕು'],
  [0.0468, 'ಶೂನ್ಯ ದಶಾಂಶ ಶೂನ್ಯ ನಾಲ್ಕು ಆರು ಎಂಟು'],
  [0.4, 'ಶೂನ್ಯ ದಶಾಂಶ ನಾಲ್ಕು'],
  [0.63, 'ಶೂನ್ಯ ದಶಾಂಶ ಅರುವತ್ತಮೂರು'],
  [0.973, 'ಶೂನ್ಯ ದಶಾಂಶ ಒಂಬೈನೂರ ಎಪ್ಪತ್ತಮೂರು'],
  [0.999, 'ಶೂನ್ಯ ದಶಾಂಶ ಒಂಬೈನೂರ ತೊಂಬತ್ತೊಂಬತ್ತು'],
  [37.06, 'ಮೂವತ್ತೇಳು ದಶಾಂಶ ಶೂನ್ಯ ಆರು'],
  [37.068, 'ಮೂವತ್ತೇಳು ದಶಾಂಶ ಶೂನ್ಯ ಆರು ಎಂಟು'],
  [37.68, 'ಮೂವತ್ತೇಳು ದಶಾಂಶ ಅರುವತ್ತೆಂಟು'],
  [37.683, 'ಮೂವತ್ತೇಳು ದಶಾಂಶ ಆರುನೂರ ಎಂಭತ್ತಮೂರು'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `ನೂರ ಇಪ್ಪತ್ತಮೂರು ರೂಪಾಯಿಗಳು`],
    ['123', `ನೂರ ಇಪ್ಪತ್ತಮೂರು ರೂಪಾಯಿಗಳು`],
    ['123.0', `ನೂರ ಇಪ್ಪತ್ತಮೂರು ರೂಪಾಯಿಗಳು ಮತ್ತು ಶೂನ್ಯ ಪೈಸೆಗಳು`],
    ['123.00', `ನೂರ ಇಪ್ಪತ್ತಮೂರು ರೂಪಾಯಿಗಳು ಮತ್ತು ಶೂನ್ಯ ಪೈಸೆಗಳು`],
    ['0.00', `ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ಶೂನ್ಯ ಪೈಸೆಗಳು`],
    ['-123.00', `ಋಣ ನೂರ ಇಪ್ಪತ್ತಮೂರು ರೂಪಾಯಿಗಳು ಮತ್ತು ಶೂನ್ಯ ಪೈಸೆಗಳು`],
    ['37.68', `ಮೂವತ್ತೇಳು ರೂಪಾಯಿಗಳು ಮತ್ತು ಅರುವತ್ತೆಂಟು ಪೈಸೆಗಳು`],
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
  [0.0, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು'],
  [0.04, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ನಾಲ್ಕು ಪೈಸೆಗಳು'],
  [0.0468, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ಐದು ಪೈಸೆಗಳು'],
  [0.4, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ನಲವತ್ತು ಪೈಸೆಗಳು'],
  [0.63, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ಅರುವತ್ತಮೂರು ಪೈಸೆಗಳು'],
  [0.973, 'ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು ತೊಂಬತ್ತೇಳು ಪೈಸೆಗಳು'],
  [0.999, 'ಒಂದು ರೂಪಾಯಿ'],
  [37.06, 'ಮೂವತ್ತೇಳು ರೂಪಾಯಿಗಳು ಮತ್ತು ಆರು ಪೈಸೆಗಳು'],
  [37.068, 'ಮೂವತ್ತೇಳು ರೂಪಾಯಿಗಳು ಮತ್ತು ಏಳು ಪೈಸೆಗಳು'],
  [37.68, 'ಮೂವತ್ತೇಳು ರೂಪಾಯಿಗಳು ಮತ್ತು ಅರುವತ್ತೆಂಟು ಪೈಸೆಗಳು'],
  [37.683, 'ಮೂವತ್ತೇಳು ರೂಪಾಯಿಗಳು ಮತ್ತು ಅರುವತ್ತೆಂಟು ಪೈಸೆಗಳು'],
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
      row[1] = (row[1] as string).replace(`ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮತ್ತು `, '');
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
      row[1] = `ಶೂನ್ಯ ರೂಪಾಯಿಗಳು`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` ಮತ್ತು [\u0C80-\u0CFF ]+ ಪೈಸೆಗಳು`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` ಮತ್ತು [\u0C80-\u0CFF ]+ ಪೈಸೆಗಳು`), '');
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
  [0, 'ಶೂನ್ಯನೇ'],
  [1, 'ಮೊದಲನೇ'],
  [2, 'ಎರಡನೇ'],
  [3, 'ಮೂರನೇ'],
  [10, 'ಹತ್ತನೇ'],
  [11, 'ಹನ್ನೊಂದನೇ'],
  [19, 'ಹತ್ತೊಂಬತ್ತನೇ'],
  [20, 'ಇಪ್ಪತ್ತನೇ'],
  [21, 'ಇಪ್ಪತ್ತೊಂದನೇ'],
  [25, 'ಇಪ್ಪತ್ತೈದನೇ'],
  [50, 'ಐವತ್ತನೇ'],
  [55, 'ಐವತ್ತೈದನೇ'],
  [60, 'ಅರುವತ್ತನೇ'],
  [80, 'ಎಂಭತ್ತನೇ'],
  [99, 'ತೊಂಬತ್ತೊಂಬತ್ತನೇ'],
  [100, 'ನೂರನೇ'],
  [101, 'ನೂರ ಒಂದನೇ'],
  [102, 'ನೂರ ಎರಡನೇ'],
  [111, 'ನೂರ ಹನ್ನೊಂದನೇ'],
  [121, 'ನೂರ ಇಪ್ಪತ್ತೊಂದನೇ'],
  [123, 'ನೂರ ಇಪ್ಪತ್ತಮೂರನೇ'],
  [201, 'ಇನ್ನೂರ ಒಂದನೇ'],
  [901, 'ಒಂಬೈನೂರ ಒಂದನೇ'],
  [1000, 'ಸಾವಿರನೇ'],
  [1001, 'ಸಾವಿರದ ಒಂದನೇ'],
  [1101, 'ಸಾವಿರದ ನೂರ ಒಂದನೇ'],
  [100000, 'ಒಂದು ಲಕ್ಷನೇ'],
  [100001, 'ಒಂದು ಲಕ್ಷದ ಒಂದನೇ'],
  [10000000, 'ಒಂದು ಕೋಟಿಯನೇ'],
  [10000001, 'ಒಂದು ಕೋಟಿ ಒಂದನೇ'],
  [10100000, 'ಒಂದು ಕೋಟಿ ಒಂದು ಲಕ್ಷನೇ'],
  [20000000, 'ಎರಡು ಕೋಟಿಯನೇ'],
];

describe('Test Ordinals', () => {
  test.each(testOrdinals)('toOrdinal(%d) => %s', (input, expected) => {
    expect(toWords.toOrdinal(input)).toBe(expected);
  });
});

const powersOfTen: [number, string][] = [
  [10, 'ಹತ್ತು'],
  [100, 'ನೂರು'],
  [1000, 'ಸಾವಿರ'],
  [10000, 'ಹತ್ತು ಸಾವಿರ'],
  [100000, 'ಒಂದು ಲಕ್ಷ'],
  [1000000, 'ಹತ್ತು ಲಕ್ಷ'],
  [10000000, 'ಒಂದು ಕೋಟಿ'],
];

describe('Powers of Ten', () => {
  test.concurrent.each(powersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const bigIntTests: [bigint, string][] = [
  [0n, 'ಶೂನ್ಯ'],
  [1n, 'ಒಂದು'],
  [100n, 'ನೂರು'],
  [1000n, 'ಸಾವಿರ'],
];

describe('BigInt Tests', () => {
  test.concurrent.each(bigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const negativeBigIntTests: [bigint, string][] = [
  [-1n, 'ಋಣ ಒಂದು'],
  [-100n, 'ಋಣ ನೂರು'],
  [-1000n, 'ಋಣ ಸಾವಿರ'],
];

describe('Negative BigInt Tests', () => {
  test.concurrent.each(negativeBigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const stringInputTests: [string, string][] = [
  ['0', 'ಶೂನ್ಯ'],
  ['1', 'ಒಂದು'],
  ['100', 'ನೂರು'],
  ['-100', 'ಋಣ ನೂರು'],
];

describe('String Input Tests', () => {
  test.concurrent.each(stringInputTests)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Zero Variants', () => {
  test.concurrent.each([
    [0, 'ಶೂನ್ಯ'],
    [-0, 'ಶೂನ್ಯ'],
    [0.0, 'ಶೂನ್ಯ'],
    [0n, 'ಶೂನ್ಯ'],
    ['0', 'ಶೂನ್ಯ'],
  ] as [number | bigint | string, string][])('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('zero with currency', () => {
    expect(toWords.convert(0, { currency: true })).toBe('ಶೂನ್ಯ ರೂಪಾಯಿಗಳು');
  });
});

describe('Invalid Input Tests', () => {
  test.concurrent.each([
    [Number.NaN, 'Invalid Number "NaN"'],
    [Infinity, 'Invalid Number "Infinity"'],
    [-Infinity, 'Invalid Number "-Infinity"'],
    ['', 'Invalid Number ""'],
    ['abc', 'Invalid Number "abc"'],
  ] as [number | string, string][])('convert %s throws error', (input, expectedMessage) => {
    expect(() => toWords.convert(input as number)).toThrow(expectedMessage);
  });
});

describe('Functional helpers (locale-level)', () => {
  test('preserves Kannada cardinal spellings and crore before a remainder', () => {
    expect(localeToWords(60)).toBe('ಅರುವತ್ತು');
    expect(localeToWords(80)).toBe('ಎಂಭತ್ತು');
    expect(localeToWords(10100000)).toBe('ಒಂದು ಕೋಟಿ ಒಂದು ಲಕ್ಷ');
  });

  test('uses ordinal endings for string and BigInt inputs', () => {
    expect(localeToOrdinal('0')).toBe('ಶೂನ್ಯನೇ');
    expect(localeToOrdinal('101')).toBe('ನೂರ ಒಂದನೇ');
    expect(localeToOrdinal(1000000000n)).toBe('ನೂರು ಕೋಟಿಯನೇ');
  });

  test('uses cardinal words for rupees and paise, including after rounding', () => {
    expect(localeToCurrency('1.01')).toBe('ಒಂದು ರೂಪಾಯಿ ಮತ್ತು ಒಂದು ಪೈಸೆ');
    expect(localeToCurrency('2.01')).toBe('ಎರಡು ರೂಪಾಯಿಗಳು ಮತ್ತು ಒಂದು ಪೈಸೆ');
    expect(localeToCurrency('0.01', { ignoreZeroCurrency: true })).toBe('ಒಂದು ಪೈಸೆ');
    expect(localeToCurrency('1.995')).toBe('ಎರಡು ರೂಪಾಯಿಗಳು');
    expect(localeToCurrency('10000000.50')).toBe('ಒಂದು ಕೋಟಿ ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು');
  });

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

const testFractionStyleKnIN: [number, string][] = [
  [1.1, 'ಒಂದು ಮತ್ತು ಒಂದು ದಶಾಂಶ'],
  [2.5, 'ಎರಡು ಮತ್ತು ಐದು ದಶಾಂಶ'],
  [1.01, 'ಒಂದು ಮತ್ತು ಒಂದು ಶತಾಂಶ'],
  [1.45, 'ಒಂದು ಮತ್ತು ನಲವತ್ತೈದು ಶತಾಂಶ'],
  [0.05, 'ಶೂನ್ಯ ಮತ್ತು ಐದು ಶತಾಂಶ'],
  [1.001, 'ಒಂದು ಮತ್ತು ಒಂದು ಸಹಸ್ರಾಂಶ'],
  [1.005, 'ಒಂದು ಮತ್ತು ಐದು ಸಹಸ್ರಾಂಶ'],
  [1.0001, 'ಒಂದು ಮತ್ತು ಒಂದು ದಶ-ಸಹಸ್ರಾಂಶ'],
  [1.0005, 'ಒಂದು ಮತ್ತು ಐದು ದಶ-ಸಹಸ್ರಾಂಶ'],
  [1.00001, 'ಒಂದು ಮತ್ತು ಒಂದು ಶತ-ಸಹಸ್ರಾಂಶ'],
  [1.00005, 'ಒಂದು ಮತ್ತು ಐದು ಶತ-ಸಹಸ್ರಾಂಶ'],
  [1.000001, 'ಒಂದು ಮತ್ತು ಒಂದು ದಶ-ಲಕ್ಷಾಂಶ'],
  [1.000005, 'ಒಂದು ಮತ್ತು ಐದು ದಶ-ಲಕ್ಷಾಂಶ'],
  [123.45, 'ನೂರ ಇಪ್ಪತ್ತಮೂರು ಮತ್ತು ನಲವತ್ತೈದು ಶತಾಂಶ'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleKnIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to the default grouped reading for 7 decimal places', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'ಒಂದು ದಶಾಂಶ ಹನ್ನೆರಡು ಲಕ್ಷದ ಮೂವತ್ತನಾಲ್ಕು ಸಾವಿರದ ಐನೂರ ಅರುವತ್ತೇಳು',
    );
    expect(toWords.convert(1.1234567)).toBe('ಒಂದು ದಶಾಂಶ ಹನ್ನೆರಡು ಲಕ್ಷದ ಮೂವತ್ತನಾಲ್ಕು ಸಾವಿರದ ಐನೂರ ಅರುವತ್ತೇಳು');
  });
});

describe('Output style options', () => {
  test('groups decimal digits by default and preserves leading zeros', () => {
    expect(toWords.convert(1.5)).toBe('ಒಂದು ದಶಾಂಶ ಐದು');
    expect(toWords.convert(2.35)).toBe('ಎರಡು ದಶಾಂಶ ಮೂವತ್ತೈದು');
    expect(toWords.convert(2.35, { decimalStyle: 'digit-by-digit' })).toBe('ಎರಡು ದಶಾಂಶ ಮೂರು ಐದು');
    expect(toWords.convert(0.05)).toBe('ಶೂನ್ಯ ದಶಾಂಶ ಶೂನ್ಯ ಐದು');
  });

  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'ಇಪ್ಪತ್ತೊಂದು'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'ಇಪ್ಪತ್ತೊಂದು'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'ಇಪ್ಪತ್ತೊಂದು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'ಇಪ್ಪತ್ತೊಂದು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'ಇಪ್ಪತ್ತೊಂದು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'ಇಪ್ಪತ್ತೊಂದು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'ಇಪ್ಪತ್ತೊಂದು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'ಇಪ್ಪತ್ತೊಂದನೇ'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'ಇಪ್ಪತ್ತೊಂದನೇ',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'ಒಂದು ದಶಾಂಶ ಇಪ್ಪತ್ತೈದು'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'ಒಂದು ದಶಾಂಶ ಎರಡು ಐದು',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
