---
title: Framework Integration — React, Vue, Angular, Next.js | to-words
description: Use to-words in React, Vue 3, Angular, Svelte, Next.js, and Node.js or Express with copy-paste integration examples.
head:
  - - meta
    - name: keywords
      content: number to words react, number to words vue, number to words next.js, angular number to words pipe, express amount in words
---

# Framework Integration

`to-words` works well in frontend apps, SSR frameworks, and backend services because the API is small and locale handling can be either fixed, passed explicitly, or auto-detected.

## React

```tsx
import { toCurrency } from 'to-words/en-US';

export function PriceInWords({ amount }: { amount: number }) {
  return <span>{toCurrency(amount)}</span>;
}
```

[Try in playground →](/playground?locale=en-US&mode=currency&value=42)

## Vue 3

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { ToWords } from 'to-words/en-US';

const props = defineProps<{ amount: number }>();
const tw = new ToWords();
const words = computed(() => tw.convert(props.amount, { currency: true }));
</script>

<template>
  <span>{{ words }}</span>
</template>
```

## Angular

```ts
import { Pipe, PipeTransform } from '@angular/core';
import { ToWords } from 'to-words/en-US';

@Pipe({ name: 'toWords', standalone: true })
export class ToWordsPipe implements PipeTransform {
  private tw = new ToWords();

  transform(value: number, currency = false): string {
    return this.tw.convert(value, { currency });
  }
}
```

## Svelte

```svelte
<script lang="ts">
  import { ToWords } from 'to-words/en-US';

  export let amount: number;

  const tw = new ToWords();
  $: words = tw.convert(amount, { currency: true });
</script>

<span>{words}</span>
```

## Next.js and SSR

```tsx
import { resolveLocale, toCurrency } from 'to-words';

export default function AmountInWords({ amount, locale }: { amount: number; locale: string }) {
  const localeCode = resolveLocale(locale) ?? 'en-US';
  return <p>{toCurrency(amount, { localeCode })}</p>;
}
```

Use the full bundle in SSR when locale comes from request headers, cookies, or user preferences.

Start the client with the same locale as the server to avoid hydration mismatches. This example starts in US English and lets the user switch both language and currency. It does not convert exchange rates.

```tsx
'use client';

import { useState } from 'react';
import { toCurrency, type LocaleCode } from 'to-words';
import { isSupportedLocale } from 'to-words/manifest';

export function CurrencyDisplay({ amount }: { amount: number }) {
  const [locale, setLocale] = useState<LocaleCode>('en-US');
  return (
    <div>
      <select
        aria-label="Language and region"
        value={locale}
        onChange={(e) => {
          if (isSupportedLocale(e.target.value)) setLocale(e.target.value);
        }}
      >
        <option value="en-US">English (US)</option>
        <option value="fr-FR">French</option>
        <option value="hi-IN">Hindi</option>
        <option value="ar-AE">Arabic</option>
      </select>
      <p>{toCurrency(amount, { localeCode: locale })}</p>
    </div>
  );
}
```

## Express or Node.js APIs

Let Express negotiate the `Accept-Language` header against the supported locales. This respects preference weights and lets a lower-ranked supported language win when the first choice is unavailable. Pass a single tag to `resolveLocale()` for an explicit query override.

```ts
import express from 'express';
import { SUPPORTED_LOCALES } from 'to-words/manifest';
import { resolveLocale, toWords } from 'to-words';

const app = express();

app.get('/convert', (req, res) => {
  const preference = req.query.locale ?? (req.acceptsLanguages('en-US', ...SUPPORTED_LOCALES) || 'en-US');
  const localeCode = typeof preference === 'string' ? resolveLocale(preference) : undefined;
  if (!localeCode) {
    res.status(400).json({ error: 'Unsupported locale' });
    return;
  }
  const number = String(req.query.number ?? '0');
  try {
    res.json({ result: toWords(number, { localeCode }) });
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});
```

## Integration Tips

- Fixed locale UI: use per-locale imports
- User-selectable locale UI: use full-bundle helpers with explicit `localeCode`
- SSR: derive locale from request state and pass `localeCode` explicitly; `setLocaleDetector()` is process-global
- Finance flows: pass currency values as strings when decimal precision matters

## Related

- [Tree-shaking guide](/guide/tree-shaking)
- [API Reference](/guide/api-reference)
- [Invoice use case](/use-cases/invoicing)
