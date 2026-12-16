<script setup lang="ts">
import { ref, onUnmounted, watch } from 'vue';
const props = defineProps<{ text: string; label: string }>();
const status = ref('');
let timer: ReturnType<typeof setTimeout>;
watch(
  () => props.text,
  () => {
    status.value = '';
  },
);
onUnmounted(() => clearTimeout(timer));
async function copy() {
  try {
    await navigator.clipboard.writeText(props.text);
    status.value = 'Copied';
  } catch {
    status.value = 'Copy failed';
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    status.value = '';
  }, 2000);
}
</script>

<template>
  <button class="tw-copy" :aria-label="status || label" :title="label" @click="copy">
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
    >
      <path v-if="status === 'Copied'" d="m4 12 5 5L20 6" />
      <g v-else>
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
      </g>
    </svg>
    <span aria-live="polite">{{ status || label }}</span>
  </button>
</template>
