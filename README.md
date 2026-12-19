# to-words

Spell out numbers, currency amounts, and ordinals in **138 locales across 73 languages**. Use it in JavaScript or TypeScript with zero runtime dependencies.

[![npm version](https://img.shields.io/npm/v/to-words.svg)](https://www.npmjs.com/package/to-words)
[![Monthly npm downloads](https://img.shields.io/npm/dm/to-words)](https://www.npmjs.com/package/to-words)
[![CI](https://img.shields.io/github/actions/workflow/status/mastermunj/to-words/ci.yml?branch=main&label=build)](https://github.com/mastermunj/to-words/actions/workflows/ci.yml)
[![Coverage](https://codecov.io/gh/mastermunj/to-words/branch/main/graph/badge.svg)](https://codecov.io/gh/mastermunj/to-words)
[![MIT license](https://img.shields.io/npm/l/to-words)](https://github.com/mastermunj/to-words/blob/main/LICENSE)

**[Playground](https://mastermunj.github.io/to-words/playground)** · [Getting started](https://mastermunj.github.io/to-words/guide/getting-started) · [Locale directory](https://mastermunj.github.io/to-words/locales/) · [API reference](https://mastermunj.github.io/to-words/guide/api-reference)

## Quick start

```bash
npm install to-words
```

Also available via `pnpm add to-words` and `yarn add to-words`.

Use Node.js 20+ or a modern browser with BigInt support.

```ts
import { toWords, toCurrency, toOrdinal } from 'to-words/en-US';

toWords(42); // "Forty Two"
toOrdinal(21); // "Twenty First"

toCurrency('1.05');
// "One Dollar And Five Cents Only"
```

Replace `en-US` with your [locale code](https://mastermunj.github.io/to-words/locales/). A locale determines the wording, numbering system, and default currency. Changing it leaves the numeric amount unchanged.

[![The playground spells out 142.75 in pounds and pence alongside dollars and cents, with the TypeScript code below](docs/public/playground.png)](https://mastermunj.github.io/to-words/playground?locale=en-GB&mode=currency&value=142.75&compare=en-US&language=TypeScript)

[Try this comparison](https://mastermunj.github.io/to-words/playground?locale=en-GB&mode=currency&value=142.75&compare=en-US&language=TypeScript) to change the amount, compare two locales, and copy the code.

## Why to-words?

- **Invoices and cheques.** Spell out amounts with currency names, fractional units, and configurable precision.
- **Regional numbering.** Use millions, lakhs and crores, or East Asian units such as 万 and 億.
- **Grammar and style.** Choose grammatical gender, letter case, hyphenation, or formal Chinese numerals where supported.
- **Exact inputs.** Pass decimal strings or BigInt values without first rounding them to a JavaScript number.
- **Small browser imports.** Load just the locales you use. The package includes ESM, CommonJS, UMD, and TypeScript declarations.

## One number, many languages

<!-- locale-examples:start -->

| Language | Locale  | 42 in words    |
| -------- | ------- | -------------- |
| English  | `en-US` | Forty Two      |
| Hindi    | `hi-IN` | बयालीस         |
| French   | `fr-FR` | Quarante-Deux  |
| Spanish  | `es-ES` | Cuarenta Y Dos |
| German   | `de-DE` | Zweiundvierzig |
| Arabic   | `ar-SA` | اثنان وأربعون  |
| Japanese | `ja-JP` | 四十二         |
| Chinese  | `zh-CN` | 四十二         |

<!-- locale-examples:end -->

[Explore all locales](https://mastermunj.github.io/to-words/locales/) by language, country, currency, or feature. Expand **Details** to check supported decimal places, grammatical gender, and verified limits.

## Choose an import

| What you need                                                    | Entry point                                                                                                       |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| One locale, such as US English                                   | `to-words/en-US`                                                                                                  |
| A few locales loaded on demand                                   | [A map of dynamic imports](https://mastermunj.github.io/to-words/guide/tree-shaking#load-a-few-locales-on-demand) |
| Any supported locale at runtime                                  | `to-words`                                                                                                        |
| Locale codes, feature support, or ranges without the word tables | `to-words/manifest`                                                                                               |

[Build an import and compare bundle sizes](https://mastermunj.github.io/to-words/guide/tree-shaking#build-an-import).

### Select a locale at runtime

```ts
import { toWords, type LocaleCode } from 'to-words';

function spell(value: string, localeCode: LocaleCode) {
  return toWords(value, { localeCode });
}

spell('10000000', 'en-IN'); // "One Crore"
spell('10000000', 'en-US'); // "Ten Million"
```

With the root import, omitting `localeCode` enables automatic detection. If the runtime locale cannot be matched, the fallback is `en-IN`. A single-locale import always uses its own locale.

### Check locale support

Use the manifest to check a locale before showing an option in your UI. It works without loading the conversion tables.

```ts
import { getLocaleCapabilities, isSupportedLocale } from 'to-words/manifest';

function supportsFractions(code: string) {
  return isSupportedLocale(code) && getLocaleCapabilities(code)?.decimals.fraction === true;
}

supportsFractions('fr-FR'); // true
```

[See how locale accuracy is checked](https://mastermunj.github.io/to-words/guide/locale-quality).

### Reuse settings

Create a `ToWords` instance when several conversions share the same options.

```ts
import { ToWords } from 'to-words/en-US';

const invoice = new ToWords({
  converterOptions: { currency: true, casing: 'sentence', hyphenate: true },
});

invoice.convert('21.50'); // "Twenty-one dollars and fifty cents only"
invoice.convert('21.50', { doNotAddOnly: true }); // "Twenty-one dollars and fifty cents"
```

## Common examples

### Currency amounts

[Try a bilingual invoice](https://mastermunj.github.io/to-words/use-cases/invoicing) with English and Hindi totals, or [see why 1.005 can print as 1.00](https://mastermunj.github.io/to-words/guide/invoice-rounding).

```ts
import { toCurrency } from 'to-words/en-IN';

toCurrency('125000.50', { doNotAddOnly: true });
// "One Lakh Twenty Five Thousand Rupees And Fifty Paise"

toCurrency('0.36', { ignoreZeroCurrency: true }); // "Thirty Six Paise Only"

toCurrency('452.00', { includeZeroFractional: true });
// "Four Hundred Fifty Two Rupees And Zero Paise Only"
```

Pass a **string** to preserve explicit zeros. Use `includeZeroFractional: 'always'` to include zero subunits even when the input is a whole number. To drop fractional digits before rounding, set `ignoreDecimal: true`.

Currencies can have different precision. For example, one Omani rial contains 1,000 baisa.

```ts
import { toCurrency } from 'to-words/en-OM';

toCurrency('17.005'); // "Seventeen Omani Rials And Five Baisa Only"
```

Need to keep the transaction currency while changing the language? Supply `currencyOptions` with translated unit names. [See a USD invoice in English and French](https://mastermunj.github.io/to-words/use-cases/invoicing#multi-locale-invoice-example).

### Decimals

Choose how the fractional part should sound in speech or on a document.

```ts
import { toWords } from 'to-words/en-US';

toWords('1.25'); // "One Point Twenty Five"
toWords('1.25', { decimalStyle: 'digit-by-digit' }); // "One Point Two Five"
toWords('1.25', { decimalStyle: 'fraction' }); // "One And Twenty Five Hundredths"
```

If a locale lacks the requested denominator, fraction style falls back to the default reading. [Find locales with fraction support](https://mastermunj.github.io/to-words/locales/?feature=fraction).

### Ordinals and grammatical gender

```ts
import { toOrdinal, toWords } from 'to-words';

toOrdinal(21, { localeCode: 'en-US', casing: 'lower', hyphenate: true }); // "twenty-first"
toOrdinal(1, { localeCode: 'es-ES', gender: 'feminine' }); // "Primera"
toWords(21, { localeCode: 'es-ES', gender: 'feminine' }); // "Veintiuna"
```

Ordinals accept non-negative integers. Their formatting options are `casing`, `hyphenate`, `gender`, `formal`, and `rangeMode`. [Gender support](https://mastermunj.github.io/to-words/locales/?feature=gender) can differ between ordinary numbers and ordinals.

### Regional wording

```ts
import { toWords } from 'to-words';

toWords(123, { localeCode: 'en-US', useAnd: true }); // "One Hundred And Twenty Three"
toWords(123, { localeCode: 'zh-CN', formal: true }); // "壹佰贰拾叁"
```

### Large integers

Use a BigInt or an ungrouped decimal string when a value exceeds `Number.MAX_SAFE_INTEGER`. Converting an already rounded number to a string cannot recover lost digits.

```ts
import { toWords } from 'to-words/en-US';

toWords(1000000000000000000n); // "One Quintillion"
toWords('1000000000000000000'); // "One Quintillion"
```

By default, values above the locale's verified limit throw `NumberOutOfRangeError`. Set `rangeMode: 'compose'` to reuse smaller scale words beyond that limit. [Check supported ranges](https://mastermunj.github.io/to-words/guide/bigint#supported-range-and-compose-mode) or [look up error cases](https://mastermunj.github.io/to-words/guide/api-reference#error-cases).

## Command line

```bash
npx to-words 12345 --locale en-US
npx to-words 452.36 --locale en-IN --currency
npx to-words 21 --locale en-US --ordinal
```

Use `--` before a negative value, as in `npx to-words --locale en-US -- -5`.

## Performance

The functional helpers cache one converter per locale. For a batch of invoices, [create one instance](#reuse-settings) before the loop and reuse it for each amount. If users can choose from a few languages, [load each locale on demand](https://mastermunj.github.io/to-words/guide/tree-shaking#load-a-few-locales-on-demand).

To measure throughput on your own machine, run `npm run bench` in a checkout of this repository. See the [performance guide](https://mastermunj.github.io/to-words/guide/performance) for batch conversions and internationalization.

## Try it online

- [Number to words](https://mastermunj.github.io/to-words/tools/number-to-words) · [Ordinal numbers](https://mastermunj.github.io/to-words/tools/ordinal)
- [Amount in words](https://mastermunj.github.io/to-words/tools/amount-in-words) · [Cheque amounts](https://mastermunj.github.io/to-words/tools/cheque)
- [Rupees in words](https://mastermunj.github.io/to-words/tools/rupees-in-words) · [Lakhs and crores](https://mastermunj.github.io/to-words/tools/lakh-crore)

## Guides and reference

| Task                                 | Documentation                                                                                                                                                                                                                |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Choose options and see their output  | [API reference](https://mastermunj.github.io/to-words/guide/api-reference#converter-options) · [TypeScript](https://mastermunj.github.io/to-words/guide/typescript)                                                          |
| Integrate with an application        | [React, Vue, Angular, Svelte, Next.js and Express](https://mastermunj.github.io/to-words/guide/framework-integration) · [Browser and CDN](https://mastermunj.github.io/to-words/guide/getting-started#browser-and-cdn-usage) |
| Print amounts on financial documents | [Currency options](https://mastermunj.github.io/to-words/guide/currency) · [Precision and rounding](https://mastermunj.github.io/to-words/guide/precision)                                                                   |
| Control wording                      | [Letter case and hyphens](https://mastermunj.github.io/to-words/guide/formatting) · [Ordinals](https://mastermunj.github.io/to-words/guide/ordinal) · [Gender](https://mastermunj.github.io/to-words/guide/gender)           |
| Support multiple languages           | [Locale detection and customization](https://mastermunj.github.io/to-words/guide/locale-setup) · [Performance and i18n](https://mastermunj.github.io/to-words/guide/performance)                                             |
| Switch packages or upgrade           | [Migration guide](https://mastermunj.github.io/to-words/guide/migration) · [Package comparison](https://mastermunj.github.io/to-words/compare/number-to-words-alternatives)                                                  |

Converting a number to text in an existing app? [Compare number-to-text and number-to-words outputs](https://mastermunj.github.io/to-words/guide/number-to-text) or [check the migration steps for written-number, num-words and n2words](https://mastermunj.github.io/to-words/guide/migration).

## FAQ

### Can I use CommonJS?

Yes. For example, `const { toWords } = require('to-words/en-US')` uses the US English entry point.

### How do I choose the right locale on the server?

Negotiate the request language in your framework first. Pass **one language tag** to `resolveLocale()`, then pass the result to each conversion. The detector set by `setLocaleDetector()` is shared across requests.

```ts
import { resolveLocale, toWords } from 'to-words';

function spellForUser(tag: string) {
  const localeCode = resolveLocale(tag) ?? 'en-US';
  return toWords(42, { localeCode });
}

spellForUser('fr-FR'); // "Quarante-Deux"
```

### Why does the currency differ from what I expected?

Each locale has a default currency. For example, `en-US` uses dollars and `en-GB` uses pounds. Select a locale explicitly or [customize the currency](https://mastermunj.github.io/to-words/guide/currency#custom-currency). For other issues, see [troubleshooting](https://mastermunj.github.io/to-words/guide/troubleshooting).

### Can I convert words back into numbers?

See the companion package [to-numbers](https://www.npmjs.com/package/to-numbers).

### Can I customize the words?

For currency labels, use `currencyOptions`. For other wording changes, [extend a built-in locale](https://mastermunj.github.io/to-words/guide/locale-setup#customize-a-locale) and register it with `ToWordsCore`.

## Contributing and support

[Contribute a locale](https://github.com/mastermunj/to-words/blob/main/CONTRIBUTING.md) · [Report an issue](https://github.com/mastermunj/to-words/issues) · [Sponsor development](https://github.com/sponsors/mastermunj)

For wording issues, share a [playground link](https://mastermunj.github.io/to-words/playground) with a sample value, the expected output, and a reference for the language.

[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/mastermunj/to-words/badge)](https://securityscorecards.dev/viewer/?uri=github.com/mastermunj/to-words)

[Changelog](https://github.com/mastermunj/to-words/releases) · [Code of conduct](https://github.com/mastermunj/to-words/blob/main/CODE_OF_CONDUCT.md) · [Security policy](https://github.com/mastermunj/to-words/blob/main/SECURITY.md) · [MIT license](https://github.com/mastermunj/to-words/blob/main/LICENSE)
