import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import guIn from '../src/locales/gu-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/gu-IN.js';

const localeCode = 'gu-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(guIn);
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
  [0, 'શૂન્ય'],
  [137, 'એક સો સાડત્રીસ'],
  [700, 'સાત સો'],
  [4680, 'ચાર હજાર છ સો એંસી'],
  [63892, 'ત્રેસઠ હજાર આઠ સો બાણું'],
  [792581, 'સાત લાખ બાણું હજાર પાંચ સો એક્યાસી'],
  [2741034, 'સત્તાવીસ લાખ એકતાલીસ હજાર ચોત્રીસ'],
  [86429753, 'આઠ કરોડ ચોસઠ લાખ ઓગણત્રીસ હજાર સાત સો ત્રેપન'],
  [975310864, 'સત્તાણું કરોડ ત્રેપન લાખ દસ હજાર આઠ સો ચોસઠ'],
  [9876543210, 'નવ સો સિત્યાસી કરોડ પાંસઠ લાખ ત્રેતાલીસ હજાર બે સો દસ'],
  [98765432101, 'નવ હજાર આઠ સો છોતેર કરોડ ચોપન લાખ બત્રીસ હજાર એક સો એક'],
  [987654321012, 'અઠ્ઠાણું હજાર સાત સો પાંસઠ કરોડ ત્રેતાલીસ લાખ એકવીસ હજાર બાર'],
  [9876543210123, 'નવ લાખ સિત્યાસી હજાર છ સો ચોપન કરોડ બત્રીસ લાખ દસ હજાર એક સો તેવીસ'],
  [98765432101234, 'અઠ્ઠાણું લાખ છોતેર હજાર પાંચ સો ત્રેતાલીસ કરોડ એકવીસ લાખ એક હજાર બે સો ચોત્રીસ'],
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
    row[1] = `ઋણ ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} રૂપિયા`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} રૂપિયા`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true, doNotAddOnly: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, ignoreZeroCurrency: true }', () => {
  const testIntegersWithCurrencyAndIgnoreZeroCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrencyAndIgnoreZeroCurrency.map((row, i) => {
    row[1] = i === 0 ? '' : `${row[1]} રૂપિયા`;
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
  [0.0, 'શૂન્ય'],
  [0.04, 'શૂન્ય દશાંશ શૂન્ય ચાર'],
  [0.0468, 'શૂન્ય દશાંશ શૂન્ય ચાર છ આઠ'],
  [0.4, 'શૂન્ય દશાંશ ચાર'],
  [0.63, 'શૂન્ય દશાંશ ત્રેસઠ'],
  [0.973, 'શૂન્ય દશાંશ નવ સો તોતેર'],
  [0.999, 'શૂન્ય દશાંશ નવ સો નવ્વાણું'],
  [37.06, 'સાડત્રીસ દશાંશ શૂન્ય છ'],
  [37.068, 'સાડત્રીસ દશાંશ શૂન્ય છ આઠ'],
  [37.68, 'સાડત્રીસ દશાંશ અડસઠ'],
  [37.683, 'સાડત્રીસ દશાંશ છ સો ત્યાસી'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `એક સો તેવીસ રૂપિયા`],
    ['123', `એક સો તેવીસ રૂપિયા`],
    ['123.0', `એક સો તેવીસ રૂપિયા અને શૂન્ય પૈસા`],
    ['123.00', `એક સો તેવીસ રૂપિયા અને શૂન્ય પૈસા`],
    ['1.00', 'એક રૂપિયો અને શૂન્ય પૈસા'],
    ['0.00', `શૂન્ય રૂપિયા અને શૂન્ય પૈસા`],
    ['-123.00', `ઋણ એક સો તેવીસ રૂપિયા અને શૂન્ય પૈસા`],
    ['37.68', `સાડત્રીસ રૂપિયા અને અડસઠ પૈસા`],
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
  [0.0, 'શૂન્ય રૂપિયા'],
  [0.04, 'શૂન્ય રૂપિયા અને ચાર પૈસા'],
  [0.0468, 'શૂન્ય રૂપિયા અને પાંચ પૈસા'],
  [0.4, 'શૂન્ય રૂપિયા અને ચાલીસ પૈસા'],
  [0.63, 'શૂન્ય રૂપિયા અને ત્રેસઠ પૈસા'],
  [0.973, 'શૂન્ય રૂપિયા અને સત્તાણું પૈસા'],
  [0.999, 'એક રૂપિયો'],
  [37.06, 'સાડત્રીસ રૂપિયા અને છ પૈસા'],
  [37.068, 'સાડત્રીસ રૂપિયા અને સાત પૈસા'],
  [37.68, 'સાડત્રીસ રૂપિયા અને અડસઠ પૈસા'],
  [37.683, 'સાડત્રીસ રૂપિયા અને અડસઠ પૈસા'],
];

describe('Test Floats with options = { currency: true }', () => {
  test.each(testFloatsWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Gujarati paisa agreement', () => {
  test.each([
    [0.01, 'શૂન્ય રૂપિયા અને એક પૈસો'],
    [1.01, 'એક રૂપિયો અને એક પૈસો'],
    [-2.01, 'ઋણ બે રૂપિયા અને એક પૈસો'],
    [1.02, 'એક રૂપિયો અને બે પૈસા'],
    ['1.005', 'એક રૂપિયો અને એક પૈસો'],
    ['1.015', 'એક રૂપિયો અને બે પૈસા'],
  ] as const)('uses the rounded number of paise for %s', (input, expected) => {
    expect(toWords.convert(input, { currency: true })).toBe(expected);
  });

  test('keeps the singular when zero rupees are omitted', () => {
    expect(localeToCurrency('0.01', { ignoreZeroCurrency: true })).toBe('એક પૈસો');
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
      row[1] = (row[1] as string).replace(`શૂન્ય રૂપિયા અને `, '');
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
      row[1] = `શૂન્ય રૂપિયા`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` અને [\u0A80-\u0AFF ]+ પૈસા`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` અને [\u0A80-\u0AFF ]+ પૈસા`), '');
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
  [0, 'શૂન્યમું'],
  [1, 'પહેલું'],
  [2, 'બીજું'],
  [3, 'ત્રીજું'],
  [4, 'ચોથું'],
  [5, 'પાંચમું'],
  [6, 'છઠ્ઠું'],
  [7, 'સાતમું'],
  [8, 'આઠમું'],
  [9, 'નવમું'],
  [10, 'દસમું'],
  [11, 'અગિયારમું'],
  [12, 'બારમું'],
  [15, 'પંદરમું'],
  [20, 'વીસમું'],
  [21, 'એકવીસમું'],
  [22, 'બાવીસમું'],
  [23, 'તેવીસમું'],
  [25, 'પચ્ચીસમું'],
  [30, 'ત્રીસમું'],
  [40, 'ચાલીસમું'],
  [50, 'પચાસમું'],
  [60, 'સાઈઠમું'],
  [70, 'સિત્તેરમું'],
  [80, 'એંસીમું'],
  [90, 'નેવુંમું'],
  [99, 'નવ્વાણુંમું'],
  [100, 'સોમું'],
  [101, 'એક સો પહેલું'],
  [111, 'એક સો અગિયારમું'],
  [123, 'એક સો તેવીસમું'],
  [200, 'બે સોમું'],
  [500, 'પાંચ સોમું'],
  [1000, 'એક હજારમું'],
  [1001, 'એક હજાર પહેલું'],
  [1234, 'એક હજાર બે સો ચોત્રીસમું'],
  [10000, 'દસ હજારમું'],
  [100000, 'એક લાખમું'],
  [1000000, 'દસ લાખમું'],
  [10000000, 'એક કરોડમું'],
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
  [10, 'દસ'],
  [100, 'એક સો'],
  [1000, 'એક હજાર'],
  [10000, 'દસ હજાર'],
  [100000, 'એક લાખ'],
  [1000000, 'દસ લાખ'],
  [10000000, 'એક કરોડ'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'શૂન્ય'],
  [1n, 'એક'],
  [100n, 'એક સો'],
  [1000n, 'એક હજાર'],
];

describe('Test BigInt Inputs', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'ઋણ એક'],
  [-100n, 'ઋણ એક સો'],
  [-1000n, 'ઋણ એક હજાર'],
];

describe('Test Negative BigInt Inputs', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'શૂન્ય'],
  ['1', 'એક'],
  ['100', 'એક સો'],
  ['-100', 'ઋણ એક સો'],
];

describe('Test String Inputs', () => {
  test.concurrent.each(testStringInputs)('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test.concurrent.each([
    [0, 'શૂન્ય'],
    [-0, 'શૂન્ય'],
    [0.0, 'શૂન્ય'],
    [0n, 'શૂન્ય'],
    ['0', 'શૂન્ય'],
  ] as [number | bigint | string, string][])('convert %s => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('zero with currency', () => {
    expect(toWords.convert(0, { currency: true })).toBe('શૂન્ય રૂપિયા');
  });
});

describe('Test Invalid Inputs', () => {
  test.concurrent.each([
    [Number.NaN, /Invalid Number/],
    [Infinity, /Invalid Number/],
    [-Infinity, /Invalid Number/],
    ['', /Invalid Number/],
    ['abc', /Invalid Number/],
  ] as [number | string, RegExp][])('convert %s should throw', (input, expectedError) => {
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

const testFractionStyleGuIN: [number, string][] = [
  [1.1, 'એક અને એક દશાંશ'],
  [2.5, 'બે અને પાંચ દશાંશ'],
  [1.01, 'એક અને એક શતાંશ'],
  [1.45, 'એક અને પિસ્તાલીસ શતાંશ'],
  [0.05, 'શૂન્ય અને પાંચ શતાંશ'],
  [1.001, 'એક અને એક સહસ્રાંશ'],
  [1.005, 'એક અને પાંચ સહસ્રાંશ'],
  [1.0001, 'એક અને એક દશ-સહસ્રાંશ'],
  [1.0005, 'એક અને પાંચ દશ-સહસ્રાંશ'],
  [1.00001, 'એક અને એક શત-સહસ્રાંશ'],
  [1.00005, 'એક અને પાંચ શત-સહસ્રાંશ'],
  [1.000001, 'એક અને એક દશ-લક્ષાંશ'],
  [1.000005, 'એક અને પાંચ દશ-લક્ષાંશ'],
  [123.45, 'એક સો તેવીસ અને પિસ્તાલીસ શતાંશ'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleGuIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('falls back to the default decimal style for unmapped decimal length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe('એક દશાંશ બાર લાખ ચોત્રીસ હજાર પાંચ સો સડસઠ');
    expect(toWords.convert(1.1234567)).toBe('એક દશાંશ બાર લાખ ચોત્રીસ હજાર પાંચ સો સડસઠ');
  });

  test('digit-by-digit style works without decimalStyle option', () => {
    expect(toWords.convert(1.5)).toBe('એક દશાંશ પાંચ');
    expect(toWords.convert(0.05)).toBe('શૂન્ય દશાંશ શૂન્ય પાંચ');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'એકવીસ'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'એકવીસ'],
    ["casing 'title'", () => styled.convert(21.5, { currency: true, casing: 'title' }), 'એકવીસ રૂપિયા અને પચાસ પૈસા'],
    ["casing 'lower'", () => styled.convert(21.5, { currency: true, casing: 'lower' }), 'એકવીસ રૂપિયા અને પચાસ પૈસા'],
    ["casing 'upper'", () => styled.convert(21.5, { currency: true, casing: 'upper' }), 'એકવીસ રૂપિયા અને પચાસ પૈસા'],
    ["casing 'natural'", () => styled.convert(21.5, { currency: true, casing: 'natural' }), 'એકવીસ રૂપિયા અને પચાસ પૈસા'],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'એકવીસ રૂપિયા અને પચાસ પૈસા',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'એકવીસમું'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'એકવીસમું',
    ],
    ["decimalStyle 'digit' (default)", () => styled.convert(1.25), 'એક દશાંશ પચ્ચીસ'],
    ["decimalStyle 'digit-by-digit'", () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }), 'એક દશાંશ બે પાંચ'],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
