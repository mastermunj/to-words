import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import fiFi from '../src/locales/fi-FI.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/fi-FI.js';

const localeCode = 'fi-FI';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(fiFi);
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
  [0, 'Nolla'],
  [1, 'Yksi'],
  [2, 'Kaksi'],
  [3, 'Kolme'],
  [4, 'Neljä'],
  [5, 'Viisi'],
  [6, 'Kuusi'],
  [7, 'Seitsemän'],
  [8, 'Kahdeksan'],
  [9, 'Yhdeksän'],
  [10, 'Kymmenen'],
  [11, 'Yksitoista'],
  [12, 'Kaksitoista'],
  [13, 'Kolmetoista'],
  [14, 'Neljätoista'],
  [15, 'Viisitoista'],
  [16, 'Kuusitoista'],
  [17, 'Seitsemäntoista'],
  [18, 'Kahdeksantoista'],
  [19, 'Yhdeksäntoista'],
  [20, 'Kaksikymmentä'],
  [21, 'Kaksikymmentäyksi'],
  [22, 'Kaksikymmentäkaksi'],
  [30, 'Kolmekymmentä'],
  [35, 'Kolmekymmentäviisi'],
  [40, 'Neljäkymmentä'],
  [50, 'Viisikymmentä'],
  [60, 'Kuusikymmentä'],
  [70, 'Seitsemänkymmentä'],
  [80, 'Kahdeksankymmentä'],
  [90, 'Yhdeksänkymmentä'],
  [99, 'Yhdeksänkymmentäyhdeksän'],
  [100, 'Sata'],
  [137, 'Satakolmekymmentäseitsemän'],
  [200, 'Kaksisataa'],
  [300, 'Kolmesataa'],
  [400, 'Neljäsataa'],
  [500, 'Viisisataa'],
  [600, 'Kuusisataa'],
  [700, 'Seitsemänsataa'],
  [800, 'Kahdeksansataa'],
  [900, 'Yhdeksänsataa'],
  [1000, 'Tuhat'],
  [1100, 'Tuhat Sata'],
  [2000, 'Kaksituhatta'],
  [3000, 'Kolmetuhatta'],
  [4680, 'Neljätuhatta Kuusisataakahdeksankymmentä'],
  [10000, 'Kymmenentuhatta'],
  [63892, 'Kuusikymmentäkolmetuhatta Kahdeksansataayhdeksänkymmentäkaksi'],
  [100000, 'Satatuhatta'],
  [1000000, 'Yksi Miljoona'],
  [2000000, 'Kaksi Miljoonaa'],
  [2741034, 'Kaksi Miljoonaa Seitsemänsataaneljäkymmentäyksituhatta Kolmekymmentäneljä'],
  [1000000000, 'Yksi Miljardi'],
  [2000000000, 'Kaksi Miljardia'],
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
    row[1] = `Miinus ${row[1]}`;
  });

  test.concurrent.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ${row[0] === 1 ? 'Euro' : 'Euroa'}`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ${row[0] === 1 ? 'Euro' : 'Euroa'}`;
  });

  test.concurrent.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Negative Integers with options = { currency: true }', () => {
  const testNegativeIntegersWithCurrency = cloneDeep(testIntegers);
  testNegativeIntegersWithCurrency.map((row, i) => {
    if (i === 0) {
      row[1] = `${row[1]} Euroa`;
      return;
    }
    row[0] = -row[0];
    row[1] = `Miinus ${row[1]} ${row[0] === -1 ? 'Euro' : 'Euroa'}`;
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
      row[1] = `${row[1]} ${row[0] === 1 ? 'Euro' : 'Euroa'}`;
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
  [0.0, 'Nolla'],
  [0.04, 'Nolla Pilkku Nolla Neljä'],
  [0.4, 'Nolla Pilkku Neljä'],
  [0.63, 'Nolla Pilkku Kuusikymmentäkolme'],
  [37.06, 'Kolmekymmentäseitsemän Pilkku Nolla Kuusi'],
  [37.68, 'Kolmekymmentäseitsemän Pilkku Kuusikymmentäkahdeksan'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `Satakaksikymmentäkolme Euroa`],
    ['123', `Satakaksikymmentäkolme Euroa`],
    ['123.0', `Satakaksikymmentäkolme Euroa Ja Nolla Senttiä`],
    ['123.00', `Satakaksikymmentäkolme Euroa Ja Nolla Senttiä`],
    ['0.00', `Nolla Euroa Ja Nolla Senttiä`],
    ['-123.00', `Miinus Satakaksikymmentäkolme Euroa Ja Nolla Senttiä`],
    ['37.68', `Kolmekymmentäseitsemän Euroa Ja Kuusikymmentäkahdeksan Senttiä`],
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
  [0.0, 'Nolla Euroa'],
  [0.04, 'Nolla Euroa Ja Neljä Senttiä'],
  [0.4, 'Nolla Euroa Ja Neljäkymmentä Senttiä'],
  [0.63, 'Nolla Euroa Ja Kuusikymmentäkolme Senttiä'],
  [0.999, 'Yksi Euro'],
  [37.06, 'Kolmekymmentäseitsemän Euroa Ja Kuusi Senttiä'],
  [37.68, 'Kolmekymmentäseitsemän Euroa Ja Kuusikymmentäkahdeksan Senttiä'],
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
      row[1] = (row[1] as string).replace('Nolla Euroa Ja ', '');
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
      row[1] = 'Nolla Euroa';
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` Ja [\\wäöÄÖ ]+ Senttiä`), '');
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

// Ordinal Tests
const testOrdinalNumbers: [number, string][] = [
  [0, 'Nollas'],
  [1, 'Ensimmäinen'],
  [2, 'Toinen'],
  [3, 'Kolmas'],
  [4, 'Neljäs'],
  [5, 'Viides'],
  [6, 'Kuudes'],
  [7, 'Seitsemäs'],
  [8, 'Kahdeksas'],
  [9, 'Yhdeksäs'],
  [10, 'Kymmenes'],
  [11, 'Yhdestoista'],
  [12, 'Kahdestoista'],
  [13, 'Kolmastoista'],
  [14, 'Neljästoista'],
  [15, 'Viidestoista'],
  [16, 'Kuudestoista'],
  [17, 'Seitsemästoista'],
  [18, 'Kahdeksastoista'],
  [19, 'Yhdeksästoista'],
  [20, 'Kahdeskymmenes'],
  [21, 'Kahdeskymmenesensimmäinen'],
  [22, 'Kahdeskymmenestoinen'],
  [30, 'Kolmaskymmenes'],
  [40, 'Neljäskymmenes'],
  [50, 'Viideskymmenes'],
  [60, 'Kuudeskymmenes'],
  [70, 'Seitsemäskymmenes'],
  [80, 'Kahdeksaskymmenes'],
  [90, 'Yhdeksäskymmenes'],
  [100, 'Sadas'],
  [101, 'Sadasensimmäinen'],
  [200, 'Kahdessadas'],
  [1000, 'Tuhannes'],
  [1001, 'Tuhannes Ensimmäinen'],
  [1000000, 'Miljoonas'],
];

describe('Test Ordinal Numbers', () => {
  test.concurrent.each(testOrdinalNumbers)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input as number)).toBe(expected);
  });
});

// Kielitoimiston ohjepankki, «Luvut ja numerot: numeroiden ryhmittely»: a number in words is split
// where its digits are, so each group of three is one word (3 085 = kolmetuhatta kahdeksankymmentäviisi).
describe('Compound words', () => {
  test.concurrent.each([
    [1001, 'Tuhat Yksi'],
    [1500, 'Tuhat Viisisataa'],
    [3085, 'Kolmetuhatta Kahdeksankymmentäviisi'],
    [14600, 'Neljätoistatuhatta Kuusisataa'],
    [999999, 'Yhdeksänsataayhdeksänkymmentäyhdeksäntuhatta Yhdeksänsataayhdeksänkymmentäyhdeksän'],
    [3000000, 'Kolme Miljoonaa'],
    [2500000, 'Kaksi Miljoonaa Viisisataatuhatta'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test.concurrent.each([
    [133, 'Sadaskolmaskymmeneskolmas'],
    [2000, 'Kahdestuhannes'],
    [3760, 'Kolmastuhannes Seitsemässadaskuudeskymmenes'],
    [21000, 'Kahdeskymmenesensimmäinentuhannes'],
    [2000046, 'Kahdes Miljoonas Neljäskymmeneskuudes'],
  ])('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input)).toBe(expected);
  });

  test('useAnd splits the compound', () => {
    expect(toWords.convert(121, { useAnd: true })).toBe('Sata Ja Kaksikymmentäyksi');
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

describe('Test Finnish-specific numbers', () => {
  test('Single Euro', () => {
    expect(toWords.convert(1, { currency: true })).toBe('Yksi Euro');
  });

  test('Multiple Euros', () => {
    expect(toWords.convert(2, { currency: true })).toBe('Kaksi Euroa');
    expect(toWords.convert(100, { currency: true })).toBe('Sata Euroa');
  });

  test('Teens (11-19)', () => {
    expect(toWords.convert(11)).toBe('Yksitoista');
    expect(toWords.convert(12)).toBe('Kaksitoista');
    expect(toWords.convert(13)).toBe('Kolmetoista');
    expect(toWords.convert(14)).toBe('Neljätoista');
    expect(toWords.convert(15)).toBe('Viisitoista');
    expect(toWords.convert(16)).toBe('Kuusitoista');
    expect(toWords.convert(17)).toBe('Seitsemäntoista');
    expect(toWords.convert(18)).toBe('Kahdeksantoista');
    expect(toWords.convert(19)).toBe('Yhdeksäntoista');
  });

  test('Large numbers', () => {
    expect(toWords.convert(1000000)).toBe('Yksi Miljoona');
    expect(toWords.convert(1000000000)).toBe('Yksi Miljardi');
    expect(toWords.convert(2000000)).toBe('Kaksi Miljoonaa');
    expect(toWords.convert(2000000000)).toBe('Kaksi Miljardia');
  });
});

describe('Powers of Ten', () => {
  const powersOfTen: [number, string][] = [
    [10, 'Kymmenen'],
    [100, 'Sata'],
    [1000, 'Tuhat'],
    [10000, 'Kymmenentuhatta'],
    [100000, 'Satatuhatta'],
    [1000000, 'Yksi Miljoona'],
  ];

  test.concurrent.each(powersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('BigInt Tests', () => {
  const bigIntTests: [bigint, string][] = [
    [0n, 'Nolla'],
    [1n, 'Yksi'],
    [100n, 'Sata'],
    [1000n, 'Tuhat'],
  ];

  test.concurrent.each(bigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

describe('Negative BigInt Tests', () => {
  const negativeBigIntTests: [bigint, string][] = [
    [-1n, 'Miinus Yksi'],
    [-100n, 'Miinus Sata'],
    [-1000n, 'Miinus Tuhat'],
  ];

  test.concurrent.each(negativeBigIntTests)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as bigint)).toBe(expected);
  });
});

describe('String Input Tests', () => {
  const stringInputTests: [string, string][] = [
    ['0', 'Nolla'],
    ['1', 'Yksi'],
    ['100', 'Sata'],
    ['-100', 'Miinus Sata'],
  ];

  test.concurrent.each(stringInputTests)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input as string)).toBe(expected);
  });
});

describe('Zero Variants', () => {
  test('zero as number', () => {
    expect(toWords.convert(0)).toBe('Nolla');
  });

  test('negative zero', () => {
    expect(toWords.convert(-0)).toBe('Nolla');
  });

  test('zero as float', () => {
    expect(toWords.convert(0.0)).toBe('Nolla');
  });

  test('zero as BigInt', () => {
    expect(toWords.convert(0n)).toBe('Nolla');
  });

  test('zero as string', () => {
    expect(toWords.convert('0')).toBe('Nolla');
  });

  test('zero with currency', () => {
    expect(toWords.convert(0, { currency: true })).toBe('Nolla Euroa');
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

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'Kaksikymmentäyksi'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'Kaksikymmentäyksi'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'Kaksikymmentäyksi Euroa Ja Viisikymmentä Senttiä',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'kaksikymmentäyksi euroa ja viisikymmentä senttiä',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'KAKSIKYMMENTÄYKSI EUROA JA VIISIKYMMENTÄ SENTTIÄ',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'kaksikymmentäyksi euroa ja viisikymmentä senttiä',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'Kaksikymmentäyksi euroa ja viisikymmentä senttiä',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'Kahdeskymmenesensimmäinen'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'kahdeskymmenesensimmäinen',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'Yksi Pilkku Kaksikymmentäviisi'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'Yksi Pilkku Kaksi Viisi',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
