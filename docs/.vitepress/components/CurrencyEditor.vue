<script setup lang="ts">
import type { CurrencyOptions } from '../../../src/types';
const model = defineModel<CurrencyOptions>({ required: true });
</script>
<template>
  <fieldset class="tw-money">
    <legend>Custom currency</legend>
    <label>One unit<input class="tw-field" v-model="model.name" maxlength="60" /></label>
    <label>Many units<input class="tw-field" v-model="model.plural" maxlength="60" /></label>
    <label>Symbol<input class="tw-field" v-model="model.symbol" maxlength="12" /></label>
    <label
      >Decimals<select class="tw-field" v-model.number="model.precision">
        <option v-for="n in [0, 1, 2, 3, 4, 5, 6]" :key="n" :value="n">{{ n }}</option>
      </select></label
    >
    <label>One subunit<input class="tw-field" v-model="model.fractionalUnit.name" maxlength="60" /></label>
    <label>Many subunits<input class="tw-field" v-model="model.fractionalUnit.plural" maxlength="60" /></label>
    <label>Subunit symbol<input class="tw-field" v-model="model.fractionalUnit.symbol" maxlength="12" /></label>
    <small>Symbols are metadata. The converter spells out the names.</small>
  </fieldset>
</template>
