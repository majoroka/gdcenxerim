import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/admin/preview.js', import.meta.url), 'utf8');
const start = source.indexOf('function updateSize(');
const end = source.indexOf('\nconst PreviewFrame', start);
const { updateIdentity, updateMenu } = runInNewContext(
  source.slice(start, end) + '\n;({ updateIdentity, updateMenu })',
);
const data = values => ({ get: key => values[key] });

function node() {
  const classes = new Set();
  return {
    hidden: false, textContent: '', attrs: {}, children: [], style: {
      props: {}, setProperty(key, value) { this.props[key] = value; }, removeProperty(key) { delete this.props[key]; },
    },
    classList: {
      add(key) { classes.add(key); },
      contains(key) { return classes.has(key); },
      toggle(key, active) { if (active) classes.add(key); else classes.delete(key); },
    },
    setAttribute(key, value) { this.attrs[key] = value; },
    getAttribute(key) { return this.attrs[key]; },
    replaceChildren(...children) { this.children = children; },
  };
}

function fixture() {
  const elements = Object.fromEntries([
    '.brand', '.club-logo', '.brand-mark', '.brand-text', '.club-name',
    '.club-tagline', '.club-subtitle', '.main-nav', '.nav-toggle',
  ].map(key => [key, node()]));
  elements['.brand-text'].children = ['.club-name', '.club-tagline', '.club-subtitle'].map(key => elements[key]);
  return { elements, header: { dataset: {}, ownerDocument: { createElement: node }, querySelector: key => elements[key] } };
}

test('itens antigos continuam visíveis e os ocultos não aparecem nas duas vistas', () => {
  const { header, elements } = fixture();
  const entries = [
    {label:'Início', href:'/'}, {label:'Notícias', href:'/noticias/', visible:false},
    {label:'Clube', href:'/o-clube', visible:true, highlight:true},
  ];
  for (const mobile of [false, true]) {
    updateMenu(header, data({items:entries.map(data)}), mobile);
    assert.deepEqual(elements['.main-nav'].children.map(link => link.textContent), ['Início', 'Clube']);
    assert.equal(elements['.main-nav'].classList.contains('open'), mobile);
    assert.equal(elements['.main-nav'].children[1].classList.contains('account-link'), true);
  }
  assert.equal(entries[1].href, '/noticias/');
  updateMenu(header, data({items:entries.map(item => data({...item, visible:false}))}), true);
  assert.equal(elements['.main-nav'].hidden, true);
  assert.equal(elements['.nav-toggle'].hidden, true);
});

test('subtítulo opcional ativa o ajuste, mantém o lema e desaparece quando vazio', () => {
  const { header, elements } = fixture();
  const identity = { title:'GDC Enxerim', tagline:'Desporto', subtitle:' Fundado em AAAA ', logo_size:90, logo_size_mobile:40 };
  updateIdentity(header, data(identity), '/logo.png');
  assert.equal(elements['.club-subtitle'].textContent, 'Fundado em AAAA');
  assert.equal(elements['.club-subtitle'].hidden, false);
  assert.equal(elements['.brand-text'].classList.contains('has-subtitle'), true);
  assert.equal(elements['.club-tagline'].textContent, 'Desporto');
  assert.equal(elements['.brand'].style.props['--club-logo-size'], '90px');
  assert.equal(elements['.brand'].style.props['--club-logo-size-mobile'], '40px');
  elements['.club-name'].style.setProperty('--identity-fit', '0.8');
  updateIdentity(header, data({...identity, subtitle:'  '}), '/logo.png');
  assert.equal(elements['.club-subtitle'].hidden, true);
  assert.equal(elements['.brand-text'].classList.contains('has-subtitle'), false);
  assert.equal(elements['.club-name'].style.props['--identity-fit'], undefined);
});

test('pré-visualização aplica tamanho e peso independentes ao subtítulo', () => {
  const { header, elements } = fixture();
  updateIdentity(header, data({
    subtitle: 'Desde 1981', subtitle_size: 18, subtitle_size_mobile: 12,
    subtitle_weight: 'Negrito', subtitle_weight_mobile: 'Médio',
  }), '/logo.png');
  const props = elements['.brand-text'].style.props;
  assert.equal(props['--subtitle-size'], '18px');
  assert.equal(props['--subtitle-size-mobile'], '12px');
  assert.equal(props['--subtitle-weight'], 700);
  assert.equal(props['--subtitle-weight-mobile'], 500);
  updateIdentity(header, data({subtitle: 'Desde 1981'}), '/logo.png');
  assert.equal(props['--subtitle-size'], undefined);
  assert.equal(props['--subtitle-size-mobile'], undefined);
  assert.equal(props['--subtitle-weight'], 400);
  assert.equal(props['--subtitle-weight-mobile'], 400);
});

test('pré-visualização permite centrar as linhas e mantém a esquerda por defeito', () => {
  const { header, elements } = fixture();
  for (const alignment of ['center', 'left', undefined]) {
    updateIdentity(header, data({subtitle: 'Desde 1981', text_alignment: alignment}), '/logo.png');
    assert.equal(elements['.brand-text'].classList.contains('identity-centered'), alignment === 'center');
    assert.equal(elements['.brand-text'].classList.contains('has-subtitle'), true);
  }
});

test('espaçamento do menu pode ser diferente nas duas vistas e aceita zero no telemóvel', () => {
  const { header, elements } = fixture();
  updateMenu(header, data({item_gap: 24, item_gap_mobile: 0}), true);
  const props = elements['.main-nav'].style.props;
  assert.equal(props['--menu-gap-desktop'], '24px');
  assert.equal(props['--menu-gap-mobile'], '0px');
  updateMenu(header, data({}), false);
  assert.equal(props['--menu-gap-desktop'], undefined);
  assert.equal(props['--menu-gap-mobile'], undefined);
});

test('ajusta apenas a linha que excede a largura disponível', () => {
  const code = readFileSync(new URL('../public/scripts/club-identity.js', import.meta.url), 'utf8');
  const fit = runInNewContext(code.slice(0, code.indexOf('\n(() =>')) + '\n;fitClubIdentity');
  const line = natural => {
    const el = node();
    el.clientWidth = 100;
    Object.defineProperty(el, 'scrollWidth', {get: () => Math.ceil(natural * Number(el.style.props['--identity-fit'] || 1))});
    return el;
  };
  const { header, elements } = fixture();
  const long = line(160);
  const short = line(60);
  elements['.brand-text'].classList.add('has-subtitle');
  elements['.brand-text'].classList.add('identity-centered');
  elements['.brand-text'].children = [long, short];
  fit(header);
  assert.ok(long.scrollWidth <= long.clientWidth);
  assert.equal(elements['.brand-text'].classList.contains('identity-centered'), true);
  assert.equal(short.style.props['--identity-fit'], undefined);
  long.clientWidth = 200;
  fit(header);
  assert.equal(long.style.props['--identity-fit'], undefined);
});
