import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/admin/preview.js', import.meta.url), 'utf8');
const start = source.indexOf('function updatePageHero(');
const end = source.indexOf('\nfunction registerEditorialPagePreview(', start);
assert.ok(start >= 0 && end > start);
const update = runInNewContext(`(${source.slice(start, end)})`, { previewImage: value => value || '' });

function simular(values) {
  const attributes = () => ({ attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; } });
  const img = attributes();
  const source = attributes();
  const picture = { hidden: true, querySelector(selector) { return selector === 'img' ? img : source; } };
  const hero = { dataset: {}, style: { props: {}, setProperty(k, v) { this.props[k] = v; } }, querySelector() { return picture; } };
  update({ querySelector() { return hero; } }, { get(key) { return values[key]; } }, () => {});
  return { img, source, picture, hero };
}

test('pré-visualização mantém fundo azul sem imagens de hero, incluindo notícias com imagem principal', () => {
  const { picture, hero } = simular({ image: '/uploads/noticia.jpg' });
  assert.equal(picture.hidden, true);
  assert.equal(hero.dataset.heroImage, 'false');
  assert.equal(hero.style.props['--hero-overlay'], '0.75');
  assert.equal(hero.style.props['--hero-fit-desktop'], 'cover');
  assert.equal(hero.style.props['--hero-fit-mobile'], 'cover');
});

test('pré-visualização aplica o enquadramento independentemente em cada dispositivo', () => {
  const { hero } = simular({ hero_image: '/desktop.jpg', hero_fit_desktop: 'contain', hero_fit_mobile: 'cover' });
  assert.equal(hero.style.props['--hero-fit-desktop'], 'contain');
  assert.equal(hero.style.props['--hero-fit-mobile'], 'cover');
  const fallback = simular({ hero_fit_desktop: 'inválido', hero_fit_mobile: 'contain' });
  assert.equal(fallback.hero.style.props['--hero-fit-desktop'], 'cover');
  assert.equal(fallback.hero.style.props['--hero-fit-mobile'], 'contain');
});

test('pré-visualização usa imagem móvel quando existe e a do computador como alternativa', () => {
  const selected = simular({ hero_image: '/desktop.jpg', hero_image_mobile: '/mobile.jpg', hero_overlay: 0 });
  assert.equal(selected.img.attrs.src, '/desktop.jpg');
  assert.equal(selected.source.attrs.srcset, '/mobile.jpg');
  assert.equal(selected.hero.style.props['--hero-overlay'], '0');
  const fallback = simular({ hero_image: '/desktop.jpg', hero_overlay: 100 });
  assert.equal(fallback.source.attrs.srcset, '/desktop.jpg');
  assert.equal(fallback.hero.style.props['--hero-overlay'], '1');
});
