<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useRoute } from 'vitepress';
const route = useRoute();
const progress = ref(0);
function update() {
  const remaining = document.documentElement.scrollHeight - innerHeight;
  progress.value = remaining > innerHeight ? Math.min(1, Math.max(0, scrollY / remaining)) : 0;
}
function remember(event: Event) {
  const button = (event.target as Element).closest('.VPSidebarItem.level-0 > .item');
  if (!button) {
    return;
  }
  const section = button.parentElement!;
  const key = 'docs:sidebar:' + button.textContent?.trim();
  nextTick(() => {
    try {
      sessionStorage.setItem(key, String(section.classList.contains('collapsed')));
    } catch {
      /* optional */
    }
  });
}
function restore() {
  document.querySelectorAll('.VPSidebarItem.level-0.collapsible').forEach((section) => {
    const item = section.querySelector(':scope > .item');
    if (!item || section.querySelector('.is-active')) {
      return;
    }
    try {
      const saved = sessionStorage.getItem('docs:sidebar:' + item.textContent?.trim());
      if (saved !== null && (saved === 'true') !== section.classList.contains('collapsed')) {
        item.querySelector<HTMLButtonElement>('.caret')?.click();
      }
    } catch {
      /* optional */
    }
  });
}
watch(
  () => route.path,
  () => nextTick(update),
);
onMounted(() => {
  update();
  restore();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  document.addEventListener('click', remember);
});
onUnmounted(() => {
  window.removeEventListener('scroll', update);
  window.removeEventListener('resize', update);
  document.removeEventListener('click', remember);
});
</script>
<template>
  <div v-if="progress" aria-hidden="true" class="tw-progress" :style="{ transform: 'scaleX(' + progress + ')' }"></div>
</template>
