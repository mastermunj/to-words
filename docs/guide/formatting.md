# Letter case and hyphens

Use `casing` to fit the words into a sentence, a label or a document. Try these options in the [playground](/playground?locale=en-US&mode=words&value=42&casing=natural&hyphenate=true).

## Write a sentence

```ts
import { toWords, toOrdinal } from 'to-words/en-US';

const count = toWords(42, { casing: 'natural', hyphenate: true });
console.log(`You have ${count} messages.`);
// You have forty-two messages.

toOrdinal(21, { casing: 'sentence', hyphenate: true });
// "Twenty-first"
```

## Choose a case

- `title` uses the spelling in the locale’s word tables. This is the default.
- `natural` keeps capitals where the language requires them, such as German nouns.
- `sentence` capitalizes the first letter of natural output.
- `upper` and `lower` apply the locale’s case rules to the whole result.

## Format invoice amounts

```ts
import { toCurrency } from 'to-words/en-US';

toCurrency('42.50', {
  casing: 'sentence',
  hyphenate: true,
  doNotAddOnly: true,
});
// "Forty-two dollars and fifty cents"
```

Hyphenation affects compound tens and units in locales that support it. For currency names and fractional units, see the [currency guide](/guide/currency).
