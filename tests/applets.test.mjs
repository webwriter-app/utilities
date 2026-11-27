import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles: [bundle] } = await build({
  stdin: {
    contents: [
      'export * from "./src/applets/calculator/units";',
      'export * from "./src/applets/notes/templates";',
      'export * from "./src/applets/dictionary/providers";',
    ].join('\n'),
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true, format: 'esm', platform: 'node', write: false,
});
const { convert, unitNames, presetOptions, resolveSections, lookup, normalizeWord } =
  await import(`data:text/javascript;base64,${Buffer.from(bundle.contents).toString('base64')}`);

test('converts metric, imperial and affine units in their own quantity', () => {
  const cases = [
    ['250', 'volume', 'mL', 'L', .25],
    ['2,5', 'length', 'cm', 'm', .025],
    ['1e-3', 'length', 'm', 'mm', 1],
    ['1', 'length', 'in', 'mm', 25.4],
    ['1', 'area', 'ha', 'm²', 10_000],
    ['1', 'mass', 'kg', 'g', 1_000],
    ['90', 'time', 'min', 'h', 1.5],
    ['212', 'temperature', '°F', '°C', 100],
    ['-40', 'temperature', '°C', '°F', -40],
    ['0', 'temperature', '°C', 'K', 273.15],
  ];
  for (const [amount, quantity, from, to, result] of cases) {
    assert(Math.abs(convert(amount, quantity, from, to) - result) < 1e-9);
  }
  assert.deepEqual(unitNames('temperature'), ['°C','K','°F']);
  assert.equal(convert('', 'length', 'm', 'mm'), undefined);
  assert.equal(convert('1', 'length', 'mL', 'mm'), undefined);
  assert.equal(convert('1,2,3', 'length', 'm', 'mm'), undefined);
});

test('all note presets have stable section ids across languages and support custom layouts', () => {
  assert.equal(presetOptions.length, 7);
  for (const { value } of presetOptions) {
    const de = resolveSections(value,'','de');
    assert.deepEqual(de.map(x => x.id), resolveSections(value,'','en').map(x => x.id));
    assert(new Set(de.map(x => x.id)).size === de.length);
  }
  const sections = [{ id: 'experiment-3', title: 'Messung', prompt: 'pH ablesen', columns: ['V [mL]','pH'] }];
  const layout = JSON.stringify({ base: 'experiment', sections });
  assert.deepEqual(resolveSections('experiment', layout, 'de'), sections);
  assert.deepEqual(resolveSections('free', layout, 'de'), resolveSections('free', '', 'de'));
  assert.deepEqual(resolveSections('experiment','{invalid json','de'), resolveSections('experiment','','de'));
});

test('offline WikDict handles both directions and ambiguity', async () => {
  const de = await lookup('wikdict', ' Bank ', 'de', 'en');
  assert(de.includes('bank') && de.includes('bench'));
  assert((await lookup('wikdict', 'acid', 'en', 'de')).includes('Säure'));
  assert.deepEqual(await lookup('wikdict','__proto__','en','de'), []);
  assert.equal(normalizeWord(' Sa\u0308ure '), 'säure');
});

test('online lookups send only the submitted word and pair to the chosen provider', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.credentials, 'omit');
    assert.equal(url.searchParams.get('q'), 'charge');
    const expected = url.hostname === 'api.mymemory.translated.net' ? 'en|fr' : 'eng|fra';
    assert.equal(url.searchParams.get('langpair'),expected);
    return Response.json({responseStatus: 200, responseData:{translatedText:'charge'}});
  });
  assert.deepEqual(await lookup('mymemory','charge','en','fr'),['charge']);
  assert.deepEqual(await lookup('apertium','charge','en','fr'),['charge']);
  assert.equal(fetch.mock.callCount(),2);
});
