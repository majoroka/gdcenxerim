import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { resolveHeroColors } from '../src/lib/home-sections.ts';

const source = readFileSync(new URL('../public/admin/preview.js', import.meta.url), 'utf8');
const start = source.indexOf('function resolveHeroColors(');
const end = source.indexOf('function updateIdentity(', start);
const preview = runInNewContext(source.slice(start, end) + '\n;({ resolveHeroColors, updateSlide })');

test('mantém o dourado original para valores vazios ou inválidos', () => {
  for (const value of [undefined, null, '', 'red', '#123', '#12345678', '#ffffff; color:red']) {
    assert.deepEqual(resolveHeroColors(value), { accent: '#eebf62', ink: '#17263a' });
  }
});

test('ajusta o contraste do texto e corresponde à pré-visualização', () => {
  for (const [value, accent, ink] of [
    ['#1242A0', '#1242a0', '#ffffff'],
    ['#FFFFFF', '#ffffff', '#000000'],
    ['#000000', '#000000', '#ffffff'],
    ['#777777', '#777777', '#000000'],
    ['#eebf62', '#eebf62', '#17263a'],
  ]) {
    assert.deepEqual(resolveHeroColors(value), { accent, ink });
    assert.deepEqual({ ...preview.resolveHeroColors(value) }, { accent, ink });
  }
});

test('a pré-visualização atualiza e repõe as cores no mesmo hero', () => {
  const props = {};
  const slide = {
    style: { setProperty(key, value) { props[key] = value; }, removeProperty(key) { delete props[key]; } },
    setAttribute() {},
    querySelector() { return { parentElement: {} }; },
  };
  for (const value of ['#1242A0', '#ffffff', undefined]) {
    preview.updateSlide(slide, { get: key => key === 'button_color' ? value : undefined }, '', '');
    assert.equal(props['--hero-accent'], resolveHeroColors(value).accent);
    assert.equal(props['--hero-button-ink'], resolveHeroColors(value).ink);
  }
});
