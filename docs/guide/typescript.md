# TypeScript and choosing an API

The package includes declarations. Pick the smallest entry point that covers your use case.

- **One locale** — import functions from `to-words/en-IN` or another [locale](/locales/).
- **Shared defaults** — create one `ToWords` instance per set of options.
- **All locales** — use the root functions with an explicit `localeCode`.
- **Supported languages and ranges** — use `to-words/manifest` without loading the word tables.
- **Custom vocabulary** — [register a class with the core](/guide/locale-setup#customize-a-locale).

## Check a configuration

```ts
import { toCurrency } from 'to-words/en-IN';
import type { ConverterOptions } from 'to-words/types';

const invoice = { casing: 'sentence', doNotAddOnly: true } satisfies ConverterOptions;

toCurrency('42.50', invoice); // "Forty two rupees and fifty paise"
```

Use `OrdinalOptions` for positions. The narrower type excludes currency settings.

## Narrow a user preference

```ts
import { toWords, type LocaleCode } from 'to-words';
import { isSupportedLocale } from 'to-words/manifest';

function label(input: string, tag: string): string {
  const localeCode: LocaleCode = isSupportedLocale(tag) ? tag : 'en-US';
  return toWords(input, { localeCode });
}

label('42', 'fr-FR'); // "Quarante-Deux"
```

This accepts exact supported tags. To normalize a language preference before checking it, see [locale resolution](/guide/locale-setup). For multiple browser languages, try the [import builder](/guide/tree-shaking#build-an-import).
