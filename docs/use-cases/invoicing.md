---
title: Invoice amount in words in JavaScript · English and Hindi
description: Print one INR total in English and Hindi. Try rupees and paise, copy the TypeScript, and add amount-in-words lines to a PDFKit or jsPDF invoice.
---

<script setup>
import InvoiceExample from '../.vitepress/components/InvoiceExample.vue'
</script>

# Invoice amount in words

Enter the final total once to get the English and Hindi lines for an Indian invoice. Try **₹1.01** to see the singular forms or **₹0.05** for a paise-only amount.

<InvoiceExample />

## Print rupees and paise in two languages

```sh
npm install to-words
```

Both imports use Indian rupees. Pass the ungrouped decimal string from your billing system. Add commas and a currency symbol only when displaying the number.

```ts
import { toCurrency as english } from 'to-words/en-IN';
import { toCurrency as hindi } from 'to-words/hi-IN';

const total = '125000.50';
english(total); // "One Lakh Twenty Five Thousand Rupees And Fifty Paise Only"
hindi(total); // "एक लाख पच्चीस हज़ार रुपये और पचास पैसे"
```

For a browser invoice, put each result in its own paragraph with `lang="en-IN"` or `lang="hi-IN"`. Use a Devanagari font for Hindi and check the printed PDF for missing glyphs and misplaced vowel marks. Allow the description to wrap onto several lines.

## Check the total before printing

| Final INR amount | Expected English wording        |
| ---------------- | ------------------------------- |
| 0.05             | Zero Rupees And Five Paise Only |
| 1.00             | One Rupee Only                  |
| 1.01             | One Rupee And One Paisa Only    |

To change the wording for a template, pass options to the conversion. Keep the numeric total unchanged.

```ts
import { toCurrency } from 'to-words/en-IN';

toCurrency('0.05', { ignoreZeroCurrency: true }); // "Five Paise Only"
toCurrency('1.01', { doNotAddOnly: true }); // "One Rupee And One Paisa"
```

If your database stores **paise**, passing `101` directly means 101 rupees. [Turn integer subunits into a decimal string](/guide/invoice-rounding#start-with-integer-subunits) before spelling out the amount.

## Keep USD when translating an invoice {#multi-locale-invoice-example}

Changing the language can change the default currency. For example, `fr-FR` uses euros. To print the same US dollar total in French, supply French unit names with [currencyOptions](/guide/currency#custom-currency). The library does no exchange-rate calculation.

```ts
import { toCurrency as english } from 'to-words/en-US';
import { toCurrency as french } from 'to-words/fr-FR';

const total = '12500.75';
const usd = {
  name: 'Dollar américain',
  singular: 'Dollar américain',
  plural: 'Dollars américains',
  symbol: 'USD',
  fractionalUnit: { name: 'Cent', singular: 'Cent', plural: 'Cents', symbol: '¢' },
};

english(total); // "Twelve Thousand Five Hundred Dollars And Seventy Five Cents Only"
french(total, { currencyOptions: usd }); // "Douze Mille Cinq Cents Dollars américains Et Soixante-Quinze Cents"
```

## Add the line to a PDF

These English examples use the built-in PDF fonts and an ASCII currency code. Choose the renderer your project already uses. For Hindi, use a renderer with Devanagari shaping and an embedded font, or print the bilingual HTML in a browser.

### PDFKit in Node.js {#with-pdfkit-node-js}

Install `pdfkit` alongside `to-words`. Run this example as a Node.js ES module.

```js
import { createWriteStream } from 'node:fs';
import PDFDocument from 'pdfkit';
import { toCurrency } from 'to-words/en-IN';

const total = '125000.50';
const doc = new PDFDocument({ size: 'A4', margin: 48 });
doc.pipe(createWriteStream('invoice.pdf'));
doc.fontSize(18).text(`Total due (INR)  ${total}`);
doc.moveDown().fontSize(11).text(toCurrency(total));
doc.end();
```

### jsPDF in the browser

Install `jspdf` alongside `to-words`. Call this function from your download button. The width calculation leaves a 20 mm margin on each side.

```js
import { jsPDF } from 'jspdf';
import { toCurrency } from 'to-words/en-IN';

function downloadInvoice(total) {
  const doc = new jsPDF();
  const width = doc.internal.pageSize.getWidth() - 40;
  doc.setFontSize(18).text(`Total due (INR)  ${total}`, 20, 25);
  doc.setFontSize(11).text(toCurrency(total), 20, 38, { maxWidth: width });
  doc.save('invoice.pdf');
}
```

## Before you ship

- Compare the exact numeric and written totals for a zero balance, a single subunit and your largest invoice.
- Print a long amount and check the space above the signature line.
- Save the transaction currency and language with the invoice so a reprint doesn't depend on the viewer's device settings.

[Why 1.005 needs care](/guide/invoice-rounding) · [More currencies](/guide/currency) · [Cheque printing](/use-cases/check-printing)
