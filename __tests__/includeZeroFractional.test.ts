import { describe, expect, test } from 'vitest';
import { ToWords } from '../src/ToWords';

const tw = new ToWords({ localeCode: 'fr-DZ' });
const ALWAYS = { currency: true, doNotAddOnly: true, includeZeroFractional: 'always' } as const;

describe("includeZeroFractional: 'always'", () => {
  test.each([
    [1500, 'Mille Cinq Cents Dinars Et Zéro Centimes'],
    ['1500', 'Mille Cinq Cents Dinars Et Zéro Centimes'],
    ['1500.00', 'Mille Cinq Cents Dinars Et Zéro Centimes'],
    [1500.004, 'Mille Cinq Cents Dinars Et Zéro Centimes'], // rounds to 1500.00 at precision 2
    [0, 'Zéro Dinars Et Zéro Centimes'],
    ['0.00', 'Zéro Dinars Et Zéro Centimes'],
    [1500.04, 'Mille Cinq Cents Dinars Et Quatre Centimes'],
  ] as [number | string, string][])('convert %s => %s', (input, expected) => {
    expect(tw.convert(input, ALWAYS)).toBe(expected);
  });

  test('true keeps legacy string-only behavior, incl. "0.00"', () => {
    expect(tw.convert(1500, { currency: true, includeZeroFractional: true })).toBe('Mille Cinq Cents Dinars');
    expect(tw.convert('1500.00', { currency: true, includeZeroFractional: true })).toBe(
      'Mille Cinq Cents Dinars Et Zéro Centimes',
    );
    expect(tw.convert('0.00', { currency: true, includeZeroFractional: true })).toBe('Zéro Dinars Et Zéro Centimes');
  });

  test("'always' is a superset of true, incl. zero", () => {
    const legacy = tw.convert('0.00', { currency: true, includeZeroFractional: true });
    expect(tw.convert('0.00', ALWAYS)).toBe(legacy);
    expect(tw.convert(0, ALWAYS)).toBe(legacy);
  });

  test("'always' from constructor options applies without per-call options", () => {
    const fromConstructor = new ToWords({
      localeCode: 'fr-DZ',
      converterOptions: { currency: true, doNotAddOnly: true, includeZeroFractional: 'always' },
    });
    expect(fromConstructor.convert(1500)).toBe('Mille Cinq Cents Dinars Et Zéro Centimes');
    expect(fromConstructor.convert(0)).toBe('Zéro Dinars Et Zéro Centimes');
  });

  test("'always' is suppressed by ignoreDecimal", () => {
    expect(tw.convert(1500, { ...ALWAYS, ignoreDecimal: true })).toBe('Mille Cinq Cents Dinars');
  });
});
