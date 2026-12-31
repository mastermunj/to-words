import { describe, expect, test } from 'vitest';
import { cloneDeep } from 'lodash';
import { ToWords } from '../src/ToWords';
import taIn from '../src/locales/ta-IN.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/ta-IN.js';

const localeCode = 'ta-IN';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(taIn);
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
  [0, 'பூஜ்ஜியம்'],
  [137, 'நூற்று முப்பத்தி ஏழு'],
  [700, 'எழுநூறு'],
  [4680, 'நாலாயிரத்து அறுநூற்று எண்பது'],
  [63892, 'அறுபத்தி மூன்று ஆயிரத்து எண்ணூற்று தொண்ணூற்றி இரண்டு'],
  [792581, 'ஏழு லட்சத்து தொண்ணூற்றி இரண்டு ஆயிரத்து ஐநூற்று எண்பத்தி ஒன்று'],
  [2741034, 'இருபத்தி ஏழு லட்சத்து நாற்பத்தி ஒன்று ஆயிரத்து முப்பத்தி நான்கு'],
  [86429753, 'எட்டு கோடியே அறுபத்தி நான்கு லட்சத்து இருபத்தி ஒன்பது ஆயிரத்து எழுநூற்று ஐம்பத்தி மூன்று'],
  [975310864, 'தொண்ணூற்றி ஏழு கோடியே ஐம்பத்தி மூன்று லட்சத்து பத்தாயிரத்து எண்ணூற்று அறுபத்தி நான்கு'],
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
    row[1] = `எதிர்ம ${row[1]}`;
  });

  test.each(testNegativeIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number)).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ரூபாய்`;
  });

  test.each(testIntegersWithCurrency)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { currency: true })).toBe(expected);
  });
});

describe('Test Integers with options = { currency: true, doNotAddOnly: true }', () => {
  const testIntegersWithCurrency = cloneDeep(testIntegers);
  testIntegersWithCurrency.map((row) => {
    row[1] = `${row[1]} ரூபாய்`;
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
    row[1] = `${row[1]} ரூபாய்`;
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
  [0.0, 'பூஜ்ஜியம்'],
  [0.04, 'பூஜ்ஜியம் புள்ளி பூஜ்ஜியம் நான்கு'],
  [0.0468, 'பூஜ்ஜியம் புள்ளி பூஜ்ஜியம் நான்கு ஆறு எட்டு'],
  [0.4, 'பூஜ்ஜியம் புள்ளி நான்கு'],
  [0.63, 'பூஜ்ஜியம் புள்ளி ஆறு மூன்று'],
  [0.973, 'பூஜ்ஜியம் புள்ளி ஒன்பது ஏழு மூன்று'],
  [0.999, 'பூஜ்ஜியம் புள்ளி ஒன்பது ஒன்பது ஒன்பது'],
  [37.06, 'முப்பத்தி ஏழு புள்ளி பூஜ்ஜியம் ஆறு'],
  [37.068, 'முப்பத்தி ஏழு புள்ளி பூஜ்ஜியம் ஆறு எட்டு'],
  [37.68, 'முப்பத்தி ஏழு புள்ளி ஆறு எட்டு'],
  [37.683, 'முப்பத்தி ஏழு புள்ளி ஆறு எட்டு மூன்று'],
];

describe('Test with options = { currency: true, includeZeroFractional: true }', () => {
  const testIncludeZeroFractional: [number | string, string][] = [
    [123, `நூற்று இருபத்தி மூன்று ரூபாய்`],
    ['123', `நூற்று இருபத்தி மூன்று ரூபாய்`],
    ['123.0', `நூற்று இருபத்தி மூன்று ரூபாய் மற்றும் பூஜ்ஜியம் பைசா`],
    ['123.00', `நூற்று இருபத்தி மூன்று ரூபாய் மற்றும் பூஜ்ஜியம் பைசா`],
    ['0.00', `பூஜ்ஜியம் ரூபாய் மற்றும் பூஜ்ஜியம் பைசா`],
    ['-123.00', `எதிர்ம நூற்று இருபத்தி மூன்று ரூபாய் மற்றும் பூஜ்ஜியம் பைசா`],
    ['37.68', `முப்பத்தி ஏழு ரூபாய் மற்றும் அறுபத்தி எட்டு பைசா`],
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
  [0.0, 'பூஜ்ஜியம் ரூபாய்'],
  [0.04, 'பூஜ்ஜியம் ரூபாய் மற்றும் நான்கு பைசா'],
  [0.0468, 'பூஜ்ஜியம் ரூபாய் மற்றும் ஐந்து பைசா'],
  [0.4, 'பூஜ்ஜியம் ரூபாய் மற்றும் நாற்பது பைசா'],
  [0.63, 'பூஜ்ஜியம் ரூபாய் மற்றும் அறுபத்தி மூன்று பைசா'],
  [0.973, 'பூஜ்ஜியம் ரூபாய் மற்றும் தொண்ணூற்றி ஏழு பைசா'],
  [0.999, 'ஒரு ரூபாய்'],
  [37.06, 'முப்பத்தி ஏழு ரூபாய் மற்றும் ஆறு பைசா'],
  [37.068, 'முப்பத்தி ஏழு ரூபாய் மற்றும் ஏழு பைசா'],
  [37.68, 'முப்பத்தி ஏழு ரூபாய் மற்றும் அறுபத்தி எட்டு பைசா'],
  [37.683, 'முப்பத்தி ஏழு ரூபாய் மற்றும் அறுபத்தி எட்டு பைசா'],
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
      row[1] = (row[1] as string).replace(`பூஜ்ஜியம் ரூபாய் மற்றும் `, '');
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
      row[1] = `பூஜ்ஜியம் ரூபாய்`;
    } else {
      row[1] = (row[1] as string).replace(new RegExp(` மற்றும் [\u0B80-\u0BFF ]+ பைசா`), '');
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
    row[1] = (row[1] as string).replace(new RegExp(` மற்றும் [\u0B80-\u0BFF ]+ பைசா`), '');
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

describe('Tamil rupees and paise', () => {
  test.each([
    ['1', 'ஒரு ரூபாய்'],
    ['1.01', 'ஒரு ரூபாய் மற்றும் ஒரு பைசா'],
    ['-2.01', 'எதிர்ம இரண்டு ரூபாய் மற்றும் ஒரு பைசா'],
    ['21.21', 'இருபத்தி ஒன்று ரூபாய் மற்றும் இருபத்தி ஒன்று பைசா'],
    ['101.01', 'நூற்று ஒன்று ரூபாய் மற்றும் ஒரு பைசா'],
    ['1.005', 'ஒரு ரூபாய் மற்றும் ஒரு பைசா'],
    ['1.995', 'இரண்டு ரூபாய்'],
    ['2001.50', 'இரண்டாயிரத்து ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா'],
  ])('uses the rounded amounts for %s', (input, expected) => {
    expect(localeToCurrency(input)).toBe(expected);
    expect(toWords.convert(input, { currency: true })).toBe(expected);
  });

  test('handles omitted and explicit zero units', () => {
    expect(localeToCurrency('0.01', { ignoreZeroCurrency: true })).toBe('ஒரு பைசா');
    expect(localeToCurrency('1.01', { ignoreDecimal: true })).toBe('ஒரு ரூபாய்');
    expect(localeToCurrency('1.00', { includeZeroFractional: true })).toBe('ஒரு ரூபாய் மற்றும் பூஜ்ஜியம் பைசா');
  });

  test('keeps standalone one and caller-supplied units', () => {
    const currencyOptions = {
      name: 'Token',
      singular: 'Token',
      plural: 'Tokens',
      symbol: '',
      fractionalUnit: { name: 'Part', singular: 'Part', plural: 'Parts', symbol: '' },
    };
    expect(localeToWords(1)).toBe('ஒன்று');
    expect(localeToCurrency('1.01', { currencyOptions })).toBe('ஒன்று Token மற்றும் ஒன்று Part');
  });
});

describe('Tamil number composition', () => {
  test.each([
    [100, 'நூறு', 'நூற்று'],
    [200, 'இருநூறு', 'இருநூற்று'],
    [300, 'முந்நூறு', 'முந்நூற்று'],
    [400, 'நானூறு', 'நானூற்று'],
    [500, 'ஐநூறு', 'ஐநூற்று'],
    [600, 'அறுநூறு', 'அறுநூற்று'],
    [700, 'எழுநூறு', 'எழுநூற்று'],
    [800, 'எண்ணூறு', 'எண்ணூற்று'],
    [900, 'தொள்ளாயிரம்', 'தொள்ளாயிரத்து'],
    [1000, 'ஆயிரம்', 'ஆயிரத்து'],
    [100000, 'ஒரு லட்சம்', 'ஒரு லட்சத்து'],
    [10000000, 'ஒரு கோடி', 'ஒரு கோடியே'],
  ] as const)('uses the joining form of %d only before a remainder', (number, standalone, joined) => {
    expect(localeToWords(number)).toBe(standalone);
    expect(localeToWords(number + 1)).toBe(`${joined} ஒன்று`);
    expect(localeToOrdinal(number + 1)).toBe(`${joined} ஒன்றாவது`);
  });

  test.each([
    [2000, 'இரண்டாயிரம்', 'இரண்டாயிரத்து', 'இரண்டாயிரத்தாவது'],
    [3000, 'மூவாயிரம்', 'மூவாயிரத்து', 'மூவாயிரத்தாவது'],
    [4000, 'நாலாயிரம்', 'நாலாயிரத்து', 'நாலாயிரத்தாவது'],
    [5000, 'ஐயாயிரம்', 'ஐயாயிரத்து', 'ஐயாயிரத்தாவது'],
    [6000, 'ஆறாயிரம்', 'ஆறாயிரத்து', 'ஆறாயிரத்தாவது'],
    [7000, 'ஏழாயிரம்', 'ஏழாயிரத்து', 'ஏழாயிரத்தாவது'],
    [8000, 'எண்ணாயிரம்', 'எண்ணாயிரத்து', 'எண்ணாயிரத்தாவது'],
    [9000, 'ஒன்பதாயிரம்', 'ஒன்பதாயிரத்து', 'ஒன்பதாயிரத்தாவது'],
    [10000, 'பத்தாயிரம்', 'பத்தாயிரத்து', 'பத்தாயிரத்தாவது'],
    [20000, 'இருபதாயிரம்', 'இருபதாயிரத்து', 'இருபதாயிரத்தாவது'],
    [30000, 'முப்பதாயிரம்', 'முப்பதாயிரத்து', 'முப்பதாயிரத்தாவது'],
    [40000, 'நாற்பதாயிரம்', 'நாற்பதாயிரத்து', 'நாற்பதாயிரத்தாவது'],
    [50000, 'ஐம்பதாயிரம்', 'ஐம்பதாயிரத்து', 'ஐம்பதாயிரத்தாவது'],
    [60000, 'அறுபதாயிரம்', 'அறுபதாயிரத்து', 'அறுபதாயிரத்தாவது'],
    [70000, 'எழுபதாயிரம்', 'எழுபதாயிரத்து', 'எழுபதாயிரத்தாவது'],
    [80000, 'எண்பதாயிரம்', 'எண்பதாயிரத்து', 'எண்பதாயிரத்தாவது'],
    [90000, 'தொண்ணூறாயிரம்', 'தொண்ணூறாயிரத்து', 'தொண்ணூறாயிரத்தாவது'],
  ] as const)('preserves the multiplier in all forms of %d', (number, standalone, joined, ordinal) => {
    expect(localeToWords(number)).toBe(standalone);
    expect(localeToWords(number + 1)).toBe(`${joined} ஒன்று`);
    expect(localeToOrdinal(number)).toBe(ordinal);
    expect(localeToOrdinal(number + 1)).toBe(`${joined} ஒன்றாவது`);
  });

  test('combines multiple scales and retains separate complex thousand multipliers', () => {
    expect(localeToWords(101000)).toBe('ஒரு லட்சத்து ஆயிரம்');
    expect(localeToWords(10100000)).toBe('ஒரு கோடியே ஒரு லட்சம்');
    expect(localeToWords(424170)).toBe('நான்கு லட்சத்து இருபத்தி நான்கு ஆயிரத்து நூற்று எழுபது');
    expect(localeToOrdinal('23000')).toBe('இருபத்தி மூன்று ஆயிரத்தாவது');
    expect(localeToOrdinal(102000n)).toBe('ஒரு லட்சத்து இரண்டாயிரத்தாவது');
    expect(localeToOrdinal(10102101n)).toBe('ஒரு கோடியே ஒரு லட்சத்து இரண்டாயிரத்து நூற்று ஒன்றாவது');
  });
});

const testOrdinals: [number, string][] = [
  [0, 'பூஜ்ஜியமாவது'],
  [1, 'முதல்'],
  [2, 'இரண்டாவது'],
  [3, 'மூன்றாவது'],
  [4, 'நான்காவது'],
  [5, 'ஐந்தாவது'],
  [6, 'ஆறாவது'],
  [7, 'ஏழாவது'],
  [8, 'எட்டாவது'],
  [9, 'ஒன்பதாவது'],
  [10, 'பத்தாவது'],
  [11, 'பதினொன்றாவது'],
  [12, 'பன்னிரண்டாவது'],
  [13, 'பதின்மூன்றாவது'],
  [14, 'பதினான்காவது'],
  [15, 'பதினைந்தாவது'],
  [16, 'பதினாறாவது'],
  [17, 'பதினேழாவது'],
  [18, 'பதினெட்டாவது'],
  [19, 'பத்தொன்பதாவது'],
  [20, 'இருபதாவது'],
  [21, 'இருபத்தி ஒன்றாவது'],
  [22, 'இருபத்தி இரண்டாவது'],
  [23, 'இருபத்தி மூன்றாவது'],
  [24, 'இருபத்தி நான்காவது'],
  [25, 'இருபத்தி ஐந்தாவது'],
  [30, 'முப்பதாவது'],
  [40, 'நாற்பதாவது'],
  [50, 'ஐம்பதாவது'],
  [60, 'அறுபதாவது'],
  [70, 'எழுபதாவது'],
  [80, 'எண்பதாவது'],
  [90, 'தொண்ணூறாவது'],
  [99, 'தொண்ணூற்றி ஒன்பதாவது'],
  [100, 'நூறாவது'],
  [101, 'நூற்று ஒன்றாவது'],
  [111, 'நூற்று பதினொன்றாவது'],
  [121, 'நூற்று இருபத்தி ஒன்றாவது'],
  [123, 'நூற்று இருபத்தி மூன்றாவது'],
  [199, 'நூற்று தொண்ணூற்றி ஒன்பதாவது'],
  [200, 'இருநூறாவது'],
  [500, 'ஐநூறாவது'],
  [1000, 'ஆயிரத்தாவது'],
  [1001, 'ஆயிரத்து ஒன்றாவது'],
  [1100, 'ஆயிரத்து நூறாவது'],
  [1234, 'ஆயிரத்து இருநூற்று முப்பத்தி நான்காவது'],
  [10000, 'பத்தாயிரத்தாவது'],
  [100000, 'ஒரு லட்சத்தாவது'],
  [100001, 'ஒரு லட்சத்து ஒன்றாவது'],
  [1000000, 'பத்து லட்சத்தாவது'],
  [10000000, 'ஒரு கோடியாவது'],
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
  [10, 'பத்து'],
  [100, 'நூறு'],
  [1000, 'ஆயிரம்'],
  [10000, 'பத்தாயிரம்'],
  [100000, 'ஒரு லட்சம்'],
  [1000000, 'பத்து லட்சம்'],
  [10000000, 'ஒரு கோடி'],
];

describe('Test Powers of Ten', () => {
  test.concurrent.each(testPowersOfTen)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testBigInts: [bigint, string][] = [
  [0n, 'பூஜ்ஜியம்'],
  [1n, 'ஒன்று'],
  [100n, 'நூறு'],
  [1000n, 'ஆயிரம்'],
];

describe('Test BigInt', () => {
  test.concurrent.each(testBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testNegativeBigInts: [bigint, string][] = [
  [-1n, 'எதிர்ம ஒன்று'],
  [-100n, 'எதிர்ம நூறு'],
  [-1000n, 'எதிர்ம ஆயிரம்'],
];

describe('Test Negative BigInt', () => {
  test.concurrent.each(testNegativeBigInts)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

const testStringInputs: [string, string][] = [
  ['0', 'பூஜ்ஜியம்'],
  ['1', 'ஒன்று'],
  ['100', 'நூறு'],
  ['-100', 'எதிர்ம நூறு'],
];

describe('Test String Input', () => {
  test.concurrent.each(testStringInputs)('convert "%s" => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Zero Variants', () => {
  test.concurrent.each([
    [0, 'பூஜ்ஜியம்'],
    [-0, 'பூஜ்ஜியம்'],
    [0.0, 'பூஜ்ஜியம்'],
  ] as [number, string][])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });

  test('convert 0n => பூஜ்ஜியம்', () => {
    expect(toWords.convert(0n)).toBe('பூஜ்ஜியம்');
  });

  test('convert "0" => பூஜ்ஜியம்', () => {
    expect(toWords.convert('0')).toBe('பூஜ்ஜியம்');
  });

  test('convert 0 with currency => பூஜ்ஜியம் ரூபாய்', () => {
    expect(toWords.convert(0, { currency: true })).toBe('பூஜ்ஜியம் ரூபாய்');
  });
});

describe('Test Invalid Input', () => {
  test.concurrent.each([
    [Number.NaN, 'Invalid Number "NaN"'],
    [Infinity, 'Invalid Number "Infinity"'],
    [-Infinity, 'Invalid Number "-Infinity"'],
  ] as [number, string][])('convert %s throws error', (input, expectedMessage) => {
    expect(() => toWords.convert(input)).toThrow(expectedMessage);
  });

  test.concurrent.each([
    ['', 'Invalid Number ""'],
    ['abc', 'Invalid Number "abc"'],
  ] as [string, string][])('convert "%s" throws error', (input, expectedMessage) => {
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

const testFractionStyleTaIN: [number, string][] = [
  [1.1, 'ஒன்று மற்றும் ஒன்று தசாம்சம்'],
  [2.5, 'இரண்டு மற்றும் ஐந்து தசாம்சம்'],
  [1.01, 'ஒன்று மற்றும் ஒன்று சதாம்சம்'],
  [1.45, 'ஒன்று மற்றும் நாற்பத்தி ஐந்து சதாம்சம்'],
  [0.05, 'பூஜ்ஜியம் மற்றும் ஐந்து சதாம்சம்'],
  [1.001, 'ஒன்று மற்றும் ஒன்று ஆயிரத்தில் ஒரு பகுதி'],
  [1.005, 'ஒன்று மற்றும் ஐந்து ஆயிரத்தில் ஒரு பகுதி'],
  [1.0001, 'ஒன்று மற்றும் ஒன்று பத்தாயிரத்தில் ஒரு பகுதி'],
  [1.0005, 'ஒன்று மற்றும் ஐந்து பத்தாயிரத்தில் ஒரு பகுதி'],
  [1.00001, 'ஒன்று மற்றும் ஒன்று லட்சத்தில் ஒரு பகுதி'],
  [1.00005, 'ஒன்று மற்றும் ஐந்து லட்சத்தில் ஒரு பகுதி'],
  [1.000001, 'ஒன்று மற்றும் ஒன்று பத்துலட்சத்தில் ஒரு பகுதி'],
  [1.000005, 'ஒன்று மற்றும் ஐந்து பத்துலட்சத்தில் ஒரு பகுதி'],
  [123.45, 'நூற்று இருபத்தி மூன்று மற்றும் நாற்பத்தி ஐந்து சதாம்சம்'],
];

describe("Test Floats with options = { decimalStyle: 'fraction' }", () => {
  test.concurrent.each(testFractionStyleTaIN)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input as number, { decimalStyle: 'fraction' })).toBe(expected);
  });

  test('keeps the grouped fraction fallback for an unmapped length (7 places)', () => {
    expect(toWords.convert(1.1234567, { decimalStyle: 'fraction' })).toBe(
      'ஒன்று புள்ளி பன்னிரண்டு லட்சத்து முப்பத்தி நான்கு ஆயிரத்து ஐநூற்று அறுபத்தி ஏழு',
    );
    expect(toWords.convert(1.1234567)).toBe('ஒன்று புள்ளி ஒன்று இரண்டு மூன்று நான்கு ஐந்து ஆறு ஏழு');
  });
});

describe('Decimal readings', () => {
  test('reads each decimal digit by default, preserving significant zeros in strings', () => {
    expect(toWords.convert(1.5)).toBe('ஒன்று புள்ளி ஐந்து');
    expect(toWords.convert(0.05)).toBe('பூஜ்ஜியம் புள்ளி பூஜ்ஜியம் ஐந்து');
    expect(localeToWords(0.274)).toBe('பூஜ்ஜியம் புள்ளி இரண்டு ஏழு நான்கு');
    expect(localeToWords('-2.50')).toBe('எதிர்ம இரண்டு புள்ளி ஐந்து பூஜ்ஜியம்');
    expect(localeToWords(0.274, { decimalStyle: 'digit' })).toBe('பூஜ்ஜியம் புள்ளி இருநூற்று எழுபத்தி நான்கு');
  });
});

describe('Output style options', () => {
  const styled = new ToWords({ localeCode });
  // hyphenate applies to English only, so the output is unchanged.
  // This script has no capital letters, so every casing leaves the output unchanged.
  const cases: [string, () => string, string][] = [
    ['default', () => styled.convert(21), 'இருபத்தி ஒன்று'],
    ['hyphenate', () => styled.convert(21, { hyphenate: true }), 'இருபத்தி ஒன்று'],
    [
      "casing 'title'",
      () => styled.convert(21.5, { currency: true, casing: 'title' }),
      'இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா',
    ],
    [
      "casing 'lower'",
      () => styled.convert(21.5, { currency: true, casing: 'lower' }),
      'இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா',
    ],
    [
      "casing 'upper'",
      () => styled.convert(21.5, { currency: true, casing: 'upper' }),
      'இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா',
    ],
    [
      "casing 'natural'",
      () => styled.convert(21.5, { currency: true, casing: 'natural' }),
      'இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா',
    ],
    [
      "casing 'sentence' with hyphenate",
      () => styled.convert(21.5, { currency: true, casing: 'sentence', hyphenate: true }),
      'இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா',
    ],
    ['ordinal', () => styled.toOrdinal(21), 'இருபத்தி ஒன்றாவது'],
    [
      "ordinal with casing 'lower' and hyphenate",
      () => styled.toOrdinal(21, { casing: 'lower', hyphenate: true }),
      'இருபத்தி ஒன்றாவது',
    ],
    ["decimalStyle 'digit'", () => styled.convert(1.25, { decimalStyle: 'digit' }), 'ஒன்று புள்ளி இருபத்தி ஐந்து'],
    [
      "decimalStyle 'digit-by-digit'",
      () => styled.convert(1.25, { decimalStyle: 'digit-by-digit' }),
      'ஒன்று புள்ளி இரண்டு ஐந்து',
    ],
  ];

  test.each(cases)('%s', (_name, run, expected) => {
    expect(run()).toBe(expected);
  });
});
