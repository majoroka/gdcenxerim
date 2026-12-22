// Mantém cada linha dentro da largura disponível, sem deformar o logótipo.
// É usado pelo cabeçalho público e pela pré-visualização do Sveltia.
function fitClubIdentity(header) {
  const text = header?.querySelector('.brand-text');
  if (!text?.classList.contains('has-subtitle')) return;
  for (const line of text.children) {
    line.style.removeProperty('--identity-fit');
    if (line.hidden || !line.clientWidth) continue;
    let scale = 1;
    // Mede novamente para compensar o arredondamento e o espaçamento das letras.
    for (let attempt = 0; attempt < 4 && line.scrollWidth > line.clientWidth; attempt++) {
      scale *= Math.max(1, line.clientWidth - 1) / line.scrollWidth;
      line.style.setProperty('--identity-fit', String(scale));
    }
  }
}

(() => {
  const fit = () => document.querySelectorAll('.site-header').forEach(fitClubIdentity);
  fit();
  window.addEventListener('resize', fit);
  document.fonts?.ready.then(fit);
})();
