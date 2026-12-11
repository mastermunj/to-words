---
title: Basque Number to Words in JavaScript (eu-ES) | to-words
description: Convert numbers to Basque words in JavaScript with eu-ES support, Euro currency, and ordinal numbers, following Euskaltzaindia's norms. npm install to-words.
head:
  - - meta
    - name: keywords
      content: basque number to words javascript, eu-ES number to words npm, zenbakiak letraz euskaraz, euroak hitzez javascript
---

# Basque Number to Words in JavaScript (eu-ES)

Use `eu-ES` when your application needs Basque (euskara) number words for invoicing, checkout flows, or legal documents that print totals in full words.

> **Locale codes:** `eu-ES` · **Numbering system:** Long scale, vigesimal tens · **Currency:** Euro / Zentimo · **Script:** Latin

Forms follow Euskaltzaindia (the Royal Academy of the Basque Language): norm 7 _Zenbakien idazkeraz_ (1994) and norm 203 _EBO (VI). Zenbakizko adierazpenak_ (2025).

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'eu-ES' });

tw.convert(100); // "Ehun"
tw.convert(1000); // "Mila"
tw.convert(1000000); // "Milioi Bat"
tw.convert(2026); // "Bi Mila Eta Hogeita Sei"
tw.convert(1107); // "Mila Ehun Eta Zazpi"
```

Tens are vigesimal: 20 is _hogei_, 40 _berrogei_, 60 _hirurogei_ and 80 _laurogei_, and _-ta_ joins the remainder (25 _Hogeita Bost_).

After _mila_, _eta_ comes before a simple remainder (1,100 _Mila Eta Ehun_) or within the remainder when it links hundreds to a smaller number (1,107 _Mila Ehun Eta Zazpi_). In larger numbers, separate groups can each contain _eta_. For example, 1,647,413 is _Milioi Bat Seiehun Eta Berrogeita Zazpi Mila Laurehun Eta Hamahiru_. [Euskaltzaindia Norm 203, §4](https://www.euskaltzaindia.eus/dok/arauak/Araua_0203.pdf#page=20)

## Currency - Euro / Zentimo

```js
tw.convert(1234.56, { currency: true }); // "Mila Berrehun Eta Hogeita Hamalau Euro Eta Berrogeita Hamasei Zentimo"
tw.convert(1, { currency: true }); // "Euro Bat"
```

Nouns stay singular after a number (_bi euro_). For exactly one unit, _bat_ comes after the noun (_Euro Bat_).

## Ordinal Numbers

```js
tw.toOrdinal(1); // "Lehen"
tw.toOrdinal(10); // "Hamargarren"
tw.toOrdinal(21); // "Hogeita Batgarren"
tw.toOrdinal(100); // "Ehungarren"
```

## Tree-shakeable (single-locale) import

```js
import { toWords, toCurrency, toOrdinal } from 'to-words/eu-ES';

toWords(1000);
toCurrency(999.99);
```

## Locale Codes

| Locale code | Country | Currency       | Notes                                   |
| ----------- | ------- | -------------- | --------------------------------------- |
| `eu-ES`     | Spain   | Euro / Zentimo | Standard Basque (euskara batua) wording |

## Related

- [Currency guide](/guide/currency)
- [Ordinal guide](/guide/ordinal)
- [Spanish](/locales/spanish)
- [Catalan](/locales/catalan)
- [All locales](/locales/)

## FAQ

**Q: Which locale code should I use for Basque number-to-words output?**
Use `eu-ES`.

**Q: Does `to-words` support Basque ordinal words?**
Yes. `toOrdinal()` adds _-garren_ to the cardinal, with _Lehen_ for first, as Euskaltzaindia's norm 203 describes.
