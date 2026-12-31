---
title: Bengali Number to Words in JavaScript (bn-IN, bn-BD) | to-words
description: Convert numbers to Bengali words in JavaScript for India and Bangladesh. Supports bn-IN, bn-BD, lakh and crore, Indian rupees and Bangladeshi taka.
head:
  - - meta
    - name: keywords
      content: bengali number to words javascript, bn-IN number to words npm, bn-BD number to words, বাংলায় সংখ্যা javascript, taka in words bengali javascript
---

# Bengali Number to Words in JavaScript

`to-words` supports Bengali output for both India and Bangladesh, making it practical for invoice totals, educational tools, banking statements, and multilingual commerce flows.

> **Locale codes:** `bn-IN`, `bn-BD` · **Numbering system:** Indian scale · **Currencies:** INR (₹), BDT (৳) · **Script:** Bengali

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const bd = new ToWords({ localeCode: 'bn-BD' });
const bn = new ToWords({ localeCode: 'bn-IN' });

bd.convert(63892); // "তেষট্টি হাজার আট শত বিরানব্বই"
bn.convert(100000); // "এক লাখ"
bn.convert(10000000); // "এক কোটি"
```

## Currency

Use `bn-IN` for Indian rupees (₹) and `bn-BD` for Bangladeshi taka (৳). In Bengali, both currencies use `টাকা` for the main unit and `পয়সা` for the fractional unit. The symbol is available in the locale configuration. The converted words alone cannot distinguish the currencies.

```js
import { toCurrency as rupees } from 'to-words/bn-IN';
import { toCurrency as taka } from 'to-words/bn-BD';

rupees('1.01'); // "এক টাকা এবং এক পয়সা"
taka('1.01'); // "এক টাকা এবং এক পয়সা"
rupees('1000.00', { includeZeroFractional: true }); // "এক হাজার টাকা এবং শূন্য পয়সা"
```

## Decimal Numbers

Use `decimalStyle: 'digit-by-digit'` to read each digit after the decimal point separately in either locale.

```js
import { toWords } from 'to-words/bn-BD';

toWords(5.82); // "পাঁচ দশমিক বিরাশি"
toWords(5.82, { decimalStyle: 'digit-by-digit' }); // "পাঁচ দশমিক আট দুই"
```

## Ordinal Numbers

Both locales use special forms for 1st through 10th. When a larger number ends in a separate word for 1 through 10, that word takes the suffix `তম`.

```js
import { toOrdinal } from 'to-words/bn-IN';

toOrdinal(1); // "প্রথম"
toOrdinal(101); // "এক শত একতম"
toOrdinal(105); // "এক শত পাঁচতম"
toOrdinal(1001); // "এক হাজার একতম"
```

## Locale Codes

| Locale code | Country    | Currency                  | Fractional unit |
| ----------- | ---------- | ------------------------- | --------------- |
| `bn-IN`     | India      | Indian rupee (INR, ₹)     | Paisa           |
| `bn-BD`     | Bangladesh | Bangladeshi taka (BDT, ৳) | Poisha          |

## Related

- [Hindi](/locales/hindi)
- [Urdu](/locales/urdu)
- [Currency guide](/guide/currency)

## FAQ

**Q: Do Bengali locales use lakh and crore wording?**
Yes. Both `bn-IN` and `bn-BD` use Indian-scale grouping with words like `লাখ` and `কোটি`.

**Q: Which Bengali locale should I choose?**
Use `bn-BD` for Bangladesh-specific output and `bn-IN` when you want Bengali wording in an India-oriented deployment.
