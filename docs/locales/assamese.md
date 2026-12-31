---
title: Assamese Number to Words in JavaScript (as-IN) | to-words
description: Convert numbers to Assamese words in JavaScript with as-IN support, Indian Rupee currency, and Indian number scale. npm install to-words.
head:
  - - meta
    - name: keywords
      content: assamese number to words javascript, as-IN number to words npm, অসমীয়া সংখ্যা শব্দে, indian rupee in assamese words javascript
---

# Assamese Number to Words in JavaScript (as-IN)

Use `as-IN` to write numbers and Indian rupee amounts in Assamese. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `as-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Bengali-Assamese

## Install

```bash
npm install to-words
```

## Basic Conversion

Each multiple of 100 from 100 to 900 has its own word. The same word appears before a remainder.

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'as-IN' });

tw.convert(100); // "এশ"
tw.convert(101); // "এশ এক"
tw.convert(200); // "দুশ"
tw.convert(1234); // "এক হাজাৰ দুশ চৌত্ৰিছ"
tw.convert(100000); // "এক লাখ"
tw.convert(10000000); // "এক কোটি"
```

## Indian Rupees and Paise

Assamese uses `টকা` for the Indian rupee and `পইচা` for the paisa. Both words stay the same for singular and plural amounts.

```js
import { toCurrency } from 'to-words/as-IN';

toCurrency('1.01'); // "এক টকা আৰু এক পইচা"
toCurrency('101.05'); // "এশ এক টকা আৰু পাঁচ পইচা"
toCurrency('700.50'); // "সাতশ টকা আৰু পঞ্চাছ পইচা"
```

## Ordinal Numbers

The ordinals for 1 through 10 have special standalone forms. When a larger number ends with a separate word for 1 through 10, that word takes the suffix `তম`.

```js
import { toOrdinal } from 'to-words/as-IN';

toOrdinal(1); // "প্ৰথম"
toOrdinal(101); // "এশ একতম"
toOrdinal(105); // "এশ পাঁচতম"
toOrdinal(500); // "পাঁচ শততম"
toOrdinal(1001); // "এক হাজাৰ একতম"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/as-IN';

toWords(700); // "সাতশ"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "এক পইচা"
toOrdinal(10); // "দশম"
```

## Locale Codes

| Locale code | Country | Currency | Notes                                 |
| ----------- | ------- | -------- | ------------------------------------- |
| `as-IN`     | India   | INR (₹)  | Indian scale, Bengali-Assamese script |

## Related

- [Currency guide](/guide/currency)
- [Hindi](/locales/hindi)
- [Bengali](/locales/bengali)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Assamese number-to-words output?**
Use `as-IN`.

**Q: Does `as-IN` use the Indian number scale (lakh, crore)?**
Yes. `as-IN` uses Indian grouping with lakh and crore as the scale units.
