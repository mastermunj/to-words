---
title: Invoice Amount in Words JavaScript — to-words
description: Print invoice amounts in words across 138 locales using to-words. Node.js, PDFKit, jsPDF, React, Vue. npm install to-words.
head:
  - - meta
    - name: keywords
      content: invoice amount in words javascript, invoice number to words npm, billing amount in words nodejs, amount in words pdf
---

# Invoice Amount in Words

Print an invoice total in words with the currency and language your customer expects.

## The Problem

Invoice systems often store amounts correctly but render them poorly for print, compliance, or customer-facing PDFs. A generic English-only helper breaks as soon as you need Hindi rupees, Arabic invoices, or region-specific currency names.

## Solution with to-words

```js
import { toCurrency } from 'to-words';

function invoiceWords(amount, localeCode) {
  return toCurrency(amount, { localeCode });
}

invoiceWords(1234.56, 'en-US');
// "One Thousand Two Hundred Thirty Four Dollars And Fifty Six Cents Only"

invoiceWords(1234.56, 'hi-IN');
// "एक हज़ार दो सौ चौंतीस रुपये और छप्पन पैसे"

invoiceWords(1234.56, 'ar-SA');
// "فقط ألف ومائتان وأربعة وثلاثون ريالًا وست وخمسون هللةً لا غير"
```

[Try in playground →](/playground?locale=en-US&mode=currency&value=1234.56&compare=hi-IN)

## Multi-Locale Invoice Example

Use the same currency for every translation of an invoice. For a USD invoice in France, supply French names for the dollar and cent. The default for `fr-FR` is the euro.

```js
import { toCurrency } from 'to-words';

const amount = '12500.75';
const english = toCurrency(amount, { localeCode: 'en-US' });
const french = toCurrency(amount, {
  localeCode: 'fr-FR',
  currencyOptions: {
    name: 'Dollar américain',
    singular: 'Dollar américain',
    plural: 'Dollars américains',
    symbol: 'USD',
    fractionalUnit: { name: 'Cent', singular: 'Cent', plural: 'Cents', symbol: '¢' },
  },
});
```

## With PDFKit (Node.js)

```js
import fs from 'node:fs';
import PDFDocument from 'pdfkit';
import { toCurrency } from 'to-words';

const doc = new PDFDocument();
doc.pipe(fs.createWriteStream('invoice.pdf'));

const amount = 4500.0;
const words = toCurrency(amount, { localeCode: 'en-IN' });

doc.text(`Amount: ₹${amount.toFixed(2)}`);
doc.text(`Amount in words: ${words}`);
doc.end();
```

## Why This Works Better Than A Custom Helper

- Currency names already match the locale config
- Decimal handling stays consistent for print and PDF output
- The same conversion call works in frontend previews and backend document generation
- Large values can use `bigint` or string input when finance systems exceed safe integer limits

## Related

- [Currency conversion guide](/guide/currency)
- [Cheque printing](/use-cases/check-printing)
- [Hindi locale](/locales/hindi)
- [Arabic locale](/locales/arabic)
