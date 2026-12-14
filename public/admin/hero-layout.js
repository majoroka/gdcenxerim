/* global CMS */
{
  const React = CMS.React;
  const h = React.createElement;
  const controls = {
    fit: ['Enquadramento', [['cover', 'Preencher'], ['contain', 'Mostrar inteira']]],
    vertical: ['Posição vertical', [['top', 'Cima'], ['center', 'Centro'], ['bottom', 'Baixo']]],
    align: ['Alinhamento', [['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']]],
  };
  const defaults = { fit: 'cover', vertical: 'top', align: 'left' };

  function NumberField({ label, value, min, max, onChange }) {
    const [draft, setDraft] = React.useState(value == null || value === 'auto' ? '' : String(value));
    React.useEffect(() => { setDraft(value == null || value === 'auto' ? '' : String(value)); }, [value]);
    const change = (text) => {
      setDraft(text);
      if (text === '') onChange('auto');
      else if (/^\d+$/.test(text) && Number(text) >= min && Number(text) <= max) onChange(Number(text));
    };
    const finish = () => {
      if (draft && /^\d+$/.test(draft)) {
        const n = Math.min(max, Math.max(min, Number(draft)));
        setDraft(String(n));
        onChange(n);
      } else if (draft) {
        setDraft(value == null || value === 'auto' ? '' : String(value));
      }
    };
    return h('label', { className: 'hero-layout-row' }, h('span', null, label),
      h('span', { className: 'hero-layout-number' },
        h('input', { type: 'number', min, max, step: 1, placeholder: 'Automático', value: draft,
          onChange: e => change(e.target.value), onBlur: finish }), ' px'));
  }

  function HeroLayoutControl({ entry, value, onChange }) {
    const [device, setDevice] = React.useState('desktop');
    const options = value?.toJS ? value.toJS() : (value && typeof value === 'object' ? value : {});
    const latest = React.useRef(options);
    latest.current = options;
    const old = entry?.get('data');
    const current = (name, dev) => {
      const key = name + '_' + dev;
      return Object.hasOwn(options, key) ? options[key] : old?.get(key);
    };
    const hasLegacySettings = ['fit', 'vertical', 'align', 'title_size', 'text_size'].some(name =>
      ['desktop', 'mobile'].some(dev => {
        const n = old?.get(name + '_' + dev);
        return n !== undefined && n !== null && n !== '';
      }));
    const same = options.same_mobile ?? (!entry?.get('path') || !hasLegacySettings);
    const update = patch => {
      latest.current = { same_mobile: same, ...latest.current, ...patch };
      onChange(latest.current);
    };
    React.useEffect(() => {
      if (!entry?.get('path') && options.same_mobile === undefined) update({ same_mobile: true });
    }, [entry?.get('path'), options.same_mobile]);

    const choices = name => {
      const [label, items] = controls[name];
      const selected = current(name, device) || defaults[name];
      return h('div', { className: 'hero-layout-row', key: name },
        h('span', { id: 'hero-layout-' + name }, label),
        h('div', { className: 'hero-layout-segment', role: 'group', 'aria-labelledby': 'hero-layout-' + name },
          items.map(([id, text]) => h('button', { type: 'button', key: id, 'aria-pressed': selected === id,
            onClick: () => update({ [name + '_' + device]: id }) }, text))));
    };
    const number = (name, label, min, max) => h(NumberField, { key: name + device, label, min, max,
      value: current(name, device), onChange: n => update({ [name + '_' + device]: n }) });
    return h('div', { className: 'hero-layout' },
      h('div', { className: 'hero-layout-tabs', role: 'group', 'aria-label': 'Dispositivo' },
        [['desktop', 'Computador'], ['mobile', 'Telemóvel']].map(([id, label]) =>
          h('button', { type: 'button', key: id, 'aria-pressed': device === id, onClick: () => setDevice(id) }, label))),
      device === 'mobile' && h('label', { className: 'hero-layout-same' },
        h('input', { type: 'checkbox', checked: same, onChange: e => update({ same_mobile: e.target.checked }) }),
        ' Usar as definições do computador'),
      device === 'mobile' && same
        ? h('p', null, 'A imagem para telemóvel continua independente. Os tamanhos herdados são limitados para caber no telemóvel.')
        : h(React.Fragment, null,
          h('h4', null, 'Imagem'), choices('fit'),
          h('p', { className: 'hero-layout-hint' }, 'Preencher pode recortar. Mostrar inteira pode deixar margens.'),
          h('h4', null, 'Texto'), choices('vertical'), choices('align'),
          number('title_size', 'Tamanho do título', device === 'desktop' ? 24 : 20, device === 'desktop' ? 120 : 72),
          number('text_size', 'Tamanho do texto', 14, device === 'desktop' ? 36 : 30),
          h('p', { className: 'hero-layout-hint' }, 'Deixe o tamanho vazio para usar o valor automático.')));
  }
  CMS.registerWidget('hero-layout', HeroLayoutControl);
}
