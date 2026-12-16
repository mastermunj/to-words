---
title: Lakh and crore converter
description: Convert digits to Indian English. Enter ungrouped digits such as 10000000 for one crore.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-IN.ts'
const converter = new ToWords()
</script>

# Lakh and crore converter

Convert digits to Indian English. Enter ungrouped digits such as 10000000 for one crore.

<QuickConvert locale="en-IN" initial="12345678" mode="words" :converter="converter" />

## How are the groups read?

One lakh is 1,00,000. One crore is 1,00,00,000 or ten million. [Compare Indian and US English](/playground?locale=en-IN&mode=words&value=12345678&compare=en-US).

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
