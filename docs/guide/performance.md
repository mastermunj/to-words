# Performance and internationalization

## Convert a batch

Reuse a converter when processing many rows with the same settings. Keep the source amounts as strings. Measure with representative values, including the largest amounts and most common locales.

```ts
import { ToWords } from 'to-words/en-IN';

const invoices = new ToWords({ converterOptions: { currency: true } });
const totals = ['42.50', '125000.00', '0.05'];
const labels = totals.map((total) => invoices.convert(total));
```

If many rows have identical totals, cache within the batch using the original amount and all settings that affect the result. Avoid an unbounded process-wide cache of user input.

## Follow the app language

Pass the language selected by your translation framework into the converter. In i18next this may be `i18n.resolvedLanguage`. In Vue I18n with the Composition API, read `locale.value` inside a computed property.

```ts
import { resolveLocale, toWords } from 'to-words';

function spokenCount(count: number, tag: string | undefined) {
  const localeCode = resolveLocale(tag ?? 'en-US') ?? 'en-US';
  return toWords(count, { localeCode, casing: 'natural' });
}

spokenCount(42, 'en-US'); // "forty two"
```

Use your translation framework for the surrounding message and plural selection. Keep the transaction currency independent of the UI language, as in the [multilingual invoice recipe](/use-cases/invoicing#multi-locale-invoice-example).

## Keep the first load small

Use a [map of dynamic imports](/guide/tree-shaking#load-a-few-locales-on-demand) for a known set of languages. If a user changes language while an import is in flight, discard the earlier response. In SSR, resolve the locale per request and hydrate with the same locale on the client.

## Common mistakes

- Passing a comma-grouped amount directly to the converter. Parse it according to the input locale first.
- Converting an exact decimal string to a number before formatting it.
- Importing the root package in a fixed-locale widget.
- Mutating global locale detection during concurrent requests.

See [troubleshooting](/guide/troubleshooting) for examples and [migration](/guide/migration) for equivalents in other packages.
