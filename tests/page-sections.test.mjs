import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import { pageBackground, pageParagraphs, pageSectionTypes, pageTypesFor, visiblePageSections, visibleBoardMembers, boardInitials } from '../src/lib/page-sections.ts';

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

test('Os blocos especializados não aparecem noutras páginas', () => {
  const sections = [{type:'horarios'}, {type:'zona_caca'}, {type:'hero'}, {type:'lista_noticias'}];
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('ginastica')).map(section => section.type), ['horarios', 'hero']);
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('caca')).map(section => section.type), ['zona_caca', 'hero']);
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('hero-noticias')).map(section => section.type), ['hero', 'lista_noticias']);
});

test('os saraus são exclusivos da Ginástica e a secção pode mudar de posição ou ficar oculta', () => {
  const sections = [{type:'saraus', visible:false}, {type:'horarios'}, {type:'saraus'}, {type:'saraus'}, {type:'pre_inscricao'}];
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('ginastica')), [sections[1], sections[2], sections[4]]);
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('clube')), []);
});

test('Mapa, formulários e listas automáticas não são duplicados na página', () => {
  const sections = [{type:'zona_caca',visible:false},{type:'zona_caca',title:'Primeiro'},{type:'zona_caca',title:'Segundo'},{type:'hero'}];
  assert.deepEqual(visiblePageSections(sections, pageTypesFor('caca')), [sections[1],sections[3]]);
});

test('Elementos dos órgãos sociais preservam ordem e fotografias e podem ficar ocultos', () => {
  const members = [{name:'Ana Exemplo',photo:'/foto.jpg'},{name:'Bruno Exemplo',visible:false},{name:'Célia Exemplo'}, {name:''}];
  assert.deepEqual(visibleBoardMembers(members), [members[0], members[2]]);
  assert.equal(boardInitials('  Ana Maria Exemplo '),'AE');
  assert.equal(boardInitials('Célia'),'C');
  assert.ok(pageTypesFor('clube').includes('orgaos_sociais'));
  assert.ok(!pageTypesFor('ginastica').includes('orgaos_sociais'));
});

test('Todas as fichas de páginas usam os mesmos tipos de secção do respetivo componente', () => {
  const config = yaml.load(readFileSync(new URL('../public/admin/config.yml',import.meta.url),'utf8'));
  const pages = config.collections.find(collection => collection.name === 'paginas').files;
  assert.deepEqual(pages.map(page => page.name), ['clube','ginastica','caca','socios','contactos','hero-eventos','hero-noticias']);
  for (const page of pages) {
    const field = page.fields.find(field => field.name === 'sections');
    assert.deepEqual(field.types.map(type => type.name), pageTypesFor(page.name), page.name);
    const data = JSON.parse(readFileSync(new URL('../'+page.file,import.meta.url),'utf8'));
    assert.ok(Array.isArray(data.sections), page.name);
    assert.ok(data.sections.every(section => field.types.some(type => type.name === section.type)), page.name);
  }
});
