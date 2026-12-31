---
title: Telugu Number to Words in JavaScript (te-IN) | to-words
description: Convert numbers to Telugu words in JavaScript with te-IN, Indian number scale, Rupee currency, and lakh/crore support. npm install to-words.
head:
  - - meta
    - name: keywords
      content: telugu number to words javascript, te-IN number to words npm, తెలుగు సంఖ్య పదాలలో, indian rupee telugu words javascript
---

# Telugu Number to Words in JavaScript (te-IN)

Use `te-IN` when your application needs Telugu number words with Indian number scale (lakh, crore) and Rupee currency.

> **Locale codes:** `te-IN` · **Numbering system:** Indian · **Currency:** రూపాయి (Rupee) / పైసా (Paisa) · **Script:** Telugu

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'te-IN' });

tw.convert(-5); // "ఋణ ఐదు"
tw.convert(19); // "పందొమ్మిది"
tw.convert(100); // "వంద"
tw.convert(101); // "నూట ఒకటి"
tw.convert(200); // "రెండు వందలు"
tw.convert(201); // "రెండు వందల ఒకటి"
tw.convert(100000); // "ఒక లక్ష"
tw.convert(10000000); // "ఒక కోటి"
```

## Indian Rupees and Paise

The ending of a number can change before a currency unit. For example, 200 is `రెండు వందలు` on its own and `రెండు వందల` before `రూపాయలు`.

```js
import { toCurrency } from 'to-words/te-IN';

toCurrency('1.01'); // "ఒక రూపాయి మరియు ఒక పైసా"
toCurrency('-200'); // "ఋణ రెండు వందల రూపాయలు"
toCurrency('0.01', { ignoreZeroCurrency: true }); // "ఒక పైసా"
toCurrency('21.50'); // "ఇరవై ఒక్క రూపాయలు మరియు యాభై పైసలు"
```

## Decimal Numbers

Telugu reads each digit after the decimal point separately by default. Pass a string to preserve trailing zeros. Use `decimalStyle: 'digit'` for grouped reading. Currency amounts still round to the nearest paisa.

```js
import { toWords } from 'to-words/te-IN';

toWords('-2.50'); // "ఋణ రెండు పాయింట్ ఐదు సున్నా"
toWords(1.25); // "ఒకటి పాయింట్ రెండు ఐదు"
toWords(1.25, { decimalStyle: 'digit' }); // "ఒకటి పాయింట్ ఇరవై ఐదు"
```

## Ordinal Numbers

The standalone word for first is `మొదటి`. A compound ordinal ending in one uses `ఒకటవ`. Multiples of a hundred, thousand, lakh or crore keep the plural stem when the multiplier exceeds one.

```js
import { toOrdinal } from 'to-words/te-IN';

toOrdinal(1); // "మొదటి"
toOrdinal(20); // "ఇరవయ్యవ"
toOrdinal(101); // "నూట ఒకటవ"
toOrdinal(200); // "రెండు వందలవ"
toOrdinal(1000); // "వెయ్యవ"
toOrdinal(10000); // "పది వేలవ"
toOrdinal(200000); // "రెండు లక్షలవ"
toOrdinal(20000000); // "రెండు కోట్లవ"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/te-IN';

toWords(100000);
toCurrency(999.99);
toOrdinal(101);
```

## Locale Codes

| Locale code | Country | Currency  | Notes                       |
| ----------- | ------- | --------- | --------------------------- |
| `te-IN`     | India   | రూపాయి / పైసా | Indian scale; Telugu script |

## Related

- [Currency guide](/guide/currency)
- [Tamil](/locales/tamil)
- [Kannada](/locales/kannada)
- [Malayalam](/locales/malayalam)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Telugu number-to-words output?**
Use `te-IN`.

**Q: Does `te-IN` use the Indian number scale (lakh, crore)?**
Yes. `te-IN` uses Indian grouping with lakh and crore as the scale units.
