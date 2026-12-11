import { describe, expect, test } from 'vitest';
import { ToWords } from '../src/ToWords';
import euEs from '../src/locales/eu-ES.js';
import {
  ToWords as LocaleToWords,
  toWords as localeToWords,
  toOrdinal as localeToOrdinal,
  toCurrency as localeToCurrency,
} from '../src/locales/eu-ES.js';

// Expected forms follow Euskaltzaindia norm 7 «Zenbakien idazkeraz» (1994) and norm 203
// «EBO (VI). Zenbakizko adierazpenak» (2025); cases quoted from a norm's examples are marked.
const localeCode = 'eu-ES';
const toWords = new ToWords({
  localeCode,
});

describe('Test Locale', () => {
  test(`Locale Class: ${localeCode}`, () => {
    expect(toWords.getLocaleClass()).toBe(euEs);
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

const testIntegers: [number | bigint, string][] = [
  [0, 'Zero'],
  [1, 'Bat'],
  [2, 'Bi'],
  [5, 'Bost'],
  [10, 'Hamar'],
  [11, 'Hamaika'],
  [15, 'Hamabost'],
  [18, 'Hemezortzi'],
  [19, 'Hemeretzi'],
  // Vigesimal tens: «-ta» joins the twenty and the remainder 1–19
  [20, 'Hogei'],
  [21, 'Hogeita Bat'],
  [25, 'Hogeita Bost'], // norm 203
  [30, 'Hogeita Hamar'], // norm 7
  [38, 'Hogeita Hemezortzi'],
  [40, 'Berrogei'],
  [50, 'Berrogeita Hamar'],
  [60, 'Hirurogei'],
  [64, 'Hirurogeita Lau'],
  [80, 'Laurogei'],
  [97, 'Laurogeita Hamazazpi'],
  [99, 'Laurogeita Hemeretzi'],
  // Hundreds take «eta» before the rest (norm 203)
  [100, 'Ehun'],
  [101, 'Ehun Eta Bat'], // norm 203
  [200, 'Berrehun'],
  [225, 'Berrehun Eta Hogeita Bost'], // norm 203
  [579, 'Bostehun Eta Hirurogeita Hemeretzi'],
  [999, 'Bederatziehun Eta Laurogeita Hemeretzi'],
  // «eta» once, before the last component, unless it carries its own (norm 203)
  [1000, 'Mila'],
  [1001, 'Mila Eta Bat'], // norm 203
  [1100, 'Mila Eta Ehun'], // norm 203
  [1107, 'Mila Ehun Eta Zazpi'], // norm 203
  [1200, 'Mila Eta Berrehun'], // norm 7
  [1202, 'Mila Berrehun Eta Bi'], // norm 7
  [1984, 'Mila Bederatziehun Eta Laurogeita Lau'], // norm 7
  [2000, 'Bi Mila'],
  [2026, 'Bi Mila Eta Hogeita Sei'],
  [21000, 'Hogeita Bat Mila'],
  [101000, 'Ehun Eta Bat Mila'],
  // Long scale; a scale word counted once takes a following «bat» (norm 203 §4, §4.1)
  [1000000, 'Milioi Bat'],
  [1000001, 'Milioi Bat Eta Bat'],
  [1200300, 'Milioi Bat Berrehun Mila Eta Hirurehun'],
  [2700000, 'Bi Milioi Eta Zazpiehun Mila'], // norm 203
  [500000000, 'Bostehun Milioi'], // norm 203
  [1000000000, 'Mila Milioi'],
  [206795000000, 'Berrehun Eta Sei Mila Zazpiehun Eta Laurogeita Hamabost Milioi'], // norm 203
  [1000000000000n, 'Bilioi Bat'],
  [1000000000000000000n, 'Trilioi Bat'],
];

describe('Test Integers with options = {}', () => {
  test.concurrent.each(testIntegers)('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Negative Integers with options = {}', () => {
  test.concurrent.each([
    [-1, 'Minus Bat'],
    [-15, 'Minus Hamabost'], // norm 203
    [-2026, 'Minus Bi Mila Eta Hogeita Sei'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

describe('Test Floats with options = {}', () => {
  test.concurrent.each([
    [0.5, 'Zero Koma Bost'], // norm 203
    [24.5, 'Hogeita Lau Koma Bost'], // norm 203
    [3.25, 'Hiru Koma Hogeita Bost'],
    [0.04, 'Zero Koma Zero Lau'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input)).toBe(expected);
  });
});

// Nouns after a numeral are invariable (bi euro); one unit puts «bat» after the noun (euro bat),
// any larger number precedes it (hogeita bat euro, milioi bat euro — norm 203 §4).
describe('Test Currency with options = { currency: true }', () => {
  test.concurrent.each([
    [0, 'Zero Euro'],
    [1, 'Euro Bat'],
    [2, 'Bi Euro'],
    [21, 'Hogeita Bat Euro'],
    [1000, 'Mila Euro'],
    [1000000, 'Milioi Bat Euro'], // norm 203
    [1.01, 'Euro Bat Eta Zentimo Bat'],
    [3.25, 'Hiru Euro Eta Hogeita Bost Zentimo'], // norm 203
    [42.5, 'Berrogeita Bi Euro Eta Berrogeita Hamar Zentimo'],
    [0.5, 'Zero Euro Eta Berrogeita Hamar Zentimo'],
    [-5, 'Minus Bost Euro'],
  ])('convert %d => %s', (input, expected) => {
    expect(toWords.convert(input, { currency: true })).toBe(expected);
  });

  test.concurrent.each([
    [0.01, 'Zentimo Bat'],
    [0.5, 'Berrogeita Hamar Zentimo'],
  ])('convert %d => %s with ignoreZeroCurrency', (input, expected) => {
    expect(toWords.convert(input, { currency: true, ignoreZeroCurrency: true })).toBe(expected);
  });
});

// Ordinals add «-garren» to the cardinal (norm 203 §5).
const testOrdinalNumbers: [number, string][] = [
  [1, 'Lehen'],
  [2, 'Bigarren'],
  [3, 'Hirugarren'], // norm 203
  [5, 'Bosgarren'], // norm 203
  [10, 'Hamargarren'], // norm 203
  [15, 'Hamabosgarren'], // norm 203
  [20, 'Hogeigarren'],
  [21, 'Hogeita Batgarren'], // norm 203
  [25, 'Hogeita Bosgarren'],
  [95, 'Laurogeita Hamabosgarren'],
  [100, 'Ehungarren'], // norm 203
  [101, 'Ehun Eta Batgarren'], // norm 203
  [105, 'Ehun Eta Bosgarren'],
  [1000, 'Milagarren'], // norm 203
  [1001, 'Mila Eta Batgarren'], // norm 203
  [2000, 'Bi Milagarren'],
  [1000000, 'Milioigarren'], // norm 203
  [1000001, 'Milioi Bat Eta Batgarren'], // norm 203
  [2000000, 'Bi Milioigarren'],
  [1000000000, 'Mila Milioigarren'],
];

describe('Test Ordinal Numbers', () => {
  test.concurrent.each(testOrdinalNumbers)('toOrdinal %d => %s', (input, expected) => {
    expect(toWords.toOrdinal(input)).toBe(expected);
  });
});

describe('Functional helpers (locale-level)', () => {
  test('toWords', () => {
    expect(localeToWords(2026)).toBe('Bi Mila Eta Hogeita Sei');
  });
  test('toOrdinal', () => {
    expect(localeToOrdinal(21)).toBe('Hogeita Batgarren');
  });
  test('toCurrency', () => {
    expect(localeToCurrency(1)).toBe('Euro Bat');
  });
});
