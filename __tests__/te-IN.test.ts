import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import teIn from '../src/locales/te-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/te-IN.js';

const localeCode = 'te-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(teIn);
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

// Before a counted noun the last number word takes its oblique / adjectival form
// (ఏడు వందల రూపాయలు, ఒక రూపాయి, ఇరవై ఒక్క రూపాయలు).
const beforeNoun = (words: string): string =>
  words
    .replace(/(వందలు|వేలు|లక్షలు|కోట్లు)$/u, (w) => w.slice(0, -1))
    .replace(/^ఒకటి$/u, 'ఒక')
    .replace(/ ఒకటి$/u, ' ఒక్క');

const testIntegers: [number, string][] = [
  [0, 'సున్నా'],
  [137, 'నూట ముప్పై ఏడు'],
  [700, 'ఏడు వందలు'],
  [4680, 'నాలుగు వేల ఆరు వందల ఎనభై'],
  [63892, 'అరవై మూడు వేల ఎనిమిది వందల తొంభై రెండు'],
  [792581, 'ఏడు లక్షల తొంభై రెండు వేల ఐదు వందల ఎనభై ఒకటి'],
  [2741034, 'ఇరవై ఏడు లక్షల నలభై ఒక్క వేల ముప్పై నాలుగు'],
  [86429753, 'ఎనిమిది కోట్ల అరవై నాలుగు లక్షల ఇరవై తొమ్మిది వేల ఏడు వందల యాభై మూడు'],
  [975310864, 'తొంభై ఏడు కోట్ల యాభై మూడు లక్షల పది వేల ఎనిమిది వందల అరవై నాలుగు'],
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
    row[1] = `ఋణ ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${beforeNoun(row[1])} రూపాయలు`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${beforeNoun(row[1])} రూపాయలు`;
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
    row[1] = `${beforeNoun(row[1])} రూపాయలు`;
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
  [0.0, 'సున్నా'],
  [0.04, 'సున్నా పాయింట్ సున్నా నాలుగు'],
  [0.0468, 'సున్నా పాయింట్ సున్నా నాలుగు ఆరు ఎనిమిది'],
  [0.4, 'సున్నా పాయింట్ నాలుగు'],
  [0.63, 'సున్నా పాయింట్ ఆరు మూడు'],
  [0.973, 'సున్నా పాయింట్ తొమ్మిది ఏడు మూడు'],
  [0.999, 'సున్నా పాయింట్ తొమ్మిది తొమ్మిది తొమ్మిది'],
  [37.06, 'ముప్పై ఏడు పాయింట్ సున్నా ఆరు'],
  [37.068, 'ముప్పై ఏడు పాయింట్ సున్నా ఆరు ఎనిమిది'],
  [37.68, 'ముప్పై ఏడు పాయింట్ ఆరు ఎనిమిది'],
  [37.683, 'ముప్పై ఏడు పాయింట్ ఆరు ఎనిమిది మూడు'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `నూట ఇరవై మూడు రూపాయలు`],
    ['123', `నూట ఇరవై మూడు రూపాయలు`],
    ['123.0', `నూట ఇరవై మూడు రూపాయలు మరియు సున్నా పైసలు`],
    ['123.00', `నూట ఇరవై మూడు రూపాయలు మరియు సున్నా పైసలు`],
    ['0.00', `సున్నా రూపాయలు మరియు సున్నా పైసలు`],
    ['-123.00', `ఋణ నూట ఇరవై మూడు రూపాయలు మరియు సున్నా పైసలు`],
    ['37.68', `ముప్పై ఏడు రూపాయలు మరియు అరవై ఎనిమిది పైసలు`],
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
  [0.0, 'సున్నా రూపాయలు'],
  [0.04, 'సున్నా రూపాయలు మరియు నాలుగు పైసలు'],
  [0.0468, 'సున్నా రూపాయలు మరియు ఐదు పైసలు'],
  [0.4, 'సున్నా రూపాయలు మరియు నలభై పైసలు'],
  [0.63, 'సున్నా రూపాయలు మరియు అరవై మూడు పైసలు'],
  [0.973, 'సున్నా రూపాయలు మరియు తొంభై ఏడు పైసలు'],
  [0.999, 'ఒక రూపాయి'],
  [37.06, 'ముప్పై ఏడు రూపాయలు మరియు ఆరు పైసలు'],
  [37.068, 'ముప్పై ఏడు రూపాయలు మరియు ఏడు పైసలు'],
  [37.68, 'ముప్పై ఏడు రూపాయలు మరియు అరవై ఎనిమిది పైసలు'],
  [37.683, 'ముప్పై ఏడు రూపాయలు మరియు అరవై ఎనిమిది పైసలు'],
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
      row[1] = (row[1] as string).replace(`సున్నా రూపాయలు మరియు `, '');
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
      row[1] = `సున్నా రూపాయలు`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` మరియు [\u0C00-\u0C7F ]+ పైసలు`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` మరియు [\u0C00-\u0C7F ]+ పైసలు`), '');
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
  [0, 'సున్నావ'],
  [1, 'మొదటి'],
  [2, 'రెండవ'],
  [3, 'మూడవ'],
  [4, 'నాలుగవ'],
  [5, 'ఐదవ'],
  [6, 'ఆరవ'],
  [7, 'ఏడవ'],
  [8, 'ఎనిమిదవ'],
  [9, 'తొమ్మిదవ'],
  [10, 'పదవ'],
  [11, 'పదకొండవ'],
  [12, 'పన్నెండవ'],
  [13, 'పదమూడవ'],
  [14, 'పద్నాలుగవ'],
  [15, 'పదిహేనవ'],
  [16, 'పదహారవ'],
  [17, 'పదిహేడవ'],
  [18, 'పద్దెనిమిదవ'],
  [19, 'పందొమ్మిదవ'],
  [20, 'ఇరవయ్యవ'],
  [21, 'ఇరవై ఒకటవ'],
  [22, 'ఇరవై రెండవ'],
  [23, 'ఇరవై మూడవ'],
  [24, 'ఇరవై నాలుగవ'],
  [25, 'ఇరవై ఐదవ'],
  [30, 'ముప్పయ్యవ'],
  [40, 'నలభయ్యవ'],
  [50, 'యాభయ్యవ'],
  [60, 'అరవయ్యవ'],
  [70, 'డెబ్బయ్యవ'],
  [80, 'ఎనభయ్యవ'],
  [90, 'తొంభయ్యవ'],
  [99, 'తొంభై తొమ్మిదవ'],
  [100, 'వందవ'],
  [101, 'నూట ఒకటవ'],
  [111, 'నూట పదకొండవ'],
  [120, 'నూట ఇరవయ్యవ'],
  [121, 'నూట ఇరవై ఒకటవ'],
  [123, 'నూట ఇరవై మూడవ'],
  [199, 'నూట తొంభై తొమ్మిదవ'],
  [200, 'రెండు వందలవ'],
  [201, 'రెండు వందల ఒకటవ'],
  [250, 'రెండు వందల యాభయ్యవ'],
  [500, 'ఐదు వందలవ'],
  [1000, 'వెయ్యవ'],
  [1001, 'వెయ్యి ఒకటవ'],
  [1100, 'వెయ్యి వందవ'],
  [1200, 'వెయ్యి రెండు వందలవ'],
  [1234, 'వెయ్యి రెండు వందల ముప్పై నాలుగవ'],
  [2000, 'రెండు వేలవ'],
  [2001, 'రెండు వేల ఒకటవ'],
  [10000, 'పది వేలవ'],
  [100000, 'ఒక లక్షవ'],
  [100001, 'ఒక లక్ష ఒకటవ'],
  [102000, 'ఒక లక్ష రెండు వేలవ'],
  [200000, 'రెండు లక్షలవ'],
  [1000000, 'పది లక్షలవ'],
  [10000000, 'ఒక కోటవ'],
  [10000001, 'ఒక కోటి ఒకటవ'],
  [20000000, 'రెండు కోట్లవ'],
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
  [10, 'పది'],
  [100, 'వంద'],
  [1000, 'వెయ్యి'],
  [10000, 'పది వేలు'],
  [100000, 'ఒక లక్ష'],
  [1000000, 'పది లక్షలు'],
  [10000000, 'ఒక కోటి'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInt: [bigint, string][] = [
  [0n, 'సున్నా'],
  [1n, 'ఒకటి'],
  [100n, 'వంద'],
  [1000n, 'వెయ్యి'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInt: [bigint, string][] = [
  [-1n, 'ఋణ ఒకటి'],
  [-100n, 'ఋణ వంద'],
  [-1000n, 'ఋణ వెయ్యి'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInt)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInput: [string, string][] = [
  ['0', 'సున్నా'],
  ['1', 'ఒకటి'],
  ['100', 'వంద'],
  ['-100', 'ఋణ వంద'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInput)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test('convert 0 => సున్నా', () => {
    expect(toWords.convert(0)).toBe('సున్నా');
  });

  test('convert -0 => సున్నా', () => {
    expect(toWords.convert(-0)).toBe('సున్నా');
  });

  test('convert 0.0 => సున్నా', () => {
    expect(toWords.convert(0.0)).toBe('సున్నా');
  });

  test('convert 0n => సున్నా', () => {
    expect(toWords.convert(0n)).toBe('సున్నా');
  });

  test('convert "0" => సున్నా', () => {
    expect(toWords.convert('0')).toBe('సున్నా');
  });

  test('convert 0 with currency => సున్నా రూపాయలు', () => {
    expect(toWords.convert(0, { currency: true })).toBe('సున్నా రూపాయలు');
  });
});

describe('Test Invalid Input', () => {
  test('convert NaN throws error', () => {
    expect(() => toWords.convert(Number.NaN)).toThrow(/Invalid Number/);
  });

  test('convert Infinity throws error', () => {
    expect(() => toWords.convert(Infinity)).toThrow(/Invalid Number/);
  });

  test('convert -Infinity throws error', () => {
    expect(() => toWords.convert(-Infinity)).toThrow(/Invalid Number/);
  });

  test('convert "" throws error', () => {
    expect(() => toWords.convert('')).toThrow(/Invalid Number/);
  });

  test('convert "abc" throws error', () => {
    expect(() => toWords.convert('abc')).toThrow(/Invalid Number/);
  });
});

describe('Functional helpers (locale-level)', () => {
  test('preserves cardinal spellings and reads each decimal digit by default', () => {
    expect(localeToWords(19)).toBe('పందొమ్మిది');
    expect(localeToWords(285.143)).toBe('రెండు వందల ఎనభై ఐదు పాయింట్ ఒకటి నాలుగు మూడు');
    expect(localeToWords('-2.50')).toBe('ఋణ రెండు పాయింట్ ఐదు సున్నా');
  });

  test('uses compound ordinals for string and BigInt inputs', () => {
    expect(localeToOrdinal('101')).toBe('నూట ఒకటవ');
    expect(localeToOrdinal(20000000n)).toBe('రెండు కోట్లవ');
  });

  test.each([
    ['1.01', 'ఒక రూపాయి మరియు ఒక పైసా'],
    ['-1.005', 'ఋణ ఒక రూపాయి మరియు ఒక పైసా'],
    ['-200', 'ఋణ రెండు వందల రూపాయలు'],
    ['21.50', 'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు'],
    ['101', 'నూట ఒక రూపాయలు'],
    ['2000', 'రెండు వేల రూపాయలు'],
  ])('keeps currency forms for %s', (amount, expected) => {
    expect(localeToCurrency(amount)).toBe(expected);
  });

  test('keeps the sign when zero rupees are omitted', () => {
    expect(localeToCurrency('-0.01', { ignoreZeroCurrency: true })).toBe('ఋణ ఒక పైసా');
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

const testFractionStyleTeIN: [number, string][] = [
  [1.1, 'ఒకటి మరియు ఒకటి దశాంశం'],
  [2.5, 'రెండు మరియు ఐదు దశాంశం'],
  [1.01, 'ఒకటి మరియు ఒకటి శతాంశం'],
  [1.45, 'ఒకటి మరియు నలభై ఐదు శతాంశం'],
  [0.05, 'సున్నా మరియు ఐదు శతాంశం'],
  [1.001, 'ఒకటి మరియు ఒకటి సహస్రాంశం'],
  [1.005, 'ఒకటి మరియు ఐదు సహస్రాంశం'],
  [1.0001, 'ఒకటి మరియు ఒకటి దశ-సహస్రాంశం'],
  [1.0005, 'ఒకటి మరియు ఐదు దశ-సహస్రాంశం'],
  [1.00001, 'ఒకటి మరియు ఒకటి శత-సహస్రాంశం'],
  [1.00005, 'ఒకటి మరియు ఐదు శత-సహస్రాంశం'],
  [1.000001, 'ఒకటి మరియు ఒకటి దశ-లక్షాంశం'],
  [1.000005, 'ఒకటి మరియు ఐదు దశ-లక్షాంశం'],
  [123.45, 'నూట ఇరవై మూడు మరియు నలభై ఐదు శతాంశం'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleTeIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to grouped digits for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'ఒకటి పాయింట్ పన్నెండు లక్షల ముప్పై నాలుగు వేల ఐదు వందల అరవై ఏడు',
    );
    expect(toWords.convert(1.1234567)).toBe('ఒకటి పాయింట్ ఒకటి రెండు మూడు నాలుగు ఐదు ఆరు ఏడు');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('ఒకటి పాయింట్ ఐదు');
    expect(toWords.convert(0.05)).toBe('సున్నా పాయింట్ సున్నా ఐదు');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'ఇరవై ఒకటి'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'ఇరవై ఒకటి'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు'],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'ఇరవై ఒకటవ'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'ఇరవై ఒకటవ',
    ],
    ["decimalStyle 'digit'", () => styled.convert(1.25, { decimalStyle: 'digit' }), 'ఒకటి పాయింట్ ఇరవై ఐదు'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'ఒకటి పాయింట్ రెండు ఐదు',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
