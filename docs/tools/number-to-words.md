---
title: Number to words
description: Spell out integers and decimals in US English. Paste a long number without grouping marks to keep every digit.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-US.ts'
const converter = new ToWords()
</script>

# Number to words

Spell out integers and decimals in US English. Paste a long number without grouping marks to keep every digit.

<QuickConvert locale="en-US" initial="9007199254740993" mode="words" :converter="converter" />

## Why use text for large numbers?

JavaScript numbers can lose integer precision above 9,007,199,254,740,991. The converter keeps your input as a string. [Read about large values](/guide/bigint).

[Switching number-to-text libraries in JavaScript?](/guide/number-to-text) Compare how decimals, commas and ordinals change.

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
