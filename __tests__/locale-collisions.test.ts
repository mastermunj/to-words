import { expect, test } from 'vitest';
import { getLocaleMetadata, SUPPORTED_LOCALES } from '../src/locale-manifest.js';
import { ToWords } from '../src/ToWords.js';
import type { LocaleCode } from '../src/locale-manifest.js';
import type { ConversionForm } from '../src/types.js';

const forms = ['cardinal', 'ordinal', 'currency'] as const;
const smallIntegers = Array.from({ length: 1000 }, (_, index) => BigInt(index + 1));

// Hausa still needs a reference for separating a scale's multiplier from the remainder.
// Keep the exact affected pairs visible for each form so new collisions fail the test.
const ambiguousMultipliers: Partial<Record<LocaleCode, readonly bigint[]>> = {
  'ha-NG': [20n, 100n],
};

function findCollisions(toWords: ToWords, inputs: bigint[], form: ConversionForm): string[] {
  const seen = new Map<string, bigint>();
  const collisions: string[] = [];
  for (const input of inputs) {
    const output =
      form === 'ordinal' ? toWords.toOrdinal(input) : toWords.convert(input, { currency: form === 'currency' });
    const spelling = output.normalize('NFC').trim().replace(/\s+/gu, ' ');
    const previous = seen.get(spelling);
    if (previous === undefined) {
      seen.set(spelling, input);
    } else {
      collisions.push(`${previous} and ${input}`);
    }
  }
  return collisions;
}

test.each(SUPPORTED_LOCALES)('%s keeps sampled integer amounts distinct', (localeCode) => {
  const toWords = new ToWords({ localeCode });
  const { maximumSupported } = getLocaleMetadata(localeCode)!.range;
  const scales = toWords
    .getLocale()
    .config.numberWordsMapping.map(({ number }) => BigInt(number))
    .filter((number) => number >= 1000n)
    .sort((left, right) => (left < right ? -1 : 1));
  const inputs = new Set(smallIntegers);

  // Include the two sides of a boundary and a remainder that could be read into its multiplier.
  for (const scale of scales) {
    inputs.add(scale - 1n);
    for (const multiplier of [1n, 2n, 10n, 11n, 20n, 21n, 100n, 101n]) {
      inputs.add(multiplier * scale);
      inputs.add(multiplier * scale + 1n);
    }
  }

  for (const form of forms) {
    const ceiling = BigInt(maximumSupported[form]);
    const supported = [...new Set([...inputs, ceiling - 1n, ceiling])]
      .filter((input) => input > 0n && input <= ceiling)
      .sort((left, right) => (left < right ? -1 : 1));
    const known = scales.flatMap((scale) =>
      (ambiguousMultipliers[localeCode] ?? [])
        .filter((multiplier) => (multiplier + 1n) * scale <= ceiling)
        .map((multiplier) => `${multiplier * scale + 1n} and ${(multiplier + 1n) * scale}`),
    );
    expect({ form, pairs: findCollisions(toWords, supported, form) }).toEqual({ form, pairs: known });
  }
});
