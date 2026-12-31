<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue';
import { withBase } from 'vitepress';
import { ToWords as English } from '../../../src/locales/en-US.ts';
import type { ConverterOptions, LetterCase } from '../../../src/types';
import { data as locales } from '../data/locales.data';
import { presets, defaultMoney, parseMoney, parseDecimalStyle, literal, differences } from './playground';
import CurrencyEditor from './CurrencyEditor.vue';
import CopyButton from './CopyButton.vue';
import LocalePicker from './LocalePicker.vue';

const props = defineProps<{ expanded?: boolean }>();
const modes = { words: 'Words', currency: 'Currency', ordinal: 'Ordinal' };
type Mode = keyof typeof modes;
const useAnd = ref('');
const ignoreDecimal = ref(false);
const ignoreZero = ref(false);
const compose = ref(false);
const overrideMoney = ref(false);
const money = ref(defaultMoney());
const remember = ref(false);
const activePreset = ref('');
function applyPreset() {
  if (!activePreset.value) {
    return;
  }
  const choice = activePreset.value;
  const lang = language.value;
  reset();
  language.value = lang;
  load(new URLSearchParams(choice));
  activePreset.value = '';
}
const mode = ref<Mode>('currency');
const amount = ref('12345.67');
const locale = ref('en-US');
const compare = ref('');
const languages = ['TypeScript', 'JavaScript', 'CommonJS', 'CDN', 'CLI'];
const defaultLanguage = props.expanded ? 'TypeScript' : 'JavaScript';
const language = ref<string>(defaultLanguage);
const cases: LetterCase[] = ['title', 'sentence', 'natural', 'lower', 'upper'];
const casing = ref<LetterCase>('title');
const hyphenate = ref(false);
const omitOnly = ref(false);
const zeroFraction = ref('');
const gender = ref<'masculine' | 'feminine' | ''>('');
const formal = ref(false);
const decimal = ref<ConverterOptions['decimalStyle']>();

const row = computed(() => locales.find((item) => item.code === locale.value)!);
const hasGender = computed(() => (mode.value === 'ordinal' ? row.value.ordinalGender : row.value.gender));
watch(row, () => {
  if (!row.value.fractionStyle && decimal.value === 'fraction') {
    decimal.value = undefined;
  }
});
const options = computed<ConverterOptions>(() => ({
  ...(casing.value !== 'title' && { casing: casing.value }),
  ...(row.value.hyphenate && hyphenate.value && { hyphenate: true }),
  ...(mode.value === 'currency' && omitOnly.value && { doNotAddOnly: true }),
  ...(compose.value && { rangeMode: 'compose' }),
  ...(mode.value !== 'ordinal' && useAnd.value && { useAnd: useAnd.value === 'true' }),
  ...(mode.value !== 'ordinal' && ignoreDecimal.value && { ignoreDecimal: true }),
  ...(mode.value === 'currency' && ignoreZero.value && { ignoreZeroCurrency: true }),
  ...(mode.value === 'currency' &&
    overrideMoney.value && {
      currencyOptions: {
        ...money.value,
        singular: money.value.name,
        fractionalUnit: { ...money.value.fractionalUnit, singular: money.value.fractionalUnit.name },
      },
    }),
  ...(mode.value === 'currency' &&
    zeroFraction.value && { includeZeroFractional: zeroFraction.value === 'always' ? 'always' : true }),
  ...(row.value.formal && formal.value && { formal: true }),
  ...(hasGender.value && gender.value && { gender: gender.value }),
  ...(mode.value === 'words' &&
    decimal.value !== undefined &&
    (decimal.value !== 'fraction' || row.value.fractionStyle) && { decimalStyle: decimal.value }),
}));
const english = new English();
type Converter = Pick<English, 'convert' | 'toOrdinal'>;
const modules = import.meta.glob<{ ToWords: new () => Converter }>([
  '../../../src/locales/*-*.ts',
  '!../../../src/locales/en-US.ts',
]);
const cache = new Map<string, Converter>([['en-US', english]]);
async function converter(code: string) {
  let instance = cache.get(code);
  if (!instance) {
    const module = await modules['../../../src/locales/' + code + '.ts']();
    instance = new module.ToWords();
    cache.set(code, instance);
  }
  return instance;
}
function convert(instance: Converter) {
  const raw = amount.value.trim();
  if (!raw) {
    throw new Error('Enter a number to convert.');
  }
  if (mode.value === 'ordinal') {
    return instance.toOrdinal(raw, options.value);
  }
  return instance.convert(raw, { ...options.value, currency: mode.value === 'currency' });
}
const result = ref(convert(english));
const second = ref('');
const error = ref('');
const busy = ref(false);
watch([amount, locale, mode, options, compare], async (_, __, onCleanup) => {
  let cancelled = false;
  onCleanup(() => {
    cancelled = true;
  });
  busy.value = true;
  error.value = '';
  second.value = '';
  try {
    const instance = await converter(locale.value);
    if (cancelled) {
      return;
    }
    result.value = convert(instance);
    if (compare.value) {
      try {
        const other = await converter(compare.value);
        if (!cancelled) {
          second.value = convert(other);
        }
      } catch (e) {
        if (!cancelled) {
          second.value = String(e);
        }
      }
    }
  } catch (e) {
    if (!cancelled) {
      error.value = e instanceof Error ? e.message : String(e);
    }
  } finally {
    if (!cancelled) {
      busy.value = false;
    }
  }
});
let generated = amount.value;
function shuffle() {
  const whole = 1 + Math.floor(Math.random() * (Math.random() < 0.2 ? 1000000000 : 99999));
  const digits =
    mode.value === 'currency'
      ? (options.value.currencyOptions?.precision ?? row.value.precision)
      : 1 + Math.floor(Math.random() * 3);
  generated = String(mode.value === 'words' && Math.random() < 0.25 ? -whole : whole);
  if (mode.value !== 'ordinal' && digits > 0) {
    const fraction = 1 + Math.floor(Math.random() * (10 ** digits - 1));
    generated += '.' + String(fraction).padStart(digits, '0');
  }
  amount.value = generated;
}
function setMode(next: Mode) {
  if (next === 'ordinal' && amount.value === generated) {
    amount.value = amount.value.split('.')[0].replace(/^-/, '');
  }
  mode.value = next;
}
function reset() {
  mode.value = 'currency';
  amount.value = generated = '12345.67';
  locale.value = 'en-US';
  compare.value = '';
  language.value = defaultLanguage;
  casing.value = 'title';
  hyphenate.value = omitOnly.value = formal.value = false;
  compose.value = overrideMoney.value = ignoreDecimal.value = ignoreZero.value = false;
  money.value = defaultMoney();
  useAnd.value = zeroFraction.value = '';
  gender.value = '';
  decimal.value = undefined;
}
const fn = computed(() => ({ words: 'toWords', currency: 'toCurrency', ordinal: 'toOrdinal' })[mode.value]);
const custom = computed(() =>
  Object.entries(options.value)
    .map(([key, val]) => key + ': ' + literal(val))
    .join(', '),
);
const cliUnavailable = computed(() => Object.keys(options.value).some((key) => key !== 'rangeMode'));
const snippet = computed(() => {
  const raw = amount.value.trim();
  const name = fn.value;
  const path = `to-words/${locale.value}`;
  const args = literal(raw) + (custom.value ? `, { ${custom.value} }` : '');
  const call = `${name}(${args});`;
  switch (language.value) {
    case 'CLI': {
      const flag = mode.value === 'words' ? '' : ` --${mode.value}`;
      const range = compose.value ? ' --range-mode compose' : '';
      return `npx to-words --locale ${locale.value}${flag}${range} -- ${raw}`;
    }
    case 'CDN': {
      const method = mode.value === 'ordinal' ? 'toOrdinal' : 'convert';
      const opts = [mode.value === 'currency' ? 'currency: true' : '', custom.value].filter(Boolean).join(', ');
      const optionsArg = opts ? `, { ${opts} }` : '';
      // Keep the closing tag out of the Vue component's script block.
      const endTag = '</' + 'script>';
      return `<script src="https://cdn.jsdelivr.net/npm/to-words/dist/umd/${locale.value}.min.js">${endTag}
<script>
  const tw = new ToWords();
  console.log(tw.${method}(${literal(raw)}${optionsArg}));
${endTag}`;
    }
    case 'CommonJS':
      return `const { ${name} } = require('${path}');\n\n${call}`;
    default: {
      const declaration = language.value === 'TypeScript' ? 'const result: string = ' : '';
      return `import { ${name} } from '${path}';\n\n${declaration}${call}`;
    }
  }
});
function tokenClass(token: string, index: number) {
  if (index % 2 === 0) {
    return '';
  }
  if (/^['"]/.test(token)) {
    return 'literal';
  }
  return token.startsWith('to') ? 'method' : 'keyword';
}
const tokens = computed(() =>
  snippet.value.split(
    /('[^']*'|"[^"]*"|\b(?:import|from|const|new|require|true|string)\b|\bto(?:Currency|Ordinal|Words)\b)/g,
  ),
);
watch([cliUnavailable, language], () => {
  if (cliUnavailable.value && language.value === 'CLI') {
    language.value = defaultLanguage;
  }
});
const link = computed(() => {
  const params = new URLSearchParams({ locale: locale.value, mode: mode.value, value: amount.value });
  if (props.expanded || language.value !== defaultLanguage) {
    params.set('language', language.value);
  }
  if (compare.value) {
    params.set('compare', compare.value);
  }
  for (const [key, val] of Object.entries(options.value)) {
    params.set(key, typeof val === 'object' ? JSON.stringify(val) : String(val));
  }
  return withBase('/playground') + '?' + params;
});
const origin = ref('');
function load(params: URLSearchParams) {
  ignoreZero.value = params.get('ignoreZeroCurrency') === 'true';
  ignoreDecimal.value = params.get('ignoreDecimal') === 'true';
  compose.value = params.get('rangeMode') === 'compose';
  const and = params.get('useAnd');
  useAnd.value = and === 'true' || and === 'false' ? and : '';
  const currency = parseMoney(params.get('currencyOptions'));
  overrideMoney.value = !!currency;
  money.value = currency ?? defaultMoney();
  const requested = params.get('mode');
  if (requested === 'words' || requested === 'currency' || requested === 'ordinal') {
    mode.value = requested;
  }
  if (params.has('value')) {
    amount.value = params.get('value')!;
  }
  for (const key of ['locale', 'compare']) {
    const code = params.get(key);
    if (code && locales.some((item) => item.code === code)) {
      if (key === 'locale') {
        locale.value = code;
      } else {
        compare.value = code;
      }
    }
  }
  casing.value = cases.find((item) => item === params.get('casing')) ?? 'title';
  hyphenate.value = params.get('hyphenate') === 'true';
  formal.value = params.get('formal') === 'true';
  omitOnly.value = params.get('doNotAddOnly') === 'true';
  const zero = params.get('includeZeroFractional');
  zeroFraction.value = zero === 'always' || zero === 'true' ? zero : '';
  decimal.value = parseDecimalStyle(params.get('decimalStyle'));
  const selectedGender = params.get('gender');
  if (selectedGender === 'masculine' || selectedGender === 'feminine') {
    gender.value = selectedGender;
  }
  const requestedLanguage = params.get('language');
  if (requestedLanguage && languages.includes(requestedLanguage)) {
    language.value = requestedLanguage;
  }
}
const output = ref<HTMLElement>();
const preview = ref(false);
let observer: IntersectionObserver | undefined;
onUnmounted(() => observer?.disconnect());
function showResult() {
  output.value?.focus({ preventScroll: true });
  output.value?.scrollIntoView({ block: 'start' });
}
function clearOption(key: string) {
  const params = new URL(link.value, origin.value).searchParams;
  params.delete(key);
  reset();
  load(params);
}
const ready = ref(false);
const storageKey = 'to-words:preferences';
onMounted(() => {
  origin.value = window.location.origin;
  if (!props.expanded) {
    return;
  }
  if (output.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        preview.value = !entry.isIntersecting && entry.boundingClientRect.top > 0;
      },
      { rootMargin: '0px 0px -70px' },
    );
    observer.observe(output.value);
  }
  const params = new URLSearchParams(window.location.search);
  try {
    const saved = localStorage.getItem(storageKey);
    remember.value = !!saved;
    if (saved) {
      const preferences = new URLSearchParams(saved);
      for (const key of ['language', 'locale']) {
        if (!params.has(key) && preferences.has(key)) {
          params.set(key, preferences.get(key)!);
        }
      }
    }
  } catch {
    /* Storage may be disabled. */
  }
  load(params);
  ready.value = true;
});
watch([link, ready, remember], () => {
  if (!ready.value || window.location.pathname !== withBase('/playground')) {
    return;
  }
  const url = new URL(window.location.href);
  const query = new URL(link.value, origin.value).searchParams;
  query.forEach((value, key) => url.searchParams.set(key, value));
  for (const key of [
    'compare',
    'casing',
    'hyphenate',
    'formal',
    'gender',
    'rangeMode',
    'decimalStyle',
    'useAnd',
    'ignoreDecimal',
    'ignoreZeroCurrency',
    'includeZeroFractional',
    'doNotAddOnly',
    'currencyOptions',
  ]) {
    if (!query.has(key)) {
      url.searchParams.delete(key);
    }
  }
  if (url.href !== window.location.href) {
    history.replaceState(history.state, '', url);
  }
  try {
    if (remember.value) {
      localStorage.setItem(
        storageKey,
        new URLSearchParams({ language: language.value, locale: locale.value }).toString(),
      );
    } else {
      localStorage.removeItem(storageKey);
    }
  } catch {
    remember.value = false;
  }
});
</script>

<template>
  <div v-if="!expanded" class="tw-actions">
    <a class="tw-primary" :href="withBase('/guide/getting-started')">Get started <span aria-hidden="true">→</span></a>
    <div class="tw-install">
      <code><span>$</span> npm install to-words</code
      ><CopyButton text="npm install to-words" label="Copy install command" />
    </div>
  </div>
  <div v-if="expanded" class="tw-presets">
    <select class="tw-field" aria-label="Try a preset" v-model="activePreset" @change="applyPreset">
      <option disabled value="">Try a preset…</option>
      <option v-for="[name, query] in presets" :key="name" :value="query">{{ name }}</option>
    </select>
    <button @click="reset">Reset</button>
    <CopyButton label="Copy link" :text="origin + link" />
  </div>
  <section class="tw-demo" aria-label="Number converter">
    <div class="tw-controls">
      <div class="tw-segments" role="group" aria-label="Conversion mode">
        <button v-for="(label, key) in modes" :key="key" :aria-pressed="mode === key" @click="setMode(key)">
          {{ label }}
        </button>
      </div>
      <div>
        <label for="demo-number">Number</label>
        <div class="number-wrap">
          <input
            class="tw-field"
            id="demo-number"
            v-model="amount"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            spellcheck="false"
            :aria-invalid="!!error"
          />
          <button title="Random number" aria-label="Random number" @click="shuffle">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h2c5 0 7 12 12 12h4m-3-3 3 3-3 3M3 18h2c2 0 3-2 4-3.5M14 9c1-2 2-3 4-3h3m-3-3 3 3-3 3" />
            </svg>
          </button>
        </div>
      </div>
      <div><label for="locale-trigger">Language and region</label><LocalePicker v-model="locale" /></div>
      <a v-if="!expanded" class="tw-more" :href="link">More options in playground <span aria-hidden="true">↗</span></a>
      <div v-else class="tw-options">
        <label
          >Compare with<select v-model="compare" class="tw-field">
            <option value="">No comparison</option>
            <option v-for="item in locales" :key="item.code" :value="item.code">
              {{ item.language }} · {{ item.code }}
            </option>
          </select></label
        >
        <label
          >Letter case<select v-model="casing" class="tw-field">
            <option v-for="item in cases" :key="item" :value="item">{{ item }}</option>
          </select></label
        >
        <label v-if="mode === 'words'"
          >Decimal style<select v-model="decimal" class="tw-field">
            <option :value="undefined">Locale default</option>
            <option value="digit">Grouped digits</option>
            <option value="digit-by-digit">Digit by digit</option>
            <option v-if="row.fractionStyle" value="fraction">Fraction</option>
          </select></label
        >
        <label v-if="hasGender"
          >Gender<select v-model="gender" class="tw-field">
            <option value="">Default</option>
            <option>masculine</option>
            <option>feminine</option>
          </select></label
        >
        <label v-if="row.hyphenate"><input type="checkbox" v-model="hyphenate" /> Hyphenate compounds</label>
        <label v-if="row.formal"><input type="checkbox" v-model="formal" /> Formal numerals</label>
        <template v-if="mode === 'currency'">
          <label><input type="checkbox" v-model="omitOnly" /> Omit “only”</label>
          <label><input type="checkbox" v-model="ignoreZero" /> Skip zero main units</label>
        </template>
        <details class="tw-advanced" :open="!!(useAnd || compose || overrideMoney || zeroFraction || ignoreDecimal)">
          <summary>More options</summary>
          <template v-if="mode !== 'ordinal'">
            <label
              >Connector<select class="tw-field" v-model="useAnd">
                <option value="">Locale default</option>
                <option value="true">Use “and” when supported</option>
                <option value="false">Omit optional “and”</option>
              </select></label
            >
            <label><input type="checkbox" v-model="ignoreDecimal" />Ignore decimals</label>
          </template>
          <label><input type="checkbox" v-model="compose" />Compose beyond verified range</label>
          <template v-if="mode === 'currency'">
            <label
              >Zero fractional units<select class="tw-field" v-model="zeroFraction">
                <option value="">Omit</option>
                <option value="true">When typed explicitly</option>
                <option value="always">Always</option>
              </select></label
            >
            <label><input type="checkbox" v-model="overrideMoney" />Customize currency</label>
            <CurrencyEditor v-if="overrideMoney" v-model="money" />
          </template>
        </details>
        <div v-if="custom" class="tw-clear">
          <button v-for="key in Object.keys(options)" :key="key" :aria-label="'Reset ' + key" @click="clearOption(key)">
            {{ key }} ×
          </button>
          <small v-if="cliUnavailable">The CLI supports range mode, but not these formatting options.</small>
        </div>
        <small v-if="compare && mode === 'currency' && !overrideMoney">Each locale uses its own currency.</small>
      </div>
    </div>
    <div class="tw-output" ref="output" tabindex="-1">
      <div class="tw-result">
        <div class="tw-bar">
          <span>{{ second ? 'Compare results' : 'Result · ' + locale }}</span
          ><CopyButton v-if="!error && !busy" label="Copy result" :text="result" />
        </div>
        <div aria-live="polite" :aria-busy="busy">
          <p v-if="error" class="tw-error">{{ error }}</p>
          <div v-else-if="second" class="tw-comparison">
            <div v-for="(entry, i) in [result, second]" :key="i">
              <small>{{ i ? compare : locale }}</small>
              <p dir="auto" :lang="i ? compare : locale">
                <span
                  v-for="(part, index) in differences(entry, i ? result : second)"
                  :class="{ 'tw-changed': part.changed }"
                  :key="index"
                  >{{ part.text }}</span
                >
              </p>
            </div>
          </div>
          <p v-else :lang="locale" dir="auto">{{ busy ? 'Converting…' : result || 'Empty result' }}</p>
        </div>
      </div>
      <div class="tw-code">
        <div class="tw-bar">
          <select v-model="language" aria-label="Code language">
            <option v-for="item in languages" :key="item" :disabled="item === 'CLI' && cliUnavailable">
              {{ item }}
            </option>
          </select>
          <CopyButton v-if="!error && !busy" label="Copy code" :text="snippet" />
        </div>
        <pre
          v-if="!error && !busy"
        ><code><span v-for="(token,index) in tokens" :key="index" :class="tokenClass(token, index)">{{ token }}</span></code></pre>
        <p v-else>{{ error ? 'Enter a valid value to generate code.' : 'Preparing code…' }}</p>
      </div>
      <div v-if="expanded" class="tw-context">
        <strong>{{ row.flag }} {{ row.language }} · {{ row.country }}</strong>
        <span v-if="mode === 'currency'"
          >{{ options.currencyOptions?.plural ?? row.currency }} ·
          {{ options.currencyOptions?.precision ?? row.precision }} decimal places</span
        >
        <span v-else>{{ row.numberingSystem }} grouping</span>
        <a :href="withBase(row.regionPath ?? row.page + '?locale=' + locale)">Locale guide →</a>
        <a
          :href="
            withBase('/guide/' + (mode === 'currency' ? 'currency' : mode === 'ordinal' ? 'ordinal' : 'formatting'))
          "
          >Formatting guide →</a
        >
      </div>
    </div>
  </section>
  <div v-if="expanded" class="tw-tools">
    <button v-if="preview" class="tw-jump" @click="showResult">
      <span :lang="locale" dir="auto">{{ error || (busy ? 'Converting…' : result) }}</span><strong>Result ↓</strong>
    </button>
    <label><input type="checkbox" v-model="remember" /> Remember language and locale</label>
    <a :href="withBase('/guide/api-reference#converter-options')">Option reference</a>
    <a
      :href="
        'https://github.com/mastermunj/to-words/issues/new?body=' +
        encodeURIComponent('Example: ' + origin + link + '\nExpected output: ')
      "
      target="_blank"
      rel="noreferrer"
      >Report an issue ↗</a
    >
  </div>
  <nav v-else class="tw-links" aria-label="Explore documentation">
    <a :href="withBase('/locales/')"
      ><span class="tw-symbol">文</span><strong>Browse locales ↗</strong
      ><small>Find your language and currency</small></a
    >
    <a :href="withBase('/guide/currency')"
      ><span class="tw-symbol">$</span><strong>Currency guide ↗</strong><small>Format invoices and cheques</small></a
    >
    <a :href="withBase('/guide/api-reference')"
      ><span class="tw-symbol">{ }</span><strong>API reference ↗</strong><small>Explore methods and options</small></a
    >
  </nav>
</template>
