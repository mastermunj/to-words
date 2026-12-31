import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import frCi from '../src/locales/fr-CI.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/fr-CI.js';

const localeCode = 'fr-CI';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(frCi);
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

// A round amount of a million or more takes De before the currency (Un Million De Francs CFA).
const scaleConnector = (amount: number): string => (amount !== 0 && amount % 1000000 === 0 ? ' De' : '');

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] =
      row[0] === 0 || row[0] === 1 ? `${row[1]} Franc CFA` : `${row[1]}${scaleConnector(row[0] as number)} Francs CFA`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] =
      row[0] === 0 || row[0] === 1 ? `${row[1]} Franc CFA` : `${row[1]}${scaleConnector(row[0] as number)} Francs CFA`;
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
    row[1] = row[0] === 1 ? `Un Franc CFA` : `${row[1]}${scaleConnector(row[0] as number)} Francs CFA`;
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

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Cent Vingt-Trois Francs CFA`],
    ['123', `Cent Vingt-Trois Francs CFA`],
    ['123.0', `Cent Vingt-Trois Francs CFA Et Zéro Centime`],
    ['123.00', `Cent Vingt-Trois Francs CFA Et Zéro Centime`],
    ['0.00', `Zéro Franc CFA Et Zéro Centime`],
    ['-123.00', `Moins Cent Vingt-Trois Francs CFA Et Zéro Centime`],
    ['37.68', `Trente-Sept Francs CFA Et Soixante-Huit Centimes`],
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

describe('Test currency scale connector', () => {
  // fr.wiktionary «million»: a round scale amount takes de before the currency.
  test.each([
    [3000000, 'Trois Millions De Francs CFA'],
    [1500000, 'Un Million Cinq Cent Mille Francs CFA'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input, { currency: true })).toBe(expected);
  });
});

describe('Test Floats with options = {}', () => {
  test.each(testFloats)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

const testFloatsWithCurrency: [number, string][] = [
  [0.0, 'Zéro Franc CFA'],
  [0.04, 'Zéro Franc CFA Et Quatre Centimes'],
  [0.4, 'Zéro Franc CFA Et Quarante Centimes'],
  [0.63, 'Zéro Franc CFA Et Soixante-Trois Centimes'],
  [0.973, 'Zéro Franc CFA Et Quatre-Vingt-Dix-Sept Centimes'],
  [0.999, 'Un Franc CFA'],
  [1, 'Un Franc CFA'],
  [37.06, 'Trente-Sept Francs CFA Et Six Centimes'],
  [37.68, 'Trente-Sept Francs CFA Et Soixante-Huit Centimes'],
  [37.683, 'Trente-Sept Francs CFA Et Soixante-Huit Centimes'],
  [100, 'Cent Francs CFA'],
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
      row[1] = (row[1] as string).replace('Zéro Franc CFA Et ', '');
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
    const value = row[0];

    switch (true) {
      case value >= 0 && value < 1:
        return [value, 'Zéro Franc CFA'];
      case value >= 1 && value < 2:
        return [value, 'Un Franc CFA'];
      case value >= 37 && value < 38:
        return [value, 'Trente-Sept Francs CFA'];
      case value >= 100 && value < 101:
        return [value, 'Cent Francs CFA'];
      default:
        return row;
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
  const testFloatsWithCurrencyAndIgnoreZeroCurrencyAndIgnoreDecimals = cloneDeep(testFloatsWithCurrency).map((row) => {
    const value = row[0];

    switch (true) {
      case value >= 0 && value < 1:
        return [value, ''];
      case value >= 1 && value < 2:
        return [value, 'Un Franc CFA'];
      case value >= 37 && value < 38:
        return [value, 'Trente-Sept Francs CFA'];
      case value >= 100 && value < 101:
        return [value, 'Cent Francs CFA'];
      default:
        return row;
    }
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

describe('Test Locale functional exports', () => {
  test('localeToWords works', () => {
    expect(localeToWords(1)).toBe('Un');
  });

  test('localeToOrdinal works', () => {
    expect(typeof localeToOrdinal(1)).toBe('string');
  });

  test('localeToCurrency works', () => {
    expect(localeToCurrency(1)).toBe('Un Franc CFA');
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
      'Vingt Et Un Francs CFA Et Cinquante Centimes',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'vingt et un francs cfa et cinquante centimes',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'VINGT ET UN FRANCS CFA ET CINQUANTE CENTIMES',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'vingt et un francs CFA et cinquante centimes',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Vingt et un francs CFA et cinquante centimes',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Vingt Et Unième'],
    ['ordinal of a million', () => styled.toOrdinal(1000000), 'Millionième'],
    ['ordinal of two million', () => styled.toOrdinal(2000000), 'Deux Millionième'],
    ['ordinal of a billion', () => styled.toOrdinal(1000000000), 'Milliardième'],
    ['ordinal of a trillion', () => styled.toOrdinal(1000000000000), 'Billionième'],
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
