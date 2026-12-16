---
title: Cheque amount in words
description: Preview a US cheque line with explicit zero cents and a closing “Only”.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-US.ts'
const converter = new ToWords()
</script>

# Cheque amount in words

Preview a US cheque line with explicit zero cents and a closing “Only”.

<QuickConvert locale="en-US" initial="1250.00" mode="currency" :converter="converter" :settings="{includeZeroFractional: &quot;always&quot;}" />

## What about a 00/100 suffix?

This converter spells out the cents. If your template uses a numeric fraction, render that separately in the document. [See the cheque recipe](/use-cases/check-printing).

[More conversion tools](/tools/) · [Currency and rounding](/guide/precision)
