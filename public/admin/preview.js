/* global CMS, createClass, h */
function previewImage(path, getAsset) {
  if (!path) return '';

  try {
    const url = new URL(getAsset(path)?.url || path, window.location.origin);
    if (url.protocol === 'https:' || url.protocol === 'http:' ||
      (url.protocol === 'blob:' && url.origin === window.location.origin)) return url.href;
  } catch {
    // An incomplete image URL can be present while editing.
  }
  return '';
}

function updateSlide(slide, data, image, mobileImage) {
  for (const [property, url] of [['--slide-image-desktop', image], ['--slide-image-mobile', mobileImage]]) {
    if (url) slide.style.setProperty(property, `url(${JSON.stringify(url)})`);
    else slide.style.removeProperty(property);
  }
  for (const [field, fallback] of [
    ['fit_desktop', 'cover'], ['fit_mobile', 'cover'],
    ['vertical_desktop', 'top'], ['vertical_mobile', 'top'],
    ['align_desktop', 'left'], ['align_mobile', 'left'],
  ]) {
    slide.setAttribute('data-' + field.replaceAll('_', '-'), data.get(field) || fallback);
  }
  for (const field of ['title_size_desktop', 'title_size_mobile', 'text_size_desktop', 'text_size_mobile']) {
    updateSize(slide, '--' + field.replaceAll('_', '-'), data.get(field));
  }
  slide.querySelector('h1').textContent = data.get('title') || 'Título do destaque';

  const summary = slide.querySelector('.slide-summary');
  summary.textContent = data.get('summary') || '';
  summary.hidden = !summary.textContent;

  const button = slide.querySelector('.button');
  button.textContent = data.get('button_label') || '';
  button.parentElement.hidden = !button.textContent;
}

function updateSize(element, property, size) {
  if (Number.isFinite(size)) {
    element.style.setProperty(property, `${size}px`);
  } else {
    element.style.removeProperty(property);
  }
}

function updateIdentity(header, data, logo) {
  header.dataset.theme = data.get('theme') === 'light' ? 'light' : 'dark';
  const image = header.querySelector('.club-logo');
  image.hidden = !logo;
  if (logo && image.getAttribute('src') !== logo) image.src = logo;
  updateSize(image, '--club-logo-size', data.get('logo_size'));
  updateSize(image, '--club-logo-size-mobile', data.get('logo_size_mobile'));
  header.querySelector('.brand-mark').hidden = Boolean(logo);
  header.querySelector('.club-name').textContent = data.get('title') || '';
  const brandText = header.querySelector('.brand-text');
  brandText.classList.toggle('regular', data.get('weight') === 'Normal');
  updateSize(brandText, '--name-size', data.get('title_size'));
  updateSize(brandText, '--name-size-mobile', data.get('title_size_mobile'));
  updateSize(brandText, '--tagline-size', data.get('tagline_size'));
  updateSize(brandText, '--tagline-size-mobile', data.get('tagline_size_mobile'));
  const weights = { Normal: 400, Médio: 500, Seminegrito: 600, Negrito: 700 };
  brandText.style.setProperty('--name-weight', weights[data.get('weight')] ?? 700);
  brandText.style.setProperty('--tagline-weight', weights[data.get('tagline_weight')] ?? 400);
  const tagline = header.querySelector('small');
  tagline.textContent = data.get('tagline') || '';
  tagline.hidden = !tagline.textContent;
  tagline.classList.toggle('uppercase', Boolean(data.get('uppercase')));
}

function updateMenu(header, data, openMenu) {
  const nav = header.querySelector('.main-nav');
  const button = header.querySelector('.nav-toggle');
  const links = [];

  for (const item of data.get('items') ?? []) {
    const text = item.get('label')?.trim();
    const href = item.get('href')?.trim();
    if (!text || !href || !/^(?:\/(?![/\\])\S*|https:\/\/[^/\s]\S*)$/.test(href)) continue;

    const link = header.ownerDocument.createElement('a');
    link.textContent = text;
    link.setAttribute('href', href);
    link.classList.toggle('account-link', Boolean(item.get('highlight')));
    if (href === '/') {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
    links.push(link);
  }

  nav.replaceChildren(...links);
  nav.hidden = button.hidden = links.length === 0;
  const expanded = openMenu && links.length > 0;
  nav.classList.toggle('open', expanded);
  const letterCase = data.get('letter_case');
  nav.classList.toggle('menu-uppercase', letterCase === 'uppercase');
  nav.classList.toggle('menu-lowercase', letterCase === 'lowercase');
  nav.classList.toggle('menu-sentence-case', letterCase === 'sentence');
  button.setAttribute('aria-expanded', String(expanded));
  button.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu');
  updateSize(nav, '--menu-font-size', data.get('font_size'));
  const weights = { Normal: 400, Médio: 500, Seminegrito: 600, Negrito: 700 };
  nav.style.setProperty('--menu-font-weight', weights[data.get('font_weight')] ?? 500);
}

const PreviewFrame = createClass({
  componentDidMount() {
    this.observer = new ResizeObserver(this.fit);
    this.observer.observe(this.container);
  },
  componentWillUnmount() {
    this.observer?.disconnect();
  },
  componentDidUpdate() {
    this.updatePreview();
  },
  previewElement() {
    return this.frame?.contentDocument?.querySelector(this.props.selector);
  },
  fit() {
    if (!this.container || !this.frame) return;
    const scale = Math.min(1, this.container.clientWidth / this.props.width);
    const element = this.previewElement();
    const openNav = this.props.openMenu && element?.querySelector('.main-nav.open');
    const menuBottom = openNav ? openNav.offsetTop + openNav.offsetHeight : 0;
    const height = Math.max(element?.offsetHeight || this.props.height, menuBottom);
    this.frame.style.height = height + 'px';
    this.frame.style.transform = 'scale(' + scale + ')';
    this.container.style.height = Math.ceil(height * scale) + 'px';
  },
  loadPreview() {
    const element = this.previewElement();
    this.observer?.disconnect();
    if (this.container) this.observer?.observe(this.container);
    if (element) {
      this.observer?.observe(element);
      const nav = element.querySelector('.main-nav');
      if (this.props.openMenu && nav) this.observer?.observe(nav);
    }
    this.updatePreview();
  },
  updatePreview() {
    const element = this.previewElement();
    if (!element) return;
    this.props.update(element, this.props.openMenu);
    this.fit();
  },
  render() {
    const { label, width, height, src } = this.props;
    return h('section', null,
      h('h3', null, `${label} · ${width} px`),
      h('div', { ref: el => { this.container = el; }, style: { overflow: 'hidden' } },
        h('iframe', {
          ref: el => { this.frame = el; }, title: label, tabIndex: -1,
          src, onLoad: this.loadPreview, sandbox: this.props.sandbox,
          style: { display: 'block', width, height, maxWidth: 'none', border: 0, transformOrigin: 'top left', pointerEvents: 'none' }
        })
      )
    );
  }
});

function previewDevices({ src, selector, update, desktopHeight, mobileHeight, showMobileMenu = false, note }) {
  return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
    note ? h('p', { role: 'status' }, note) : null,
    h(PreviewFrame, { label: 'Computador', width: 1280, height: desktopHeight, src, selector, update }),
    h(PreviewFrame, { label: 'Telemóvel', width: 375, height: mobileHeight, src, selector, update, openMenu: showMobileMenu })
  );
}

function previewHeader(update, showMobileMenu = false) {
  return previewDevices({ src: '/admin/preview-cabecalho/', selector: '.site-header', update,
    desktopHeight: 82, mobileHeight: 70, showMobileMenu });
}

CMS.registerPreviewTemplate('destaques-home', ({ entry, getAsset }) => {
  let data = entry.get('data');
  const layout = data.get('hero_layout');
  if (layout && typeof layout.get === 'function') {
    const original = data;
    for (const name of ['fit', 'vertical', 'align', 'title_size', 'text_size']) {
      for (const device of ['desktop', 'mobile']) {
        const source = device === 'mobile' && layout.get('same_mobile') ? 'desktop' : device;
        const key = name + '_' + source;
        let value = layout.has(key) ? layout.get(key) : original.get(key);
        if (value === 'auto') value = undefined;
        if (device === 'mobile' && layout.get('same_mobile') && typeof value === 'number') {
          if (name === 'title_size') value = Math.min(72, Math.max(20, value));
          if (name === 'text_size') value = Math.min(30, Math.max(14, value));
        }
        data = data.set(name + '_' + device, value);
      }
    }
  }
  const image = previewImage(data.get('image'), getAsset);
  const mobileImage = previewImage(data.get('image_mobile'), getAsset);
  return previewDevices({ src: '/admin/preview-destaque/', selector: '.home-hero',
    desktopHeight: 680, mobileHeight: 620, update: hero => updateSlide(hero.querySelector('.hero-slide'), data, image, mobileImage),
    note: data.get('active') === false ? 'Oculto — este destaque não aparece no site.' : undefined });
});

CMS.registerPreviewTemplate('cabecalho', ({ entry, getAsset }) => {
  const data = entry.get('data');
  const logo = previewImage(data.get('logo'), getAsset);
  return previewHeader(header => updateIdentity(header, data, logo));
});

CMS.registerPreviewTemplate('menu-principal', ({ entry }) =>
  previewHeader((header, openMenu) => updateMenu(header, entry.get('data'), openMenu), true)
);

CMS.registerPreviewTemplate('rodape-clube', ({ entry }) => previewDevices({
  src: '/admin/preview-rodape/', selector: '.site-footer',
  desktopHeight: 340, mobileHeight: 680,
  note: 'O texto, os contactos e as redes sociais mudam enquanto edita. Os apoios mostram a lista publicada em Patrocinadores.',
  update(footer) {
    const data = entry.get('data');
    for (const element of footer.querySelectorAll('[data-footer-field]')) {
      const field = element.dataset.footerField;
      const value = data.get(field) || '';
      element.textContent = value;
      if (field === 'email') element.href = 'mailto:' + value;
      if (field === 'phone') element.href = 'tel:' + value.replace(/\s/g, '');
    }
    const socials = footer.querySelector('.socials');
    for (const link of socials.querySelectorAll('[data-network]')) {
      const value = (data.get(link.dataset.network) || '').trim();
      const valid = value.startsWith('https://') && URL.canParse(value);
      if (valid) link.href = value;
      else link.removeAttribute('href');
      link.hidden = !valid;
    }
    socials.hidden = !socials.querySelector('a:not([hidden])');
  },
}));

const PAGE_PREVIEW_SIZES = [
  { label: 'Computador', width: 1280, height: 768 },
  { label: 'Telemóvel', width: 375, height: 667 },
];

const PagePreview = createClass({
  getInitialState() {
    return { selected: 0 };
  },
  render() {
    const { selected } = this.state;
    const { note, src, update } = this.props;
    return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
      h('p', null, note),
      h('div', { role: 'group', 'aria-label': 'Tamanho da pré-visualização', style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
        PAGE_PREVIEW_SIZES.map(({ label, width }, index) => h('button', {
          key: label, type: 'button', 'aria-pressed': index === selected,
          onClick: () => this.setState({ selected: index }),
          style: {
            background: index === selected ? '#155ba5' : 'transparent',
            color: index === selected ? '#fff' : 'inherit',
            border: '1px solid #6c7b8c', borderRadius: 4, padding: '6px 12px', font: 'inherit',
          },
        }, `${label} · ${width} px`))
      ),
      h(PreviewFrame, {
        ...PAGE_PREVIEW_SIZES[selected],
        src, selector: 'body', sandbox: 'allow-same-origin', update,
      })
    );
  }
});

CMS.registerPreviewTemplate('inicio', ({ entry }) => h(PagePreview, {
  src: '/admin/preview-inicio/',
  note: 'O subtítulo de «Últimas notícias» muda à medida que escreve. O cabeçalho, os destaques e as notícias mostram o conteúdo da última publicação.',
  update(body) {
    const subtitle = body.querySelector('[data-preview-home-subtitle]');
    if (!subtitle) return;
    const text = entry.getIn(['data', 'section_title']) || '';
    subtitle.textContent = text;
    subtitle.hidden = !text;
  },
}));

// Chamado pelo ficheiro gerado pelo Astro com os nomes das páginas editoriais.
function registerEditorialPagePreview(id) {
  CMS.registerPreviewTemplate(id, ({ entry }) => h(PagePreview, {
    src: `/admin/preview-paginas/${encodeURIComponent(id)}/`,
    note: 'Os campos visíveis mudam à medida que escreve. O cabeçalho e as secções fixas mostram a versão publicada; os formulários não enviam dados na pré-visualização.',
    update(body) {
      for (const element of body.querySelectorAll('[data-preview-field]')) {
        const text = entry.getIn(['data', element.dataset.previewField]);
        element.textContent = typeof text === 'string' ? text : '';
      }
    },
  }));
}
