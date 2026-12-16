import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import LanguageExample from '../components/LanguageExample.vue';
import DocProgress from '../components/DocProgress.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => [h(DocProgress), h(LanguageExample)] }),
} satisfies Theme;
