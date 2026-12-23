// Agrupa a apresentação da página e as fichas dos artigos, sem alterar os ficheiros.
(() => {
  const inicio = '#/collections/noticias';
  const artigos = `${inicio}?artigos=1`;
  const apresentacao = '#/collections/paginas/entries/hero-noticias';
  let anterior = location.hash;

  function atualizar() {
    const rota = location.hash;
    const noInicio = rota === inicio;
    const nosArtigos = rota === artigos;
    if (!noInicio) document.body.removeAttribute('data-noticias-inicio');
    if (!nosArtigos) document.body.removeAttribute('data-noticias-artigos');

    const painel = document.querySelector('#collection-container .main-inner-main');
    const colecao = document.querySelector('[role="treeitem"][data-label="Notícias"] > .row');
    if (!painel || !colecao) {
      document.body.removeAttribute('data-noticias-navegacao');
      return;
    }
    if (!noInicio && !nosArtigos) {
      document.body.setAttribute('data-noticias-navegacao', '');
      return;
    }
    // O hash muda antes de o Sveltia trocar o painel: não inserir os
    // atalhos na coleção anterior durante a transição.
    const nomePainel = document.querySelector('#collection-container')?.getAttribute('aria-label') ?? '';
    if (!nomePainel.replace(/[\u2066-\u2069]/g, '').endsWith('Notícias')) return;
    if (noInicio && !painel.querySelector('.noticias-indice')) {
      const regressar = document.createElement('a');
      regressar.className = 'noticias-paginas';
      regressar.href = '#/collections/paginas';
      regressar.textContent = '← Voltar a Páginas do site';
      const nav = document.createElement('nav');
      nav.className = 'noticias-indice';
      nav.setAttribute('aria-label', 'Opções de Notícias');
      for (const [label, href] of [['Apresentação da página', apresentacao], ['Artigos', artigos]]) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        nav.append(link);
      }
      painel.prepend(nav);
      painel.prepend(regressar);
    }
    if (nosArtigos && !painel.querySelector('.noticias-voltar')) {
      const bloco = document.createElement('div');
      bloco.className = 'noticias-voltar';
      const voltar = document.createElement('a');
      voltar.href = inicio;
      voltar.textContent = '← Voltar às notícias';
      const titulo = document.createElement('h3');
      titulo.textContent = 'Artigos';
      bloco.append(voltar, titulo);
      painel.prepend(bloco);
    }
    if ((noInicio && painel.querySelector('.noticias-indice')) ||
        (nosArtigos && painel.querySelector('.noticias-voltar'))) {
      document.body.setAttribute('data-noticias-navegacao', '');
      document.body.setAttribute(noInicio ? 'data-noticias-inicio' : 'data-noticias-artigos', '');
    }
  }

  function abrir(event) {
    if (!document.body.hasAttribute('data-noticias-navegacao') || location.hash !== '#/collections/paginas') return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    const linha = event.target instanceof Element && event.target.closest('#collection-container [role="row"]');
    if (!linha || linha.querySelector('[role="gridcell"].title')?.textContent.trim() !== 'Todas as notícias') return;
    event.preventDefault();
    event.stopPropagation();
    location.hash = inicio;
  }
  document.addEventListener('click', abrir, true);
  document.addEventListener('keydown', abrir, true);
  addEventListener('hashchange', () => {
    const rota = location.hash;
    const voltarDaApresentacao = anterior === apresentacao && rota === '#/collections/paginas';
    const voltarDeArtigo = anterior.startsWith(`${inicio}/`) && rota === inicio;
    anterior = rota;
    if (voltarDaApresentacao || voltarDeArtigo) {
      location.replace(voltarDaApresentacao ? inicio : artigos);
      return;
    }
    atualizar();
  });
  new MutationObserver(atualizar).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
  atualizar();
})();
