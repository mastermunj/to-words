import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import caEs from '../src/locales/ca-ES.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/ca-ES.js';

const localeCode = 'ca-ES';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(caEs);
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
  [0, 'Zero'],
  [1, 'Un'],
  [2, 'Dos'],
  [3, 'Tres'],
  [4, 'Quatre'],
  [5, 'Cinc'],
  [6, 'Sis'],
  [7, 'Set'],
  [8, 'Vuit'],
  [9, 'Nou'],
  [10, 'Deu'],
  [11, 'Onze'],
  [12, 'Dotze'],
  [13, 'Tretze'],
  [14, 'Catorze'],
  [15, 'Quinze'],
  [16, 'Setze'],
  [17, 'Disset'],
  [18, 'Divuit'],
  [19, 'Dinou'],
  [20, 'Vint'],
  [21, 'Vint-I-Un'],
  [22, 'Vint-I-Dos'],
  [25, 'Vint-I-Cinc'],
  [29, 'Vint-I-Nou'],
  [30, 'Trenta'],
  [31, 'Trenta-Un'],
  [35, 'Trenta-Cinc'],
  [40, 'Quaranta'],
  [50, 'Cinquanta'],
  [60, 'Seixanta'],
  [70, 'Setanta'],
  [80, 'Vuitanta'],
  [90, 'Noranta'],
  [99, 'Noranta-Nou'],
  [100, 'Cent'],
  [137, 'Cent Trenta-Set'],
  [200, 'Dos-Cents'],
  [300, 'Tres-Cents'],
  [400, 'Quatre-Cents'],
  [500, 'Cinc-Cents'],
  [600, 'Sis-Cents'],
  [700, 'Set-Cents'],
  [800, 'Vuit-Cents'],
  [900, 'Nou-Cents'],
  [1000, 'Mil'],
  [1100, 'Mil Cent'],
  [2000, 'Dos Mil'],
  [4680, 'Quatre Mil Sis-Cents Vuitanta'],
  [10000, 'Deu Mil'],
  [63892, 'Seixanta-Tres Mil Vuit-Cents Noranta-Dos'],
  [100000, 'Cent Mil'],
  [1000000, 'Un Milió'],
  [2000000, 'Dos Milions'],
  [2741034, 'Dos Milions Set-Cents Quaranta-Un Mil Trenta-Quatre'],
  [1000000000, 'Mil Milions'],
  [2000000000, 'Dos Mil Milions'],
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
    row[1] = `Menys ${row[1]}`;
  });

  test.concurrent.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency: [number, string][] = [
    [0, 'Zero Euros'],
    [1, 'Un Euro'],
    [2, 'Dos Euros'],
    [10, 'Deu Euros'],
    [100, 'Cent Euros'],
    [1000, 'Mil Euros'],
    [1000000, "Un Milió D'euros"],
  ];

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency: [number, string][] = [
    [0, 'Zero Euros'],
    [1, 'Un Euro'],
    [2, 'Dos Euros'],
    [10, 'Deu Euros'],
    [100, 'Cent Euros'],
    [1000, 'Mil Euros'],
  ];

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Negative Integers with options = { currency: true }', () => {
  const testNegativeIntegersWithCurrency: [number, string][] = [
    [0, 'Zero Euros'],
    [-1, 'Menys Un Euro'],
    [-10, 'Menys Deu Euros'],
    [-100, 'Menys Cent Euros'],
  ];

  test.concurrent.each(testNegativeIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency: [number, string][] = [
    [0, ''],
    [1, 'Un Euro'],
    [10, 'Deu Euros'],
  ];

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
  [0.0, 'Zero'],
  [0.04, 'Zero Coma Zero Quatre'],
  [0.4, 'Zero Coma Quatre'],
  [0.63, 'Zero Coma Seixanta-Tres'],
  [37.06, 'Trenta-Set Coma Zero Sis'],
  [37.68, 'Trenta-Set Coma Seixanta-Vuit'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Cent Vint-I-Tres Euros`],
    ['123', `Cent Vint-I-Tres Euros`],
    ['123.0', `Cent Vint-I-Tres Euros I Zero Cèntims`],
    ['123.00', `Cent Vint-I-Tres Euros I Zero Cèntims`],
    ['0.00', `Zero Euros I Zero Cèntims`],
    ['-123.00', `Menys Cent Vint-I-Tres Euros I Zero Cèntims`],
    ['37.68', `Trenta-Set Euros I Seixanta-Vuit Cèntims`],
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
  [0.0, 'Zero Euros'],
  [0.04, 'Zero Euros I Quatre Cèntims'],
  [0.4, 'Zero Euros I Quaranta Cèntims'],
  [0.63, 'Zero Euros I Seixanta-Tres Cèntims'],
  [37.06, 'Trenta-Set Euros I Sis Cèntims'],
  [37.68, 'Trenta-Set Euros I Seixanta-Vuit Cèntims'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.concurrent.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testFloatsWithCurrencyAndIgnoreZeroCurrency: [number, string][] = [
    [0.0, ''],
    [0.04, 'Quatre Cèntims'],
    [0.4, 'Quaranta Cèntims'],
    [37.06, 'Trenta-Set Euros I Sis Cèntims'],
  ];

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
  const testFloatsWithCurrencyAndIgnoreDecimal: [number, string][] = [
    [0.0, 'Zero Euros'],
    [0.04, 'Zero Euros'],
    [0.4, 'Zero Euros'],
    [37.06, 'Trenta-Set Euros'],
    [37.68, 'Trenta-Set Euros'],
  ];

  test.concurrent.each(testFloatsWithCurrencyAndIgnoreDecimal)('convert %d => %s', (input, expected) => {
    expect(
      toWords.convert(input as number, {
        currency: true,
        ignoreDecimal: true,
      }),
    ).toBe(expected);
  });
});

// Ordinal Tests
const testOrdinals: [number, string][] = [
  [1, 'Primer'],
  [2, 'Segon'],
  [3, 'Tercer'],
  [4, 'Quart'],
  [5, 'Cinquè'],
  [6, 'Sisè'],
  [7, 'Setè'],
  [8, 'Vuitè'],
  [9, 'Novè'],
  [10, 'Desè'],
  [11, 'Onzè'],
  [12, 'Dotzè'],
  [13, 'Tretzè'],
  [19, 'Dinovè'],
  [20, 'Vintè'],
  [21, 'Vint-I-Unè'],
  [30, 'Trentè'],
  [50, 'Cinquantè'],
  [100, 'Centèsim'],
  [101, 'Cent Unè'],
  [110, 'Cent Desè'],
  [200, 'Dos-Centèsim'],
  [1000, 'Mil·lèsim'],
  [1001, 'Mil Unè'],
];

describe('Test Ordinals', () => {
  test.concurrent.each(testOrdinals)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input as number)).toBe(expected);
  });
});

// CLDR ca spellout-ordinal-feminine: only the last word is ordinal, the words before it stay masculine.
const testFeminineOrdinals: [number, string][] = [
  [0, 'Zero'],
  [1, 'Primera'],
  [2, 'Segona'],
  [3, 'Tercera'],
  [4, 'Quarta'],
  [5, 'Cinquena'],
  [10, 'Desena'],
  [20, 'Vintena'],
  [21, 'Vint-I-Unena'],
  [22, 'Vint-I-Dosena'],
  [23, 'Vint-I-Tresena'],
  [24, 'Vint-I-Quatrena'],
  [31, 'Trenta-Unena'],
  [32, 'Trenta-Dosena'],
  [40, 'Quarantena'],
  [99, 'Noranta-Novena'],
  [100, 'Centèsima'],
  [101, 'Cent Unena'],
  [122, 'Cent Vint-I-Dosena'],
  [200, 'Dos-Centèsima'],
  [222, 'Dos-Cents Vint-I-Dosena'],
  [900, 'Nou-Centèsima'],
  [1000, 'Mil·lèsima'],
  [1002, 'Mil Dosena'],
];

describe("Test Ordinals with { gender: 'feminine' }", () => {
  test.concurrent.each(testFeminineOrdinals)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input, { gender: 'feminine' })).toBe(expected);
  });
});

describe('Test Ordinal Error Cases', () => {
  test('should throw error for negative numbers', () => {
    expect(() => toWords.toOrdinal(-1)).toThrow('Ordinal numbers must be non-negative integers');
  });

  test('should throw error for decimal numbers', () => {
    expect(() => toWords.toOrdinal(1.5)).toThrow('Ordinal numbers must be non-negative integers');
  });
});

describe('Powers of Ten', () => {
  const powersOfTen: [number, string][] = [
    [10, 'Deu'],
    [100, 'Cent'],
    [1000, 'Mil'],
    [10000, 'Deu Mil'],
    [100000, 'Cent Mil'],
    [1000000, 'Un Milió'],
  ];

  test.concurrent.each(powersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('BigInt Tests', () => {
  const bigIntTests: [bigint, string][] = [
    [0n, 'Zero'],
    [1n, 'Un'],
    [100n, 'Cent'],
    [1000n, 'Mil'],
  ];

  test.concurrent.each(bigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

describe('Negative BigInt Tests', () => {
  const negativeBigIntTests: [bigint, string][] = [
    [-1n, 'Menys Un'],
    [-100n, 'Menys Cent'],
    [-1000n, 'Menys Mil'],
  ];

  test.concurrent.each(negativeBigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

describe('String Input Tests', () => {
  const stringInputTests: [string, string][] = [
    ['0', 'Zero'],
    ['1', 'Un'],
    ['100', 'Cent'],
    ['-100', 'Menys Cent'],
  ];

  test.concurrent.each(stringInputTests)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

describe('Zero Variants', () => {
  test('convert 0 => Zero', () => {
    expect(toWords.convert(0)).toBe('Zero');
  });

  test('convert -0 => Zero', () => {
    expect(toWords.convert(-0)).toBe('Zero');
  });

  test('convert 0.0 => Zero', () => {
    expect(toWords.convert(0.0)).toBe('Zero');
  });

  test('convert 0n => Zero', () => {
    expect(toWords.convert(0n)).toBe('Zero');
  });

  test('convert "0" => Zero', () => {
    expect(toWords.convert('0')).toBe('Zero');
  });

  test('convert 0 with currency => Zero Euros', () => {
    expect(toWords.convert(0, { currency: true })).toBe('Zero Euros');
  });
});

describe('Invalid Input Tests', () => {
  const invalidInputTests: [unknown, string][] = [
    [Number.NaN, 'Invalid Number "NaN"'],
    [Infinity, 'Invalid Number "Infinity"'],
    [-Infinity, 'Invalid Number "-Infinity"'],
    ['', 'Invalid Number ""'],
    ['abc', 'Invalid Number "abc"'],
  ];

  test.concurrent.each(invalidInputTests)('convert %s throws error', (input, expectedError) => {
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

const testFractionStyleCaES: [number, string][] = [
  [1.1, 'Un I Un Dècim'],
  [2.5, 'Dos I Cinc Dècims'],
  [1.01, 'Un I Un Centèsim'],
  [1.45, 'Un I Quaranta-Cinc Centèsims'],
  [0.05, 'Zero I Cinc Centèsims'],
  [1.001, 'Un I Un Mil·lèsim'],
  [1.005, 'Un I Cinc Mil·lèsims'],
  [1.0001, 'Un I Un Deu-Mil·lèsim'],
  [1.0005, 'Un I Cinc Deu-Mil·lèsims'],
  [1.00001, 'Un I Un Cent-Mil·lèsim'],
  [1.00005, 'Un I Cinc Cent-Mil·lèsims'],
  [1.000001, 'Un I Un Milionèsim'],
  [1.000005, 'Un I Cinc Milionèsims'],
  [123.45, 'Cent Vint-I-Tres I Quaranta-Cinc Centèsims'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleCaES)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'Un Coma Un Milió Dos-Cents Trenta-Quatre Mil Cinc-Cents Seixanta-Set',
    );
    expect(toWords.convert(1.1234567)).toBe('Un Coma Un Milió Dos-Cents Trenta-Quatre Mil Cinc-Cents Seixanta-Set');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('Un Coma Cinc');
    expect(toWords.convert(0.05)).toBe('Zero Coma Zero Cinc');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'Vint-I-Un'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'Vint-I-Un'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'Vint-I-Un Euros I Cinquanta Cèntims',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'vint-i-un euros i cinquanta cèntims',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'VINT-I-UN EUROS I CINQUANTA CÈNTIMS',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'vint-i-un euros i cinquanta cèntims',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Vint-i-un euros i cinquanta cèntims',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Vint-I-Unè'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'vint-i-unè',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'Un Coma Vint-I-Cinc'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'Un Coma Dos Cinc',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});

describe("Round scale amounts take de / d' before the currency", () => {
  const connector = new ToWords({ localeCode });
  const cases: [number, string][] = [
    [1000000, "Un Milió D'euros"],
    [2000000, "Dos Milions D'euros"],
    [3000000000, "Tres Mil Milions D'euros"],
    [1500000, 'Un Milió Cinc-Cents Mil Euros'],
    [1000000.5, "Un Milió D'euros I Cinquanta Cèntims"],
  ];
  test.each(cases)('convert %d => %s', (input, expected) => {
    expect(connector.convert(input, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('A hyphen joins tens and units (IEC: trenta-dos, seixanta-setè)', () => {
  const hyphenated = new ToWords({ localeCode });
  test.each([
    [32, 'Trenta-Dos'],
    [45, 'Quaranta-Cinc'],
    [137, 'Cent Trenta-Set'],
    [41000, 'Quaranta-Un Mil'],
  ])('convert %d => %s', (input, expected) => {
    expect(hyphenated.convert(input)).toBe(expected);
  });
  test.each([
    [34, 'Trenta-Quatrè'],
    [67, 'Seixanta-Setè'],
  ])('toOrdinal %d => %s', (input, expected) => {
    expect(hyphenated.toOrdinal(input)).toBe(expected);
  });
  test.each([
    [22, 'Vint-I-Dues'],
    [32, 'Trenta-Dues'],
    [91, 'Noranta-Una'],
  ])('convert %d with gender feminine => %s', (input, expected) => {
    expect(hyphenated.convert(input, { gender: 'feminine' })).toBe(expected);
  });
});
