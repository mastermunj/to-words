// Keep external network checks separate from pull request builds.
import { readFileSync } from 'node:fs';

const { homepage } = JSON.parse(readFileSync('package.json', 'utf8'));
const readme = readFileSync('README.md', 'utf8');
const links = new Set();
for (const [, href] of readme.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
  // The docs build checks these pages and their fragments locally.
  if (!href.startsWith(homepage)) {
    // npmjs.com blocks automated clients. Check package existence via the registry.
    const parsed = new URL(href);
    const name = parsed.hostname === 'www.npmjs.com' && parsed.pathname.match(/^\/package\/([^/]+)$/)?.[1];
    links.add(name ? 'https://registry.npmjs.org/' + name + '/latest' : href);
  }
}

for (const url of links) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    await response.body?.cancel();
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
  } catch (error) {
    console.error(url, error.message);
    process.exitCode = 1;
  }
}
console.log('Checked ' + links.size + ' external README links and badges.');
