import { describe, expect, test } from 'vitest';
import { ToWords } from '../src/ToWords';

describe.each([
  ['fr-BE', 'Euro', 'Euros', 'Centime', 'Centimes'],
  ['fr-CA', 'Dollar', 'Dollars', 'Cent', 'Cents'],
  ['fr-CH', 'Franc', 'Francs', 'Centime', 'Centimes'],
  ['fr-CI', 'Franc CFA', 'Francs CFA', 'Centime', 'Centimes'],
  ['fr-CM', 'Franc CFA', 'Francs CFA', 'Centime', 'Centimes'],
  ['fr-DZ', 'Dinar', 'Dinars', 'Centime', 'Centimes'],
  ['fr-FR', 'Euro', 'Euros', 'Centime', 'Centimes'],
  ['fr-MA', 'Dirham', 'Dirhams', 'Centime', 'Centimes'],
  ['fr-MG', 'Ariary', 'Ariary', 'Iraimbilanja', 'Iraimbilanja'],
  ['fr-SA', 'Riyal', 'Riyals', 'Halala', 'Halalas'],
] as const)('%s currency', (localeCode, unit, units, fraction, fractions) => {
  const tw = new ToWords({ localeCode, converterOptions: { currency: true } });
  const always = { includeZeroFractional: 'always' } as const;

  test.each([0, '0', 0n, -0.004])('uses the singular for %s', (input) => {
    expect(tw.convert(input)).toBe(`Zéro ${unit}`);
  });

  test('uses the singular for an explicit or rounded zero fraction', () => {
    expect(tw.convert('0.00', { includeZeroFractional: true })).toBe(`Zéro ${unit} Et Zéro ${fraction}`);
    expect(tw.convert(2, always)).toBe(`Deux ${units} Et Zéro ${fraction}`);
    expect(tw.convert(0.995, always)).toBe(`Un ${unit} Et Zéro ${fraction}`);
  });

  test('preserves the sign and agreement of nonzero amounts', () => {
    expect(tw.convert(-0.005)).toBe(`Moins Zéro ${unit} Et Un ${fraction}`);
    expect(tw.convert(2.02)).toBe(`Deux ${units} Et Deux ${fractions}`);
  });

  test('respects suppression of either part', () => {
    expect(tw.convert(-0.5, { ...always, ignoreDecimal: true })).toBe(`Zéro ${unit}`);
    expect(tw.convert(0.01, { ignoreZeroCurrency: true })).toBe(`Un ${fraction}`);
    expect(tw.convert(0, { ...always, ignoreZeroCurrency: true })).toBe('');
  });

  test('respects custom zero forms for both units', () => {
    const currencyOptions = {
      name: 'Livre',
      singular: 'Livre',
      plural: 'Livres',
      symbol: '£',
      numberSpecificForms: { 0: 'Aucune Livre' },
      fractionalUnit: {
        name: 'Penny',
        singular: 'Penny',
        plural: 'Pence',
        symbol: 'p',
        numberSpecificForms: { 0: 'Aucun Penny' },
      },
    };
    expect(tw.convert(0, { ...always, currencyOptions })).toBe('Aucune Livre Et Aucun Penny');
  });
});
