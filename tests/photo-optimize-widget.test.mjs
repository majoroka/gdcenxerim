import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import yaml from 'js-yaml';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('os perfis fotográficos abrangem as fichas e mantêm os logótipos originais', () => {
  const config = yaml.load(read('public/admin/config.yml'));
  const photos = [], nativeImages = [];
  function visit(value) {
    if (!value || typeof value !== 'object') return;
    if (value.widget === 'photo-optimized') photos.push(value);
    if (value.widget === 'image') nativeImages.push(value);
    for (const child of Object.values(value)) visit(child);
  }
  visit(config.collections);
  assert.deepEqual([...new Set(photos.map(field => field.photo_profile))].sort(),
    ['gallery', 'hero', 'hero-mobile', 'news', 'person', 'section']);
  assert.equal(photos.some(field => field.name === 'photos' && field.multiple), true);
  assert.deepEqual(nativeImages.map(field => field.label).sort(), ['Logótipo', 'Logótipo']);
  const html = read('public/admin/index.html');
  assert.ok(html.includes('/admin/photo-optimize.css'));
  assert.ok(html.indexOf('/admin/photo-optimize-widget.js') < html.indexOf('CMS.init()'));
});

function controller(value, field = {}) {
  let control, change, pickOptions;
  runInNewContext(read('public/admin/photo-optimize-widget.js'), {
    CMS: {registerWidget(name, spec) { assert.equal(name, 'photo-optimized'); control = spec; }},
    createClass: spec => spec,
  });
  const instance = {
    ...control,
    props: {
      value,
      field: new Map(Object.entries(field)),
      onChange(v) { change = v; },
      async pickFile(options) { pickOptions = options; return null; },
    },
  };
  instance.state = instance.getInitialState();
  return { instance, value: () => change, options: () => pickOptions };
}

test('mantém o formato das referências e a ordem manual sem modificar o original', () => {
  const original = ['/uploads/foto-a.jpg', '/uploads/foto-b.jpg'];
  const { instance, value } = controller(original.slice(), {multiple: true});
  instance.move(1, 0);
  assert.deepEqual(Array.from(value()), [original[1], original[0]]);
  const single = controller(original[0], {required: false});
  single.instance.commit([original[1]]);
  assert.equal(single.value(), original[1]);
  single.instance.commit([]);
  assert.equal(single.value(), '');
});

test('mantém a seleção múltipla, a opção de URL anterior e a validação do processamento', async () => {
  const gallery = controller([], {multiple: true, choose_url: false});
  await gallery.instance.pick();
  assert.equal(gallery.options().multiple, true);
  assert.equal(gallery.options().allowURL, false);
  const hero = controller('/uploads/hero.jpg');
  await hero.instance.pick();
  assert.equal(hero.options().allowURL, true);
  hero.instance.processing = true;
  assert.ok(hero.instance.isValid('/uploads/hero.jpg').error);
  hero.instance.processing = false;
  assert.equal(hero.instance.isValid('/uploads/hero.jpg'), true);
  assert.ok(hero.instance.isValid('').error);
});
