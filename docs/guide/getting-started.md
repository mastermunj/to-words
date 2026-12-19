---
title: Getting Started — to-words | Number to Words npm Package
description: Install to-words and convert your first number in under 2 minutes. Node.js 20+, ESM/CJS/UMD, TypeScript. npm install to-words.
head:
  - - meta
    - name: keywords
      content: number to words npm install, number to words typescript, toWords javascript
---

# Getting started

Install `to-words` and choose a [locale](/locales/). This example uses US English.

## Installation

::: code-group

```bash [npm]
npm install to-words
```

```bash [pnpm]
pnpm add to-words
```

```bash [yarn]
yarn add to-words
```

:::

## Quick first conversion

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/en-US';

toWords(42); // "Forty Two"
toCurrency('1.25'); // "One Dollar And Twenty Five Cents Only"
toOrdinal(3); // "Third"
```

[Try these options in the playground](/playground?mode=words&value=42&locale=en-US)

## Choose an import

Use a single locale for the smallest browser bundle. For a language picker, import from the package root and pass a locale with each call.

```js
import { toWords } from 'to-words';

toWords(42, { localeCode: 'fr-FR' }); // "Quarante-Deux"
```

For repeated conversions with shared settings, create a reusable instance.

```js
import { ToWords } from 'to-words/en-US';

const words = new ToWords({ converterOptions: { casing: 'lower' } });
words.convert(42); // "forty two"
words.toOrdinal(3, { casing: 'lower' }); // "third"
```

Use Node.js 20 or newer, or a modern browser with BigInt support.

## Browser and CDN Usage

```html
<script src="https://cdn.jsdelivr.net/npm/to-words/dist/umd/en-US.min.js"></script>
<script>
  const tw = new ToWords();
  console.log(tw.convert(12345));
</script>
```

Use the per-locale UMD file for the smallest browser payload. Reach for the full UMD bundle only when end users can switch locales dynamically on the client.

## CLI

```bash
npx to-words 12345 --locale en-US
npx to-words 1234.56 --locale en-US --currency
npx to-words --locale en-US -- -5
npx to-words --detect-locale
```

## What are you building?

- [A bilingual invoice](/use-cases/invoicing) with an English and Hindi total
- [Cheque amounts in words](/tools/cheque) for a printed payment
- [Indian numbering](/tools/lakh-crore) with lakh and crore
- [Typed, reusable settings](/guide/typescript) for a TypeScript project
- [A multilingual application](/guide/performance) with on-demand languages

## Next steps

- [API Reference](/guide/api-reference)
- [Currency conversion](/guide/currency)
- [Tree-shaking and bundle size](/guide/tree-shaking)
- [Framework integration](/guide/framework-integration)
- [Supported locales](/locales/)
