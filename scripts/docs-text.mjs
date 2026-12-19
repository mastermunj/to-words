// Publish plain Markdown alongside the corresponding HTML for text clients.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { toCurrency, toOrdinal, toWords } from '../dist/esm/ToWords.js';
const base = 'https://mastermunj.github.io/to-words/';
const out = 'docs/.vitepress/dist';
const files = [
  'index.md',
  'playground.md',
  ...['guide', 'tools', 'regions', 'use-cases', 'compare', 'locales'].flatMap((dir) =>
    readdirSync('docs/' + dir)
      .filter((f) => f.endsWith('.md'))
      .sort()
      .map((f) => dir + '/' + f),
  ),
];
const pages = [];
for (const file of files) {
  if (!existsSync(join(out, file.replace(/\.md$/, '.html')))) {
    throw new Error('Missing rendered page ' + file);
  }
  const source = readFileSync('docs/' + file, 'utf8');
  const title = source.match(/^# (.+)$/m)?.[1] ?? source.match(/^title: (.+)$/m)?.[1] ?? file;
  // Protect fenced examples from the Vue and VitePress markup cleanup below.
  const fences = [];
  let md = source
    .replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, (block) => {
      fences.push(block);
      return '<!-- example-' + (fences.length - 1) + ' -->';
    })
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<script setup[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/^<QuickConvert (.+)\/>$/gm, (_, attrs) => {
      const attr = (key) => attrs.match(new RegExp(key + '="([^"]+)"'))?.[1];
      const localeCode = attr('locale');
      const input = attr('initial');
      const fn = { currency: toCurrency, words: toWords, ordinal: toOrdinal }[attr('mode')];
      const settings =
        attr(':settings')
          ?.replaceAll('&quot;', '"')
          .replace(/(\w+):/g, '"$1":') ?? '{}';
      const options = { localeCode, ...JSON.parse(settings) };
      return `\n\n\x60\x60\x60js\nimport { ${fn.name} } from 'to-words';\n${fn.name}('${input}', ${JSON.stringify(options)}); // ${JSON.stringify(fn(input, options))}\n\x60\x60\x60`;
    })
    .replace(/^<(?:ImportBuilder|OptionExample|InvoiceExample)\b.*\/>$/gm, '')
    .replace(/^:::.*$/gm, '')
    .replace(/\]\(\/(?!\/)/g, '](' + base)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .replace(/<!-- example-(\d+) -->/g, (_, index) => fences[Number(index)]);
  if (!md.startsWith('# ')) {
    const description = source.match(/^description: (.+)$/m)?.[1] ?? '';
    md =
      '# ' +
      title +
      '\n\n' +
      description +
      '\n\n[Open the interactive page](' +
      base +
      file.replace(/(index)?\.md$/, '') +
      ')';
  }
  for (const fence of fences) {
    if (!md.includes(fence)) {
      throw new Error('Code example missing from Markdown export: ' + file);
    }
  }
  writeFileSync(join(out, file), md + '\n');
  pages.push({ md, title, url: base + file });
}
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const header =
  '# to-words ' + version + '\n\n> Convert numbers to words, currencies and ordinals in JavaScript and TypeScript.\n\n';
writeFileSync(
  join(out, 'llms.txt'),
  header +
    '[Combined documentation](' +
    base +
    'llms-full.txt)\n\n## Pages\n\n' +
    pages.map((p) => '- [' + p.title + '](' + p.url + ')').join('\n') +
    '\n',
);
writeFileSync(join(out, 'llms-full.txt'), header + pages.map((p) => p.md).join('\n\n---\n\n') + '\n');
console.log('Published ' + pages.length + ' Markdown pages and both text indexes.');
