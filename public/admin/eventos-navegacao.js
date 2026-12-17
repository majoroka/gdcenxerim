// Agrupa a ficha da página e as fichas da agenda, sem alterar os ficheiros.
(() => {
  const inicio = '#/collections/eventos';
  const agenda = `${inicio}?agenda=1`;
  const apresentacao = '#/collections/paginas/entries/hero-eventos';
  let anterior = location.hash;

  function atualizar() {
    const rota = location.hash;
    const noInicio = rota === inicio;
    const naAgenda = rota === agenda;
    if (!noInicio) document.body.removeAttribute('data-eventos-inicio');
    if (!naAgenda) document.body.removeAttribute('data-eventos-agenda');

    const painel = document.querySelector('#collection-container .main-inner-main');
    const colecao = document.querySelector('[role="treeitem"][data-label="Eventos"] > .row');
    if (!painel || !colecao) {
      document.body.removeAttribute('data-eventos-navegacao');
      return;
    }
    if (!noInicio && !naAgenda) {
      document.body.setAttribute('data-eventos-navegacao', '');
      return;
    }
    if (noInicio && !painel.querySelector('.eventos-indice')) {
      const regressar = document.createElement('a');
      regressar.className = 'eventos-paginas';
      regressar.href = '#/collections/paginas';
      regressar.textContent = '← Voltar a Páginas do site';
      const nav = document.createElement('nav');
      nav.className = 'eventos-indice';
      nav.setAttribute('aria-label', 'Opções de Eventos');
      for (const [label, href] of [['Apresentação da página', apresentacao], ['Agenda', agenda]]) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        nav.append(link);
      }
      painel.prepend(nav);
      painel.prepend(regressar);
    }
    if (naAgenda && !painel.querySelector('.eventos-voltar')) {
      const bloco = document.createElement('div');
      bloco.className = 'eventos-voltar';
      const voltar = document.createElement('a');
      voltar.href = inicio;
      voltar.textContent = '← Voltar a Eventos';
      const titulo = document.createElement('h3');
      titulo.textContent = 'Agenda';
      bloco.append(voltar, titulo);
      painel.prepend(bloco);
    }
    if ((noInicio && painel.querySelector('.eventos-indice')) ||
        (naAgenda && painel.querySelector('.eventos-voltar'))) {
      document.body.setAttribute('data-eventos-navegacao', '');
      document.body.setAttribute(noInicio ? 'data-eventos-inicio' : 'data-eventos-agenda', '');
    }
  }

  function abrir(event) {
    if (!document.body.hasAttribute('data-eventos-navegacao') || location.hash !== '#/collections/paginas') return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    const linha = event.target instanceof Element && event.target.closest('#collection-container [role="row"]');
    if (!linha || linha.querySelector('[role="gridcell"].title')?.textContent.trim() !== 'Eventos') return;
    event.preventDefault();
    event.stopPropagation();
    location.hash = inicio;
  }
  document.addEventListener('click', abrir, true);
  document.addEventListener('keydown', abrir, true);
  addEventListener('hashchange', () => {
    const rota = location.hash;
    const voltarDaApresentacao = anterior === apresentacao && rota === '#/collections/paginas';
    const voltarDeEvento = anterior.startsWith(`${inicio}/`) && rota === inicio;
    anterior = rota;
    if (voltarDaApresentacao || voltarDeEvento) {
      location.replace(voltarDaApresentacao ? inicio : agenda);
      return;
    }
    atualizar();
  });
  new MutationObserver(atualizar).observe(document.documentElement, { childList: true, subtree: true });
  atualizar();
})();
