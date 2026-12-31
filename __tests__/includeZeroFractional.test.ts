import { describe, expect, test } from 'vitest';
import { ToWords } from '../src/ToWords';

const tw = new ToWords({ localeCode: 'fr-DZ' });
const ALWAYS = { currency: true, doNotAddOnly: true, includeZeroFractional: 'always' } as const;

describe("includeZeroFractional: 'always'", () => {
  test.each([
    [1500, 'Mille Cinq Cents Dinars Et Zéro Centime'],
    ['1500', 'Mille Cinq Cents Dinars Et Zéro Centime'],
    ['1500.00', 'Mille Cinq Cents Dinars Et Zéro Centime'],
    [1500.004, 'Mille Cinq Cents Dinars Et Zéro Centime'], // rounds to 1500.00 at precision 2
    [0, 'Zéro Dinar Et Zéro Centime'],
    ['0.00', 'Zéro Dinar Et Zéro Centime'],
    [1500.04, 'Mille Cinq Cents Dinars Et Quatre Centimes'],
  ] as [number | string, string][])('convert %s => %s', (input, expected) => {
    expect(tw.convert(input, ALWAYS)).toBe(expected);
  });

  test('true keeps legacy string-only behavior, incl. "0.00"', () => {
    expect(tw.convert(1500, { currency: true, includeZeroFractional: true })).toBe('Mille Cinq Cents Dinars');
    expect(tw.convert('1500.00', { currency: true, includeZeroFractional: true })).toBe(
      'Mille Cinq Cents Dinars Et Zéro Centime',
    );
    expect(tw.convert('0.00', { currency: true, includeZeroFractional: true })).toBe('Zéro Dinar Et Zéro Centime');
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
    expect(fromConstructor.convert(1500)).toBe('Mille Cinq Cents Dinars Et Zéro Centime');
    expect(fromConstructor.convert(0)).toBe('Zéro Dinar Et Zéro Centime');
  });

  test("'always' is suppressed by ignoreDecimal", () => {
    expect(tw.convert(1500, { ...ALWAYS, ignoreDecimal: true })).toBe('Mille Cinq Cents Dinars');
  });
});

describe('fractional unit agreement at zero', () => {
  const br = new ToWords({ localeCode: 'pt-BR' });
  const lb = new ToWords({ localeCode: 'ar-LB' });
  const currencyOptions = {
    name: 'Real',
    singular: 'Real',
    plural: 'Reais',
    symbol: 'R$',
    fractionalUnit: {
      name: 'Centavo',
      singular: 'Centavo',
      plural: 'Centavos',
      symbol: '',
      pluralForms: { zero: 'Centavo' },
    },
  };

  test('uses the custom zero form for explicit and rounded zero fractions', () => {
    expect(br.convert('2.00', { currency: true, includeZeroFractional: true, currencyOptions })).toBe(
      'Dois Reais E Zero Centavo',
    );
    expect(br.convert(1.999, { ...ALWAYS, currencyOptions })).toBe('Dois Reais E Zero Centavo');
    expect(br.convert(2.02, { ...ALWAYS, currencyOptions })).toBe('Dois Reais E Dois Centavos');
  });

  test('a complete number-specific phrase takes precedence over the zero noun', () => {
    const fractionalUnit = { ...currencyOptions.fractionalUnit, numberSpecificForms: { 0: 'Nenhum Centavo' } };
    expect(br.convert(2, { ...ALWAYS, currencyOptions: { ...currencyOptions, fractionalUnit } })).toBe(
      'Dois Reais E Nenhum Centavo',
    );
  });

  test('Lebanese Arabic falls back from zero to other and keeps the plural for three', () => {
    expect(lb.convert(0, ALWAYS)).toBe('صفر ليرة وصفر قرش');
    expect(lb.convert(0.03, ALWAYS)).toBe('صفر ليرة وثلاثة قروش');
  });
});
