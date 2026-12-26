import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import huHu from '../src/locales/hu-HU.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/hu-HU.js';

const localeCode = 'hu-HU';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(huHu);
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
  [0, 'Nulla'],
  [1, 'Egy'],
  [2, 'Kettő'],
  [3, 'Három'],
  [4, 'Négy'],
  [5, 'Öt'],
  [6, 'Hat'],
  [7, 'Hét'],
  [8, 'Nyolc'],
  [9, 'Kilenc'],
  [10, 'Tíz'],
  [11, 'Tizenegy'],
  [12, 'Tizenkettő'],
  [13, 'Tizenhárom'],
  [14, 'Tizennégy'],
  [15, 'Tizenöt'],
  [16, 'Tizenhat'],
  [17, 'Tizenhét'],
  [18, 'Tizennyolc'],
  [19, 'Tizenkilenc'],
  [20, 'Húsz'],
  [21, 'Huszonegy'],
  [22, 'Huszonkettő'],
  [23, 'Huszonhárom'],
  [24, 'Huszonnégy'],
  [25, 'Huszonöt'],
  [26, 'Huszonhat'],
  [27, 'Huszonhét'],
  [28, 'Huszonnyolc'],
  [29, 'Huszonkilenc'],
  [30, 'Harminc'],
  [35, 'Harmincöt'],
  [40, 'Negyven'],
  [50, 'Ötven'],
  [60, 'Hatvan'],
  [70, 'Hetven'],
  [80, 'Nyolcvan'],
  [90, 'Kilencven'],
  [99, 'Kilencvenkilenc'],
  [100, 'Száz'],
  [137, 'Százharminchét'],
  [200, 'Kétszáz'],
  [300, 'Háromszáz'],
  [400, 'Négyszáz'],
  [500, 'Ötszáz'],
  [600, 'Hatszáz'],
  [700, 'Hétszáz'],
  [800, 'Nyolcszáz'],
  [900, 'Kilencszáz'],
  [1000, 'Ezer'],
  [1100, 'Ezerszáz'],
  [2000, 'Kétezer'],
  [3000, 'Háromezer'],
  [4680, 'Négyezer-Hatszáznyolcvan'],
  [10000, 'Tízezer'],
  [63892, 'Hatvanháromezer-Nyolcszázkilencvenkettő'],
  [100000, 'Százezer'],
  [1000000, 'Egymillió'],
  [2000000, 'Kétmillió'],
  [2741034, 'Kétmillió-Hétszáznegyvenegyezer-Harmincnégy'],
  [1000000000, 'Egymilliárd'],
  [2000000000, 'Kétmilliárd'],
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
    row[1] = `Mínusz ${row[1]}`;
  });

  test.concurrent.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${(row[1] as string).replace(/ettő$/, 'ét')} Forint`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${(row[1] as string).replace(/ettő$/, 'ét')} Forint`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Negative Integers with options = { currency: true }', () => {
  const testNegativeIntegersWithCurrency = cloneDeep(testIntegers);
  testNegativeIntegersWithCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = `${(row[1] as string).replace(/ettő$/, 'ét')} Forint`;
      return;
    }
    row[0] = -row[0];
    row[1] = `Mínusz ${(row[1] as string).replace(/ettő$/, 'ét')} Forint`;
  });

  test.concurrent.each(testNegativeIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = '';
    } else {
      row[1] = `${(row[1] as string).replace(/ettő$/, 'ét')} Forint`;
    }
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
  [0.0, 'Nulla'],
  [0.04, 'Nulla Egész Nulla Négy'],
  [0.4, 'Nulla Egész Négy'],
  [0.63, 'Nulla Egész Hatvanhárom'],
  [37.06, 'Harminchét Egész Nulla Hat'],
  [37.68, 'Harminchét Egész Hatvannyolc'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Százhuszonhárom Forint`],
    ['123', `Százhuszonhárom Forint`],
    ['123.0', `Százhuszonhárom Forint És Nulla Fillér`],
    ['123.00', `Százhuszonhárom Forint És Nulla Fillér`],
    ['0.00', `Nulla Forint És Nulla Fillér`],
    ['-123.00', `Mínusz Százhuszonhárom Forint És Nulla Fillér`],
    ['37.68', `Harminchét Forint És Hatvannyolc Fillér`],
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
  [0.0, 'Nulla Forint'],
  [0.5, 'Nulla Forint És Ötven Fillér'],
  [0.999, 'Egy Forint'],
  [37.06, 'Harminchét Forint És Hat Fillér'],
  [37.68, 'Harminchét Forint És Hatvannyolc Fillér'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.concurrent.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Floats with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testFloatsWithCurrencyAndIgnoreZeroCurrency: [number, string][] = [
    [0.0, ''],
    [0.5, 'Ötven Fillér'],
    [0.999, 'Egy Forint'],
    [37.06, 'Harminchét Forint És Hat Fillér'],
    [37.68, 'Harminchét Forint És Hatvannyolc Fillér'],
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
    [0.0, 'Nulla Forint'],
    [0.5, 'Nulla Forint'],
    [0.999, 'Nulla Forint'],
    [37.06, 'Harminchét Forint'],
    [37.68, 'Harminchét Forint'],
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
const testOrdinalNumbers: [number, string][] = [
  [0, 'Nulladik'],
  [1, 'Első'],
  [2, 'Második'],
  [3, 'Harmadik'],
  [4, 'Negyedik'],
  [5, 'Ötödik'],
  [6, 'Hatodik'],
  [7, 'Hetedik'],
  [8, 'Nyolcadik'],
  [9, 'Kilencedik'],
  [10, 'Tizedik'],
  [11, 'Tizenegyedik'],
  [12, 'Tizenkettedik'],
  [13, 'Tizenharmadik'],
  [14, 'Tizennegyedik'],
  [15, 'Tizenötödik'],
  [16, 'Tizenhatodik'],
  [17, 'Tizenhetedik'],
  [18, 'Tizennyolcadik'],
  [19, 'Tizenkilencedik'],
  [20, 'Huszadik'],
  [21, 'Huszonegyedik'],
  [22, 'Huszonkettedik'],
  [30, 'Harmincadik'],
  [40, 'Negyvenedik'],
  [50, 'Ötvenedik'],
  [60, 'Hatvanadik'],
  [70, 'Hetvenedik'],
  [80, 'Nyolcvanadik'],
  [90, 'Kilencvenedik'],
  [100, 'Századik'],
  [101, 'Százegyedik'],
  [200, 'Kétszázadik'],
  [1000, 'Ezredik'],
  [1001, 'Ezeregyedik'],
  [1000000, 'Egymilliomodik'],
];

describe('Test Ordinal Numbers', () => {
  test.concurrent.each(testOrdinalNumbers)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input as number)).toBe(expected);
  });
});

// A magyar helyesírás szabályai (12th ed.) 291. a): one word up to 2000 and for round thousands and
// millions; above 2000 a hyphen between the groups of three digits. The examples are the rule's own.
describe('Compound words', () => {
  test.concurrent.each([
    [896, 'Nyolcszázkilencvenhat'],
    [1772, 'Ezerhétszázhetvenkettő'],
    [2000, 'Kétezer'],
    [2001, 'Kétezer-Egy'],
    [3016, 'Háromezer-Tizenhat'],
    [47563, 'Negyvenhétezer-Ötszázhatvanhárom'],
    [53000, 'Ötvenháromezer'],
    [7490530, 'Hétmillió-Négyszázkilencvenezer-Ötszázharminc'],
    [62000000, 'Hatvankétmillió'],
    // 1500 alone is one word, but not as part of a larger number.
    [1500, 'Ezerötszáz'],
    [1001500, 'Egymillió-Ezer-Ötszáz'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test.concurrent.each([
    [896, 'Nyolcszázkilencvenhatodik'],
    [4605, 'Négyezer-Hatszázötödik'],
    [6000000, 'Hatmilliomodik'],
  ])('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input)).toBe(expected);
  });

  test('useAnd splits the compound', () => {
    expect(toWords.convert(101, { useAnd: true })).toBe('Száz És Egy');
  });

  test('the hyphen stays in other letter cases', () => {
    expect(toWords.convert(2001, { casing: 'natural' })).toBe('kétezer-egy');
    expect(toWords.convert(2001, { casing: 'sentence' })).toBe('Kétezer-egy');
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

describe('Test Hungarian-specific numbers', () => {
  test('Twenties with special prefix (Huszon-)', () => {
    expect(toWords.convert(21)).toBe('Huszonegy');
    expect(toWords.convert(22)).toBe('Huszonkettő');
    expect(toWords.convert(23)).toBe('Huszonhárom');
    expect(toWords.convert(24)).toBe('Huszonnégy');
    expect(toWords.convert(25)).toBe('Huszonöt');
    expect(toWords.convert(26)).toBe('Huszonhat');
    expect(toWords.convert(27)).toBe('Huszonhét');
    expect(toWords.convert(28)).toBe('Huszonnyolc');
    expect(toWords.convert(29)).toBe('Huszonkilenc');
  });

  test('Single Forint (no fractional unit)', () => {
    expect(toWords.convert(1, { currency: true })).toBe('Egy Forint');
  });

  test('Multiple Forints', () => {
    expect(toWords.convert(100, { currency: true })).toBe('Száz Forint');
    expect(toWords.convert(1000, { currency: true })).toBe('Ezer Forint');
  });

  test('Large numbers', () => {
    expect(toWords.convert(1000000)).toBe('Egymillió');
    expect(toWords.convert(1000000000)).toBe('Egymilliárd');
  });
});

// Powers of Ten Tests
const testPowersOfTen: [number, string][] = [
  [10, 'Tíz'],
  [100, 'Száz'],
  [1000, 'Ezer'],
  [10000, 'Tízezer'],
  [100000, 'Százezer'],
  [1000000, 'Egymillió'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

// BigInt Tests
const testBigInts: [bigint, string][] = [
  [0n, 'Nulla'],
  [1n, 'Egy'],
  [100n, 'Száz'],
  [1000n, 'Ezer'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

// Negative BigInt Tests
const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'Mínusz Egy'],
  [-100n, 'Mínusz Száz'],
  [-1000n, 'Mínusz Ezer'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

// String Input Tests
const testStringInputs: [string, string][] = [
  ['0', 'Nulla'],
  ['1', 'Egy'],
  ['100', 'Száz'],
  ['-100', 'Mínusz Száz'],
];

describe('Test String Inputs', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

// Zero Variants Tests
describe('Test Zero Variants', () => {
  test('convert 0 => Nulla', () => {
    expect(toWords.convert(0)).toBe('Nulla');
  });

  test('convert -0 => Nulla', () => {
    expect(toWords.convert(-0)).toBe('Nulla');
  });

  test('convert 0.0 => Nulla', () => {
    expect(toWords.convert(0.0)).toBe('Nulla');
  });

  test('convert 0n => Nulla', () => {
    expect(toWords.convert(0n)).toBe('Nulla');
  });

  test('convert "0" => Nulla', () => {
    expect(toWords.convert('0')).toBe('Nulla');
  });

  test('convert 0 with currency => Nulla Forint', () => {
    expect(toWords.convert(0, { currency: true })).toBe('Nulla Forint');
  });
});

// Invalid Input Tests
describe('Test Invalid Inputs', () => {
  test('should throw error for NaN', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow('Invalid Number "NaN"');
  });

  test('should throw error for Infinity', () => {
    expect(() => toWords.convert(Infinity)).toThrow('Invalid Number "Infinity"');
  });

  test('should throw error for -Infinity', () => {
    expect(() => toWords.convert(-Infinity)).toThrow('Invalid Number "-Infinity"');
  });

  test('should throw error for empty string', () => {
    expect(() => toWords.convert('')).toThrow('Invalid Number ""');
  });

  test('should throw error for non-numeric string', () => {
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

const testFractionStyleHuHU: [number, string][] = [
  [1.1, 'Egy És Egy Tized'],
  [2.5, 'Kettő És Öt Tized'],
  [1.01, 'Egy És Egy Század'],
  [1.45, 'Egy És Negyvenöt Század'],
  [0.05, 'Nulla És Öt Század'],
  [1.001, 'Egy És Egy Ezred'],
  [1.005, 'Egy És Öt Ezred'],
  [1.0001, 'Egy És Egy Tízezred'],
  [1.0005, 'Egy És Öt Tízezred'],
  [1.00001, 'Egy És Egy Százezred'],
  [1.00005, 'Egy És Öt Százezred'],
  [1.000001, 'Egy És Egy Milliomod'],
  [1.000005, 'Egy És Öt Milliomod'],
  [123.45, 'Százhuszonhárom És Negyvenöt Század'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleHuHU)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to digit-by-digit for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'Egy Egész Egymillió-Kétszázharmincnégyezer-Ötszázhatvanhét',
    );
    expect(toWords.convert(1.1234567)).toBe('Egy Egész Egymillió-Kétszázharmincnégyezer-Ötszázhatvanhét');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('Egy Egész Öt');
    expect(toWords.convert(0.05)).toBe('Nulla Egész Nulla Öt');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'Huszonegy'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'Huszonegy'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'Huszonegy Forint És Ötven Fillér',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'huszonegy forint és ötven fillér',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'HUSZONEGY FORINT ÉS ÖTVEN FILLÉR',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'huszonegy forint és ötven fillér',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Huszonegy forint és ötven fillér',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Huszonegyedik'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'huszonegyedik',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'Egy Egész Huszonöt'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'Egy Egész Kettő Öt',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
