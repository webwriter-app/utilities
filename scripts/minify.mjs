import { readFile, writeFile } from 'node:fs/promises';
import { transform } from 'esbuild';

const manifest = new URL('../package.json', import.meta.url);
const { exports } = JSON.parse(await readFile(manifest, 'utf8'));
const widgets = Object.entries(exports).filter(([key, entry]) =>
  key.startsWith('./widgets/') && entry?.source
);

for (const [, entry] of widgets) {
  const path = new URL(entry.default.replace(/\.\*$/, '.js'), manifest);
  const source = await readFile(path, 'utf8');
  const { code } = await transform(source, { minify: true, target: 'es2022', legalComments: 'inline' });
  await writeFile(path, code);
}
