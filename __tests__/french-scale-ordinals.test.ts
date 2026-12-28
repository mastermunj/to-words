import { describe, expect, test } from 'vitest';
import { ToWords } from '../src/ToWords';

const locales = ['fr-BE', 'fr-CA', 'fr-CH', 'fr-CI', 'fr-CM', 'fr-DZ', 'fr-FR', 'fr-MA', 'fr-MG', 'fr-SA'] as const;

describe.each(locales)('%s large-scale ordinals', (localeCode) => {
  const tw = new ToWords({ localeCode });

  test.each([
    [10n ** 15n, 'Billiardième'],
    [10n ** 18n, 'Trillionième'],
    [10n ** 21n, 'Trilliardième'],
    [10n ** 24n, 'Quadrillionième'],
    [10n ** 27n, 'Quadrilliardième'],
  ] as const)('omits Un only for the exact scale %s', (scale, ordinal) => {
    expect(tw.toOrdinal(scale)).toBe(ordinal);
    expect(tw.toOrdinal(scale.toString(), { gender: 'feminine' })).toBe(ordinal);
    expect(tw.toOrdinal(2n * scale)).toBe(`Deux ${ordinal}`);
  });

  test('keeps the cardinal scale before a smaller ordinal', () => {
    const scale = 10n ** 27n;
    expect(tw.toOrdinal(scale + 1n)).toBe('Un Quadrilliard Unième');
    expect(tw.toOrdinal(scale + 1000n)).toBe('Un Quadrilliard Millième');
  });
});
