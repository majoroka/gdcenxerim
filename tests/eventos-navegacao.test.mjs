import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../public/admin/eventos-navegacao.js', import.meta.url), 'utf8');

function simular({ hash = '#/collections/paginas', disponivel = true } = {}) {
  class Element {
    constructor() { this.attributes = new Map(); this.children = []; this.className = ''; this.textContent = ''; }
    setAttribute(name, value) { this.attributes.set(name, value); }
    removeAttribute(name) { this.attributes.delete(name); }
    hasAttribute(name) { return this.attributes.has(name); }
    append(...children) { this.children.push(...children); }
    prepend(child) { this.children.unshift(child); }
    querySelector(selector) { return this.children.find(child => `.${child.className}` === selector) ?? null; }
    closest() { return this; }
  }
  const body = new Element();
  const painel = new Element();
  const arvore = new Element();
  const eventos = {};
  const location = { hash, replace(value) { this.hash = value; } };
  const document = {
    body,
    documentElement: new Element(),
    createElement: () => new Element(),
    querySelector(selector) {
      if (selector === '#collection-container .main-inner-main') return disponivel ? painel : null;
      if (selector.includes('data-label="Eventos"')) return arvore;
      return null;
    },
    addEventListener(name, callback) { eventos[name] = callback; },
  };
  class MutationObserver { observe() {} }
  runInNewContext(script, { document, location, Element, MutationObserver, addEventListener: (name, callback) => { eventos[name] = callback; } });
  return { body, painel, location, eventos };
}

test('índice de Eventos oferece apresentação, agenda e regresso às páginas', () => {
  const { body, painel } = simular({ hash: '#/collections/eventos' });
  assert.ok(body.hasAttribute('data-eventos-inicio'));
  assert.equal(painel.querySelector('.eventos-paginas').href, '#/collections/paginas');
  assert.deepEqual(painel.querySelector('.eventos-indice').children.map(link => link.textContent), ['Apresentação da página', 'Agenda']);
  assert.equal(painel.querySelector('.eventos-indice').children[0].href, '#/collections/paginas/entries/hero-eventos');
  assert.equal(painel.querySelector('.eventos-indice').children[1].href, '#/collections/eventos?agenda=1');
});

test('agenda mostra regresso e fichas voltam à agenda', () => {
  const { body, painel, location, eventos } = simular({ hash: '#/collections/eventos?agenda=1' });
  assert.ok(body.hasAttribute('data-eventos-agenda'));
  assert.equal(painel.querySelector('.eventos-voltar').children[0].href, '#/collections/eventos');
  location.hash = '#/collections/eventos/entries/exemplo';
  eventos.hashchange();
  location.hash = '#/collections/eventos';
  eventos.hashchange();
  assert.equal(location.hash, '#/collections/eventos?agenda=1');
});

test('falha na estrutura deixa a navegação original acessível', () => {
  const { body } = simular({ hash: '#/collections/eventos', disponivel: false });
  assert.equal(body.hasAttribute('data-eventos-navegacao'), false);
  assert.equal(body.hasAttribute('data-eventos-inicio'), false);
});
