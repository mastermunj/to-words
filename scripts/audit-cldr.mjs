import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ToWords } from '../dist/esm/ToWords.js';
import {
  getLocaleCapabilities,
  getLocaleMetadata,
  isSupportedLocale,
  SUPPORTED_LOCALES,
} from '../dist/esm/locale-manifest.js';

const [jar, ...requested] = process.argv.slice(2);
if (!jar || requested.some((locale) => !isSupportedLocale(locale))) {
  console.error('Usage: npm run --silent audit:cldr -- /path/to/icu4j-79.1.jar [locale ...]');
  process.exit(1);
}

const locales = requested.length ? [...new Set(requested)].sort() : SUPPORTED_LOCALES;
// The Greek and Gujarati ordinal tables have neuter defaults, without a gender option.
const neuterOrdinals = new Set(['el-GR', 'gu-IN']);
const profilesToCompare = locales.map((locale) => {
  const ordinalRule = neuterOrdinals.has(locale)
    ? '%spellout-ordinal-neuter'
    : getLocaleCapabilities(locale).gender.ordinal
      ? '%spellout-ordinal-masculine'
      : '';
  return `${locale}:${ordinalRule}`;
});
const inputs = [
  ...Array.from({ length: 21 }, (_, index) => index),
  21,
  42,
  69,
  99,
  100,
  101,
  110,
  121,
  200,
  999,
  1000,
  1001,
  1100,
  2000,
  10_000,
  10_001,
  11_000,
  20_001,
  21_000,
  100_000,
  100_001,
  101_000,
  999_999,
  1_000_000,
  1_000_001,
  2_000_000,
  1_000_000_000,
];
const java = spawnSync(
  'java',
  ['-cp', resolve(jar), fileURLToPath(new URL('./CldrSpellout.java', import.meta.url)), ...profilesToCompare],
  { input: `${inputs.join(' ')}\n`, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 },
);
if (java.error || java.status !== 0) {
  console.error(java.error?.message ?? java.stderr.trim());
  process.exit(1);
}

function normalize(value, locale) {
  // Soft hyphens mark optional line breaks. Keep visible hyphens, spaces between words, and commas.
  return value.normalize('NFC').replaceAll('\u00ad', '').trim().replace(/\s+/gu, ' ').toLocaleLowerCase(locale);
}

const grouped = new Map();
const converters = new Map(locales.map((locale) => [locale, new ToWords({ localeCode: locale })]));
for (const line of java.stdout.trimEnd().split(/\r?\n/u)) {
  const [locale, form, referenceLocale, ruleSet, input, expected] = line.split('\t');
  const key = `${locale}/${form}`;
  let profile = grouped.get(key);
  if (!profile) {
    profile = {
      locale,
      form,
      referenceLocale: referenceLocale || null,
      ruleSet: ruleSet || null,
      matched: 0,
      beyondRange: 0,
      cldrNumericFallback: 0,
      differences: [],
    };
    grouped.set(key, profile);
  }
  if (!ruleSet) {
    continue;
  }
  if (BigInt(input) > BigInt(getLocaleMetadata(locale).range.maximumSupported[form])) {
    profile.beyondRange++;
    continue;
  }
  if (/\p{Nd}/u.test(expected) || !/\p{L}/u.test(expected)) {
    profile.cldrNumericFallback++;
    continue;
  }
  const options = ruleSet.endsWith('-masculine') ? { gender: 'masculine' } : undefined;
  const toWords = converters.get(locale);
  const actual = form === 'ordinal' ? toWords.toOrdinal(input, options) : toWords.convert(input, options);
  if (normalize(actual, locale) === normalize(expected, locale)) {
    profile.matched++;
  } else {
    profile.differences.push({ input, toWords: actual, cldr: expected });
  }
}

if (grouped.size !== locales.length * 2) {
  throw new Error('ICU did not return both form records for every requested locale.');
}

const profiles = [...grouped.values()];
console.log(
  JSON.stringify(
    {
      reference: { icu4j: '79.1', cldr: '49' },
      inputs,
      totals: {
        locales: locales.length,
        profilesWithRuleSet: profiles.filter(({ ruleSet }) => ruleSet).length,
        profilesWithoutRuleSet: profiles.filter(({ ruleSet }) => !ruleSet).length,
        matched: profiles.reduce((total, { matched }) => total + matched, 0),
        differences: profiles.reduce((total, { differences }) => total + differences.length, 0),
        beyondRange: profiles.reduce((total, { beyondRange }) => total + beyondRange, 0),
        cldrNumericFallback: profiles.reduce((total, { cldrNumericFallback }) => total + cldrNumericFallback, 0),
      },
      profiles,
    },
    null,
    2,
  ),
);
