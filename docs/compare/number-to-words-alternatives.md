---
title: Number-to-words libraries for JavaScript and TypeScript
description: 'Capability comparison for leading number-to-words npm packages — locale coverage, TypeScript support, ESM, BigInt, currency, and ordinal.'
head:
  - - meta
    - name: keywords
      content: to-words vs number-to-words, written-number comparison, num-words alternative, n2words javascript, number to words npm comparison
---

# Package Comparison

Compare the imports and output you need. For a migration from [number-to-text](#migration-from-number-to-text) or [number-to-words](#migration-from-number-to-words), start with actual output differences.

## Capability Comparison

| Capability                     | **to-words**                  | number-to-words | written-number | num-words      | n2words                            |
| ------------------------------ | ----------------------------- | --------------- | -------------- | -------------- | ---------------------------------- |
| Locale/language coverage claim | **73 languages, 138 locales** | English-focused | Multi-language | Indian English | 50 languages, 72 regional variants |
| TypeScript declarations        | ✅                            | ❌              | ❌             | ✅             | ✅                                 |
| ESM-ready package              | ✅                            | ❌              | ❌             | ❌             | ✅                                 |
| Package `exports` map          | ✅                            | ❌              | ❌             | ❌             | ✅                                 |
| BigInt support                 | ✅                            | ❌              | ❌             | ❌             | ✅                                 |
| Currency conversion mode       | ✅                            | ❌              | ❌             | ❌             | ✅                                 |
| Ordinal conversion             | ✅                            | ✅              | ❌             | ❌             | ✅                                 |
| Subpath locale imports         | ✅                            | ❌              | ❌             | ❌             | ✅                                 |

### How to read the counts

For `to-words` 7.7.2, the [locale directory](/locales/) contains 138 locale codes. Grouping them by language subtag gives 73 distinct codes. For example, `en-IN`, `en-GB` and `en-US` all count as English. They differ in numbering or currency.

[n2words 6.4.0](https://www.npmjs.com/package/n2words/v/6.4.0) reports 50 languages and 72 regional variants. It also accepts many language-only imports such as `n2words/en`. An alias is another way to import a variant. Counting import paths would overstate coverage.

## When to use to-words

- You need consistent behavior across many locales (including region-specific variants)
- You need root imports with runtime `localeCode` switching, locale detection, or the `ToWords` class for repeated conversions
- You need built-in currency phrasing plus fraction-style decimals for non-currency values
- You need BigInt-safe conversion with both full-bundle and subpath import options

## When Other Packages May Still Fit

- `number-to-words`: English-only stacks that need numeric suffixes such as `21st`
- `num-words`: small Indian-English-only utilities
- `n2words`: subpath-first ESM projects where its supported language set already matches your product
- `written-number`: mostly for older projects that already depend on it

## Migration from number-to-text

The [number-to-text](https://www.npmjs.com/package/number-to-text/v/0.4.1) package registers individual converters. For example, switch from `number-to-text/converters/en-in` to `to-words/en-IN` for Indian English. [Check decimal strings, separators and case](/guide/number-to-text) against your old outputs.

## Migration from number-to-words

```js
// Before (number-to-words)
import nw from 'number-to-words';
nw.toWords(12345); // "twelve thousand, three hundred forty-five"

// After (to-words)
import { toWords } from 'to-words';
toWords(12345, { localeCode: 'en-US' }); // "Twelve Thousand Three Hundred Forty Five"
```

The default output is title-cased. The comma after “thousand” also differs. Use `{ casing: 'lower', hyphenate: true }` for lowercase English compounds. Omitting `localeCode` enables automatic detection. Check [ordinal and decimal differences](/guide/migration#migrating-from-number-to-words) before switching.

## Migration from written-number

```js
// Before (written-number)
import writtenNumber from 'written-number';
writtenNumber(12345, { lang: 'es' }); // "doce mil trescientos cuarenta y cinco"

// After (to-words)
import { toWords } from 'to-words';
toWords(12345, { localeCode: 'es-ES' }); // "Doce Mil Trescientos Cuarenta Y Cinco"
```

## Migration from n2words

```js
import { toWords as en } from 'to-words/en-US';
import { toWords as es } from 'to-words/es-ES';

en(42);
es(42);
```

Both packages support subpath locale imports. The main difference is that `to-words` also lets you stay on the root entry point and pass `localeCode` at runtime when the language is chosen dynamically.

## Choosing an import

Use `to-words` when you need broader locale coverage, locale-aware currency wording, runtime locale switching from one root import, and both class-based and functional APIs.

If you want raw download trend context, compare packages on [npmtrends](https://npmtrends.com/to-words-vs-number-to-words-vs-written-number-vs-num-words-vs-n2words).

## Related

- [Migration guide](/guide/migration)
- [Tree-shaking guide](/guide/tree-shaking)
- [All locales](/locales/)
