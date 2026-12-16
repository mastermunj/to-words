import { ToWords, type LocaleCode } from '../../../src/ToWords.js';
import LOCALES from '../../../src/locales/index.js';
import { deriveLocaleCapabilities, deriveLocaleMetadata } from '../../../src/locale-contract.js';
import { LOCALE_LANGUAGE_IDENTITIES } from '../../../scripts/locale-language-identities.js';

type DirectoryRow = {
  code: string;
  language: string;
  country: string;
  flag: string;
  currency: string;
  precision: number;
  ordinal: boolean;
  fractionDigits: readonly number[];
  limits: ReturnType<typeof deriveLocaleMetadata>['range']['maximumSupported'];
  scale: string;
  regionPath?: string;
  numberingSystem: 'Base thousand' | 'Indian' | 'East Asian' | 'Locale-specific';
  ordinalGender: boolean;
  hyphenate: boolean;
  example: string;
  gender: boolean;
  fractionStyle: boolean;
  formal: boolean;
  page: string;
};

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

function regionToFlag(region: string): string {
  return Array.from(region.toUpperCase())
    .map((char) => String.fromCodePoint(char.charCodeAt(0) + 127397))
    .join('');
}

function getLanguageName(languageCode: string): string {
  return LOCALE_LANGUAGE_IDENTITIES[languageCode]?.displayName ?? languageCode;
}

function getCountryName(regionCode: string): string {
  return regionNames.of(regionCode) ?? regionCode;
}

function renderNumberingSystem(
  system: ReturnType<typeof deriveLocaleMetadata>['numbering']['system'],
): DirectoryRow['numberingSystem'] {
  const labels = {
    'base-thousand': 'Base thousand',
    indian: 'Indian',
    'east-asian': 'East Asian',
    'locale-specific': 'Locale-specific',
  } as const;

  return labels[system];
}

const collator = new Intl.Collator('en', { sensitivity: 'base' });

export const localeDirectoryRows: DirectoryRow[] = Object.keys(LOCALES)
  .map((code) => {
    const [languageCode, regionCode] = code.split('-');
    const converter = new ToWords({ localeCode: code as LocaleCode });
    const config = converter.getLocale().config;
    const capabilities = deriveLocaleCapabilities(config);
    const metadata = deriveLocaleMetadata(config);

    return {
      code,
      language: getLanguageName(languageCode),
      country: getCountryName(regionCode),
      flag: regionToFlag(regionCode),
      precision: capabilities.currencyPrecision,
      limits: metadata.range.maximumSupported,
      scale: metadata.range.largestNamedMagnitude,
      ordinal: capabilities.ordinal,
      fractionDigits: capabilities.decimals.fractionDigits,
      regionPath: ['en-IN', 'en-GB', 'en-US', 'en-OM', 'zh-CN', 'hi-IN'].includes(code)
        ? '/regions/' + code
        : undefined,
      currency: [config.currency.plural, config.currency.symbol].filter(Boolean).join(' '),
      numberingSystem: renderNumberingSystem(metadata.numbering.system),
      ordinalGender: capabilities.gender.ordinal,
      hyphenate: Boolean(config.compoundHyphen),
      example: converter.convert(42),
      gender: capabilities.gender.cardinal,
      fractionStyle: capabilities.decimals.fraction,
      formal: capabilities.formal,
      page: LOCALE_LANGUAGE_IDENTITIES[languageCode]?.page,
    };
  })
  .sort((left, right) => {
    const byLanguage = collator.compare(left.language, right.language);
    if (byLanguage !== 0) {
      return byLanguage;
    }

    const byCountry = collator.compare(left.country, right.country);
    if (byCountry !== 0) {
      return byCountry;
    }

    return collator.compare(left.code, right.code);
  });

export type { DirectoryRow };
