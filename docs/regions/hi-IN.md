---
title: Hindi in India numbers in words
description: Convert rupee amounts to Hindi words in Devanagari.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/hi-IN.ts'
const converter = new ToWords()
</script>

# Hindi in India numbers in words

Convert rupee amounts to Hindi words in Devanagari.

<QuickConvert locale="hi-IN" initial="125000.50" mode="currency" :converter="converter" regional />

## How can I keep the same currency in English?

Use en-IN for an English version with the same rupees, paise and Indian grouping. Enter digits without separators in either converter.

[Compare hi-IN with en-IN](/playground?locale=hi-IN&mode=currency&value=125000.50&compare=en-IN) · [All locales](/locales/)
