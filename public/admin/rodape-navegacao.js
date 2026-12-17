// Índice de navegação sobre as fichas nativas do Sveltia CMS 5.4.0.
// Se a estrutura do CMS mudar, deixa-se a navegação nativa visível como alternativa.
(() => {
  const inicio = '#/collections/rodape';
  const lista = '#/collections/rodape/filter/patrocinadores';

  function atualizar() {
    const noInicio = location.hash === inicio;
    const naLista = location.hash === lista;
    if (!noInicio) document.body.removeAttribute('data-rodape-inicio');
    if (!naLista) document.body.removeAttribute('data-rodape-lista');
    const painel = document.querySelector('#collection-container .main-inner-main');
    const arvore = document.querySelector('[role="treeitem"][data-label="Rodapé"] > .row');
    if (!painel || !arvore) {
      document.body.removeAttribute('data-rodape-navegacao');
      return;
    }
    // Ocultar a árvore nativa também antes de o Rodapé ser aberto.
    if (!noInicio && !naLista) {
      document.body.setAttribute('data-rodape-navegacao', '');
      return;
    }

    if (naLista && !painel.querySelector('.rodape-voltar')) {
      const bloco = document.createElement('div');
      bloco.className = 'rodape-voltar';
      const voltar = document.createElement('a');
      voltar.href = inicio;
      voltar.textContent = '← Voltar ao Rodapé';
      const titulo = document.createElement('h3');
      titulo.textContent = 'Patrocinadores';
      bloco.append(voltar, titulo);
      painel.prepend(bloco);
    }

    if (noInicio && !painel.querySelector('.rodape-indice')) {
      const nav = document.createElement('nav');
      nav.className = 'rodape-indice';
      nav.setAttribute('aria-label', 'Opções do rodapé');
      for (const [label, href] of [
        ['Texto, contactos e redes sociais', `${inicio}/entries/site`],
        ['Patrocinadores', lista],
      ]) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        nav.append(link);
      }
      painel.prepend(nav);
    }

    if ((noInicio && painel.querySelector('.rodape-indice')) ||
        (naLista && painel.querySelector('.rodape-voltar'))) {
      document.body.setAttribute('data-rodape-navegacao', '');
      if (noInicio) document.body.setAttribute('data-rodape-inicio', '');
      if (naLista) document.body.setAttribute('data-rodape-lista', '');
    }
  }

  document.addEventListener('click', event => {
    if (!document.body.hasAttribute('data-rodape-navegacao')) return;
    const alvo = event.target instanceof Element && event.target.closest('[role="treeitem"][data-label="Rodapé"] > .row');
    if (!alvo) return;
    event.preventDefault();
    event.stopPropagation();
    location.hash = inicio;
  }, true);
  addEventListener('hashchange', atualizar);
  new MutationObserver(atualizar).observe(document.documentElement, { childList: true, subtree: true });
  atualizar();
})();
