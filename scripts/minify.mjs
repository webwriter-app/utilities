import { readFile, writeFile } from 'node:fs/promises';
import { transform } from 'esbuild';

const path = new URL('../dist/widgets/webwriter-companion-calculator.js', import.meta.url);
const source = await readFile(path, 'utf8');
const { code } = await transform(source, { minify: true, target: 'es2022', legalComments: 'inline' });
await writeFile(path, code);
