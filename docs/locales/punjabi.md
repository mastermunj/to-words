---
title: Punjabi Number to Words in JavaScript (pa-IN) | to-words
description: Convert numbers to Punjabi words in JavaScript with pa-IN, Indian number scale, Rupee currency, and lakh/crore support. npm install to-words.
head:
  - - meta
    - name: keywords
      content: punjabi number to words javascript, pa-IN number to words npm, ਪੰਜਾਬੀ ਸੰਖਿਆ ਸ਼ਬਦਾਂ ਵਿੱਚ, indian rupee punjabi words javascript
---

# Punjabi Number to Words in JavaScript (pa-IN)

Use `pa-IN` to write numbers and Indian rupee amounts in Punjabi. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `pa-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Gurmukhi

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'pa-IN' });

tw.convert(59); // "ਉਣਾਹਠ"
tw.convert(89); // "ਉਣਾਨਵੇਂ"
tw.convert(99); // "ਨੜਿੰਨਵੇਂ"
tw.convert(100); // "ਸੌ"
tw.convert(100000); // "ਇੱਕ ਲੱਖ"
tw.convert(10000000); // "ਇੱਕ ਕਰੋੜ"
```

## Indian Rupees and Paise

Punjabi uses `ਰੁਪਇਆ` for one rupee and `ਰੁਪਏ` for multiple rupees. The corresponding forms for one paisa and multiple paise are `ਪੈਸਾ` and `ਪੈਸੇ`.

```js
import { toCurrency } from 'to-words/pa-IN';

toCurrency('1.01'); // "ਇੱਕ ਰੁਪਇਆ ਅਤੇ ਇੱਕ ਪੈਸਾ"
toCurrency('59.89'); // "ਉਣਾਹਠ ਰੁਪਏ ਅਤੇ ਉਣਾਨਵੇਂ ਪੈਸੇ"
toCurrency('500.00', { includeZeroFractional: true }); // "ਪੰਜ ਸੌ ਰੁਪਏ ਅਤੇ ਸਿਫ਼ਰ ਪੈਸੇ"
```

## Decimal Numbers

By default, the converter reads the fractional part of 2.35 as 35. Use `decimalStyle: 'digit-by-digit'` to read the 3 and 5 separately.

```js
import { toWords } from 'to-words/pa-IN';

toWords(2.35); // "ਦੋ ਦਸ਼ਮਲਵ ਪੈਂਤੀ"
toWords(2.35, { decimalStyle: 'digit-by-digit' }); // "ਦੋ ਦਸ਼ਮਲਵ ਤਿੰਨ ਪੰਜ"
```

## Ordinal Numbers

The numbers 1 through 4 have special standalone ordinals. When they appear as the final word of a larger number, they take the suffix `ਵਾਂ`. Some other numbers change their stem before this suffix, as in `ਗਿਆਰਾਂ` → `ਗਿਆਰ੍ਹਵਾਂ` and `ਉਣਾਨਵੇਂ` → `ਉਣਾਨਵਾਂ`.

```js
import { toOrdinal } from 'to-words/pa-IN';

toOrdinal(1); // "ਪਹਿਲਾ"
toOrdinal(11); // "ਗਿਆਰ੍ਹਵਾਂ"
toOrdinal(52); // "ਬਵੰਜਵਾਂ"
toOrdinal(89); // "ਉਣਾਨਵਾਂ"
toOrdinal(101); // "ਇੱਕ ਸੌ ਇੱਕਵਾਂ"
toOrdinal(111); // "ਇੱਕ ਸੌ ਗਿਆਰ੍ਹਵਾਂ"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/pa-IN';

toWords(91); // "ਇਕਾਨਵੇਂ"
toCurrency('0.99', { ignoreZeroCurrency: true }); // "ਨੜਿੰਨਵੇਂ ਪੈਸੇ"
toOrdinal(91); // "ਇਕਾਨਵਾਂ"
```

## Locale Codes

| Locale code | Country | Currency | Notes                         |
| ----------- | ------- | -------- | ----------------------------- |
| `pa-IN`     | India   | INR (₹)  | Indian scale, Gurmukhi script |

## Related

- [Currency guide](/guide/currency)
- [Hindi](/locales/hindi)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Punjabi number-to-words output?**
Use `pa-IN`.

**Q: Does `pa-IN` use the Indian number scale (lakh, crore)?**
Yes. `pa-IN` uses Indian grouping with lakh and crore as the scale units.
