<script setup lang="ts">
import { withBase } from 'vitepress';
import { computed, ref } from 'vue';
import { data } from '../data/options.data';
import CopyButton from './CopyButton.vue';
const props = defineProps<{ name?: string }>();
const item = computed(() => data.find((x) => x.key === props.name));
const query = ref('');
const matches = computed(() =>
  data.filter((x) => [x.key, x.mode, x.note].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())),
);
</script>
<template>
  <div v-if="item" class="tw-option">
    <small>{{ item.locale }} · {{ item.mode }} · {{ item.amount }}</small>
    <dl class="tw-samples">
      <div>
        <dt>Default</dt>
        <dd>{{ item.before }}</dd>
      </div>
      <div>
        <dt>With option</dt>
        <dd>{{ item.after }}</dd>
      </div>
    </dl>
    <p>{{ item.note }}</p>
    <div class="tw-bar">
      <CopyButton label="Copy example" :text="item.code" /><a :href="withBase('/playground?' + item.query)"
        >Try in playground →</a
      >
    </div>
  </div>
  <div v-else class="tw-option">
    <input
      class="tw-field"
      type="search"
      aria-label="Find a converter option"
      placeholder="Find an option or keyword"
      v-model="query"
    />
    <div class="tw-matches">
      <a v-for="x in matches" :key="x.key" :href="'#' + x.key.toLowerCase()">{{ x.key }}</a
      ><span v-if="!matches.length" role="status">No matching options</span>
    </div>
  </div>
</template>
