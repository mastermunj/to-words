// Run self-contained guide examples against the built ES entry points.
// Framework snippets and partial fragments are intentionally excluded.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
const guides = [
  'getting-started',
  'api-reference',
  'bigint',
  'currency',
  'fraction-style',
  'gender',
  'ordinal',
  'precision',
  'invoice-rounding',
  'number-to-text',
  'typescript',
  'performance',
  'locale-setup',
  'formatting',
  'tree-shaking',
];
const cache = resolve('docs/.vitepress/cache');
mkdirSync(cache, { recursive: true });
const directory = mkdtempSync(join(cache, 'examples-'));
const files = [];
let assertions = 0;
try {
  const pages = [
    'README.md',
    'use-cases/invoicing.md',
    ...guides.map((guide) => 'guide/' + guide + '.md'),
    ...readdirSync('docs/locales')
      .filter((name) => name.endsWith('.md'))
      .map((name) => 'locales/' + name),
  ];
  for (const page of pages) {
    const md = readFileSync(page === 'README.md' ? page : 'docs/' + page, 'utf8');
    for (const [, source] of md.matchAll(/^```(?:ts|js)\n([\s\S]*?)^```/gm)) {
      // The PDF examples rely on optional third-party renderers.
      if (/from '(?:pdfkit|jspdf)'/.test(source)) {
        continue;
      }
      if (page.startsWith('locales/') && !source.startsWith('import ')) {
        continue;
      }
      const name = page.replace('/', '-').replace('.md', '') + '-' + files.length;
      const code = source.replace(/^([\w.]+\([^;]*?\));\s*\/\/ ("[^"\n]*"|true|false)\s*$/gm, (_, call, expected) => {
        assertions++;
        return 'assert.equal(' + call + ', ' + expected + ');';
      });
      files.push(name + '.ts');
      writeFileSync(join(directory, name + '.ts'), "import assert from 'node:assert/strict';\n" + code);
    }
  }
  if (assertions < 10) {
    throw new Error('Expected conversion outputs in the examples');
  }
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const paths = {};
  for (const [key, value] of Object.entries(pkg.exports)) {
    if (value.import?.startsWith('./dist/esm/')) {
      paths[key.replace(/^\./, 'to-words')] = [
        resolve(value.import.replace('./dist/esm/', 'src/').replace(/\.js$/, '.ts')),
      ];
    }
  }
  const compilerOptions = {
    target: 'ES2022',
    module: 'ESNext',
    moduleResolution: 'bundler',
    strict: true,
    types: ['node'],
    skipLibCheck: true,
    paths,
    rootDir: resolve('.'),
    outDir: join(directory, 'out'),
  };
  writeFileSync(join(directory, 'tsconfig.json'), JSON.stringify({ compilerOptions, files }));
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), '-p', directory], { stdio: 'inherit' });
  const failures = [];
  for (const file of files) {
    const js = join(directory, 'out', relative(process.cwd(), directory), file.replace(/\.ts$/, '.js'));
    try {
      await import(pathToFileURL(js).href);
    } catch (error) {
      failures.push(file + ': ' + error.message);
    }
  }
  if (failures.length) {
    throw new Error(failures.join('\n'));
  }
  console.log(`Executed ${files.length} README and guide examples and checked ${assertions} expected outputs.`);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
