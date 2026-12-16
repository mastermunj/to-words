---
title: Ordinal number converter
description: Turn a position into its written form, such as first, second or twenty-first.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-US.ts'
const converter = new ToWords()
</script>

# Ordinal number converter

Turn a position into its written form, such as first, second or twenty-first.

<QuickConvert locale="en-US" initial="21" mode="ordinal" :converter="converter" :settings="{hyphenate:true,casing: &quot;lower&quot;}" />

## Can I enter a decimal?

Use a whole number for a position. For a decimal quantity, use [number to words](/tools/number-to-words). [Explore ordinal grammar](/guide/ordinal).

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
