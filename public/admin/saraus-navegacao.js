// Mantém os álbuns dentro de Ginástica, como as fichas de Eventos e Notícias.
(() => {
  const lista = '#/collections/saraus';
  const inicio = lista + '?ginastica=1';
  const apresentacao = '#/collections/paginas/entries/ginastica';
  const paginas = '#/collections/paginas';
  let anterior = location.hash;

  function link(label, href, className = '') {
    const node = document.createElement('a');
    node.textContent = label;
    node.href = href;
    node.className = className;
    return node;
  }
  function atualizar() {
    const rota = location.hash;
    const raiz = document.querySelector('#collection-container');
    const painel = raiz?.querySelector('.main-inner-main');
    const colecao = document.querySelector('[role="treeitem"][data-label="Ginástica"] > .row');
    const nome = raiz?.getAttribute('aria-label')?.replace(/[\u2066-\u2069]/g, '') || '';
    document.body.toggleAttribute('data-saraus-nav', !!colecao);
    if (!painel || !nome.endsWith('Ginástica') || (rota !== inicio && rota !== lista)) {
      document.body.removeAttribute('data-saraus-index');
      document.body.removeAttribute('data-saraus-lista');
      return;
    }
    if (!painel.querySelector('.saraus-nav')) {
      const nav = document.createElement('nav');
      nav.className = 'saraus-nav';
      nav.setAttribute('aria-label', 'Navegação da Ginástica');
      const index = document.createElement('div');
      index.className = 'saraus-index';
      index.append(
        link('← Voltar a Páginas do site', paginas, 'saraus-back'),
        link('Apresentação da página', apresentacao, 'saraus-choice'),
        link('Saraus de ginástica', lista, 'saraus-choice'),
      );
      const back = document.createElement('div');
      back.className = 'saraus-list-back';
      const title = document.createElement('h3');
      title.textContent = 'Saraus de ginástica';
      back.append(link('← Voltar à Ginástica', inicio, 'saraus-back'), title);
      nav.append(index, back);
      painel.prepend(nav);
    }
    document.body.toggleAttribute('data-saraus-index', rota === inicio);
    document.body.toggleAttribute('data-saraus-lista', rota === lista);
  }
  function abrir(event) {
    if (!document.body.hasAttribute('data-saraus-nav') || location.hash !== paginas) return;
    if (event.type === 'keydown' && !['Enter',' '].includes(event.key)) return;
    const linha = event.target instanceof Element && event.target.closest('#collection-container [role="row"]');
    if (linha?.querySelector('[role="gridcell"].title')?.textContent.trim() !== 'Ginástica') return;
    event.preventDefault();
    event.stopPropagation();
    location.hash = inicio;
  }
  document.addEventListener('click', abrir, true);
  document.addEventListener('keydown', abrir, true);
  addEventListener('hashchange', () => {
    const rota = location.hash;
    if (anterior === apresentacao && rota === paginas) {
      anterior = inicio;
      location.replace(inicio);
      return;
    }
    anterior = rota;
    atualizar();
  });
  new MutationObserver(atualizar).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
  atualizar();
})();
