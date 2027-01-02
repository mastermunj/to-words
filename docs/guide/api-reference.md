---
title: API Reference — toWords, toOrdinal, toCurrency | to-words
description: Complete API for toWords(), toOrdinal(), toCurrency(), detectLocale(). TypeScript types, all options, and per-locale imports.
head:
  - - meta
    - name: keywords
      content: toWords API, toCurrency typescript, number to words API reference, detectLocale
---

# API Reference

Use [toWords](#towords-number-options), [toCurrency](#tocurrency-number-options) or [toOrdinal](#toordinal-number-options) for a single conversion. Create a `ToWords` instance to reuse a locale and formatting options.

## `new ToWords(options?)`

```ts
import { ToWords } from 'to-words';

const tw = new ToWords({
  localeCode: 'en-US',
  converterOptions: {
    currency: true,
    useAnd: true,
  },
});
```

The constructor accepts two optional settings.

- **`localeCode`** (`LocaleCode`) selects a locale such as `en-US`, `hi-IN` or `ar-AE`. Omit it to detect the runtime locale.
- **`converterOptions`** (`ConverterOptions`) sets defaults for calls to `convert()`.

## `toWords(number, options?)`

Converts a number to words.

```ts
import { toWords } from 'to-words';

toWords(12345, { localeCode: 'en-US' }); // "Twelve Thousand Three Hundred Forty Five"
toWords(12345); // auto-detects runtime locale
```

Accepted input types: `number`, `bigint`, or `string`.

## `tw.convert(number, options?)`

```ts
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'en-IN' });

tw.convert(12345);
tw.convert(452.36, { currency: true });
tw.convert('500.500', { currency: true });
```

Use the class method when you want one reusable instance with stable defaults.

## `toOrdinal(number, options?)`

```ts
import { toOrdinal } from 'to-words';

toOrdinal(21, { localeCode: 'en-US' }); // "Twenty First"
toOrdinal(1, { localeCode: 'es-ES', gender: 'feminine' }); // "Primera"
```

Ordinal input must represent a non-negative integer value.

## `toCurrency(number, options?)`

Equivalent to `toWords(number, { ...options, currency: true })`. Passing `currency: false` has no effect. Use `toWords(number)` for plain numbers.

```ts
import { toCurrency } from 'to-words';

toCurrency(1234.56, { localeCode: 'en-US' }); // "One Thousand Two Hundred Thirty Four Dollars And Fifty Six Cents Only"
```

## `detectLocale(fallback?)`

Reads the runtime locale from `navigator.language` (browser) or `Intl` (Node.js).

```ts
import { detectLocale } from 'to-words';

detectLocale(); // e.g. 'en-US'
detectLocale('en-GB'); // custom fallback
```

`detectLocale()` reads `navigator.language` in browsers and `Intl.DateTimeFormat().resolvedOptions().locale` in Node.js-compatible runtimes. It canonicalises BCP 47 tags and uses deterministic defaults for language-only or unknown-region inputs, including `en` → `en-US`, `es` → `es-ES`, and `pt` → `pt-BR`. The root `ToWords` class uses this same detection when `localeCode` is omitted.

## `resolveLocale(input)`

Use the pure resolver for dynamic request, profile, or language-picker strings:

```ts
import { resolveLocale, ToWords, type LocaleCode } from 'to-words';

const canonical: LocaleCode | undefined = resolveLocale('EN_us'); // 'en-US'
if (!canonical) throw new Error('Unsupported locale');
const tw = new ToWords({ localeCode: canonical });
```

It applies the same canonical matching as detection but does not read runtime globals or apply a fallback.

## `setLocaleDetector(fn)`

```ts
import { setLocaleDetector, toWords } from 'to-words';

setLocaleDetector(() => 'fr-FR');
toWords(1000); // "Mille"

setLocaleDetector(null); // restore built-in detection
```

This override is process-global. Use it for tests or application-wide configuration, then restore it with `null`. Do not change it per SSR or middleware request; pass the request locale explicitly instead:

```ts
import { toWords, type LocaleCode } from 'to-words';

function spellForRequest(requestLocale: LocaleCode) {
  return toWords(1000, { localeCode: requestLocale });
}
```

## Converter Options

<script setup>
import OptionExample from '../.vitepress/components/OptionExample.vue'
</script>

<OptionExample />

### `currency`

Currency mode.

**Type** boolean · **Default** false

<OptionExample name="currency" />

### `ignoreDecimal`

Ignore fractional part.

**Type** boolean · **Default** false

<OptionExample name="ignoreDecimal" />

### `ignoreZeroCurrency`

Omit the main currency unit when its value is zero. If rounding or `ignoreDecimal` also leaves no fractional amount, the result is an empty string (`""`). This includes exact zero, even with `includeZeroFractional: 'always'`. [See zero and subunit examples](/guide/currency#zero-and-subunit-amounts).

**Type** boolean · **Default** false

<OptionExample name="ignoreZeroCurrency" />

### `doNotAddOnly`

Omit "Only" suffix.

**Type** boolean · **Default** false

<OptionExample name="doNotAddOnly" />

### `includeZeroFractional`

Use `true` for an explicit zero fraction in a string like `"123.00"`. Use `'always'` for whole amounts after rounding, including zero unless [`ignoreZeroCurrency`](#ignorezerocurrency) hides it.

**Type** boolean | `'always'` · **Default** false

<OptionExample name="includeZeroFractional" />

### `currencyOptions`

Override the currency name, fractional unit, or precision. Set `currencyOptions.fractionalUnitConnector` to the word between the two amounts, or use `''` to omit it. If omitted from a custom currency, the connector defaults to the locale's word for “and”.

**Type** `CurrencyOptions` · **Default** locale default

<OptionExample name="currencyOptions" />

### `gender`

Grammatical gender.

**Type** `'masculine'` | `'feminine'` · **Default** undefined

<OptionExample name="gender" />

### `useAnd`

Insert connector before last two digits.

**Type** boolean · **Default** undefined

<OptionExample name="useAnd" />

### `formal`

Formal Chinese characters (大写).

**Type** boolean · **Default** undefined

<OptionExample name="formal" />

### `decimalStyle`

Choose how to read decimal places. Most locales group the digits by default. Locales that read them individually include [Indonesian](/locales/indonesian#decimal-numbers), [Korean](/locales/korean#decimal-numbers), [Tamil](/locales/tamil#decimal-numbers), [Telugu](/locales/telugu#decimal-numbers) and [Thai](/locales/thai#decimal-numbers). Use `'digit'` for grouped reading, `'digit-by-digit'` for individual digits, or `'fraction'` for positional wording. If the locale has no denominator for the requested number of decimal places, `'fraction'` falls back to the locale’s default way of reading digits.

**Type** `'digit'` | `'digit-by-digit'` | `'fraction'` · **Default** locale-specific

<OptionExample name="decimalStyle" />

### `casing`

Letter case of the output (also accepted by `toOrdinal`).

**Type** `'title'` | `'lower'` | `'upper'` | `'natural'` | `'sentence'` · **Default** `'title'`

<OptionExample name="casing" />

### `hyphenate`

Hyphenate English compounds: Twenty-One (also `toOrdinal`).

**Type** boolean · **Default** false

<OptionExample name="hyphenate" />

### `rangeMode`

Enforce the supported range or opt into recursive composition.

**Type** `'strict'` | `'compose'` · **Default** `'strict'`

<OptionExample name="rangeMode" />

## Currency Options

```ts
import { toCurrency } from 'to-words/en-US';

const currencyOptions = {
  name: 'Kuwaiti Dinar',
  plural: 'Kuwaiti Dinars',
  singular: 'Kuwaiti Dinar',
  symbol: 'KWD',
  precision: 3,
  fractionalUnit: {
    name: 'Fils',
    plural: 'Fils',
    symbol: '',
  },
};

toCurrency('1.005', { currencyOptions }); // "One Kuwaiti Dinar And Five Fils Only"
```

Use `precision: 3` for currencies such as OMR, IQD, KWD, and BHD. `singular` is the form used for an amount of exactly one; without it, `plural` is used for every amount.

## Per-Locale Imports

```ts
import { ToWords, toWords, toOrdinal, toCurrency } from 'to-words/hi-IN';

toWords(100000); // locale already baked in
```

Per-locale imports do not accept a `localeCode` option, because the locale is part of the import path.

## Locale Capabilities and Contract

Use the opt-in manifest when an application needs to discover supported locale codes or features at runtime:

```ts
import { getLocaleCapabilities, getLocaleMetadata, isSupportedLocale, SUPPORTED_LOCALES } from 'to-words/manifest';

isSupportedLocale('en-US'); // true
getLocaleCapabilities('zh-CN')?.formal; // true
getLocaleMetadata('hi-IN')?.numbering.grouping; // [3, 2]
getLocaleMetadata('en-US')?.range.maximumSupported.cardinal; // exact inclusive ceiling
SUPPORTED_LOCALES.length; // 138
```

The manifest contains compact generated capability, numbering-system, and named-range metadata and does not load locale conversion tables. Size-sensitive conversion code should still use per-locale imports.

Custom locale classes passed to the full `ToWords` class or public `ToWordsCore` are validated automatically once, before their first conversion. Per-locale entry points use smaller prevalidated built-in tables. Authors can also use `assertLocaleConfig()` or `validateLocaleConfig()` from `to-words/locale-contract` in CI. A config may declare form-specific `maximumSupportedValues`; otherwise ceilings are derived from its scale structure. See the [generated locale capability manifest](/guide/locale-capabilities) for the complete API and per-locale feature matrix.

## Utility Methods and Locale Inspection

The class also exposes:

- `toFixed(number, precision?)` — decimal-safe numeric rounding, including `toFixed(1.005, 2) === 1.01`
- `isFloat(number)` — detects a non-zero fractional component in a valid number, BigInt, or numeric string
- `isValidNumber(number)` — validates supported input without performing conversion
- `isNumberZero(number)` — checks for exact numeric zero
- `getLocale()` — returns the active locale for inspection; its configuration is recursively frozen after initialization

Custom locale definitions must therefore be complete and deterministic before their class is passed to `setLocale()`. `LOCALES` and the exported defaults are frozen, and constructor options are snapshotted.

## Error Cases

- Unknown locale code: `new ToWords({ localeCode: 'xx-XX' })`
- Invalid ordinal input: negative or non-integer values passed to `toOrdinal()`
- Invalid numeric input such as an empty string, malformed numeric string, `NaN`, or infinity
- Value above the locale's cardinal, ordinal, or currency ceiling: structured `NumberOutOfRangeError` (`code === 'NUMBER_OUT_OF_RANGE'`). Pass `rangeMode: 'compose'` only when legacy recursive composition is intentional.

## Related

- [Getting started](/guide/getting-started)
- [Currency guide](/guide/currency)
- [Tree-shaking](/guide/tree-shaking)
- [Locale capability manifest](/guide/locale-capabilities)
- [Locale conformance and quality gates](/guide/locale-quality)
