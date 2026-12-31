---
title: Kannada Number to Words in JavaScript (kn-IN) | to-words
description: Convert numbers to Kannada words in JavaScript with kn-IN, Indian number scale, Rupee currency, and lakh/crore support. npm install to-words.
head:
  - - meta
    - name: keywords
      content: kannada number to words javascript, kn-IN number to words npm, ಕನ್ನಡ ಸಂಖ್ಯೆ ಪದಗಳಲ್ಲಿ, indian rupee kannada words javascript
---

# Kannada Number to Words in JavaScript (kn-IN)

Use `kn-IN` to write numbers and Indian rupee amounts in Kannada. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `kn-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Kannada

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'kn-IN' });

tw.convert(0); // "ಶೂನ್ಯ"
tw.convert(100); // "ನೂರು"
tw.convert(101); // "ನೂರ ಒಂದು"
tw.convert(100000); // "ಒಂದು ಲಕ್ಷ"
tw.convert(10000000); // "ಒಂದು ಕೋಟಿ"
tw.convert(10100000); // "ಒಂದು ಕೋಟಿ ಒಂದು ಲಕ್ಷ"
```

## Indian Rupees and Paise

The converter uses `ರೂಪಾಯಿ` for one rupee and `ರೂಪಾಯಿಗಳು` for multiple rupees. It uses `ಪೈಸೆ` for one paisa and `ಪೈಸೆಗಳು` for multiple paise.

```js
import { toCurrency } from 'to-words/kn-IN';

toCurrency('1.01'); // "ಒಂದು ರೂಪಾಯಿ ಮತ್ತು ಒಂದು ಪೈಸೆ"
toCurrency('2.50'); // "ಎರಡು ರೂಪಾಯಿಗಳು ಮತ್ತು ಐವತ್ತು ಪೈಸೆಗಳು"
toCurrency('500.00', { includeZeroFractional: true }); // "ಐನೂರು ರೂಪಾಯಿಗಳು ಮತ್ತು ಶೂನ್ಯ ಪೈಸೆಗಳು"
```

## Decimal Numbers

By default, the converter reads the fractional part of 2.35 as 35. Use `decimalStyle: 'digit-by-digit'` to read the 3 and 5 separately.

```js
import { toWords } from 'to-words/kn-IN';

toWords(2.35); // "ಎರಡು ದಶಾಂಶ ಮೂವತ್ತೈದು"
toWords(2.35, { decimalStyle: 'digit-by-digit' }); // "ಎರಡು ದಶಾಂಶ ಮೂರು ಐದು"
```

## Ordinal Numbers

The standalone ordinal for 1 is `ಮೊದಲನೇ`. When one is a separate word at the end of a larger number, as in 101 or 1,001, it becomes `ಒಂದನೇ`. Numbers like 21 have a single-word ordinal. Exact multiples of a crore end in `ಕೋಟಿಯನೇ`.

```js
import { toOrdinal } from 'to-words/kn-IN';

toOrdinal(0); // "ಶೂನ್ಯನೇ"
toOrdinal(1); // "ಮೊದಲನೇ"
toOrdinal(21); // "ಇಪ್ಪತ್ತೊಂದನೇ"
toOrdinal(101); // "ನೂರ ಒಂದನೇ"
toOrdinal(1001); // "ಸಾವಿರದ ಒಂದನೇ"
toOrdinal(10000000); // "ಒಂದು ಕೋಟಿಯನೇ"
toOrdinal(10000001); // "ಒಂದು ಕೋಟಿ ಒಂದನೇ"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/kn-IN';

toWords(201); // "ಇನ್ನೂರ ಒಂದು"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "ಒಂದು ಪೈಸೆ"
toOrdinal(201); // "ಇನ್ನೂರ ಒಂದನೇ"
```

## Locale Codes

| Locale code | Country | Currency | Notes                        |
| ----------- | ------- | -------- | ---------------------------- |
| `kn-IN`     | India   | INR (₹)  | Indian scale, Kannada script |

## Related

- [Currency guide](/guide/currency)
- [Hindi](/locales/hindi)
- [Tamil](/locales/tamil)
- [Telugu](/locales/telugu)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Kannada number-to-words output?**
Use `kn-IN`.

**Q: Does `kn-IN` use the Indian number scale (lakh, crore)?**
Yes. `kn-IN` uses Indian grouping with lakh and crore as the scale units.
