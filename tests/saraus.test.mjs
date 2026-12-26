import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import { sarauAlbums, sarauLimit } from '../src/lib/saraus.js';

test('a apresentação compacta usa três álbuns por defeito e no máximo seis', () => {
  assert.equal(sarauLimit(undefined), 3);
  assert.equal(sarauLimit(2), 2);
  assert.equal(sarauLimit(100), 6);
  assert.equal(sarauLimit(0), 1);
});

test('as fichas independentes guardam novos ficheiros no ano e na pasta do sarau', () => {
  const config = yaml.load(readFileSync(new URL('../public/admin/config.yml', import.meta.url), 'utf8'));
  const collection = config.collections.find(item => item.name === 'saraus');
  assert.equal(collection.path, '{{year}}/{{slug}}/index');
  assert.equal(collection.folder, 'src/data/saraus');
  for (const name of ['cover', 'photos']) {
    const field = collection.fields.find(item => item.name === name);
    assert.equal(field.media_folder, '/public/uploads/saraus/{{dirname}}');
    assert.equal(field.public_folder, '/uploads/saraus/{{dirname}}');
  }
  assert.equal(collection.fields.find(item => item.name === 'photos').multiple, true);
  const page = config.collections.find(item => item.name === 'paginas').files.find(item => item.name === 'ginastica');
  const section = page.fields.find(item => item.name === 'sections').types.find(item => item.name === 'saraus');
  assert.equal(section.fields.some(item => item.name === 'albums'), false);
  assert.equal(section.fields.find(item => item.name === 'album_limit').default, 3);
});

const one = '/uploads/saraus/foto-1.jpg';
const two = '/uploads/saraus/foto-2.jpg';
const ten = '/uploads/saraus/foto-10.jpg';
const album = { title: 'Sarau', date: '2024-02-29', photos: [ten, one, two] };

test('álbuns mais recentes primeiro e, na mesma data, por título', () => {
  const sorted = sarauAlbums([
    album,
    { ...album, date: '2026-06-07', title: 'Sessão 10' },
    { ...album, date: '2025-12-31', title: 'Fim de ano' },
    { ...album, date: '2026-06-07', title: 'Sessão 2' },
  ]);
  assert.deepEqual(sorted.map(item => item.title), ['Sessão 2', 'Sessão 10', 'Fim de ano', 'Sarau']);
  assert.deepEqual(sorted.map(item => item.year), ['2026', '2026', '2025', '2024']);
  assert.equal(sorted.at(-1).day, '29 de fevereiro');
});

test('exclui álbuns ocultos, incompletos, sem fotos utilizáveis ou com data inválida', () => {
  assert.deepEqual(sarauAlbums(undefined), []);
  assert.deepEqual(sarauAlbums([
    null, {}, { ...album, visible: false }, { ...album, title: ' ' },
    { ...album, photos: [] }, { ...album, photos: [null, '', '//externo.pt', 'javascript:foto'] },
    { ...album, date: '2025-02-29' }, { ...album, date: '29/02/2024' },
  ]), []);
});

test('a ordem manual prevalece sobre a data e o nome; a capa não muda a ordem', () => {
  const [picked] = sarauAlbums(
    [{ ...album, order: 'manual', cover: two, photos: [ten, one, ten, two] }],
    { [two]: '2024-02-29T10:00:00' },
  );
  assert.deepEqual(picked.photos, [ten, one, two]);
  assert.equal(picked.cover, two);
  assert.equal(picked.count, '3 fotografias');
});

test('ordem automática usa data EXIF, desempata por nome e coloca as fotos sem data no fim', () => {
  const early = '/uploads/saraus/foto-20.jpg';
  const other = '/uploads/outro/foto-12.jpg';
  const [sorted] = sarauAlbums([{ ...album, photos: [other, ten, one, early, two] }], {
    [ten]: '2024-02-29T12:06:00', [two]: '2024-02-29T12:06:00', [early]: '2024-02-29T12:05:59',
  });
  assert.deepEqual(sorted.photos, [early, two, ten, one, other]);
  assert.equal(sorted.cover, early);
});

test('sem EXIF, a ordem natural e a capa de recurso não alteram os dados originais', () => {
  const source = [{ ...album, cover: 'javascript:foto' }, { ...album, date: '2026-01-01', photos: [ten] }];
  const original = structuredClone(source);
  const [recent, older] = sarauAlbums(source);
  assert.deepEqual(source, original);
  assert.equal(recent.count, '1 fotografia');
  assert.deepEqual(older.photos, [one, two, ten]);
  assert.equal(older.cover, one);
});

test('apenas a pré-visualização aceita fotos por guardar, ordenadas pelo nome do ficheiro', () => {
  const first = 'blob:https://example.org/z';
  const last = 'blob:https://example.org/a';
  const names = new Map([[first, 'foto-2.jpg'], [last, 'foto-10.jpg']]);
  const draft = [{ ...album, photos: [last, first, 'blob:https://example.org/ausente'], cover: last }];
  assert.deepEqual(sarauAlbums(draft), []);
  const [preview] = sarauAlbums(draft, {}, url => names.get(url));
  assert.deepEqual(preview.photos, [first, last]);
  assert.equal(preview.cover, last);
  assert.equal(preview.count, '2 fotografias');
});
