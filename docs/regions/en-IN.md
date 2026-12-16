---
title: Indian English numbers in words
description: Spell out rupees and paise using the Indian numbering system.
---

<script setup>
import QuickConvert from '../.vitepress/components/QuickConvert.vue'
import { ToWords } from '../../src/locales/en-IN.ts'
const converter = new ToWords()
</script>

# Indian English numbers in words

Spell out rupees and paise using the Indian numbering system.

<QuickConvert locale="en-IN" initial="125000.50" mode="currency" :converter="converter" regional />

## When do I see lakh and crore?

The first three digits from the right form one group, followed by pairs. Try 100000 for a lakh and 10000000 for a crore.

[Compare en-IN with hi-IN](/playground?locale=en-IN&mode=currency&value=125000.50&compare=hi-IN) · [All locales](/locales/)
