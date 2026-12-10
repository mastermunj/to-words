#!/usr/bin/env node --experimental-strip-types
/// <reference types="node" />

/**
 * UMD Bundle Build Script (using Rolldown)
 *
 * Generates browser-ready bundles:
 * 1. Full package with all locales
 * 2. Individual locale bundles
 */

import { build, type BuildOptions, type OutputChunk, type RolldownOutput } from 'rolldown';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as zlib from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_DIR = path.join(__dirname, '../src');
const LOCALES_DIR = path.join(SRC_DIR, 'locales');

function getOutDir(): string {
  const outDirArgIndex = process.argv.findIndex((arg) => arg === '--out-dir');
  const outDirArg = outDirArgIndex >= 0 ? process.argv[outDirArgIndex + 1] : null;
  const outDir = outDirArg ?? 'dist/umd';

  return path.isAbsolute(outDir) ? outDir : path.join(__dirname, '..', outDir);
}

function getLocaleCodes(): string[] {
  return fs
    .readdirSync(LOCALES_DIR)
    .filter((fileName: string) => fileName.endsWith('.ts') && fileName !== 'index.ts')
    .map((fileName: string) => fileName.replace('.ts', ''));
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return bytes + ' B';
  }
  return (bytes / 1024).toFixed(2) + ' KB';
}

type BuildRequest = {
  input: string;
  outfile: string;
  minify: boolean;
  resultName: string | null;
};

const SIZE_BUDGETS = Object.freeze({
  // v7 strict ranges add roughly 0.4 KiB gzip to expose structured errors and
  // per-form limits in both full and standalone browser builds. Adding lo-LA
  // (Lao) pushed the full bundle just past the previous 70.5 KiB ceiling.
  // The opt-in accuracy capabilities (plural rules, gender agreement, word
  // joining, CJK forms, ordinal composition, currency connectors) add about
  // 2 KiB gzip to every bundle, and the Slavic/Baltic adoption (fused ordinals,
  // multiplier words, plural data) about 0.5 KiB more. Accepted for now; reducing
  // it is tracked separately (e.g. loading a capability only where it is enabled).
  // The output style options (casing, hyphenate) and remainder-first ordinals add about
  // 0.45 KiB gzip to every locale bundle.
  // Leave headroom for new locales and shared engine changes.
  fullGzipped: 100 * 1024,
  averageLocaleGzipped: 11 * 1024,
  largestLocaleGzipped: 12 * 1024,
});

function getSizeBudgetOverruns(
  fullPackage: { name: string; gzipped: number },
  averageLocaleGzipped: number,
  largestLocale: { name: string; gzipped: number },
): string[] {
  const overruns: string[] = [];

  if (fullPackage.gzipped > SIZE_BUDGETS.fullGzipped) {
    overruns.push(
      `${fullPackage.name} is ${formatBytes(fullPackage.gzipped)} gzip (budget ${formatBytes(SIZE_BUDGETS.fullGzipped)})`,
    );
  }
  if (averageLocaleGzipped > SIZE_BUDGETS.averageLocaleGzipped) {
    overruns.push(
      `average locale is ${formatBytes(averageLocaleGzipped)} gzip (budget ${formatBytes(SIZE_BUDGETS.averageLocaleGzipped)})`,
    );
  }
  if (largestLocale.gzipped > SIZE_BUDGETS.largestLocaleGzipped) {
    overruns.push(
      `${largestLocale.name} is ${formatBytes(largestLocale.gzipped)} gzip (budget ${formatBytes(SIZE_BUDGETS.largestLocaleGzipped)})`,
    );
  }

  return overruns;
}

function toBrowserGlobal(code: string): string {
  const exportMatch = code.match(/export\s*\{([^}]+)\}\s*;?\s*$/);
  if (!exportMatch) {
    throw new Error('Unable to find ToWords export in Rolldown output');
  }

  const exports = exportMatch[1];
  const directExport = exports
    .split(',')
    .map((name) => name.trim())
    .find((name) => name === 'ToWords');
  const aliasedExport = exports.match(/(\w+)\s+as\s+ToWords/);
  const varName = directExport ?? aliasedExport?.[1];

  if (!varName) {
    throw new Error('Unable to find ToWords symbol in Rolldown output');
  }

  const executableCode = code.replace(/export\s*\{[^}]+\}\s*;?\s*$/, `return ${varName};`);

  return `"use strict";var ToWords=(()=>{${executableCode}})();`;
}

async function buildBundle(output: RolldownOutput, outfile: string): Promise<{ raw: number; gzipped: number }> {
  const entryChunk = output.output.find((item): item is OutputChunk => item.type === 'chunk' && item.isEntry);
  if (!entryChunk) {
    throw new Error(`Unable to find entry chunk for ${outfile}`);
  }

  const wrapped = toBrowserGlobal(entryChunk.code);

  fs.writeFileSync(outfile, wrapped);

  const content = Buffer.from(wrapped);
  const gzipped = zlib.gzipSync(content);

  return { raw: content.length, gzipped: gzipped.length };
}

const verbose = process.argv.includes('--verbose') || process.argv.includes('-v');
const strictSize = process.argv.includes('--strict-size');

async function main(): Promise<void> {
  const distDir = getOutDir();
  const displayDir = path.relative(path.join(__dirname, '..'), distDir) || 'dist/umd';

  if (verbose) {
    console.log('\n🔨 Building UMD bundles (Rolldown)...\n');
  }

  // Ensure dist directory exists
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  const locales = getLocaleCodes();
  const results: { name: string; raw: number; gzipped: number }[] = [];
  const buildRequests: BuildRequest[] = [
    {
      input: path.join(SRC_DIR, 'ToWords.ts'),
      outfile: path.join(distDir, 'to-words.js'),
      minify: false,
      resultName: null,
    },
    {
      input: path.join(SRC_DIR, 'ToWords.ts'),
      outfile: path.join(distDir, 'to-words.min.js'),
      minify: true,
      resultName: 'to-words.min.js (full)',
    },
    ...locales.map((locale) => ({
      input: path.join(LOCALES_DIR, `${locale}.ts`),
      outfile: path.join(distDir, `${locale}.min.js`),
      minify: true,
      resultName: `${locale}.min.js`,
    })),
  ];

  if (verbose) {
    console.log(`Building ${buildRequests.length} bundles in one Rolldown build call...`);
  }

  const buildOptions: BuildOptions[] = buildRequests.map((request) => ({
    input: request.input,
    platform: 'browser',
    logLevel: 'silent',
    write: false,
    output: {
      format: 'es',
      codeSplitting: false,
      minify: request.minify,
    },
  }));
  const buildOutputs = await build(buildOptions);

  for (const [index, request] of buildRequests.entries()) {
    const result = await buildBundle(buildOutputs[index], request.outfile);
    if (request.resultName) {
      results.push({ name: request.resultName, ...result });
    }
  }

  if (verbose) {
    console.log('\n');
  }

  // Sort results by size
  const fullPkg = results[0];
  const localeResults = results.slice(1).sort((a, b) => a.gzipped - b.gzipped);
  const largest = localeResults[localeResults.length - 1];
  const avgGzipped = localeResults.reduce((a, b) => a + b.gzipped, 0) / localeResults.length;
  const budgetOverruns = getSizeBudgetOverruns(fullPkg, avgGzipped, largest);

  if (verbose) {
    // Display results
    console.log('┌────────────────────────────────────┬────────────┬────────────┐');
    console.log('│ Bundle                             │ Raw Size   │ Gzipped    │');
    console.log('├────────────────────────────────────┼────────────┼────────────┤');
    console.log(
      `│ ${fullPkg.name.padEnd(34)} │ ${formatBytes(fullPkg.raw).padStart(10)} │ ${formatBytes(fullPkg.gzipped).padStart(10)} │`,
    );
    console.log('├────────────────────────────────────┼────────────┼────────────┤');

    const smallest = localeResults[0];

    console.log(
      `│ ${'Smallest locale: ' + smallest.name.replace('.min.js', '').padEnd(17)} │ ${formatBytes(smallest.raw).padStart(10)} │ ${formatBytes(smallest.gzipped).padStart(10)} │`,
    );
    console.log(
      `│ ${'Largest locale: ' + largest.name.replace('.min.js', '').padEnd(18)} │ ${formatBytes(largest.raw).padStart(10)} │ ${formatBytes(largest.gzipped).padStart(10)} │`,
    );
    console.log(`│ ${'Average locale'.padEnd(34)} │ ${'—'.padStart(10)} │ ${formatBytes(avgGzipped).padStart(10)} │`);
    console.log('└────────────────────────────────────┴────────────┴────────────┘');

    console.log(`\n✅ Built ${results.length} UMD bundles to ${displayDir}/`);
    if (budgetOverruns.length === 0) {
      console.log('✅ Bundle size budgets passed');
    }

    console.log('\n📝 Usage:');
    console.log('   <!-- Full package (all locales) -->');
    console.log('   <script src="https://cdn.jsdelivr.net/npm/to-words/dist/umd/to-words.min.js"></script>');
    console.log('   <script>');
    console.log("     const tw = new ToWords({ localeCode: 'en-IN' });");
    console.log('     console.log(tw.convert(1234));');
    console.log('   </script>');
    console.log('');
    console.log('   <!-- Single locale (smaller bundle) -->');
    console.log('   <script src="https://cdn.jsdelivr.net/npm/to-words/dist/umd/en-IN.min.js"></script>');
    console.log('   <script>');
    console.log('     const tw = new ToWords();');
    console.log('     console.log(tw.convert(1234));');
    console.log('   </script>');
    console.log('');
  }

  if (budgetOverruns.length > 0) {
    const message = `Bundle size budget exceeded:\n- ${budgetOverruns.join('\n- ')}`;
    if (strictSize) {
      throw new Error(message);
    }
    console.warn(`Warning: ${message}`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
