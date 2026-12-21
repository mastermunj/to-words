---
title: Currency Amount in Words — JavaScript | to-words
description: Convert currency amounts to words in 138 locales. Supports 3-decimal currencies (KWD, OMR, IQD), custom currency, and ignoreDecimal. npm to-words.
head:
  - - meta
    - name: keywords
      content: currency amount in words javascript, invoice amount in words, 3 decimal currency javascript KWD OMR, custom currency to words
---

# Currency Amount in Words

Use currency mode when your UI needs invoice totals, cheque amounts, or banking text in words instead of raw digits. `to-words` ships locale-native currency names and fractional units, so the same API works from USD to Rupees to 3-decimal dinars.

## Basic Usage

```js
import { toCurrency } from 'to-words';

toCurrency(452.36, { localeCode: 'en-IN' });
// "Four Hundred Fifty Two Rupees And Thirty Six Paise Only"

toCurrency(1234.56, { localeCode: 'en-US' });
// "One Thousand Two Hundred Thirty Four Dollars And Fifty Six Cents Only"
```

[Try in playground →](/playground?locale=en-IN&mode=currency&value=452.36)

## Useful Currency Options

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'en-IN' });

tw.convert(452, { currency: true, doNotAddOnly: true });
tw.convert(452.36, { currency: true, ignoreDecimal: true });
tw.convert('452.00', { currency: true, includeZeroFractional: true });
```

- `doNotAddOnly` removes the trailing `Only`
- `ignoreDecimal` drops the fractional unit entirely
- `includeZeroFractional: true` preserves an explicit zero fraction in a string such as `'452.00'`. Use `'always'` to include zero subunits for whole amounts after rounding.

## Zero and subunit amounts

Use `ignoreZeroCurrency` to say “Thirty Six Paise Only” without “Zero Rupees”. If the entire amount is zero after rounding or dropping decimals, the result is an empty string, even with `includeZeroFractional: 'always'`.

```ts
import { toCurrency } from 'to-words/en-IN';

toCurrency('0.36', { ignoreZeroCurrency: true }); // "Thirty Six Paise Only"
toCurrency('0.004', { ignoreZeroCurrency: true }); // ""
toCurrency(0, { ignoreZeroCurrency: true, includeZeroFractional: 'always' }); // ""
toCurrency(0); // "Zero Rupees Only"
```

If an invoice must always show a written total, leave `ignoreZeroCurrency` off or use `toCurrency(amount, { ignoreZeroCurrency: true }) || toCurrency(0)` with the same locale.

## Custom Currency

```js
import { ToWords } from 'to-words';

const tw = new ToWords({
  localeCode: 'en-US',
  converterOptions: {
    currency: true,
    currencyOptions: {
      name: 'Euro',
      singular: 'Euro',
      plural: 'Euros',
      symbol: '€',
      fractionalUnit: {
        name: 'Cent',
        singular: 'Cent',
        plural: 'Cents',
        symbol: '',
      },
    },
  },
});

tw.convert('1.01'); // "One Euro And One Cent Only"
```

This is the right path when the locale language should stay the same but the currency changes, such as multilingual marketplaces or cross-border invoicing.

## 3-Decimal Currencies (KWD, OMR, IQD)

```js
import { ToWords } from 'to-words';

const tw = new ToWords({ localeCode: 'en-OM' });
tw.convert('500.500', { currency: true });
// "Five Hundred Omani Rials And Five Hundred Baisa Only"
```

Pass decimal strings to preserve explicit trailing zeros. JavaScript represents `500.500` and `500.5` as the same number.

## Where This Matters

- Invoice totals in PDF or HTML receipts
- Cheque and bank-style wording
- ERP and accounting exports
- Any app where written amounts must match stored financial precision

## Related

- [Cheque printing](/use-cases/check-printing)
- [Arabic locales](/locales/arabic)
- [Polish legal decimals](/locales/polish)
