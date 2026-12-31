---
title: Odia Number to Words in JavaScript (or-IN) | to-words
description: Convert numbers to Odia words in JavaScript with or-IN, Indian number scale, Rupee currency, and lakh/crore support. npm install to-words.
head:
  - - meta
    - name: keywords
      content: odia number to words javascript, or-IN number to words npm, ଓଡ଼ିଆ ସଂଖ୍ୟା ଶବ୍ଦରେ, indian rupee odia words javascript
---

# Odia Number to Words in JavaScript (or-IN)

Use `or-IN` to write numbers and Indian rupee amounts in Odia. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `or-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Odia

## Install

```bash
npm install to-words
```

## Basic Conversion

Odia uses `ଶହେ` for exactly 100, including the last 100 in 1,100. Numbers such as 101 and 200 use `ଶହ` with a multiplier.

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'or-IN' });

tw.convert(100); // "ଶହେ"
tw.convert(101); // "ଏକ ଶହ ଏକ"
tw.convert(200); // "ଦୁଇ ଶହ"
tw.convert(1100); // "ଏକ ହଜାର ଶହେ"
tw.convert(100000); // "ଏକ ଲକ୍ଷ"
tw.convert(10000000); // "ଏକ କୋଟି"
```

## Indian Rupees and Paise

Odia uses `ଟଙ୍କା` for rupees and `ପଇସା` for paise. Both unit names stay the same for singular and plural amounts.

```js
import { toCurrency } from 'to-words/or-IN';

toCurrency('100.01'); // "ଶହେ ଟଙ୍କା ଏବଂ ଏକ ପଇସା"
toCurrency('1234.56'); // "ଏକ ହଜାର ଦୁଇ ଶହ ଚଉତିରିଶି ଟଙ୍କା ଏବଂ ଛପନ ପଇସା"
toCurrency('500.00', { includeZeroFractional: true }); // "ପାଞ୍ଚ ଶହ ଟଙ୍କା ଏବଂ ଶୂନ ପଇସା"
```

## Decimal Numbers

By default, the converter reads the fractional part of 2.35 as 35. Use `decimalStyle: 'digit-by-digit'` to read the 3 and 5 separately.

```js
import { toWords } from 'to-words/or-IN';

toWords(2.35); // "ଦୁଇ ଦଶମିକ ପଞ୍ଚତିରିଶି"
toWords(2.35, { decimalStyle: 'digit-by-digit' }); // "ଦୁଇ ଦଶମିକ ତିନି ପାଞ୍ଚ"
```

## Ordinal Numbers

The ordinals for 1 through 10 have special standalone forms. When a larger number ends with a separate word for 1 through 10, that word takes the suffix `ତମ`.

```js
import { toOrdinal } from 'to-words/or-IN';

toOrdinal(1); // "ପ୍ରଥମ"
toOrdinal(100); // "ଶତତମ"
toOrdinal(101); // "ଏକ ଶହ ଏକତମ"
toOrdinal(105); // "ଏକ ଶହ ପାଞ୍ଚତମ"
toOrdinal(1001); // "ଏକ ହଜାର ଏକତମ"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/or-IN';

toWords(100000); // "ଏକ ଲକ୍ଷ"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "ଏକ ପଇସା"
toOrdinal(10); // "ଦଶମ"
```

## Locale Codes

| Locale code | Country | Currency | Notes                     |
| ----------- | ------- | -------- | ------------------------- |
| `or-IN`     | India   | INR (₹)  | Indian scale, Odia script |

## Related

- [Currency guide](/guide/currency)
- [Hindi](/locales/hindi)
- [Bengali](/locales/bengali)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Odia number-to-words output?**
Use `or-IN`.

**Q: Does `or-IN` use the Indian number scale (lakh, crore)?**
Yes. `or-IN` uses Indian grouping with lakh and crore as the scale units.
