<script setup lang="ts">
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import CopyButton from './CopyButton.vue';
import { literal } from './playground';
import type { ConverterOptions } from '../../../src/types';
import type { ToWords } from '../../../src/locales/en-US';
import { data as locales } from '../data/locales.data';
const props = defineProps<{
  locale: string;
  initial: string;
  mode: 'words' | 'currency' | 'ordinal';
  converter: Pick<ToWords, 'convert' | 'toOrdinal'>;
  settings?: ConverterOptions;
  regional?: boolean;
}>();
const row = computed(() => locales.find((item) => item.code === props.locale)!);
const input = ref(props.initial);
const value = computed(() => input.value.trim());
const fn = computed(() => ({ words: 'toWords', currency: 'toCurrency', ordinal: 'toOrdinal' })[props.mode]);
function convert(raw: string, mode: string, settings: ConverterOptions = {}) {
  if (!raw) {
    throw new Error('Enter a number.');
  }
  return mode === 'ordinal'
    ? props.converter.toOrdinal(raw, settings)
    : props.converter.convert(raw, { ...settings, currency: mode === 'currency' });
}
const output = computed(() => {
  try {
    return { text: convert(value.value, props.mode, props.settings) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
});
const sample = computed(() => {
  const args = props.settings ? ', ' + JSON.stringify(props.settings) : '';
  return `import { ${fn.value} } from 'to-words/${props.locale}';\n\n${fn.value}(${literal(value.value)}${args});`;
});
function url(mode: string, raw: string, settings: ConverterOptions = {}) {
  const params = new URLSearchParams({ locale: props.locale, mode, value: raw });
  for (const [key, val] of Object.entries(settings)) {
    params.set(key, String(val));
  }
  return withBase('/playground?' + params);
}
const link = computed(() => url(props.mode, value.value, props.settings));
const cases = [
  ['words', '42'],
  ['words', '100000'],
  ['words', '10000000'],
  ['currency', props.locale === 'en-OM' ? '17.005' : '1234.56'],
  ['ordinal', '21'],
];
</script>
<template>
  <section class="tw-quick" aria-label="Converter">
    <label
      >Number · {{ locale
      }}<input class="tw-field" v-model="input" inputmode="decimal" autocomplete="off" :aria-invalid="!!output.error"
    /></label>
    <div aria-live="polite">
      <p v-if="output.error">{{ output.error }}</p>
      <p v-else dir="auto" :lang="locale">{{ output.text }}</p>
    </div>
    <div class="tw-bar">
      <CopyButton v-if="output.text" label="Copy result" :text="output.text" /><a :href="link">Open in playground →</a>
    </div>
    <details v-if="output.text">
      <summary>Use this in your application</summary>
      <pre><code>{{sample}}</code></pre>
      <CopyButton :text="sample" label="Copy code" /> <a :href="withBase('/guide/getting-started')">Installation</a>
    </details>
  </section>
  <template v-if="regional">
    <div class="tw-language">
      <span>{{ row.currency }} · {{ row.precision }} decimals</span><span>{{ row.numberingSystem }}</span
      ><a :href="withBase('/locales/#locale-' + locale.toLowerCase())">Limits and features</a>
    </div>
    <dl class="tw-samples">
      <div v-for="[kind, raw] in cases" :key="raw">
        <dt><a :href="url(kind, raw)">{{ kind }} · {{ raw }} ↗</a></dt>
        <dd><bdi :lang="locale">{{ convert(raw, kind) }}</bdi></dd>
      </div>
    </dl>
    <div class="tw-tools">
      <a :href="withBase(row.page + '?locale=' + locale)">All {{ row.language }} variants</a
      ><a
        :href="
          'https://github.com/mastermunj/to-words/issues/new?body=' +
          encodeURIComponent('Locale ' + locale + '\nExample: ' + value + '\nExpected wording: ')
        "
        >Report a wording issue ↗</a
      >
    </div>
  </template>
</template>
