/* ============ visual editor ============ */
const LABELS = { kind: 'Card kind', entity: 'Entity', entities: 'Entities', name: 'Name', icon: 'Icon', tap_action: 'Tap action', hold_action: 'Hold action' };
class NocturneCardEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._render(); }
  set hass(h) {
    const first = !this._hass; this._hass = h; if (this._form) this._form.hass = h;
    if (first && this._config) this._render();
  }
  _full() { const k = KINDS[this._config && this._config.kind]; return Object.assign({}, k && k.defaults, this._config); }
  /* KSH Family Hub's people, for the chores dropdown; without the hub the box stays a text box */
  _loadPeople() {
    if (this._people || this._peopleAsked || !this._hass || !this._hass.callWS) return;
    this._peopleAsked = true;
    Promise.resolve(this._hass.callWS({ type: 'ksh_family_hub/people/list' })).then(r => { this._people = (r && r.people) || []; this._render(); }).catch(() => {});
  }
  _fields(k) {
    const cfg = this._full(), hass = this._hass, drop = options => ({ select: { mode: 'dropdown', custom_value: true, options } });
    const sel = o => {
      const n = o.k, choices = o.pick ? o.pick(cfg, hass, this) : o.rel && hass ? relChoices(hass, cfg, o) : null;
      if (choices && choices.length) return { name: n, selector: drop(choices) };
      if (o.t === 'sw') return { name: n, selector: { boolean: {} } };
      if (o.t === 'seg' || o.t === 'select') return { name: n, selector: { select: { mode: 'dropdown', options: (typeof o.o === 'function' ? o.o(cfg) : o.o).map(x => ({ value: x[0], label: x[1] })) } } };
      if (o.t === 'range') return { name: n, selector: { number: { min: o.min, max: o.max, step: o.step || 1, mode: 'slider', unit_of_measurement: o.u || '' } } };
      if (o.t === 'entity') return { name: n, selector: { entity: Object.assign({ domain: o.domains, multiple: !!o.multi }, o.include ? { include_entities: o.include(cfg) } : {}) } };
      if (o.t === 'list') return { name: n, selector: { object: { multiple: true, label_field: 'name', fields: o.fields } } };
      return { name: n, selector: { text: {} } };
    };
    const on = o => !o.when || o.when(cfg, hass);
    return { main: k.opts.filter(o => !o.g && on(o)).map(sel), image: k.opts.filter(o => o.g === 'image' && on(o)).map(sel) };
  }
  _schema() {
    const k = KINDS[this._config.kind], kinds = Object.values(KINDS).map(x => ({ value: x.id, label: x.name }));
    const base = [{ name: 'kind', selector: { select: { mode: 'dropdown', options: kinds } } }];
    if (!k) return base;
    const f = this._fields(k), doms = k.domains;
    if (!k.noEntity) base.push(k.multi ? { name: 'entities', selector: { entity: { domain: doms, multiple: true } } } : { name: 'entity', selector: { entity: { domain: doms } } });
    /* noNameIf / noIconIf: kinds whose name or icon is not drawn in some layouts */
    const cfg = this._full(), noName = k.noName || (k.noNameIf && k.noNameIf(cfg)), noIcon = k.noIcon || (k.noIconIf && k.noIconIf(cfg)) || iconHidden(k, cfg);
    const ident = [...(noName ? [] : [{ name: 'name', selector: { text: {} } }]), ...(noIcon ? [] : [{ name: 'icon', selector: { icon: {} } }])];
    if (ident.length) base.push({ type: 'grid', name: '', schema: ident });
    if (f.main.length) base.push({ type: 'expandable', title: `${k.name} options`, expanded: true, flatten: true, schema: f.main });
    if (f.image.length) base.push({ type: 'expandable', title: 'Background image', flatten: true, schema: f.image });
    if (!k.noActions) base.push({ type: 'expandable', title: 'Actions', flatten: true, schema: [{ name: 'tap_action', selector: { ui_action: {} } }, { name: 'hold_action', selector: { ui_action: {} } }] });
    return base;
  }
  /* only this kind's labels: several kinds share a key (battery_entity, ring, variant) and mean different things by it */
  _labels() { const m = Object.assign({}, LABELS), k = KINDS[this._config.kind]; ((k && k.opts) || []).forEach(o => { m[o.k] = o.l; }); return m; }
  _render() {
    if (!this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form'); this.appendChild(this._form);
      this._form.addEventListener('value-changed', ev => {
        ev.stopPropagation(); const v = ev.detail.value, old = this._config; let next;
        if (v.kind !== old.kind) { next = { type: 'custom:nocturne-card', kind: v.kind }; if (v.name) next.name = v.name; }
        else { const k = KINDS[v.kind], d = k ? k.defaults : {}; next = {}; Object.keys(v).forEach(key => { if (v[key] === undefined || v[key] === '' || (key in d && v[key] === d[key])) return; next[key] = v[key]; }); next.type = 'custom:nocturne-card';
          /* a new size needs a new slot: drop a layout saved for the old one, or Home Assistant keeps using it */
          if (k && (k.resetLayout || []).some(key => v[key] !== (old[key] === undefined ? d[key] : old[key]))) delete next.grid_options;
          if (k && next.entity && next.entity !== old.entity && this._hass) relFill(this._hass, k, next, old); }
        this._config = next; fire(this, 'config-changed', { config: next }); this._render();
      });
    }
    const k = KINDS[this._config.kind];
    this._form.hass = this._hass; this._form.schema = this._schema(); this._form.data = Object.assign({}, k ? k.defaults : {}, this._config);
    this._form.computeLabel = s => this._labels()[s.name] || nice(s.name);
    if (this._config.kind === 'chores') this._loadPeople();
    this._fillButton(k);
  }
  /* one press fills what can be worked out: the related entities of a card set up earlier, or a menu's pages */
  _suggest(k, cfg, h) {
    if (!k || !h) return null;
    if (k.fill) return k.fill(this, cfg, h);
    const found = cfg.entity ? relOpts(k, cfg, h).filter(o => !cfg[o.k]).map(o => ({ o, id: related(h, cfg, o.rel).best })).filter(x => x.id) : [];
    if (!found.length) return null;
    return { text: 'Fill in from this device: ' + found.map(x => `${x.o.l.toLowerCase()} (${(h.states[x.id].attributes.friendly_name || x.id)})`).join(', '), apply: next => found.forEach(x => { next[x.o.k] = x.id; }) };
  }
  _fillButton(k) {
    if (!this._fill) {
      this._fill = document.createElement('button'); this._fill.type = 'button';
      this._fill.style.cssText = 'margin-top:12px;width:100%;padding:10px 14px;border-radius:10px;border:1px solid var(--primary-color);background:none;color:var(--primary-color);font:500 14px var(--ha-font-family-body,Roboto,sans-serif);cursor:pointer;text-align:left';
      this._fill.addEventListener('click', () => {
        if (!this._found) return; const next = Object.assign({}, this._config); this._found.apply(next);
        this._config = next; fire(this, 'config-changed', { config: next }); this._render();
      });
      this.appendChild(this._fill);
    }
    const found = this._found = this._suggest(k, this._full(), this._hass);
    this._fill.hidden = !found; this._fill.style.display = found ? 'block' : 'none'; this._fill.textContent = found ? found.text : '';
  }
}
