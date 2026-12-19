#!/usr/bin/env node

import { ToWords } from '../dist/esm/ToWords.js';
import { SUPPORTED_LOCALES } from '../dist/esm/locale-manifest.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(repositoryRoot, 'docs/.vitepress/dist');
const basePath = '/to-words/';
const failures = [];

function fail(message) {
  failures.push(message);
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

function resolveOutputReference(reference, htmlPath) {
  if (
    reference.startsWith('#') ||
    reference.startsWith('data:') ||
    reference.startsWith('mailto:') ||
    reference.startsWith('tel:') ||
    /^https?:\/\//.test(reference)
  ) {
    return null;
  }

  const relativeHtmlPath = path.relative(outputDirectory, htmlPath).split(path.sep).join('/');
  const pageUrl = new URL(relativeHtmlPath, `https://docs.invalid${basePath}`);
  const resolvedUrl = new URL(reference.replaceAll('&amp;', '&'), pageUrl);

  if (!resolvedUrl.pathname.startsWith(basePath)) {
    fail(`${relativeHtmlPath} contains a reference outside ${basePath}: ${reference}`);
    return null;
  }

  let outputPath = decodeURIComponent(resolvedUrl.pathname.slice(basePath.length));
  if (!outputPath || outputPath.endsWith('/')) {
    outputPath = `${outputPath}index.html`;
  } else if (!path.extname(outputPath)) {
    outputPath = `${outputPath}.html`;
  }

  return path.join(outputDirectory, outputPath);
}

if (!fs.existsSync(outputDirectory)) {
  throw new Error(`Docs output does not exist: ${outputDirectory}`);
}

const htmlFiles = walk(outputDirectory).filter((filePath) => filePath.endsWith('.html'));
const indexPath = path.join(outputDirectory, 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

if (!/<meta name="generator" content="VitePress v[^"]+">/.test(indexHtml)) {
  fail('index.html is not a VitePress build');
}
if (!indexHtml.includes('Twelve Thousand Three Hundred Forty Five Dollars And Sixty Seven Cents Only')) {
  fail('the server-rendered number demo did not produce its expected initial result');
}
if (indexHtml.includes('Loading…') || indexHtml.includes('<NumberDemo')) {
  fail('the home page still contains an unrendered number demo');
}

const invoiceHtml = fs.readFileSync(path.join(outputDirectory, 'use-cases/invoicing.html'), 'utf8');
if (
  !invoiceHtml.includes('₹1,25,000.50') ||
  !/lang="en-IN"[^>]*>One Lakh Twenty Five Thousand Rupees And Fifty Paise Only</.test(invoiceHtml) ||
  !/lang="hi-IN"[^>]*>एक लाख पच्चीस हज़ार रुपये और पचास पैसे</.test(invoiceHtml)
) {
  fail('the server-rendered invoice must show the initial INR total in English and Hindi');
}

const ids = new Map();
const conversions = new Set();
function checkFragment(file, hash) {
  if (!ids.has(file)) {
    const source = fs.readFileSync(file, 'utf8');
    ids.set(file, new Set([...source.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));
  }
  return ids.get(file).has(decodeURIComponent(hash.slice(1)));
}

function checkConversion(params) {
  const localeCode = params.get('locale');
  const mode = params.get('mode') ?? 'currency';
  const amount = params.get('value') ?? '12345.67';
  if (!SUPPORTED_LOCALES.includes(localeCode) || !['words', 'currency', 'ordinal'].includes(mode)) {
    throw new Error('Unknown locale or mode');
  }
  const settings = {};
  for (const [key, value] of params) {
    if (['locale', 'mode', 'value', 'compare', 'language'].includes(key)) {
      continue;
    }
    settings[key] =
      key === 'currencyOptions' ? JSON.parse(value) : value === 'true' ? true : value === 'false' ? false : value;
  }
  for (const code of [localeCode, params.get('compare')].filter(Boolean)) {
    const converter = new ToWords({ localeCode: code });
    if (mode === 'ordinal') {
      converter.toOrdinal(amount, settings);
    } else {
      converter.convert(amount, { ...settings, currency: mode === 'currency' });
    }
  }
}

if (!indexHtml.includes(SUPPORTED_LOCALES.length + ' locales')) {
  fail('Homepage locale count is stale');
}
function checkReference(reference, htmlPath, source) {
  const targetPath = resolveOutputReference(reference, htmlPath);
  const target = reference.startsWith('#') ? htmlPath : targetPath;
  const url = new URL(reference.replaceAll('&amp;', '&'), 'https://docs.invalid/');
  if (target && fs.existsSync(target) && url.hash && target.endsWith('.html') && !checkFragment(target, url.hash)) {
    fail(source + ' has a missing anchor ' + reference);
  }
  if (targetPath === path.join(outputDirectory, 'playground.html') && url.search && !conversions.has(url.search)) {
    conversions.add(url.search);
    try {
      checkConversion(url.searchParams);
    } catch (error) {
      fail('Invalid playground URL ' + url.search + ' ' + error.message);
    }
  }
  if (targetPath && !fs.existsSync(targetPath)) {
    fail(`${source} references missing output ${path.relative(outputDirectory, targetPath)}`);
  }
}

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    checkReference(match[1], htmlPath, path.relative(outputDirectory, htmlPath));
  }
}

// Validate README links against the freshly built site, including unreleased assets.
const readme = fs.readFileSync(path.join(repositoryRoot, 'README.md'), 'utf8');
const { homepage } = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'package.json'), 'utf8'));
for (const [, href] of readme.matchAll(/\]\(([^)]+)\)/g)) {
  if (href.startsWith('#')) {
    const headings = [...readme.matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) =>
      title
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .replaceAll(' ', '-'),
    );
    if (!headings.includes(href.slice(1))) {
      fail('README.md has a missing anchor ' + href);
    }
  } else if (href.startsWith('docs/public/')) {
    if (!fs.existsSync(path.join(repositoryRoot, href))) {
      fail('README.md references missing file ' + href);
    }
    checkReference(basePath + href.slice('docs/public/'.length), indexPath, 'README.md');
  } else if (href.startsWith(homepage)) {
    checkReference(basePath + href.slice(homepage.length), indexPath, 'README.md');
  }
}
if (failures.length > 0) {
  console.error(`Docs build verification failed with ${failures.length} issue(s):`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Verified ${htmlFiles.length} VitePress pages, ${conversions.size} playground examples, local links and anchors, and the interactive demo SSR output.`,
);
