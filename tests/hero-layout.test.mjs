import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveHeroLayout } from '../src/lib/hero-layout.ts';

const old = {
  fit_desktop: 'contain', fit_mobile: 'cover',
  vertical_desktop: 'center', vertical_mobile: 'bottom',
  align_desktop: 'right', align_mobile: 'left',
  title_size_desktop: 120, title_size_mobile: 30,
  text_size_desktop: 36, text_size_mobile: 16,
};

test('mantém os valores existentes quando não há novas opções', () => {
  assert.deepEqual(resolveHeroLayout(old), old);
});
test('substitui só as opções editadas e aceita o tamanho automático', () => {
  const result = resolveHeroLayout({ ...old, hero_layout: { fit_mobile: 'contain', title_size_mobile: 'auto' } });
  assert.equal(result.fit_mobile, 'contain');
  assert.equal(result.title_size_mobile, undefined);
  assert.equal(result.title_size_desktop, 120);
});
test('herda do computador com limites de tamanho no telemóvel', () => {
  const result = resolveHeroLayout({ ...old, hero_layout: { same_mobile: true } });
  assert.equal(result.fit_mobile, 'contain');
  assert.equal(result.title_size_mobile, 72);
  assert.equal(result.text_size_mobile, 30);
});
test('ao desativar a herança, recupera as opções independentes', () => {
  const result = resolveHeroLayout({ ...old, hero_layout: { same_mobile: false, fit_mobile: 'contain' } });
  assert.equal(result.fit_mobile, 'contain');
  assert.equal(result.title_size_mobile, 30);
  assert.equal(result.vertical_mobile, 'bottom');
});
test('sem opções mantém os valores predefinidos e tamanho automático', () => {
  const result = resolveHeroLayout({});
  assert.equal(result.fit_desktop, 'cover');
  assert.equal(result.fit_mobile, 'cover');
  assert.equal(result.vertical_mobile, 'top');
  assert.equal(result.title_size_mobile, undefined);
});
