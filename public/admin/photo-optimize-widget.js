/* global CMS, createClass, h */
(() => {
  const getValues = value => {
    const data = typeof value?.toJS === 'function' ? value.toJS() : value;
    return Array.isArray(data) ? data.filter(v => typeof v === 'string' && v) : typeof data === 'string' && data ? [data] : [];
  };
  const kb = bytes => Math.round(bytes / 1000).toLocaleString('pt-PT') + ' KB';
  const filename = path => { try {return decodeURIComponent(path.split('/').pop());} catch {return path;} };
  const Control = createClass({
    getInitialState() {return { busy:false, status:'', error:'', details:{}, drag:null };},
    isValid(value) {
      if (this.processing) return {error:{message:'Aguarde a otimização das fotografias.'}};
      if (this.props.field.get('required') !== false && !getValues(value).length) return {error:{message:'Selecione pelo menos uma imagem.'}};
      return true;
    },
    multiple() {return this.props.field.get('multiple') === true;},
    commit(values) {this.props.onChange(this.multiple() ? values : values[0] || '');},
    async processFiles(items, replaceIndex = null) {
      if (this.processing) return;
      this.processing = true;
      this.setState({busy:true,status:'A preparar imagens…',error:''});
      const current = getValues(this.props.value), details = {...this.state.details}, selected = [];
      try {
        const { optimizePhoto, photoProfiles } = await import('/admin/photo-optimize.js');
        const profile = photoProfiles[this.props.field.get('photo_profile')] || photoProfiles.gallery;
        const list = this.multiple() && replaceIndex === null ? items : items.slice(0,1);
        for (const [i, item] of list.entries()) {
          this.setState({status:'A preparar imagem '+(i+1)+' de '+list.length+'…'});
          let value = item.value;
          // Uma referência já guardada é reutilizada sem tocar no ficheiro existente.
          if (!value || value.startsWith('blob:')) {
            if (!item.file) throw new Error('Não foi possível ler uma das imagens.');
            if (item.file.type && !item.file.type.startsWith('image/')) throw new Error('Selecione apenas ficheiros de imagem.');
            const result = await optimizePhoto(item.file, profile);
            if (!value || result.optimized) value = await this.props.addFile(result.file);
            if (!value) throw new Error('Não foi possível associar a imagem à ficha.');
            details[value] = result.optimized
              ? kb(result.sourceBytes)+' → '+kb(result.file.size)+' · '+result.outWidth+' × '+result.outHeight+' px'+(result.date ? ' · Data de captura preservada' : '')
              : result.reason;
          } else details[value] = 'Reutilizada sem alterar o ficheiro.';
          if (!selected.includes(value)) selected.push(value);
        }
        if (replaceIndex !== null && selected[0]) current[replaceIndex] = selected[0];
        const values = replaceIndex !== null ? current : this.multiple() ? [...current,...selected] : selected;
        this.processing = false;
        this.setState({busy:false,details,status:selected.length+' '+(selected.length === 1 ? 'imagem preparada.' : 'imagens preparadas.')});
        this.commit([...new Set(values)]);
      } catch(error) {
        this.setState({error:error.message || 'Não foi possível preparar as imagens.',status:''});
      } finally {this.processing=false;this.setState({busy:false});}
    },
    async pick(index = null) {
      if (this.state.busy) return;
      try {
        const picked = await this.props.pickFile({kind:'image',multiple:this.multiple() && index === null,allowURL:this.props.field.get('choose_url') !== false});
        if (picked) await this.processFiles(Array.isArray(picked) ? picked : [picked], index);
      } catch(error) {this.setState({error:error.message || 'Não foi possível selecionar a imagem.'});}
    },
    move(from, to) {
      const values = getValues(this.props.value);
      if (this.state.busy || from === to || to < 0 || to >= values.length) return;
      values.splice(to,0,values.splice(from,1)[0]);
      this.commit(values);
    },
    render() {
      const values = getValues(this.props.value), multiple = this.multiple(), {busy,details,error,status} = this.state;
      const button = (label, action, disabled = false, extra = {}) => h('button',{type:'button',onClick:action,disabled:busy||disabled,...extra},label);
      return h('div',{className:'photo-optimize',id:this.props.forID},
        h('div',{className:'photo-pick', onDragOver:e=>e.preventDefault(), onDrop:e=>{
          e.preventDefault(); if(e.dataTransfer.files.length) this.processFiles(Array.from(e.dataTransfer.files, file=>({file})));
        }},
          h('div',{className:'photo-buttons'},button('Procurar',()=>this.pick()),button(multiple?'Carregar fotografias':'Carregar imagem',()=>this.input.click()),
            h('input',{type:'file',accept:'image/*',multiple,hidden:true,ref:el=>{this.input=el;},onChange:e=>{
              const items=Array.from(e.target.files,file=>({file}));e.target.value='';if(items.length)this.processFiles(items);
            }})),
          h('p',{className:'photo-hint'},'As imagens novas são otimizadas automaticamente, sem recortar. A data de captura é conservada quando disponível.')),
        ...values.map((value,i)=>{
          const asset = this.props.getAsset?.(value);
          const url = asset?.url || value;
          const label = asset?.fileObj?.name || filename(value);
          return h('div',{className:'photo-row',key:value,draggable:multiple&&!busy,
            onDragStart:e=>{if(!multiple||busy)return;e.dataTransfer.setData('text/plain',String(i));this.setState({drag:i});},
            onDragEnd:()=>this.setState({drag:null}),onDragOver:e=>{if(multiple)e.preventDefault();},
            onDrop:e=>{if(multiple&&this.state.drag!==null){e.preventDefault();e.stopPropagation();this.move(this.state.drag,i);this.setState({drag:null});}}},
            h('span',{className:'photo-handle','aria-hidden':'true'},multiple?'⋮⋮':''),
            h('img',{src:url,alt:'',loading:'lazy'}),
            h('div',null,h('p',{className:'photo-label'},label),details[value]?h('p',{className:'photo-detail'},details[value]):null,
              h('div',{className:'photo-buttons'},button('Substituir',()=>this.pick(i)),button('Remover',()=>this.commit(values.filter((_,j)=>j!==i))),
                multiple?button('↑',()=>this.move(i,i-1),i===0,{'aria-label':'Subir fotografia '+(i+1)}):null,
                multiple?button('↓',()=>this.move(i,i+1),i===values.length-1,{'aria-label':'Descer fotografia '+(i+1)}):null)));
        }),
        h('p',{role:'status',className:'photo-hint'},status),error?h('p',{role:'alert',className:'photo-error'},error):null);
    },
  });
  CMS.registerWidget('photo-optimized',Control);
})();
