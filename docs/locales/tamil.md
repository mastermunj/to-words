---
title: Tamil Number to Words in JavaScript (ta-IN) | to-words
description: Convert numbers to Tamil words in JavaScript with ta-IN support, Indian-scale numbering, and Rupee currency output. npm install to-words.
head:
  - - meta
    - name: keywords
      content: tamil number to words javascript, ta-IN number to words npm, தமிழில் எண் javascript, tamil rupees in words
---

# Tamil Number to Words in JavaScript (ta-IN)

Use `ta-IN` to write numbers and Indian rupee amounts in Tamil. It follows the Indian numbering system with lakh and crore.

> **Locale code:** `ta-IN` · **Numbering system:** Indian · **Currency:** INR (₹) · **Script:** Tamil

## Install

```bash
npm install to-words
```

## Basic Conversion

The ending of a scale word changes when the number continues. For example, `நூறு` becomes `நூற்று` in 101, and `இரண்டாயிரம்` becomes `இரண்டாயிரத்து` in 2,001.

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'ta-IN' });

tw.convert(-5); // "எதிர்ம ஐந்து"
tw.convert(100); // "நூறு"
tw.convert(101); // "நூற்று ஒன்று"
tw.convert(1000); // "ஆயிரம்"
tw.convert(2000); // "இரண்டாயிரம்"
tw.convert(2001); // "இரண்டாயிரத்து ஒன்று"
tw.convert(100000); // "ஒரு லட்சம்"
tw.convert(101000); // "ஒரு லட்சத்து ஆயிரம்"
tw.convert(10000000); // "ஒரு கோடி"
tw.convert(10100000); // "ஒரு கோடியே ஒரு லட்சம்"
```

## Indian Rupees and Paise

One on its own is `ஒன்று`. The converter uses `ஒரு ரூபாய்` for one rupee and `ஒரு பைசா` for one paisa. Compound numbers such as 21 keep their usual ending.

```js
import { toCurrency } from 'to-words/ta-IN';

toCurrency('1.01'); // "ஒரு ரூபாய் மற்றும் ஒரு பைசா"
toCurrency('21.50'); // "இருபத்தி ஒன்று ரூபாய் மற்றும் ஐம்பது பைசா"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "ஒரு பைசா"
toCurrency('1000.00', { includeZeroFractional: true }); // "ஆயிரம் ரூபாய் மற்றும் பூஜ்ஜியம் பைசா"
```

## Decimal Numbers

Tamil reads each digit after the decimal point separately by default. Use `decimalStyle: 'digit'` to read the fractional digits as a group. Currency conversion still rounds to the nearest paisa.

```js
import { toWords } from 'to-words/ta-IN';

toWords(0.274); // "பூஜ்ஜியம் புள்ளி இரண்டு ஏழு நான்கு"
toWords('2.50'); // "இரண்டு புள்ளி ஐந்து பூஜ்ஜியம்"
toWords(2.35, { decimalStyle: 'digit' }); // "இரண்டு புள்ளி முப்பத்தி ஐந்து"
```

## Ordinal Numbers

The standalone ordinal for 1 is `முதல்`. A final one in a compound ordinal becomes `ஒன்றாவது`. Round thousands keep their multiplier.

```js
import { toOrdinal } from 'to-words/ta-IN';

toOrdinal(1); // "முதல்"
toOrdinal(21); // "இருபத்தி ஒன்றாவது"
toOrdinal(101); // "நூற்று ஒன்றாவது"
toOrdinal(1001); // "ஆயிரத்து ஒன்றாவது"
toOrdinal(2000); // "இரண்டாயிரத்தாவது"
toOrdinal(100001); // "ஒரு லட்சத்து ஒன்றாவது"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/ta-IN';

toWords(5000); // "ஐயாயிரம்"
toCurrency(1); // "ஒரு ரூபாய்"
toOrdinal(5000); // "ஐயாயிரத்தாவது"
```

## Locale Codes

| Locale code | Country | Currency | Notes                      |
| ----------- | ------- | -------- | -------------------------- |
| `ta-IN`     | India   | INR (₹)  | Indian scale, Tamil script |

## Related

- [Hindi](/locales/hindi)
- [Bengali](/locales/bengali)
- [Currency guide](/guide/currency)

## FAQ

**Q: Does Tamil use lakh and crore output in `to-words`?**
Yes. `ta-IN` is configured for Indian-scale grouping.

**Q: Can I use Tamil output for invoice totals?**
Yes. `ta-IN` supports both cardinal and currency wording, so it fits invoicing and receipt flows.
