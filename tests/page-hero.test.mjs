import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { heroFit, heroImage, heroOverlay } from '../src/lib/page-hero.ts';

test('o gradiente protege o texto e torna-se transparente à direita', () => {
  const component = readFileSync(new URL('../src/components/PageHero.astro', import.meta.url), 'utf8');
  assert.match(component, /var\(--hero-overlay\)\) 30%, rgba\(7, 24, 47, 0\) 100%/);
});

test('o hero aceita imagens locais e HTTPS e rejeita endereços inseguros', () => {
  assert.equal(heroImage(' /uploads/exemplo.jpg '), '/uploads/exemplo.jpg');
  assert.equal(heroImage('https://example.com/image.jpg'), 'https://example.com/image.jpg');
  assert.equal(heroImage('//example.com/image.jpg'), '');
  assert.equal(heroImage('javascript:alert(1)'), '');
  assert.equal(heroImage(), '');
});

test('o enquadramento mantém o preenchimento por defeito', () => {
  assert.equal(heroFit(), 'cover');
  assert.equal(heroFit('cover'), 'cover');
  assert.equal(heroFit('contain'), 'contain');
  assert.equal(heroFit('valor desconhecido'), 'cover');
});

test('o escurecimento tem valor predefinido e respeita os limites', () => {
  assert.equal(heroOverlay(), 0.75);
  assert.equal(heroOverlay(0), 0);
  assert.equal(heroOverlay(75), 0.75);
  assert.equal(heroOverlay(100), 1);
  assert.equal(heroOverlay(-1), 0);
  assert.equal(heroOverlay(101), 1);
});
