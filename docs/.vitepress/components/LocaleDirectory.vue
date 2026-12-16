<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue';
import { withBase } from 'vitepress';
import { data as locales } from '../data/locales.data';
import CopyButton from './CopyButton.vue';

const query = ref('');
const numbering = ref('');
const feature = ref('');
const precision = ref('');
onMounted(() => {
  const filter = new URLSearchParams(window.location.search).get('feature');
  if (filter && ['ordinal', 'hyphenate', 'gender', 'fraction', 'formal'].includes(filter)) {
    feature.value = filter;
  }
  const id = window.location.hash.slice(1);
  if (id.startsWith('locale-')) {
    const details = document.getElementById(id)?.querySelector('details');
    if (details) {
      details.open = true;
    }
  }
});
watch(feature, (value) => {
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set('feature', value);
  } else {
    url.searchParams.delete('feature');
  }
  if (url.href !== window.location.href) {
    history.replaceState(history.state, '', url);
  }
});
const precisions = [...new Set(locales.map((row) => row.precision))].sort();
const limit = (n: string) => (/^9+$/.test(n) ? '10^' + n.length + ' − 1' : n);
const scale = (n: string) => (/^10+$/.test(n) ? '10^' + (n.length - 1) : n);
const systems = [...new Set(locales.map((item) => item.numberingSystem))].sort();
const filtered = computed(() => {
  const terms = query.value.toLowerCase().trim().replaceAll('_', '-').split(/\s+/);
  return locales.filter((row) => {
    const features = [
      row.numberingSystem === 'Indian' ? 'lakh crore' : '',
      row.ordinal ? 'ordinal' : '',
      row.hyphenate ? 'hyphenate' : '',
      row.gender || row.ordinalGender ? 'gender feminine masculine' : '',
      row.fractionStyle ? 'fraction decimal' : '',
      row.formal ? 'formal financial' : '',
    ].join(' ');
    const text = [row.language, row.country, row.code, row.currency, row.numberingSystem, features]
      .join(' ')
      .toLowerCase();
    return (
      (!numbering.value || numbering.value === row.numberingSystem) &&
      (!precision.value || String(row.precision) === precision.value) &&
      features.includes(feature.value) &&
      terms.every((term) => text.includes(term))
    );
  });
});
</script>

<template>
  <main class="tw-landing tw-directory">
    <header class="tw-hero compact">
      <h1>Locale directory</h1>
      <p>Find a language, check its currency and try a conversion.</p>
    </header>
    <div class="directory-filters">
      <input
        class="tw-field"
        type="search"
        v-model="query"
        aria-label="Search locales"
        placeholder="Language, code or currency"
      />
      <select class="tw-field" aria-label="Numbering system" v-model="numbering">
        <option value="">All systems</option>
        <option v-for="system in systems" :key="system">{{ system }}</option>
      </select>
      <select class="tw-field" aria-label="Feature" v-model="feature">
        <option value="">All features</option>
        <option value="ordinal">Ordinals</option>
        <option value="hyphenate">Hyphenation</option>
        <option value="gender">Gender</option>
        <option value="fraction">Fractions</option>
        <option value="formal">Formal numerals</option>
      </select>
      <select class="tw-field" aria-label="Currency precision" v-model="precision">
        <option value="">Any precision</option>
        <option v-for="n in precisions" :key="n" :value="String(n)">{{ n }} decimals</option>
      </select>
    </div>
    <div class="tw-tools">
      <span role="status">{{ filtered.length }} of {{ locales.length }} locales</span
      ><button v-if="query || numbering || feature || precision" @click="query = numbering = feature = precision = ''">
        Clear filters</button
      ><a :href="withBase('/guide/locale-capabilities')">Full capabilities →</a>
    </div>
    <ul class="directory-rows">
      <li v-for="row in filtered" :key="row.code" :id="'locale-' + row.code.toLowerCase()">
        <div class="region">
          <span aria-hidden="true">{{ row.flag }}</span>
          <div>
            <a :href="withBase(row.regionPath ?? row.page + '?locale=' + row.code)"
              >{{ row.language }} · {{ row.country }}</a
            ><small>{{ row.code }}</small>
          </div>
        </div>
        <div><bdi>{{ row.currency }}</bdi><small>{{ row.numberingSystem }}</small></div>
        <div class="row-actions">
          <CopyButton :text="`import { toWords } from 'to-words/${row.code}';`" label="Copy import" /><a
            :href="withBase('/playground?locale=' + row.code)"
            >Try ↗</a
          >
        </div>
        <details class="tw-details">
          <summary :aria-label="'Details for ' + row.code">Details</summary>
          <dl>
            <div>
              <dt>Currency decimals</dt>
              <dd>{{ row.precision }}</dd>
            </div>
            <div>
              <dt>Fraction style · digits</dt>
              <dd>{{ row.fractionDigits.join(', ') || 'Unavailable' }}</dd>
            </div>
            <div>
              <dt>Ordinals</dt>
              <dd>{{ row.ordinal ? 'Yes' : 'No' }}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>
                {{
                  [row.gender && 'Cardinal', row.ordinalGender && 'Ordinal'].filter(Boolean).join(' + ') ||
                  'Unavailable'
                }}
              </dd>
            </div>
            <div>
              <dt>Formal numerals</dt>
              <dd>{{ row.formal ? 'Yes' : 'No' }}</dd>
            </div>
            <div>
              <dt>Largest named scale</dt>
              <dd>{{ scale(row.scale) }}</dd>
            </div>
            <div v-for="(n, form) in row.limits" :key="form">
              <dt>Maximum · {{ form }}</dt>
              <dd :title="n">{{ limit(n) }}</dd>
            </div>
          </dl>
          <a :href="withBase(row.page + '?locale=' + row.code)">{{ row.language }} guide →</a>
        </details>
      </li>
    </ul>
    <p v-if="!filtered.length">No matching locales. Try a shorter search or clear the filters.</p>
  </main>
</template>
