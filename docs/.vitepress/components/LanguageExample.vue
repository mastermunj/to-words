<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue';
import { useData, withBase } from 'vitepress';
import { data as locales } from '../data/locales.data';
const { page } = useData();
const rows = computed(() => locales.filter((item) => item.page === '/' + page.value.relativePath.replace(/\.md$/, '')));
const code = ref('');
const selected = computed(() => rows.value.find((item) => item.code === code.value) ?? rows.value[0]);
function readRegion() {
  code.value = new URLSearchParams(window.location.search).get('locale') ?? '';
}
onMounted(readRegion);
watch(rows, readRegion);
</script>
<template>
  <div v-if="selected" class="tw-language">
    <a :href="withBase('/locales/')">← All locales</a>
    <select
      v-if="rows.length > 1"
      :value="selected.code"
      aria-label="Regional example"
      @change="code = ($event.target as HTMLSelectElement).value"
    >
      <option v-for="row in rows" :key="row.code" :value="row.code">{{ row.country }} · {{ row.code }}</option>
    </select>
    <span v-else>{{ selected.code }}</span>
    <a v-if="selected.regionPath" :href="withBase(selected.regionPath)">Regional guide</a>
    <span>42 → <bdi :lang="selected.code">{{ selected.example }}</bdi></span>
    <a :href="withBase('/playground?mode=words&value=42&locale=' + selected.code)">Try in playground ↗</a>
  </div>
</template>
