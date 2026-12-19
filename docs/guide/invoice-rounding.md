---
title: Why 1.005 becomes 1.00 in JavaScript
description: Trace a one-cent invoice mismatch through toFixed, decimal strings and integer cents. Keep the printed total and the amount in words consistent.
---

# Why 1.005 becomes 1.00 in JavaScript

Imagine a receipt that prints **$1.00** next to **One Dollar And One Cent Only**. Both lines started with `1.005`. They took different paths to the printed page.

```ts
import { toCurrency } from 'to-words/en-US';

const raw = '1.005';
const amount = Number(raw);
amount.toFixed(2); // "1.00"
toCurrency(raw); // "One Dollar And One Cent Only"
```

The nearest JavaScript `number` is just below the halfway point. You can see it by asking for more digits.

```js
const amount = 1.005;
amount.toPrecision(18); // "1.00499999999999989"
```

[`toFixed`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) formats the stored binary value. The string `'1.005'` preserves all three decimal digits for currency conversion. For US dollars, `toCurrency` rounds that string to one dollar and one cent.

[Compare the same input in dollars and Omani rials](/playground?mode=currency&value=1.005&locale=en-US&compare=en-OM). The rial uses three fractional digits, so all five baisa survive.

## Start with integer subunits

Suppose the checkout has already decided that the customer owes **101 cents**. Passing 101 to the converter would spell out 101 dollars. You can move the decimal point with string operations and keep even a very large amount exact.

```ts
import { toCurrency } from 'to-words/en-US';

function fromCents(cents: bigint) {
  const sign = cents < 0n ? '-' : '';
  const digits = (cents < 0n ? -cents : cents).toString().padStart(3, '0');
  return sign + digits.slice(0, -2) + '.' + digits.slice(-2);
}

fromCents(5n); // "0.05"
fromCents(-5n); // "-0.05"
fromCents(9007199254740993n); // "90071992547409.93"

const total = fromCents(101n);
toCurrency(total); // "One Dollar And One Cent Only"
```

This helper assumes two fractional digits. Use the precision of the transaction currency if you also accept yen or rials.

## Decide where rounding belongs

Consider two line items priced at $0.005 each. Rounding each half-cent up before adding produces $0.02. Adding first produces $0.01. The difference persists even with exact decimal arithmetic.

Let the billing system choose that policy. Give the invoice renderer one final total and use it for both lines. If the total is already a decimal string, you can skip the cents helper entirely.

```ts
import { toCurrency } from 'to-words/en-US';

const total = '1.00';
const numericLine = '$' + total; // $1.00
toCurrency(total, { includeZeroFractional: true }); // "One Dollar And Zero Cents Only"
```

## Test the carry, too

Check a value on each side of the rounding boundary and one that rolls over to a new whole unit. A carry can change the currency noun from singular to plural.

```ts
import { toCurrency } from 'to-words/en-US';

toCurrency('1.004'); // "One Dollar Only"
toCurrency('1.005'); // "One Dollar And One Cent Only"
toCurrency('1.999'); // "Two Dollars Only"
```

[Build a bilingual invoice](/use-cases/invoicing) · [Currency precision and options](/guide/precision)
