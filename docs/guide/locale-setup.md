# Choose a locale

For a fixed language and region, copy an import from the [locale directory](/locales/). For a user preference, resolve the selected tag before converting.

## Use a saved preference

```ts
import { resolveLocale, toWords } from 'to-words';

function spell(value: string, preference: string) {
  const localeCode = resolveLocale(preference) ?? 'en-US';
  return toWords(value, { localeCode });
}

spell('42', 'FR_fr'); // "Quarante-Deux"
```

[Try in playground →](/playground?locale=fr-FR&mode=words&value=42)

`resolveLocale` accepts one tag. It normalizes spelling and can fall back to a regional variant. Use `isSupportedLocale` from `to-words/manifest` for an exact match.

## Detect the runtime language

```ts
import { detectLocale, toCurrency } from 'to-words';

const localeCode = detectLocale('en-US');
toCurrency('24.50', { localeCode });
```

The default fallback is `en-IN`. For server rendering, negotiate the request language in your framework and pass the selected locale to each call. The detector set with `setLocaleDetector` is shared by the entire process.

## Customize a locale

For currency names alone, use [currency options](/guide/currency). To change more of the wording, start with a built-in locale and supply a class to the public core.

```ts
import English from 'to-words/en-US';
import { ToWordsCore } from 'to-words/core';

class CustomEnglish extends English {
  constructor() {
    super();
    this.config.texts.minus = 'Negative';
  }
}

const words = new ToWordsCore().setLocale(CustomEnglish, 'en-US');
words.convert(-42); // "Negative Forty Two"
```

The core validates and freezes the configuration on first use. See [locale quality](/guide/locale-quality) for the checks used when contributing a locale.
