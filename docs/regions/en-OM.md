---
title: English in Oman numbers in words
description: Convert Omani rials and baisa with three fractional places.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-OM.ts'
const converter = new ToWords()
</script>

# English in Oman numbers in words

Convert Omani rials and baisa with three fractional places.

<QuickConvert locale="en-OM" initial="17.005" mode="currency" :converter="converter" regional />

## Why keep three places?

A rial contains 1,000 baisa. Enter 17.005 for five baisa after the whole units, then try 17.05 to see the tenfold difference.

[Compare en-OM with en-US](/playground?locale=en-OM&mode=currency&value=17.005&compare=en-US) · [All locales](/locales/)
