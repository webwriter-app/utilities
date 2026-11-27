import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles: [bundle] } = await build({
  stdin: {
    contents: 'export * from "./src/applets/calculator/calculator"; export * from "./src/applets/calculator/calculator-input";',
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true, format: 'esm', platform: 'node', write: false,
});
const { evaluate, formatResult, enter, emptyCalculation } = await import(`data:text/javascript;base64,${Buffer.from(bundle.contents).toString('base64')}`);
const press = (keys, start = emptyCalculation, unit = 'deg') => keys.reduce((state, key) => enter(state, key, unit), start);

test('arithmetic, grouping, signs and right-associative powers', () => {
  for (const [expression, result] of [['2+3*4',14], ['(2+3)*4',20], ['2^3^2',512], ['-3^2',-9], ['(-3)^2',9], ['2^-3',0.125], ['2--3',5]]) {
    assert.equal(evaluate(expression), result, expression);
  }
  assert.equal(formatResult(evaluate('0.1+0.2')), '0.3');
});

test('display rounds long results and uses scientific notation for extreme magnitudes', () => {
  for (const [value, display] of [
    [1 / 3, '0.3333333333'], [-1234.567890123, '-1234.56789'],
    [0.0001234567890123, '0.000123456789'], [9999999999, '9999999999'],
    [9999999999.9, '1e+10'], [123456789012, '1.23456789e+11'],
    [-0.00001234567890123, '-1.23456789e-5'], [Number.MAX_VALUE, '1.79769313e+308'],
    [0, '0'],
  ]) {
    assert.equal(formatResult(value), display);
  }
});

test('percentage, constants, functions and angle units', () => {
  assert.equal(evaluate('200*15%'), 30);
  assert.equal(evaluate('sqrt(81)+abs(-2)+inv(4)'), 11.25);
  assert.equal(formatResult(evaluate('sin(30)')), '0.5');
  assert.equal(evaluate('cos(180)'), -1);
  assert.equal(evaluate('sin(pi/2)', 'rad'), 1);
  assert.equal(evaluate('log(1000)+ln(e)+exp(0)+pow10(2)'), 105);
});

test('invalid, undefined and out-of-range operations give specific errors', () => {
  for (const [expression, code] of [['2+','syntax'], ['1/0','division'], ['inv(0)','division'], ['sqrt(-1)','domain'], ['log(0)','domain'], ['tan(90)','domain'], ['exp(1000)','range'], ['1;2','syntax'], ['1'.repeat(300),'range']]) {
    assert.throws(() => evaluate(expression), { code });
  }
});

test('keypad chains results, inserts multiplication, closes groups and edits errors', () => {
  const result = press(['2','+','3','*','4','=']);
  assert.equal(result.result, 14);
  assert.equal(press(['*','2','='], result).result, 28);
  assert.equal(press(['1','/','3','=','*','3','=']).result, 1);
  assert.equal(press(['3','='], result).result, 3);
  assert.equal(press(['2','(','3','+','4','=']).result, 14);
  assert.equal(press(['sqrt(','8','1','=']).result, 9);
  assert.equal(press(['sqrt('], {...emptyCalculation, result:81}).result, 9);
  assert.equal(press(['-','3','square']).result, 9);
  assert.equal(press(['-','3','=','^','2','=']).result, 9);
  assert.equal(press(['.','5','.','2','=']).result, 0.52);
  const failed = press(['5','/','0','=']);
  assert.equal(failed.error, 'division');
  assert.equal(press(['backspace','2','='], failed).result, 2.5);
});
