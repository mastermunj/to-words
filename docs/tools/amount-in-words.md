---
title: Amount in words
description: Convert a dollar amount to dollars and cents for an invoice or receipt.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-US.ts'
const converter = new ToWords()
</script>

# Amount in words

Convert a dollar amount to dollars and cents for an invoice or receipt.

<QuickConvert locale="en-US" initial="1452.38" mode="currency" :converter="converter" />

## What happens to extra digits?

US dollars use two places here. Try 1.005 and compare it with 1.004. For a three-place currency, see the [Omani rial example](/regions/en-OM).

[Add this amount to a PDF invoice](/use-cases/invoicing#add-the-line-to-a-pdf) or [keep USD when translating it](/use-cases/invoicing#multi-locale-invoice-example).

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
