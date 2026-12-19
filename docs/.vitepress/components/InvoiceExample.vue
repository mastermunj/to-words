<script setup lang="ts">
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import { toCurrency as english } from '../../../src/locales/en-IN';
import { toCurrency as hindi } from '../../../src/locales/hi-IN';
import CopyButton from './CopyButton.vue';

const amount = ref('125000.50');
const format = new Intl.NumberFormat('en-IN');
function formatTotal(value: string) {
  const [whole, paise = ''] = value.split('.');
  return format.format(BigInt(whole)) + '.' + paise.padEnd(2, '0');
}

const invoice = computed(() => {
  const value = amount.value.trim();
  if (!/^\d{1,12}(?:\.\d{1,2})?$/.test(value)) {
    return null;
  }
  return { value, total: formatTotal(value), en: english(value), hi: hindi(value) };
});
</script>

<template>
  <section class="invoice" aria-label="Bilingual invoice example">
    <div class="editor">
      <label
        >Invoice total (INR)
        <input
          v-model="amount"
          class="tw-field"
          inputmode="decimal"
          spellcheck="false"
          :aria-invalid="!invoice"
          :aria-describedby="!invoice ? 'invoice-error' : undefined"
        />
      </label>
      <div class="tw-tools">
        <button
          v-for="preset in ['0.05', '1.01', '125000.50']"
          :key="preset"
          :aria-pressed="amount === preset"
          @click="amount = preset"
        >
          ₹{{ formatTotal(preset) }}
        </button>
      </div>
    </div>
    <p v-if="!invoice" id="invoice-error" role="alert">
      Use 1–12 digits without commas and up to two decimal places, like 1234.56.
    </p>
    <template v-else>
      <div class="paper" aria-live="polite" aria-atomic="true">
        <div class="total"><span>Amount due</span><strong>₹{{ invoice.total }}</strong></div>
        <div class="wording">
          <span>English</span>
          <div lang="en-IN">{{ invoice.en }}</div>
        </div>
        <div class="wording">
          <span>हिन्दी</span>
          <div lang="hi-IN">{{ invoice.hi }}</div>
        </div>
      </div>
      <div class="actions">
        <CopyButton :text="invoice.en + '\n' + invoice.hi" label="Copy both lines" />
        <a
          :href="
            withBase(
              '/playground?locale=en-IN&mode=currency&value=' + invoice.value + '&compare=hi-IN&language=TypeScript',
            )
          "
          >Explore in playground →</a
        >
      </div>
    </template>
  </section>
</template>

<style scoped>
.invoice {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--tw-line);
  border-radius: 16px;
  padding: 18px;
  margin: 20px 0;
  font-size: 14px;
}
.editor,
.actions,
.total {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.editor {
  align-items: end;
}
label {
  flex: 1 1 150px;
  font-weight: 600;
  min-width: 0;
}
input {
  margin-top: 5px;
  font-variant-numeric: tabular-nums;
}
.tw-tools {
  margin: 0;
  gap: 5px;
  padding-block: 5px;
  flex-wrap: wrap;
}
.tw-tools button {
  font-size: 13px;
  border-radius: 7px;
  padding: 5px 8px;
}
button[aria-pressed='true'] {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.paper {
  background: var(--vp-c-bg);
  border: 1px solid var(--tw-line);
  border-top: 3px solid var(--vp-c-brand-1);
  box-shadow: var(--tw-shadow);
  border-radius: 8px;
  padding: 18px 22px 22px;
  margin: 14px 0;
}
.total {
  padding-bottom: 14px;
  border-bottom: 1px dashed var(--tw-line);
}
.total strong {
  font-size: clamp(20px, 4vw, 26px);
  font-weight: 650;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
span {
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 550;
}
.wording {
  margin-top: 14px;
  font-size: 17px;
  line-height: 1.55;
}
.wording [lang='hi-IN'] {
  font-size: 19px;
}
.actions {
  gap: 6px;
}
.invoice [role='alert'] {
  color: var(--vp-c-danger-1);
  margin-bottom: 0;
}
@media (max-width: 520px) {
  .invoice,
  .paper {
    padding: 12px;
  }
  .editor {
    display: block;
  }
  .tw-tools {
    margin-top: 6px;
  }
  .paper {
    margin-top: 6px;
  }
}
</style>
