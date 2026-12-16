<script setup lang="ts">
import { computed, ref } from 'vue';
import { data as sizes } from '../data/sizes.data';
import LocalePicker from './LocalePicker.vue';
import CopyButton from './CopyButton.vue';
const locale = ref('en-US');
const runtime = ref('Browser');
const language = ref('TypeScript');
const method = ref('toCurrency');
const multi = ref(false);
const path = computed(() => (multi.value ? 'to-words' : 'to-words/' + locale.value));
const measured = computed(() => sizes.find((row) => row.entry === path.value));
const snippet = computed(() => {
  const fn = method.value;
  const sample = fn === 'toOrdinal' ? '21' : fn === 'toCurrency' ? '123.45' : '123';
  const arg = multi.value ? `, { localeCode: '${locale.value}' }` : '';
  const statement =
    runtime.value === 'Node.js (CommonJS)'
      ? `const { ${fn} } = require('${path.value}');`
      : `import { ${fn} } from '${path.value}';`;
  return (
    statement +
    '\n\nconst text' +
    (language.value === 'TypeScript' ? ': string' : '') +
    ` = ${fn}('${sample}'${arg});\nconsole.log(text);`
  );
});
const size = (value: number) => (value / 1024).toFixed(2) + ' KiB';
</script>
<template>
  <section class="tw-builder tw-quick" aria-label="Import builder">
    <div class="tw-build-fields">
      <div><label for="locale-trigger">Locale</label><LocalePicker v-model="locale" /></div>
      <label
        >Runtime<select v-model="runtime" class="tw-field">
          <option>Browser</option>
          <option>Node.js (ESM)</option>
          <option>Node.js (CommonJS)</option>
        </select></label
      >
      <label
        >Language<select v-model="language" class="tw-field">
          <option>TypeScript</option>
          <option>JavaScript</option>
        </select></label
      >
      <label
        >Conversion<select v-model="method" class="tw-field">
          <option>toWords</option>
          <option>toCurrency</option>
          <option>toOrdinal</option>
        </select></label
      >
    </div>
    <label><input type="checkbox" v-model="multi" /> Support all locales at runtime</label>
    <pre><code>{{snippet}}</code></pre>
    <div class="tw-bar">
      <span v-if="measured">{{ size(measured.gzip) }} gzip · ESM reference</span
      ><span v-else>Single locale · size varies</span><CopyButton label="Copy code" :text="snippet" />
    </div>
  </section>
  <table class="tw-sizes">
    <thead>
      <tr>
        <th>ES module</th>
        <th>Minified</th>
        <th>Gzip</th>
        <th>Brotli</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in sizes" :key="item.entry">
        <td><code>{{ item.entry }}</code></td>
        <td data-label="Minified">{{ size(item.bytes) }}</td>
        <td data-label="Gzip">{{ size(item.gzip) }}</td>
        <td data-label="Brotli">{{ size(item.brotli) }}</td>
      </tr>
    </tbody>
  </table>
</template>
