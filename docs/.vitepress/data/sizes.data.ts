import { brotliCompressSync, gzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { build } from 'rolldown';

type Measurement = { entry: string; bytes: number; gzip: number; brotli: number };
export declare const data: Measurement[];

export default {
  watch: ['../../../src/**/*.ts'],
  async load() {
    return Promise.all(
      ['ToWords', 'locales/en-US', 'locales/en-IN', 'locales/hi-IN', 'locale-manifest'].map(async (file) => {
        const bundle = await build({
          input: resolve('src', file + '.ts'),
          write: false,
          output: { format: 'esm', minify: true },
        });
        const chunk = bundle.output[0];
        if (chunk.type !== 'chunk' || bundle.output.length !== 1) {
          throw new Error('Expected one module for ' + file);
        }
        const bytes = Buffer.from(chunk.code);
        const entry =
          file === 'ToWords'
            ? 'to-words'
            : file === 'locale-manifest'
              ? 'to-words/manifest'
              : 'to-words/' + file.split('/')[1];
        return { entry, bytes: bytes.length, gzip: gzipSync(bytes).length, brotli: brotliCompressSync(bytes).length };
      }),
    );
  },
};
