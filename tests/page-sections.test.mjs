import test from 'node:test';
import assert from 'node:assert/strict';
import { pageBackground, pageParagraphs, pageSectionTypes, visiblePageSections } from '../src/lib/page-sections.ts';

test('Todos os tipos de secção são admitidos e os dados de cada um são mantidos', () => {
  const sections = pageSectionTypes.map(type => ({type, visible:true, title:'Exemplo', text:'Texto', background:'navy'}));
  assert.deepEqual(visiblePageSections(sections), sections);
});
test('Secções do Clube seguem a ordem escolhida e excluem apenas as ocultas ou inválidas', () => {
  const sections = [
    {type:'texto_colunas', title:'Instalações'},
    {type:'hero', visible:false, hero_title:'Hero'},
    {type:'texto_colunas', title:'História'},
    {type:'texto_imagem', title:'Nova secção'},
    {type:'inválido'},
    null
  ];
  assert.deepEqual(visiblePageSections(sections).map(section => section.title), ['Instalações', 'História', 'Nova secção']);
  assert.deepEqual(visiblePageSections(undefined), []);
});
test('Parágrafos e fundo têm valores previsíveis', () => {
  assert.deepEqual(pageParagraphs('  Primeiro\n\n Segundo \n '), ['Primeiro', 'Segundo']);
  assert.equal(pageBackground('navy'), 'navy');
  assert.equal(pageBackground('inválido','soft'), 'soft');
});
