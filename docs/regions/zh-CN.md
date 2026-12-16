---
title: Simplified Chinese numbers in words
description: Preview formal Chinese financial numerals for yuan amounts. The examples below use standard characters.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/zh-CN.ts'
const converter = new ToWords()
</script>

# Simplified Chinese numbers in words

Preview formal Chinese financial numerals for yuan amounts. The examples below use standard characters.

<QuickConvert locale="zh-CN" initial="108.52" mode="currency" :converter="converter" :settings="{formal:true}" regional />

## How do I switch back to common numerals?

Open the playground and clear Formal numerals. Compare both forms with the same amount to see how zeroes and units are read.

[Compare zh-CN with en-US](/playground?locale=zh-CN&mode=currency&value=108.52&compare=en-US) · [All locales](/locales/)
