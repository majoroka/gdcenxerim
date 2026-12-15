import assert from 'node:assert/strict';
import test from 'node:test';
import { safeHomeLink, visibleHomeHeroes, visibleHomeSections } from '../src/lib/home-sections.ts';

test('secções mantêm a ordem escolhida e ocultas não aparecem', () => {
  const sections = [{ type: 'noticias' }, { type: 'destaques', visible: false }, { type: 'texto_imagem', visible: true }];
  assert.deepEqual(visibleHomeSections(sections).map(section => section.type), ['noticias', 'texto_imagem']);
  assert.deepEqual(visibleHomeSections(undefined), []);
  assert.deepEqual(visibleHomeSections([null, 'inválido']), []);
});

test('heros mantêm a ordem e podem ser ocultados individualmente', () => {
  const heroes = [{ title: 'Segundo' }, { title: 'Oculto', active: false }, { title: 'Primeiro', active: true }];
  assert.deepEqual(visibleHomeHeroes(heroes).map(hero => hero.title), ['Segundo', 'Primeiro']);
  assert.deepEqual(visibleHomeHeroes(undefined), []);
});

test('ligações aceitam caminhos locais ou HTTPS e rejeitam esquemas inseguros', () => {
  for (const href of ['/', '/o-clube', '/noticias/', 'https://example.com/pagina']) assert.equal(safeHomeLink(href), href);
  for (const href of [undefined, '', '//example.com', '/\\example.com', 'javascript:alert(1)', 'http://example.com', '/com espacos']) assert.equal(safeHomeLink(href), undefined);
});
