---
title: Rupees in words
description: Write Indian rupees and paise in English with lakh and crore grouping.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-IN.ts'
const converter = new ToWords()
</script>

# Rupees in words

Write Indian rupees and paise in English with lakh and crore grouping.

<QuickConvert locale="en-IN" initial="125000.50" mode="currency" :converter="converter" />

## Can I use Hindi?

Yes. [Preview an invoice in English and Hindi](/use-cases/invoicing) and copy both lines. The [Hindi converter](/regions/hi-IN) spells out the same amount in Devanagari. Use [currency options](/guide/currency) to customize the units.

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
