import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../public/admin/noticias-navegacao.js', import.meta.url), 'utf8');

function simular({ hash = '#/collections/paginas', disponivel = true, nomePainel = 'Coleção ⁨Notícias⁩' } = {}) {
  class Element {
    constructor() { this.attributes = new Map(); this.children = []; this.className = ''; this.textContent = ''; }
    setAttribute(name, value) { this.attributes.set(name, value); }
    getAttribute(name) { return this.attributes.get(name) ?? null; }
    removeAttribute(name) { this.attributes.delete(name); }
    hasAttribute(name) { return this.attributes.has(name); }
    append(...children) { this.children.push(...children); }
    prepend(child) { this.children.unshift(child); }
    querySelector(selector) { return this.children.find(child => `.${child.className}` === selector) ?? null; }
    closest() { return this; }
  }
  const body = new Element();
  const painel = new Element();
  const contentor = new Element();
  contentor.setAttribute('aria-label', nomePainel);
  const arvore = new Element();
  const noticias = {};
  const location = { hash, replace(value) { this.hash = value; } };
  const document = {
    body,
    documentElement: new Element(),
    createElement: () => new Element(),
    querySelector(selector) {
      if (selector === '#collection-container .main-inner-main') return disponivel ? painel : null;
      if (selector === '#collection-container') return disponivel ? contentor : null;
      if (selector.includes('data-label="Notícias"')) return arvore;
      return null;
    },
    addEventListener(name, callback) { noticias[name] = callback; },
  };
  class MutationObserver { observe() {} }
  runInNewContext(script, { document, location, Element, MutationObserver, addEventListener: (name, callback) => { noticias[name] = callback; } });
  return { body, painel, location, noticias, Element };
}

test('índice de Notícias oferece apresentação, artigos e regresso às páginas', () => {
  const { body, painel } = simular({ hash: '#/collections/noticias' });
  assert.ok(body.hasAttribute('data-noticias-inicio'));
  assert.equal(painel.querySelector('.noticias-paginas').href, '#/collections/paginas');
  assert.deepEqual(painel.querySelector('.noticias-indice').children.map(link => link.textContent), ['Apresentação da página', 'Artigos']);
  assert.equal(painel.querySelector('.noticias-indice').children[0].href, '#/collections/paginas/entries/hero-noticias');
  assert.equal(painel.querySelector('.noticias-indice').children[1].href, '#/collections/noticias?artigos=1');
});

test('lista de artigos mostra regresso e fichas voltam aos artigos', () => {
  const { body, painel, location, noticias } = simular({ hash: '#/collections/noticias?artigos=1' });
  assert.ok(body.hasAttribute('data-noticias-artigos'));
  assert.equal(painel.querySelector('.noticias-voltar').children[0].href, '#/collections/noticias');
  location.hash = '#/collections/noticias/entries/exemplo';
  noticias.hashchange();
  location.hash = '#/collections/noticias';
  noticias.hashchange();
  assert.equal(location.hash, '#/collections/noticias?artigos=1');
});

test('a apresentação regressa ao índice das notícias e não diretamente às páginas', () => {
  const { location, noticias } = simular({ hash: '#/collections/paginas/entries/hero-noticias' });
  location.hash = '#/collections/paginas';
  noticias.hashchange();
  assert.equal(location.hash, '#/collections/noticias');
});

test('apenas Todas as notícias é intercetada na lista de páginas, inclusive pelo teclado', () => {
  const { body, location, noticias, Element } = simular();
  assert.ok(body.hasAttribute('data-noticias-navegacao'));
  const row = new Element();
  let title = 'Eventos';
  row.querySelector = () => ({textContent: title});
  const event = {type:'click',target:row,preventDefault(){this.prevented=true},stopPropagation(){}};
  noticias.click(event);
  assert.equal(location.hash, '#/collections/paginas');
  title = 'Todas as notícias';
  noticias.keydown({...event,type:'keydown',key:'Tab'});
  assert.equal(location.hash, '#/collections/paginas');
  noticias.keydown({...event,type:'keydown',key:'Enter'});
  assert.equal(location.hash, '#/collections/noticias');
});

test('falha na estrutura deixa a navegação original acessível', () => {
  const { body } = simular({ hash: '#/collections/noticias', disponivel: false });
  assert.equal(body.hasAttribute('data-noticias-navegacao'), false);
  assert.equal(body.hasAttribute('data-noticias-inicio'), false);
});

test('não insere atalhos no painel anterior enquanto a coleção está a mudar', () => {
  const { body, painel } = simular({hash:'#/collections/noticias',nomePainel:'Coleção ⁨Páginas do site⁩'});
  assert.equal(painel.querySelector('.noticias-indice'), null);
  assert.equal(body.hasAttribute('data-noticias-inicio'), false);
});
