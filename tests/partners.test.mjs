import assert from 'node:assert/strict';
import test from 'node:test';
import { comparePartners, partnerImageAlt, partnerIsVisible, partnerShowsName } from '../src/lib/partners.ts';

test('mantém o nome dos patrocinadores existentes visível por defeito', () => {
  const partner = { title: 'Câmara Municipal', logo: '/logo.png', active: true };
  assert.equal(partnerIsVisible(partner), true);
  assert.equal(partnerShowsName(partner), true);
  assert.equal(partnerImageAlt(partner), '');
});

test('permite ocultar o nome visualmente, mantendo-o acessível', () => {
  const partner = { title: 'Câmara Municipal', logo: '/logo.png', active: true, show_name: false };
  assert.equal(partnerIsVisible(partner), true);
  assert.equal(partnerShowsName(partner), false);
  assert.equal(partnerImageAlt(partner), 'Câmara Municipal');
});

test('admite logótipo sem nome e não mostra fichas sem conteúdo visível', () => {
  assert.equal(partnerIsVisible({ logo: '/logo.png' }), true);
  assert.equal(partnerImageAlt({ logo: '/logo.png' }), 'Logótipo de patrocinador');
  assert.equal(partnerIsVisible({ title: 'Teste', show_name: false }), false);
  assert.equal(partnerIsVisible({ title: '  ', logo: ' ' }), false);
  assert.equal(partnerIsVisible({ title: 'Teste', active: false }), false);
});

test('ordena fichas sem nome usando um identificador estável', () => {
  const entries = [{ id: 'b', data: {} }, { id: 'a', data: {} }, { id: 'z', data: { order: 1 } }];
  assert.deepEqual(entries.sort(comparePartners).map(entry => entry.id), ['z', 'a', 'b']);
});
