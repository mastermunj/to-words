import type { ConverterOptions, CurrencyOptions } from '../../../src/types';

export const presets = [
  ['Indian invoice', 'locale=en-IN&mode=currency&value=125000.50&doNotAddOnly=true'],
  ['US cheque', 'locale=en-US&mode=currency&value=1200.00&includeZeroFractional=true'],
  ['British and US English', 'locale=en-GB&mode=currency&value=142.75&compare=en-US'],
  ['Formal Chinese', 'locale=zh-CN&mode=currency&value=108.52&formal=true'],
  ['Omani rial', 'locale=en-OM&mode=currency&value=17.005'],
  ['Large integer', 'locale=en-US&mode=words&value=9007199254740993'],
  ['Read each digit', 'locale=en-US&mode=words&value=-12.045&decimalStyle=digit-by-digit'],
  ['Spanish gender', 'locale=es-ES&mode=words&value=21&gender=feminine'],
  ['Ordinal', 'locale=en-US&mode=ordinal&value=21&hyphenate=true'],
  ['Small amount', 'locale=en-US&mode=currency&value=0.05&ignoreZeroCurrency=true'],
] as const;

export function parseDecimalStyle(raw: string | null): ConverterOptions['decimalStyle'] {
  return raw === 'digit' || raw === 'digit-by-digit' || raw === 'fraction' ? raw : undefined;
}

export function defaultMoney(): CurrencyOptions {
  return {
    name: 'Credit',
    plural: 'Credits',
    symbol: 'CR',
    precision: 2,
    fractionalUnit: { name: 'Point', plural: 'Points', symbol: 'pt' },
  };
}
export function parseMoney(raw: string | null): CurrencyOptions | undefined {
  if (!raw || raw.length > 3000) {
    return;
  }
  try {
    const { name, plural, symbol, precision, fractionalUnit: unit } = JSON.parse(raw);
    if (!Number.isInteger(precision) || precision < 0 || precision > 6) {
      return;
    }
    if (![name, plural, unit.name, unit.plural].every((v) => typeof v === 'string' && v.length <= 60)) {
      return;
    }
    if (![symbol, unit.symbol].every((v) => typeof v === 'string' && v.length <= 12)) {
      return;
    }
    return {
      name,
      plural,
      symbol,
      precision,
      fractionalUnit: { name: unit.name, plural: unit.plural, symbol: unit.symbol },
    };
  } catch {
    return;
  }
}
export function literal(value: unknown) {
  if (typeof value === 'string' && /^[a-zA-Z0-9.+-]+$/.test(value)) {
    return "'" + value + "'";
  }
  return JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');
}

// Compare whole words so differences stay readable in long amounts.
export function differences(output: string, other: string) {
  const words = new Set(other.split(/\s+/));
  return output.split(/(\s+)/).map((text) => ({ text, changed: !!text.trim() && !words.has(text) }));
}
