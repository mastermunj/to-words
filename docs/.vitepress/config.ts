import { version } from '../../package.json';
import type { HeadConfig } from 'vitepress';
import { defineConfig } from 'vitepress';

const siteUrl = 'https://mastermunj.github.io/to-words/';

type FAQEntry = {
  question: string;
  answer: string;
};

function getCanonicalPath(relativePath: string): string {
  const normalized = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');

  if (!normalized) {
    return '/to-words/';
  }

  return `/to-words/${normalized}`;
}

function getFaqHead(pageFaq: unknown) {
  if (!Array.isArray(pageFaq) || pageFaq.length === 0) {
    return [];
  }

  const entries = pageFaq.filter(
    (entry): entry is FAQEntry =>
      Boolean(entry) &&
      typeof entry === 'object' &&
      typeof (entry as FAQEntry).question === 'string' &&
      typeof (entry as FAQEntry).answer === 'string',
  );

  if (entries.length === 0) {
    return [];
  }

  return [
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: entries.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: entry.answer,
          },
        })),
      }),
    ] as HeadConfig,
  ];
}

export default defineConfig({
  title: 'to-words',
  description:
    'Convert numbers to words in 138 locales — JavaScript, TypeScript, ESM/CJS/UMD, BigInt, currency, ordinal.',
  base: '/to-words/',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: siteUrl,
  },

  transformHead({ pageData }): HeadConfig[] {
    const canonicalUrl = new URL(getCanonicalPath(pageData.relativePath), siteUrl).toString();

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ...getFaqHead(pageData.frontmatter.faq),
    ];
  },

  head: [
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'to-words' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Convert numbers to words in 138 locales — JavaScript, TypeScript, ESM/CJS/UMD, BigInt, currency, ordinal.',
      },
    ],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    [
      'link',
      {
        rel: 'icon',
        href: '/to-words/mark.svg',
      },
    ],
  ],

  transformPageData(page) {
    page.title = page.title.replace(/\s*\| to-words$/, '');
  },

  themeConfig: {
    logo: '/mark.svg',
    nav: [
      { text: 'Docs', link: '/guide/getting-started', activeMatch: '^/(guide/(?!api-reference)|use-cases/|compare/)' },
      { text: 'Playground', link: '/playground' },
      { text: 'Tools', link: '/tools/', activeMatch: '^/tools/' },
      { text: 'Locales', link: '/locales/', activeMatch: '^/(locales|regions)/' },
      { text: 'API reference', link: '/guide/api-reference' },
      { text: 'v' + version, link: 'https://github.com/mastermunj/to-words/releases' },
    ],
    sidebar: [
      {
        text: 'Start here',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Imports and bundle size', link: '/guide/tree-shaking' },
          { text: 'TypeScript and API choices', link: '/guide/typescript' },
          { text: 'Performance and i18n', link: '/guide/performance' },
          { text: 'Frameworks', link: '/guide/framework-integration' },
        ],
      },
      {
        text: 'Conversions',
        collapsed: false,
        items: [
          { text: 'Currency', link: '/guide/currency' },
          { text: 'Precision and rounding', link: '/guide/precision' },
          { text: 'Ordinals', link: '/guide/ordinal' },
          { text: 'Decimals and fractions', link: '/guide/fraction-style' },
          { text: 'BigInt and large numbers', link: '/guide/bigint' },
          { text: 'Gender and grammar', link: '/guide/gender' },
          { text: 'Case and hyphens', link: '/guide/formatting' },
        ],
      },
      {
        text: 'Languages',
        collapsed: false,
        items: [
          { text: 'Locale directory', link: '/locales/' },
          { text: 'Locale capabilities', link: '/guide/locale-capabilities' },
          { text: 'Detection and custom locales', link: '/guide/locale-setup' },
        ],
      },
      {
        text: 'Recipes',
        collapsed: true,
        items: [
          { text: 'Conversion tools', link: '/tools/' },
          { text: 'Invoicing', link: '/use-cases/invoicing' },
          { text: 'Cheque printing', link: '/use-cases/check-printing' },
          { text: 'Text-to-speech', link: '/use-cases/tts' },
          { text: 'Payroll and payslips', link: '/use-cases/payroll' },
          { text: 'E-commerce', link: '/use-cases/ecommerce' },
          { text: 'Legal documents', link: '/use-cases/legal-documents' },
        ],
      },
      {
        text: 'Articles',
        items: [
          { text: 'Why 1.005 becomes 1.00', link: '/guide/invoice-rounding' },
          { text: 'Switching number-to-text libraries', link: '/guide/number-to-text' },
        ],
      },
      {
        text: 'Reference',
        collapsed: false,
        items: [
          { text: 'API reference', link: '/guide/api-reference' },
          { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          { text: 'Migration', link: '/guide/migration' },
          { text: 'Package comparison', link: '/compare/number-to-words-alternatives' },
          { text: 'Locale quality', link: '/guide/locale-quality' },
          { text: 'Changelog', link: 'https://github.com/mastermunj/to-words/releases' },
          { text: 'Contributing', link: 'https://github.com/mastermunj/to-words/blob/main/CONTRIBUTING.md' },
        ],
      },
    ],

    notFound: {
      title: 'Page not found',
      quote: 'Search for a locale or API method, or start with the conversion guides.',
      linkText: 'Back to the converter',
      linkLabel: 'Return to the homepage',
    },
    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/mastermunj/to-words/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    lastUpdated: {
      text: 'Updated',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mastermunj/to-words' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/to-words' },
    ],

    footer: {
      message:
        '<a href="https://github.com/mastermunj/to-words">GitHub</a> · <a href="https://www.npmjs.com/package/to-words">npm</a> · <a href="https://github.com/mastermunj/to-words/releases">Releases</a> · <a href="https://github.com/mastermunj/to-words/blob/main/CONTRIBUTING.md">Contribute</a>',
      copyright:
        'Released under the <a href="https://github.com/mastermunj/to-words/blob/main/LICENSE">MIT License</a>.',
    },
  },
});
