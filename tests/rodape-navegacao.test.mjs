import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../public/admin/rodape-navegacao.js', import.meta.url), 'utf8');

function simular({ painelDisponivel = true, hash = '#/collections/rodape' } = {}) {
  class Element {
    constructor() { this.attributes = new Map(); this.children = []; this.className = ''; }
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
  const location = { hash };
  const eventos = {};
  const document = {
    body,
    documentElement: new Element(),
    createElement: () => new Element(),
    querySelector(selector) {
      if (selector === '#collection-container .main-inner-main') return painelDisponivel ? painel : null;
      if (selector.includes('data-label="Rodapé"')) return arvore;
      return null;
    },
    addEventListener(name, callback) { eventos[name] = callback; },
  };
  class MutationObserver { observe() {} }
  runInNewContext(script, { document, location, Element, MutationObserver, addEventListener: (name, callback) => { eventos[name] = callback; } });
  return { body, painel, arvore, location, eventos };
}

test('índice do rodapé oferece os dois acessos e a lista tem regresso', () => {
  const { body, painel, location, eventos } = simular();
  const indice = painel.querySelector('.rodape-indice');
  assert.ok(body.hasAttribute('data-rodape-inicio'));
  assert.deepEqual(indice.children.map(link => link.textContent), ['Texto, contactos e redes sociais', 'Patrocinadores']);
  assert.equal(indice.children[0].href, '#/collections/rodape/entries/site');
  assert.equal(indice.children[1].href, '#/collections/rodape/filter/patrocinadores');

  location.hash = indice.children[1].href;
  eventos.hashchange();
  assert.equal(body.hasAttribute('data-rodape-inicio'), false);
  assert.ok(body.hasAttribute('data-rodape-lista'));
  assert.equal(painel.querySelector('.rodape-voltar').children[0].href, '#/collections/rodape');
});

test('não oculta a navegação nativa se a estrutura esperada não estiver disponível', () => {
  const { body } = simular({ painelDisponivel: false });
  assert.equal(body.hasAttribute('data-rodape-inicio'), false);
  assert.equal(body.hasAttribute('data-rodape-navegacao'), false);
});

test('mantém a barra simples noutras coleções mesmo antes de visitar o rodapé', () => {
  const { body, painel, location, eventos, arvore } = simular({ hash: '#/collections/paginas' });
  assert.ok(body.hasAttribute('data-rodape-navegacao'));
  assert.equal(body.hasAttribute('data-rodape-inicio'), false);
  assert.equal(painel.querySelector('.rodape-indice'), null);
  let cancelado = false;
  eventos.click({ target: arvore, preventDefault() { cancelado = true; }, stopPropagation() {} });
  assert.equal(cancelado, true);
  assert.equal(location.hash, '#/collections/rodape');
  eventos.hashchange();
  assert.ok(painel.querySelector('.rodape-indice'));
});
