---
title: British English numbers in words
description: Try British English with the optional “and” connector enabled below. The reference examples use the locale defaults.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-GB.ts'
const converter = new ToWords()
</script>

# British English numbers in words

Try British English with the optional “and” connector enabled below. The reference examples use the locale defaults.

<QuickConvert locale="en-GB" initial="142" mode="words" :converter="converter" :settings="{useAnd:true}" regional />

## How do I request “one hundred and two”?

Pass `useAnd: true` with 102. This controls the connector within a number. Currency mode uses pounds and pence.

[Compare en-GB with en-US](/playground?locale=en-GB&mode=words&value=142&compare=en-US) · [All locales](/locales/)
