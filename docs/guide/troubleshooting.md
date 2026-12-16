# Troubleshooting

## The language changes between the browser and server

Pass the same explicit `localeCode` to both, or use a [single-locale import](/guide/tree-shaking). A browser and a server can report different language preferences.

## My locale is unknown

Look up the region in the [directory](/locales/). Use `et-EE` for Estonian and `ne-NP` for Nepali. For dynamic input, see [locale detection](/guide/locale-setup).

## The decimal sounds wrong

For `'1.25'` in US English, the default reads “One Point Twenty Five”. Use `decimalStyle: 'digit-by-digit'` for “One Point Two Five” or `'fraction'` for “One And Twenty Five Hundredths”. Check [fraction support](/guide/fraction-style) for your locale.

## The number lost digits

Keep the original decimal string or use a BigInt for integers. A JavaScript number may already have lost precision by the time the converter receives it. Pass ungrouped strings such as `'1234.50'`.

## I see a range error

Check [the verified range](/guide/locale-capabilities) for the locale and conversion form. To compose larger numbers from the available scales, use [compose mode](/guide/bigint).

## The words use a different currency

A locale selects both wording and a default currency. Supply `currencyOptions` when rendering [one invoice in two languages](/use-cases/invoicing#multi-locale-invoice-example).

## Report a wording issue

Reproduce the issue in the [playground](/playground) with a sample value, then use **Report an issue**. Include the expected wording and a reference if available.
