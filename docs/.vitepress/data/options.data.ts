import { ToWords, type LocaleCode } from '../../../src/ToWords.js';
import type { ConverterOptions } from '../../../src/types';
type Spec = { locale?: LocaleCode; amount: string; currency?: boolean; change: ConverterOptions; note: string };
const specs: Record<string, Spec> = {
  currency: {
    amount: '12.50',
    change: { currency: true },
    note: 'Uses the units defined by the locale unless you supply currencyOptions.',
  },
  ignoreDecimal: {
    amount: '12.99',
    currency: true,
    change: { ignoreDecimal: true },
    note: 'Drops the digits before rounding. Also works in words mode.',
  },
  ignoreZeroCurrency: {
    amount: '0.36',
    currency: true,
    change: { ignoreZeroCurrency: true },
    note: 'Useful for subunit amounts with no whole units.',
  },
  doNotAddOnly: {
    amount: '42',
    currency: true,
    change: { doNotAddOnly: true },
    note: 'Only affects locales that add a closing word.',
  },
  includeZeroFractional: {
    amount: '42.00',
    currency: true,
    change: { includeZeroFractional: true },
    note: 'Keep the input as a string to preserve explicit zeros.',
  },
  currencyOptions: {
    amount: '1.25',
    currency: true,
    change: {
      currencyOptions: {
        name: 'Credit',
        singular: 'Credit',
        plural: 'Credits',
        symbol: 'CR',
        precision: 2,
        fractionalUnit: { name: 'Point', singular: 'Point', plural: 'Points', symbol: 'pt' },
      },
    },
    note: 'Supply both main and fractional names. A symbol alone cannot change the words.',
  },
  gender: {
    amount: '21',
    locale: 'es-ES',
    change: { gender: 'feminine' },
    note: 'Cardinal and ordinal support can differ. Check the locale directory.',
  },
  useAnd: {
    amount: '142',
    change: { useAnd: true },
    note: 'Applies to compatible number groups, independently of the connector between currency units.',
  },
  formal: { amount: '123', locale: 'zh-CN', change: { formal: true }, note: 'Available in zh-CN and zh-TW.' },
  decimalStyle: {
    amount: '1.25',
    change: { decimalStyle: 'fraction' },
    note: 'Only for plain numbers. Check the supported fraction digits in the directory.',
  },
  casing: { amount: '42', change: { casing: 'sentence' }, note: 'Use natural for text in the middle of a sentence.' },
  hyphenate: { amount: '42', change: { hyphenate: true }, note: 'Requires a locale with a compound hyphen.' },
  rangeMode: {
    amount: '1' + '0'.repeat(66),
    change: { rangeMode: 'compose' },
    note: 'Composed output beyond the strict limit has no independent verification.',
  },
};
function examples() {
  return Object.entries(specs).map(([key, { locale = 'en-US', amount, currency = false, change, note }]) => {
    const instance = new ToWords({ localeCode: locale });
    let before;
    try {
      before = instance.convert(amount, { currency });
    } catch (e) {
      if (key !== 'rangeMode' || (e as { code?: string }).code !== 'NUMBER_OUT_OF_RANGE') {
        throw e;
      }
      before = 'Outside verified range';
    }
    const after = instance.convert(amount, { currency, ...change });
    const mode = currency || change.currency ? 'currency' : 'words';
    const fn = mode === 'currency' ? 'toCurrency' : 'toWords';
    const query = new URLSearchParams({ locale, mode, value: amount });
    for (const [k, v] of Object.entries(change)) {
      if (k !== 'currency') {
        query.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
      }
    }
    const code = `import { ${fn} } from 'to-words/${locale}';\n\n${fn}('${amount}'${change.currency ? '' : ', ' + JSON.stringify(change, null, 2)});`;
    return { key, locale, mode, amount, note, before, after, code, query: String(query) };
  });
}
export declare const data: ReturnType<typeof examples>;
export default { load: examples };
