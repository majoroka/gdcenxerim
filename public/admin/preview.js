/* global CMS, createClass, h */
const DestaqueHomePreview = createClass({
  render() {
    const entry = this.props.entry;
    const image = entry.getIn(['data', 'image']) || '/images/hero-enxerim.png';
    const title = entry.getIn(['data', 'title']) || 'Título do destaque';
    const summary = entry.getIn(['data', 'summary']) || 'O texto de apresentação do slide aparece aqui.';
    const buttonLabel = entry.getIn(['data', 'button_label']) || 'Saber mais';

    return h('section', { className: 'gdc-slide-preview', style: { backgroundImage: `linear-gradient(90deg, rgba(3,15,32,.94) 0%, rgba(3,15,32,.73) 48%, rgba(3,15,32,.12) 100%), url("${image}")` } },
      h('div', { className: 'gdc-slide-content' },
        h('p', { className: 'gdc-slide-eyebrow' }, 'DESTAQUE'),
        h('h1', null, title),
        h('p', { className: 'gdc-slide-summary' }, summary),
        h('span', { className: 'gdc-slide-button' }, buttonLabel)
      ),
      h('span', { className: 'gdc-slide-count' }, '01 / 03')
    );
  }
});

CMS.registerPreviewStyle('/admin/preview.css');
CMS.registerPreviewTemplate('destaques-home', DestaqueHomePreview);

function updateSize(element, property, size) {
  if (Number.isFinite(size)) {
    element.style.setProperty(property, `${size}px`);
  } else {
    element.style.removeProperty(property);
  }
}

function updateIdentity(header, data, logo) {
  const image = header.querySelector('.club-logo');
  image.hidden = !logo;
  if (logo && image.getAttribute('src') !== logo) image.src = logo;
  updateSize(image, '--club-logo-size', data.get('logo_size'));
  updateSize(image, '--club-logo-size-mobile', data.get('logo_size_mobile'));
  header.querySelector('.brand-mark').hidden = Boolean(logo);
  header.querySelector('.club-name').textContent = data.get('title') || '';
  header.querySelector('.brand-text').classList.toggle('regular', data.get('weight') === 'Normal');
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
}

const HeaderFrame = createClass({
  componentDidMount() {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this.container);
  },
  componentWillUnmount() {
    this.observer.disconnect();
  },
  componentDidUpdate() {
    this.updateHeader();
  },
  fit() {
    if (!this.container || !this.frame) return;
    const scale = Math.min(1, this.container.clientWidth / this.props.width);
    const header = this.frame.contentDocument?.querySelector('.site-header');
    const openNav = this.props.openMenu && header?.querySelector('.main-nav.open');
    const menuBottom = openNav ? openNav.offsetTop + openNav.offsetHeight : 0;
    const height = Math.max(header?.offsetHeight || this.props.height, menuBottom);
    this.frame.style.height = height + 'px';
    this.frame.style.transform = 'scale(' + scale + ')';
    this.container.style.height = height * scale + 'px';
  },
  loadHeader() {
    const header = this.frame?.contentDocument?.querySelector('.site-header');
    this.observer?.disconnect();
    this.observer?.observe(this.container);
    if (header) {
      this.observer?.observe(header);
      const nav = header.querySelector('.main-nav');
      if (this.props.openMenu && nav) this.observer?.observe(nav);
    }
    this.updateHeader();
  },
  updateHeader() {
    const header = this.frame?.contentDocument?.querySelector('.site-header');
    if (!header) return;
    this.props.update(header, this.props.openMenu);
    this.fit();
  },
  render() {
    const { label, width, height } = this.props;
    return h('section', null,
      h('h3', null, label),
      h('div', { ref: el => { this.container = el; }, style: { overflow: 'hidden' } },
        h('iframe', {
          ref: el => { this.frame = el; }, title: label, tabIndex: -1,
          src: '/admin/preview-cabecalho/', onLoad: this.loadHeader,
          style: { display: 'block', width, height, maxWidth: 'none', border: 0, transformOrigin: 'top left', pointerEvents: 'none' }
        })
      )
    );
  }
});

function previewHeader(update, showMobileMenu = false) {
  return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
    h(HeaderFrame, { label: 'Computador', width: 1280, height: 82, update, openMenu: false }),
    h(HeaderFrame, { label: 'Telemóvel', width: 375, height: 70, update, openMenu: showMobileMenu })
  );
}

CMS.registerPreviewTemplate('cabecalho', ({ entry, getAsset }) => {
  const data = entry.get('data');
  const path = data.get('logo');
  const logo = path ? String(getAsset(path) || path) : '';
  return previewHeader(header => updateIdentity(header, data, logo));
});

CMS.registerPreviewTemplate('menu-principal', ({ entry }) =>
  previewHeader((header, openMenu) => updateMenu(header, entry.get('data'), openMenu), true)
);
