<script setup lang="ts">
import { computed, ref, nextTick } from 'vue';
import { data as locales } from '../data/locales.data';
const code = defineModel<string>({ required: true });
const selected = computed(() => locales.find((row) => row.code === code.value)!);
const query = ref('');
const open = ref(false);
const active = ref(0);
const input = ref<HTMLInputElement>();
const trigger = ref<HTMLButtonElement>();
const results = computed(() =>
  locales.filter((row) =>
    [row.code, row.language, row.country].join(' ').toLowerCase().includes(query.value.trim().toLowerCase()),
  ),
);
function close() {
  open.value = false;
  trigger.value?.focus();
}
function toggle() {
  open.value = !open.value;
  query.value = '';
  active.value = 0;
  if (open.value) {
    nextTick(() => input.value?.focus());
  }
}
function move(step: number) {
  active.value = Math.max(0, Math.min(active.value + step, results.value.length - 1));
  document.getElementById('choice-' + active.value)?.scrollIntoView({ block: 'nearest' });
}
function choose(index: number) {
  if (!results.value[index]) {
    return;
  }
  code.value = results.value[index].code;
  close();
}
function onBlur(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) {
    open.value = false;
  }
}
</script>

<template>
  <div class="locale-picker" @focusout="onBlur" @keydown.esc.prevent="close">
    <button
      ref="trigger"
      class="tw-field"
      id="locale-trigger"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click="toggle"
    >
      <span aria-hidden="true">{{ selected.flag }}</span>
      <span class="locale-text">{{ selected.language }} ({{ selected.country }})</span>
      <span class="tw-chevron"></span>
    </button>
    <div v-if="open" class="picker-panel" @mousedown.prevent>
      <input
        ref="input"
        v-model="query"
        class="tw-field"
        placeholder="Search language, region or code"
        aria-label="Search locales"
        role="combobox"
        aria-expanded="true"
        aria-controls="locale-list"
        :aria-activedescendant="results.length ? 'choice-' + active : undefined"
        @input="active = 0"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="choose(active)"
        @mousedown.stop
      />
      <div role="listbox" id="locale-list" aria-label="Locales">
        <div
          v-for="(row, index) in results"
          :key="row.code"
          :id="'choice-' + index"
          role="option"
          :aria-selected="row.code === code"
          :class="{ highlight: index === active }"
          @click="choose(index)"
        >
          {{ row.flag }} {{ row.language }} · {{ row.country }} <small>{{ row.code }}</small>
        </div>
        <p v-if="!results.length">No matching locales</p>
      </div>
    </div>
  </div>
</template>
