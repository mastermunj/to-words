---
title: US English numbers in words
description: Write dollar amounts with cents or explore short-scale grouping.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-US.ts'
const converter = new ToWords()
</script>

# US English numbers in words

Write dollar amounts with cents or explore short-scale grouping.

<QuickConvert locale="en-US" initial="1234.56" mode="currency" :converter="converter" regional />

## How do I remove the closing “Only”?

Set `doNotAddOnly` in currency mode. For ordinary numbers, use `toWords` to omit the currency names as well.

[Compare en-US with en-GB](/playground?locale=en-US&mode=currency&value=1234.56&compare=en-GB) · [All locales](/locales/)
