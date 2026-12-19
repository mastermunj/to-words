---
title: Number to text in JavaScript · Migrating from number-to-text and number-to-words
description: Compare number-to-text, number-to-words and to-words using real outputs. Preserve punctuation, decimal readings and ordinal meaning when switching packages.
---

# Switching number-to-text libraries in JavaScript

Before switching libraries, compare the output for **12345**, the string **'2.50'**, **2.9** and **21**. These four inputs reveal differences in punctuation, decimal handling and ordinal formatting.

## Check what the old code promises

These examples use [number-to-text 0.4.1](https://www.npmjs.com/package/number-to-text/v/0.4.1) with its US English converter, [number-to-words 1.2.5](https://www.npmjs.com/package/number-to-words/v/1.2.5) and [to-words 7.7.2](https://www.npmjs.com/package/to-words/v/7.7.2) with `en-US`.

| Call in the old application          | Observed output                               | Decision to make                          |
| ------------------------------------ | --------------------------------------------- | ----------------------------------------- |
| `numberToText.convertToText(12345)`  | Twelve Thousand, Three Hundred And Forty Five | Keep the comma and “And”?                 |
| `numberToText.convertToText('2.50')` | Two Thousand, Fifty                           | Is the input a decimal or an amount?      |
| `converter.toWords(2.9)`             | two                                           | Should the fractional part be read aloud? |
| `converter.toOrdinal(21)`            | 21st                                          | Does the UI need digits or words?         |

The second row records the behavior of that specific converter on a decimal string. Check the inputs your application actually accepts before choosing a replacement.

## Replace converter registration with a locale import

If you currently register `number-to-text/converters/en-us`, the corresponding import is `to-words/en-US`. For CommonJS, use `const { toWords } = require('to-words/en-US')`.

```ts
import { toWords } from 'to-words/en-US';

toWords(12345, { useAnd: true }); // "Twelve Thousand Three Hundred And Forty Five"
```

The result includes “And” and omits the grouping comma. If a template depends on exact punctuation, keep an approved output fixture for that template.

## Choose what a decimal means

A price, a decimal number and a sequence of spoken digits can share the same input. Keep a string when the trailing zero matters.

```ts
import { toCurrency, toWords } from 'to-words/en-US';

toWords('2.50'); // "Two Point Fifty"
toWords('2.50', { decimalStyle: 'digit-by-digit' }); // "Two Point Five Zero"
toWords('2.5'); // "Two Point Five"
toCurrency('2.50'); // "Two Dollars And Fifty Cents Only"
```

[Try the digit-by-digit reading](/playground?locale=en-US&mode=words&value=2.50&decimalStyle=digit-by-digit) or [print the amount on an invoice](/use-cases/invoicing).

## Preserve the English style of number-to-words

The English `number-to-words` package uses lowercase and hyphens and discards fractional digits in `toWords()`. Put those choices in one place if existing customers expect that style.

```ts
import { ToWords } from 'to-words/en-US';

const converter = new ToWords({
  converterOptions: { casing: 'lower', hyphenate: true, ignoreDecimal: true },
});

converter.convert(21); // "twenty-one"
converter.convert(2.9); // "two"
converter.convert(12345); // "twelve thousand three hundred forty-five"
```

For 12345, `number-to-words` inserts a comma after “thousand”. Review larger numbers before replacing a snapshot test.

## Keep numeric ordinals separate

In `number-to-words`, `toWordsOrdinal(21)` spells the ordinal and `toOrdinal(21)` produces `21st`. In `to-words`, the word form uses this call.

```ts
import { toOrdinal } from 'to-words/en-US';

toOrdinal(21, { casing: 'lower', hyphenate: true }); // "twenty-first"
```

If a leaderboard displays `21st`, keep its numeric suffix formatter. Only switch the fields that need words.

[Migration checklist](/guide/migration) · [Compare packages](/compare/number-to-words-alternatives) · [Test another value](/playground)
