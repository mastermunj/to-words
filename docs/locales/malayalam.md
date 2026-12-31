---
title: Malayalam Number to Words in JavaScript (ml-IN) | to-words
description: Convert numbers to Malayalam words in JavaScript with ml-IN, Indian number scale, Rupee currency, and lakh/crore support. npm install to-words.
head:
  - - meta
    - name: keywords
      content: malayalam number to words javascript, ml-IN number to words npm, മലയാളം സംഖ്യ വാക്കുകൾ, indian rupee malayalam words javascript
---

# Malayalam Number to Words in JavaScript (ml-IN)

Use `ml-IN` to write numbers and Indian rupee amounts in Malayalam. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `ml-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Malayalam

## Install

```bash
npm install to-words
```

## Basic Conversion

When more digits follow, `നൂറ്` becomes `നൂറ്റി` and `രണ്ടായിരം` becomes `രണ്ടായിരത്തി`.

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'ml-IN' });

tw.convert(1); // "ഒന്ന്"
tw.convert(100); // "നൂറ്"
tw.convert(101); // "നൂറ്റി ഒന്ന്"
tw.convert(2000); // "രണ്ടായിരം"
tw.convert(2001); // "രണ്ടായിരത്തി ഒന്ന്"
tw.convert(100000); // "ഒരു ലക്ഷം"
tw.convert(10000000); // "ഒരു കോടി"
```

## Indian Rupees and Paise

The converter uses `ഒരു രൂപ` for one rupee and `ഒരു പൈസ` for one paisa. It writes the two amounts side by side. Compound numbers such as 21 keep their usual ending.

```js
import { toCurrency } from 'to-words/ml-IN';

toCurrency(1); // "ഒരു രൂപ"
toCurrency('1.01'); // "ഒരു രൂപ ഒരു പൈസ"
toCurrency('21.32'); // "ഇരുപത്തി ഒന്ന് രൂപ മുപ്പത്തി രണ്ട് പൈസ"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "ഒരു പൈസ"
toCurrency('500.00', { includeZeroFractional: true }); // "അഞ്ഞൂറ് രൂപ പൂജ്യം പൈസ"
```

## Decimal Numbers

By default, the converter reads the fractional part of 2.35 as 35. Use `decimalStyle: 'digit-by-digit'` to read the 3 and 5 separately.

```js
import { toWords } from 'to-words/ml-IN';

toWords(2.35); // "രണ്ട് പോയിന്റ് മുപ്പത്തി അഞ്ച്"
toWords(2.35, { decimalStyle: 'digit-by-digit' }); // "രണ്ട് പോയിന്റ് മൂന്ന് അഞ്ച്"
```

## Ordinal Numbers

Only the last word takes the ordinal ending. For example, 900 and 1,900 both end in `തൊള്ളായിരത്താം`. Round thousands such as 2,000 keep the multiplier in the same word.

```js
import { toOrdinal } from 'to-words/ml-IN';

toOrdinal(1); // "ഒന്നാം"
toOrdinal(900); // "തൊള്ളായിരത്താം"
toOrdinal(901); // "തൊള്ളായിരത്തി ഒന്നാം"
toOrdinal(1900); // "ആയിരത്തി തൊള്ളായിരത്താം"
toOrdinal(2000); // "രണ്ടായിരത്താം"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/ml-IN';

toWords(900); // "തൊള്ളായിരം"
toCurrency('2.01'); // "രണ്ട് രൂപ ഒരു പൈസ"
toOrdinal(100900); // "ഒരു ലക്ഷത്തി തൊള്ളായിരത്താം"
```

## Locale Codes

| Locale code | Country | Currency | Notes                          |
| ----------- | ------- | -------- | ------------------------------ |
| `ml-IN`     | India   | INR (₹)  | Indian scale, Malayalam script |

## Related

- [Currency guide](/guide/currency)
- [Hindi](/locales/hindi)
- [Tamil](/locales/tamil)
- [Kannada](/locales/kannada)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Malayalam number-to-words output?**
Use `ml-IN`.

**Q: Does `ml-IN` use the Indian number scale (lakh, crore)?**
Yes. `ml-IN` uses Indian grouping with lakh and crore as the scale units.
