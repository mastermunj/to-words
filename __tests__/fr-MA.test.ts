import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import frMa from '../src/locales/fr-MA.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/fr-MA.js';

const localeCode = 'fr-MA';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(frMa);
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
  [0, 'Zéro'],
  [1, 'Un'],
  [21, 'Vingt Et Un'],
  [100, 'Cent'],
  [137, 'Cent Trente-Sept'],
  [700, 'Sept Cents'],
  [1000, 'Mille'],
  [4680, 'Quatre Mille Six Cent Quatre-Vingts'],
  [63892, 'Soixante-Trois Mille Huit Cent Quatre-Vingt-Douze'],
  [792581, 'Sept Cent Quatre-Vingt-Douze Mille Cinq Cent Quatre-Vingt-Un'],
  [1000000, 'Un Million'],
  [1342823, 'Un Million Trois Cent Quarante-Deux Mille Huit Cent Vingt-Trois'],
  [2741034, 'Deux Millions Sept Cent Quarante Et Un Mille Trente-Quatre'],
  [86429753, 'Quatre-Vingt-Six Millions Quatre Cent Vingt-Neuf Mille Sept Cent Cinquante-Trois'],
  [975310864, 'Neuf Cent Soixante-Quinze Millions Trois Cent Dix Mille Huit Cent Soixante-Quatre'],
  [1000000000, 'Un Milliard'],
  [9876543210, 'Neuf Milliards Huit Cent Soixante-Seize Millions Cinq Cent Quarante-Trois Mille Deux Cent Dix'],
  [
    98765432101,
    'Quatre-Vingt-Dix-Huit Milliards Sept Cent Soixante-Cinq Millions Quatre Cent Trente-Deux Mille Cent Un',
  ],
  [
    987654321012,
    'Neuf Cent Quatre-Vingt-Sept Milliards Six Cent Cinquante-Quatre Millions Trois Cent Vingt Et Un Mille Douze',
  ],
  [
    9876543210123,
    'Neuf Billions Huit Cent Soixante-Seize Milliards Cinq Cent Quarante-Trois Millions Deux Cent Dix Mille Cent Vingt-Trois',
  ],
  [
    98765432101234,
    'Quatre-Vingt-Dix-Huit Billions Sept Cent Soixante-Cinq Milliards Quatre Cent Trente-Deux Millions Cent Un Mille Deux Cent Trente-Quatre',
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
    row[1] = `Moins ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

// A round amount of a million or more takes De before the currency (Un Million De Dirhams).
const scaleConnector = (amount: number): string => (amount !== 0 && amount % 1000000 === 0 ? ' De' : '');

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = row[0] === 0 || row[0] === 1 ? `${row[1]} Dirham` : `${row[1]}${scaleConnector(row[0] as number)} Dirhams`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = row[0] === 0 || row[0] === 1 ? `${row[1]} Dirham` : `${row[1]}${scaleConnector(row[0] as number)} Dirhams`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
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
    row[1] = row[0] === 1 ? `Un Dirham` : `${row[1]}${scaleConnector(row[0] as number)} Dirhams`;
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
  [0.0, 'Zéro'],
  [0.04, 'Zéro Virgule Zéro Quatre'],
  [0.4, 'Zéro Virgule Quatre'],
  [0.73, 'Zéro Virgule Soixante-Treize'],
  [0.999, 'Zéro Virgule Neuf Cent Quatre-Vingt-Dix-Neuf'],
  [37.06, 'Trente-Sept Virgule Zéro Six'],
  [37.68, 'Trente-Sept Virgule Soixante-Huit'],
  [37.683, 'Trente-Sept Virgule Six Cent Quatre-Vingt-Trois'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Cent Vingt-Trois Dirhams`],
    ['123', `Cent Vingt-Trois Dirhams`],
    ['123.0', `Cent Vingt-Trois Dirhams Et Zéro Centime`],
    ['123.00', `Cent Vingt-Trois Dirhams Et Zéro Centime`],
    ['0.00', `Zéro Dirham Et Zéro Centime`],
    ['-123.00', `Moins Cent Vingt-Trois Dirhams Et Zéro Centime`],
    ['37.68', `Trente-Sept Dirhams Et Soixante-Huit Centimes`],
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
  [0.0, 'Zéro Dirham'],
  [0.04, 'Zéro Dirham Et Quatre Centimes'],
  [0.4, 'Zéro Dirham Et Quarante Centimes'],
  [0.63, 'Zéro Dirham Et Soixante-Trois Centimes'],
  [0.973, 'Zéro Dirham Et Quatre-Vingt-Dix-Sept Centimes'],
  [0.999, 'Un Dirham'],
  [1, 'Un Dirham'],
  [37.06, 'Trente-Sept Dirhams Et Six Centimes'],
  [37.68, 'Trente-Sept Dirhams Et Soixante-Huit Centimes'],
  [37.683, 'Trente-Sept Dirhams Et Soixante-Huit Centimes'],
  [100, 'Cent Dirhams'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testFloatsWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testFloatsWithCurrency);
  testFloatsWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = '';
      return;
    }
    if (row[0] > 0 && row[0] < 1) {
      row[1] = (row[1] as string).replace('Zéro Dirham Et ', '');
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
      row[1] = 'Zéro Dirham';
    } else if (row[0] === 1) {
      row[1] = 'Un Dirham';
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` Et [\\w\\- ]+ Centimes?`), '');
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
  testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals.map((row) => {
    if (row[0] >= 0 && row[0] < 1) {
      row[1] = '';
    } else if (row[0] === 1) {
      row[1] = 'Un Dirham';
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` Et [\\w\\- ]+ Centimes?`), '');
    }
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

const testOrdinals: [number, string][] = [
  // Numbers 1-20
  [1, 'Premier'],
  [2, 'Deuxième'],
  [3, 'Troisième'],
  [4, 'Quatrième'],
  [5, 'Cinquième'],
  [6, 'Sixième'],
  [7, 'Septième'],
  [8, 'Huitième'],
  [9, 'Neuvième'],
  [10, 'Dixième'],
  [11, 'Onzième'],
  [12, 'Douzième'],
  [13, 'Treizième'],
  [14, 'Quatorzième'],
  [15, 'Quinzième'],
  [16, 'Seizième'],
  [17, 'Dix-Septième'],
  [18, 'Dix-Huitième'],
  [19, 'Dix-Neuvième'],
  [20, 'Vingtième'],
  // Composite numbers (21-29)
  [21, 'Vingt Et Unième'],
  [22, 'Vingt-Deuxième'],
  [23, 'Vingt-Troisième'],
  [24, 'Vingt-Quatrième'],
  [25, 'Vingt-Cinquième'],
  [26, 'Vingt-Sixième'],
  [27, 'Vingt-Septième'],
  [28, 'Vingt-Huitième'],
  [29, 'Vingt-Neuvième'],
  // Tens (round numbers)
  [30, 'Trentième'],
  [31, 'Trente Et Unième'],
  [40, 'Quarantième'],
  [41, 'Quarante Et Unième'],
  [50, 'Cinquantième'],
  [51, 'Cinquante Et Unième'],
  [60, 'Soixantième'],
  [61, 'Soixante Et Unième'],
  // Special French numbers (60-79 based on 60, 80-99 based on 80)
  [70, 'Soixante-Dixième'],
  [71, 'Soixante Et Onzième'],
  [72, 'Soixante-Douzième'],
  [73, 'Soixante-Treizième'],
  [79, 'Soixante-Dix-Neuvième'],
  [80, 'Quatre-Vingtième'],
  [81, 'Quatre-Vingt-Unième'],
  [82, 'Quatre-Vingt-Deuxième'],
  [89, 'Quatre-Vingt-Neuvième'],
  [90, 'Quatre-Vingt-Dixième'],
  [91, 'Quatre-Vingt-Onzième'],
  [92, 'Quatre-Vingt-Douzième'],
  [99, 'Quatre-Vingt-Dix-Neuvième'],
  // Round numbers (100, 200, etc.)
  [100, 'Centième'],
  [200, 'Deux Centième'],
  [300, 'Trois Centième'],
  [500, 'Cinq Centième'],
  // Complex numbers
  [101, 'Cent Unième'],
  [110, 'Cent Dixième'],
  [111, 'Cent Onzième'],
  [123, 'Cent Vingt-Troisième'],
  [150, 'Cent Cinquantième'],
  [199, 'Cent Quatre-Vingt-Dix-Neuvième'],
  // Thousands
  [1000, 'Millième'],
  [1001, 'Mille Unième'],
  [1010, 'Mille Dixième'],
  [1100, 'Mille Centième'],
  [1234, 'Mille Deux Cent Trente-Quatrième'],
  [2000, 'Deux Millième'],
  [10000, 'Dix Millième'],
  [100000, 'Cent Millième'],
  // Millions and beyond
  [1000000, 'Millionième'],
  [1000001, 'Un Million Unième'],
  [1001000, 'Un Million Millième'],
  [2000000, 'Deux Millionième'],
  [10000000, 'Dix Millionième'],
  [100000000, 'Cent Millionième'],
  [1000000000, 'Milliardième'],
  [1000000000000, 'Billionième'],
];

describe('Test Ordinals', () => {
  test.concurrent.each(testOrdinals)('toOrdinal %d => %s', (input, expected) => {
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

  test('should throw error for negative decimal numbers', () => {
    expect(() => toWords.toOrdinal(-3.14)).toThrow('Ordinal numbers must be non-negative integers');
  });
});

const testPowersOfTen: [number, string][] = [
  [10, 'Dix'],
  [100, 'Cent'],
  [1000, 'Mille'],
  [10000, 'Dix Mille'],
  [100000, 'Cent Mille'],
  [1000000, 'Un Million'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'Zéro'],
  [1n, 'Un'],
  [100n, 'Cent'],
  [1000n, 'Mille'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'Moins Un'],
  [-100n, 'Moins Cent'],
  [-1000n, 'Moins Mille'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'Zéro'],
  ['1', 'Un'],
  ['100', 'Cent'],
  ['-100', 'Moins Cent'],
];

describe('Test String Inputs', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test('convert 0 => Zéro', () => {
    expect(toWords.convert(0)).toBe('Zéro');
  });

  test('convert -0 => Zéro', () => {
    expect(toWords.convert(-0)).toBe('Zéro');
  });

  test('convert 0.0 => Zéro', () => {
    expect(toWords.convert(0.0)).toBe('Zéro');
  });

  test('convert 0n => Zéro', () => {
    expect(toWords.convert(0n)).toBe('Zéro');
  });

  test('convert "0" => Zéro', () => {
    expect(toWords.convert('0')).toBe('Zéro');
  });

  test('convert 0 with currency => Zéro Dirham', () => {
    expect(toWords.convert(0, { currency: true })).toBe('Zéro Dirham');
  });
});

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

const testFractionStyleFrMA: [number, string][] = [
  [1.1, 'Un Et Un Dixième'],
  [2.5, 'Deux Et Cinq Dixièmes'],
  [1.01, 'Un Et Un Centième'],
  [1.45, 'Un Et Quarante-Cinq Centièmes'],
  [0.05, 'Zéro Et Cinq Centièmes'],
  [1.001, 'Un Et Un Millième'],
  [1.005, 'Un Et Cinq Millièmes'],
  [1.0001, 'Un Et Un Dix-Millième'],
  [1.0005, 'Un Et Cinq Dix-Millièmes'],
  [1.00001, 'Un Et Un Cent-Millième'],
  [1.00005, 'Un Et Cinq Cent-Millièmes'],
  [1.000001, 'Un Et Un Millionième'],
  [1.000005, 'Un Et Cinq Millionièmes'],
  [123.45, 'Cent Vingt-Trois Et Quarante-Cinq Centièmes'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleFrMA)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'Un Virgule Un Million Deux Cent Trente-Quatre Mille Cinq Cent Soixante-Sept',
    );
    expect(toWords.convert(1.1234567)).toBe(
      'Un Virgule Un Million Deux Cent Trente-Quatre Mille Cinq Cent Soixante-Sept',
    );
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('Un Virgule Cinq');
    expect(toWords.convert(0.05)).toBe('Zéro Virgule Zéro Cinq');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'Vingt Et Un'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'Vingt Et Un'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'Vingt Et Un Dirhams Et Cinquante Centimes',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'vingt et un dirhams et cinquante centimes',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'VINGT ET UN DIRHAMS ET CINQUANTE CENTIMES',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'vingt et un dirhams et cinquante centimes',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Vingt et un dirhams et cinquante centimes',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Vingt Et Unième'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'vingt et unième',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'Un Virgule Vingt-Cinq'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'Un Virgule Deux Cinq',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
