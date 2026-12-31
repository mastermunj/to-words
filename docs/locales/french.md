---
title: French Number to Words in JavaScript (10 Locales) | to-words
description: Convert numbers to French words in JavaScript for France, Canada, Belgium, Switzerland, Cameroon, Côte d'Ivoire, Madagascar, and more. Handles long-scale wording and regional number variants. npm to-words.
head:
  - - meta
    - name: keywords
      content: french number to words javascript, fr-FR to-words npm, nombre en lettres javascript, soixante-dix quatre-vingts
faq:
  - question: Why is 70 different in Belgium and Switzerland versus France?
    answer: Belgian and Swiss French use septante, and some variants use huitante, while France uses soixante-dix and quatre-vingts.
  - question: Does to-words handle French long-scale number names?
    answer: Yes. French locales use long-scale wording such as milliard for 10^9.
  - question: Which locale should I use for French Canadian output?
    answer: Use fr-CA for French wording aligned with Canada.
---

# French Number to Words JavaScript

10 regional French locales with correct regional variants for 70 (_soixante-dix_ vs _septante_) and 80 (_quatre-vingts_ vs _huitante_).

| Locale  | Country       | 70           | 80            |
| ------- | ------------- | ------------ | ------------- |
| `fr-FR` | France        | soixante-dix | quatre-vingts |
| `fr-BE` | Belgium       | septante     | huitante      |
| `fr-CH` | Switzerland   | septante     | huitante      |
| `fr-CA` | Canada        | soixante-dix | quatre-vingts |
| `fr-CI` | Côte d'Ivoire | soixante-dix | quatre-vingts |
| `fr-CM` | Cameroon      | soixante-dix | quatre-vingts |
| `fr-DZ` | Algeria       | soixante-dix | quatre-vingts |
| `fr-MA` | Morocco       | soixante-dix | quatre-vingts |
| `fr-MG` | Madagascar    | soixante-dix | quatre-vingts |
| `fr-SA` | Saudi Arabia  | soixante-dix | quatre-vingts |

## Install

```bash
npm install to-words
```

## Basic Conversion

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'fr-FR' });

tw.convert(70); // "Soixante-Dix"
tw.convert(80); // "Quatre-Vingts"
tw.convert(1234.56, { currency: true });
// "Mille Deux Cent Trente-Quatre Euros Et Cinquante-Six Centimes"
```

## Currency at zero

French uses the singular after zero for both the main currency and its fractional unit.
Use `includeZeroFractional: true` to keep an explicit zero fraction in a string, or `'always'` to show it even for whole numbers.

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'fr-FR', converterOptions: { currency: true } });

tw.convert(0.02); // "Zéro Euro Et Deux Centimes"
tw.convert('0.00', { includeZeroFractional: true }); // "Zéro Euro Et Zéro Centime"
tw.convert(2, { includeZeroFractional: 'always' }); // "Deux Euros Et Zéro Centime"
```

## Belgium / Switzerland

```js
const be = new ToWords({ localeCode: 'fr-BE' });
be.convert(70); // "Septante"
be.convert(80); // "Quatre-Vingts"

const ch = new ToWords({ localeCode: 'fr-CH' });
ch.convert(80); // "Huitante"
```

## FAQ

**Q: Why is 70 different in Belgium vs France?**  
A: Belgium and Switzerland use "septante" while France uses "soixante-dix". to-words handles both correctly.
