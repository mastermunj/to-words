# Currency precision and rounding

Keep an amount in its original decimal string until conversion. Currency mode rounds to the precision of the **selected currency**. Plain words and ordinal conversion follow different rules.

[Why 1.005 becomes 1.00 in JavaScript](/guide/invoice-rounding) walks through an invoice mismatch and an exact conversion from integer cents.

## Watch the rounding boundary

```ts
import { toCurrency } from 'to-words/en-US';

toCurrency('1.004'); // "One Dollar Only"
toCurrency('1.005'); // "One Dollar And One Cent Only"
toCurrency('1.999'); // "Two Dollars Only"
```

[Try the half-cent example](/playground?locale=en-US&mode=currency&value=1.005)

A carry can change both the whole unit and the plural form. Use the same rounding policy in your totals and printed words. If you have already rounded an amount, pass that final value.

## Keep explicit zeros

```js
import { toCurrency } from 'to-words/en-US';

toCurrency('12.00', { includeZeroFractional: true }); // "Twelve Dollars And Zero Cents Only"
toCurrency(12, { includeZeroFractional: true }); // "Twelve Dollars Only"
```

Use `'always'` to include zero subunits after rounding even if the input had no decimal point. The `ignoreDecimal` option drops the fractional part before rounding.

## Check the unit

In Oman, 1.005 rials means one rial and five baisa. The same digits in US dollars round to one dollar and one cent. [Compare the two](/playground?locale=en-OM&mode=currency&value=1.005&compare=en-US).

If your database holds integer subunits, first convert them to an ungrouped major-unit decimal string using the correct precision. Passing 105 directly means 105 whole units.

See the [precision filter](/locales/) and [custom currency fields](/guide/api-reference#currencyoptions).
