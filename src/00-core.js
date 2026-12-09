/* ============================================================
   Nocturne Tile & Pill Card: one Home Assistant card for every Nocturne tile.
   Pick a kind (light, climate, media, weather ...), pick an entity of that
   kind, set the options. Styled by the nocturne_glass themes, and still
   looks fine on any other theme.
   ============================================================ */
const VERSION = '__VERSION__';
const CSS = '__CSS__';

/* ---------- small helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mdi = n => (String(n).includes(':') ? n : 'mdi:' + n);
const icn = (n, px = 22, st = '') => `<ha-icon icon="${esc(mdi(n))}" style="--mdc-icon-size:${px}px;${st}"></ha-icon>`;
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const dom = id => String(id || '').split('.')[0];
const BAD_STATES = ['unavailable', 'unknown'];
const IDLE_STATES = ['off', 'closed', 'idle', 'standby', 'docked', 'unlocked', 'paused', 'closing', 'disarmed', 'not_home', ...BAD_STATES];
const hsv = (h, s, v = 1) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return `rgb(${Math.round(f(5) * 255)},${Math.round(f(3) * 255)},${Math.round(f(1) * 255)})`; };
const fire = (node, type, detail) => node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
const first = id => String(id || '').replace(/^.*?\./, '');
const ENTITY_RE = /^[a-z_]+\.[a-z0-9_]+$/;
const nice = s => String(s || '').replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());

/* ---------- image option (shared by every kind) ---------- */
const POS = { center: 'center', 'right-bottom': 'right 4px bottom 4px', 'left-bottom': 'left 4px bottom 4px', 'right-top': 'right 4px top 4px', top: 'center top' };
function imgLayer(c, src = c.o.image) {
  if (!src) return '';
  const o = c.o, url = c.hass && c.hass.hassUrl && String(src).startsWith('/') ? c.hass.hassUrl(src) : src;
  const size = o.image_fit === 'cover' ? 'cover' : o.image_fit === 'contain' ? 'contain' : `${o.image_width}% auto`;
  return `<div class="imglayer ${o.image_fade ? 'fade' : ''}" style="background-image:url('${esc(url)}');background-size:${size};background-position:${POS[o.image_position] || 'center'};opacity:${o.image_opacity / 100};filter:blur(${o.image_blur}px)${o.image_blur > 0 ? `;transform:scale(${(1 + Math.min(0.15, o.image_blur * 0.02)).toFixed(3)})` : ''}"></div>`;
}
const IMG_DEFAULTS = { image: '', image_opacity: 100, image_fit: 'width', image_width: 80, image_position: 'center', image_blur: 0, image_fade: false };
const IMG_OPTS = [
  { k: 'image', l: 'Background image (URL, e.g. /local/robot.png)', t: 'text', g: 'image' },
  { k: 'image_opacity', l: 'Image opacity', t: 'range', min: 0, max: 100, u: '%', g: 'image' },
  { k: 'image_fit', l: 'Image size', t: 'seg', o: [['cover', 'Cover'], ['contain', 'Contain'], ['width', 'Width %']], g: 'image' },
  { k: 'image_width', l: 'Image width', t: 'range', min: 20, max: 100, u: '%', g: 'image' },
  { k: 'image_position', l: 'Image position', t: 'seg', o: [['center', 'Centre'], ['right-bottom', 'Bottom right'], ['left-bottom', 'Bottom left'], ['right-top', 'Top right'], ['top', 'Top']], g: 'image' },
  { k: 'image_blur', l: 'Image blur', t: 'range', min: 0, max: 24, step: 0.5, u: 'px', g: 'image' },
  { k: 'image_fade', l: 'Darken image for readable text', t: 'sw', g: 'image' },
];

/* ---------- reusable pieces of markup ---------- */
const tgl = (on, act = 'toggle', e = '') => `<div class="nctog ${on ? 'on' : ''}" data-act="${act}" ${e ? `data-e="${esc(e)}"` : ''} role="switch" aria-checked="${on}" tabindex="0"><i></i></div>`;
const svcAttr = (svc, data) => `data-svc="${svc}" data-d='${esc(JSON.stringify(data))}'`;
const round = (icon, svc, data, color, label) => `<button class="ncround" aria-label="${esc(label || icon)}" style="${color ? 'color:' + color : ''}" ${svcAttr(svc, data)}>${icn(icon, 19)}</button>`;
const slider = (svc, data, key, val, o = {}) => `<input class="sl" type="range" data-sl="${svc}" data-d='${esc(JSON.stringify(data))}' data-key="${key}" data-scale="${o.scale || 1}" min="${o.min ?? 1}" max="${o.max ?? 100}" step="${o.step ?? 1}" value="${val}" style="--p:${((val - (o.min ?? 1)) / ((o.max ?? 100) - (o.min ?? 1))) * 100}%;--fc:var(--lc, var(--accent-color))" aria-label="${esc(o.label || key)}" ${o.dis ? 'disabled' : ''}>`;
const barRow = (pct, label) => `<div class="row"><div class="bar"><i style="width:${clamp(pct, 0, 100)}%"></i></div><span>${label}</span></div>`;
const well = (inner, st = '') => `<div class="well" style="display:flex;align-items:center;gap:8px;padding:7px 12px;${st}">${inner}</div>`;

/* a Nocturne glass card with the standard grid: icon, state pill, name, label, controls */
function bcard(c, p) {
  const rows = p.rows || c.k.grid.rows, wide = p.wide ?? c.k.grid.columns === 12;
  const S = (k, v) => v ? `${k}:${v};` : '';
  const grid = `grid-template-areas:${p.areas || "'i tog' 'n n' 'l l' 'ctl ctl'"};grid-template-columns:${p.cols || '1fr auto'};grid-template-rows:${p.trows || 'auto auto auto 1fr'};${p.gridCss || ''}`;
  let h = imgLayer(c, p.image);
  h += `<div class="grid" style="${grid}">`;
  if (p.icon !== false) h += `<div class="imgcell" ${p.iconAct === false ? '' : `data-act="more-info"`} style="grid-area:i;${p.iconBg ? 'background:' + p.iconBg + ';' : ''}">${p.iconHtml || icn(p.icon || c.icon, 22, `color:${p.iconColor || 'var(--secondary-text-color)'};${p.iconFilter ? 'filter:' + p.iconFilter + ';' : ''}`)}</div>`;
  if (p.tog) h += `<div class="f-tog" style="grid-area:tog;justify-self:end;align-self:start">${p.tog}</div>`;
  if (p.name !== false) h += `<div style="grid-area:n;justify-self:${p.center ? 'center' : 'start'};align-self:end;font-weight:600;font-size:${p.center ? 16 : 15}px;margin-top:${p.center ? 0 : 14}px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name ?? c.title)}</div>`;
  if (p.label) h += `<div style="grid-area:l;justify-self:${p.center ? 'center' : 'start'};font-size:12.5px;color:${p.labelColor || 'var(--secondary-text-color)'};max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.label}</div>`;
  if (p.fields) Object.entries(p.fields).forEach(([f, v]) => { h += `<div class="f-${f}" style="grid-area:${f};${f === 'ctl' ? 'align-self:end;width:100%;margin-top:14px;' : ''}${(p.fieldCss || {})[f] || ''}">${v}</div>`; });
  if (p.ctl) h += `<div class="f-ctl" style="grid-area:ctl;align-self:end;width:100%;margin-top:14px">${p.ctl}</div>`;
  h += '</div>';
  return `<div class="bc ${wide ? 'w' : ''} ${p.cls || ''}" style="--rows:${rows};${S('background', p.bg)}${S('box-shadow', p.shadow)}${S('animation', p.anim)}${p.cardCss || ''}">${h}</div>`;
}
/* the tinted glow a card gets for a state, e.g. green armed, amber unlocked, red triggered */
const glow = (rgb, a1, a2) => rgb ? { bg: `radial-gradient(130% 100% at 0% 0%, rgba(${rgb},${a1}), rgba(${rgb},.05) 60%, transparent 85%), var(--n-card-bg)`, shadow: `var(--n-card-shadow), 0 0 40px rgba(${rgb},${a2})` } : {};

/* ---------- Tuner switch: a big switch that sits on the bottom edge of the tile (light, switch, fan) ---------- */
const SX_ON = c => ['slot', 'tab'].includes(c.switch_style);
const SX_ANY = c => !!c.switch_style && !['standard', 'none'].includes(c.switch_style);
const SW_OPTS = [
  { k: 'switch_style', l: 'Switch style', t: 'seg', o: [['standard', 'Corner toggle'], ['slot', 'Slot'], ['tab', 'Tab'], ['overlap', 'Overlap'], ['none', 'No toggle']], d: 'standard' },
  { k: 'switch_position', l: 'Switch position along the bottom edge (0 = left edge, 100 = right edge)', t: 'range', min: 0, max: 100, u: '%', d: 50, on: SX_ANY },
  { k: 'switch_gap', l: 'Switch gap (slot) or wrap margin (tab)', t: 'range', min: 0, max: 20, u: 'px', d: 6, on: SX_ON },
  { k: 'switch_softness', l: 'Corner softness of the glass outline (where it meets the switch)', t: 'range', min: 0, max: 24, u: 'px', d: 12, on: SX_ANY },
];
/* ok(cfg): does this config use a tile that has the switch? */
const switchOpts = ok => SW_OPTS.map(o => ({ ...o, when: c => ok(c) && !isIcon(c) && (!o.on || o.on(c)) }));
const SWITCH_OPTS = switchOpts(c => c.variant !== 'wheel');
const SX = { R: 28, SW: 84, SH: 40 };
/* gap, position (0..1 along the bottom edge) and the least distance (lo) the switch keeps from each side.
   A tab wraps the switch, so it keeps its margin from the side and the tab ends flush with the tile; a slot or overlap can touch the side. */
function sxGeom(o) {
  const tab = o.switch_style === 'tab', g = SX_ON(o) ? clamp(+o.switch_gap || 0, 0, 20) : 0;
  const pos = o.switch_position === undefined || o.switch_position === null || o.switch_position === '' ? 50 : +o.switch_position;
  return { g, t: clamp((isNaN(pos) ? 50 : pos) / 100, 0, 1), lo: tab ? g : 0, tab };
}
/* the glass outline for the Tuner switch: the tile (a rounded rect) with the switch outline, g px bigger all round, cut out (slot) or added (tab),
   then softened by blurring and re-thresholding the alpha, which rounds every corner by about 1.9 x sigma. rim = only a thin inner ring, for the edge highlight. */
function sxMask(W, H, B, mode, g, rad, x0, rim, s, R = SX.R) {
  const SW = SX.SW * s, SH = SX.SH * s, sigma = Math.max(0.35, rad / 1.9), f = n => Math.round(n * 100) / 100;
  const notch = fill => `<rect x='${f(x0 - g)}' y='${f(B - SH / 2 - g)}' width='${SW + 2 * g}' height='${SH + 2 * g}' rx='${SH / 2 + g}' fill='${fill}'/>`;
  const rg = `x='-40' y='-40' width='${W + 80}' height='${H + 80}'`;
  let defs = `<filter id='f' filterUnits='userSpaceOnUse' ${rg} color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='${f(sigma)}'/><feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 12 -5.5'${rim ? " result='a'/><feMorphology in='a' operator='erode' radius='1.2' result='e'/><feComposite in='a' in2='e' operator='out'/>" : '/>'}</filter>`;
  const tile = `<rect x='0' y='0' width='${W}' height='${B}' rx='${R}'`;
  let body;
  if (mode === 'slot') { defs += `<mask id='m' maskUnits='userSpaceOnUse' ${rg}><rect ${rg} fill='#fff'/>${notch('#000')}</mask>`; body = `<g filter='url(#f)'>${tile} mask='url(#m)'/></g>`; }
  else if (mode === 'tab') body = `<g filter='url(#f)'>${tile}/>${notch('#000')}</g>`;
  else body = `<g filter='url(#f)'>${tile}/></g>`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' width='${W}' height='${H}'><defs>${defs}</defs>${body}</svg>`)}")`;
}
function sxTile(c, p) {
  const o = c.o, mode = o.switch_style, wide = o.size === 'wide', { g, t, lo, tab } = sxGeom(o);
  const al = t < 0.25 ? 'left' : t > 0.75 ? 'right' : 'center';
  return `<div class="nc sx al-${al} ${p.cls || ''} ${wide ? 'wide' : ''} ${p.on ? 'on' : ''}" style="--rows:3;--t:${t};--lo:${lo}px;--g:${g}px;--b:calc(100% - ${SX.SH / 2 + (tab ? g : 0)}px);${p.style || ''}">
    <div class="shape">${imgLayer(c)}</div>
    <div class="rim" aria-hidden="true"></div>
    <div class="face">${p.face || `<span class="ic ${p.lit ? 'lit' : ''}" data-act="toggle" role="button" tabindex="0" aria-label="Toggle">${icn(c.icon)}</span><div class="nm"><b>${esc(c.title)}</b>${p.sub ? `<span>${p.sub}</span>` : ''}</div>${p.slider ? `<div class="slw">${p.slider}</div>` : ''}`}</div>
    <button class="sw" data-act="toggle" role="switch" aria-checked="${!!p.on}" aria-label="Toggle ${esc(c.title)}"></button></div>`;
}
/* sets the outline once the tile has a real size, and again when it changes */
function sxAfter(c, root) {
  const el = root.querySelector('.sx'); if (!el) return;
  if (c._ro) c._ro.disconnect();
  const o = c.o, mode = o.switch_style, apply = () => {
    const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return;
    /* the switch, its gap and the corner softness shrink with the tile (full size from about 210px wide), so a narrow tile is not taken over by it */
    const s = clamp(W / 210, 0.6, 1), g0 = sxGeom(o), g = g0.g * s, t = g0.t, lo = g0.lo * s, SW = SX.SW * s, SH = SX.SH * s;
    const R = c._radius(W, H) ?? SX.R, B = H - SH / 2 - (mode === 'tab' ? g : 0), x0 = lo + t * (W - SW - 2 * lo), rad = clamp(+o.switch_softness || 0, 0, 30) * s;
    const set = (n, url) => { n.style.webkitMaskImage = url; n.style.maskImage = url; };
    set(el.querySelector('.shape'), sxMask(W, H, B, mode, g, rad, x0, false, s, R));
    set(el.querySelector('.rim'), sxMask(W, H, B, mode, g, rad, x0, true, s, R));
    el.style.setProperty('--s', String(Math.round(s * 1000) / 1000)); el.style.setProperty('--g', g + 'px'); el.style.setProperty('--lo', lo + 'px');
    el.style.setProperty('--b', B + 'px'); el.classList.toggle('sm', W < 150);
  };
  apply(); if (typeof ResizeObserver !== 'undefined') { c._ro = new ResizeObserver(apply); c._ro.observe(el); }
}

/* hand-built tile (light, switch, fan, cover, sensor, ...) */
function tile(c, p) {
  const o = c.o, wide = o.size === 'wide';
  if (o.tile_view === 'icon' && !wide) return iconTile(c, p);
  if (p.tog !== false && SX_ANY(o)) return sxTile(c, p);
  const pill = !(p.tog === false || o.switch_style === 'none'), ctr = o.tile_view === 'centre' && !wide;
  return `<div class="nc tile ${p.cls || ''} ${ctr ? 'ctr' : ''} ${wide ? 'wide' : ''} ${p.on ? 'on' : ''}" style="--rows:3;${p.style || ''}">${imgLayer(c)}<div class="in"><span class="ic ${p.lit ? 'lit' : ''}" data-act="toggle" role="button" tabindex="0" aria-label="Toggle">${icn(c.icon)}</span>${pill ? `<span class="tgw">${tgl(p.on)}</span>` : ''}<div class="nm"><b>${esc(c.title)}</b>${p.sub ? `<span>${p.sub}</span>` : ''}</div>${p.slider ? `<div class="slw">${p.slider}</div>` : ''}</div></div>`;
}

/* icon only: a big centred icon, an optional name, and the level as a ring or a fill. The whole tile is the button. */
function iconTile(c, p) {
  const o = c.o, lv = p.level, mode = p.ring ? 'ring' : o.level_style, has = lv != null, R = 46, L = 2 * Math.PI * R;
  const ring = has && mode === 'ring' ? `<svg class="lvr" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="bg"/>${(p.on || p.ring) && lv > 0 ? `<circle cx="50" cy="50" r="${R}" class="fg" stroke-dasharray="${(L * lv / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 50 50)"/>` : ''}</svg>` : '';
  const named = o.show_name !== false;
  return `<div class="nc ico ${p.cls || ''} ${p.on ? 'on' : ''} ${p.lit ? 'lit' : ''} ${named ? '' : 'noname'} ${o.tile_bg === false ? 'bare' : ''}" style="--rows:3;${p.style || ''}">${p.noImage ? '' : imgLayer(c)}${has && mode === 'fill' ? `<i class="fill" style="height:${p.on ? lv : 0}%"></i>` : ''}<span class="disc ${ring ? 'ringed' : ''}">${ring}<span class="ic ${p.lit ? 'lit' : ''}" style="${p.icStyle || ''}">${p.iconHtml || icn(p.icon || c.icon)}</span></span>${named ? `<b class="lbl">${esc(c.title)}</b>` : ''}${p.badge ? `<span class="bdg">${p.badge}</span>` : ''}</div>`;
}

/* ---------- kinds registry ---------- */
const KINDS = {};
const SIZE = { k: 'size', l: 'Size', t: 'seg', o: [['small', 'Small'], ['wide', 'Wide']], d: 'small' };
/* editor conditions: when(config with defaults, hass) says whether an option would change anything, so the editor only offers those */
const isSmall = c => c.size !== 'wide';
const isIcon = c => c.tile_view === 'icon' && isSmall(c);
const attrsOf = (c, h) => { const s = h && h.states && h.states[c.entity]; return s ? s.attributes : null; };
const canDim = (c, h) => { const a = attrsOf(c, h); return !a || !a.supported_color_modes || a.supported_color_modes.some(m => m !== 'onoff' && m !== 'unknown'); };
const canSpeed = (c, h) => { const a = attrsOf(c, h); return !a || !!(a.supported_features & 1); };
const canPosition = (c, h) => { const a = attrsOf(c, h); return !a || (!!(a.supported_features & 4) && a.current_position != null); };
const SHOW_STATE = { k: 'show_state', l: 'Show state line', t: 'sw', d: false, when: c => c.variant !== 'wheel' && !isIcon(c) };
const SQUARE = { k: 'square', l: 'Square tile (so tiles line up like a grid)', t: 'sw', d: true };
const CORNERS = { k: 'corners', l: 'Corner roundness, % of the tile (untouched: follows the theme, or 28px)', t: 'range', min: 0, max: 50, u: '%' };
/* how a small tile is laid out (light, switch, fan, shortcut, intercom, chores) */
/* the Tuner switches are already centred, so Centred is only listed with them if it is the value already saved */
const TILE_VIEW = { k: 'tile_view', l: 'Tile layout', t: 'seg', o: c => [['standard', 'Standard'], ...(SX_ANY(c) && c.tile_view !== 'centre' ? [] : [['centre', 'Centred']]), ['icon', 'Icon only']], d: 'standard', when: isSmall };
const ICON_OPTS = [
  /* Transparent background does the same job, so this is only listed where it was switched off before */
  { k: 'tile_bg', l: 'Glass tile behind the icon', t: 'sw', d: true, when: c => isIcon(c) && c.tile_bg === false },
];
const LEVEL = { k: 'level_style', l: 'Show the level as', t: 'seg', o: [['none', 'Nothing'], ['ring', 'A ring'], ['fill', 'A fill']], d: 'none', when: isIcon };
/* large icon: the small tiles can swap the icon in its circle for a big, see-through one behind the text. A kind opts in with big: cfg => true */
const isBig = c => c.icon_style === 'large';
const BIG_OPTS = [
  { k: 'icon_style', l: 'Icon style', t: 'seg', o: [['circle', 'In a circle'], ['large', 'Large']], d: 'circle' },
  { k: 'icon_scale', l: 'Large icon size, % of the tile', t: 'range', min: 30, max: 120, u: '%', d: 70, when: isBig },
  { k: 'icon_transparency', l: 'Large icon transparency (0 = solid)', t: 'range', min: 0, max: 90, u: '%', d: 30, when: isBig },
];
const bigOpts = def => def.big ? BIG_OPTS.map(o => ({ ...o, when: c => isSmall(c) && def.big(c) && !iconHidden(def, c) && (!o.when || o.when(c)) })) : [];
/* the same tiles can hide their name, in any layout */
const NAME_OPT = { k: 'show_name', l: 'Show the name', t: 'sw', d: true };
const nameOpt = def => def.big && !(def.opts || []).some(o => o.k === 'show_name') ? [{ ...NAME_OPT, when: def.big }] : [];
/* show_icon: false takes the icon off the card, for instance to leave only a background image. These kinds draw none */
const NO_ICON_SWITCH = ['weather', 'clock', 'camera', 'menu'];
const ICON_SWITCH = { k: 'show_icon', l: 'Show the icon', t: 'sw', d: true };
/* is the icon switched off, on a card where the switch is on offer? */
const iconHidden = (def, c) => c.show_icon === false && (def.opts || []).some(o => o.k === 'show_icon' && (!o.when || o.when(c)));
const iconOpt = def => NO_ICON_SWITCH.includes(def.id) || (def.opts || []).some(o => o.k === 'show_icon') ? [] : [{ ...ICON_SWITCH, ...(def.iconSwitchIf ? { when: def.iconSwitchIf } : {}) }];
/* transparent: true takes away the card's glass (its fill, shadow, shine and blur) and leaves what is on it */
const TRANSPARENT = { k: 'transparent', l: 'Transparent background', t: 'sw', d: false };
const canClear = (def, c) => !def.noClear && (!def.clearIf || def.clearIf(c));
function kind(def) {
  const own = !(def.noImage), shown = c => !def.noImageIf || !def.noImageIf(c);
  /* noBgImageIf: the picture option is not offered, but the card's corners still are (a layout that draws no background picture) */
  const pics = c => shown(c) && !(def.noBgImageIf && def.noBgImageIf(c));
  const drawn = c => own && pics(c) && !!c.image && !(def.imageIsIcon && def.imageIsIcon(c));
  const images = own ? IMG_OPTS.map(o => ({ ...o, when: o.k === 'image' ? pics : c => drawn(c) && (o.k !== 'image_width' || (c.image_fit || 'width') === 'width') })) : [];
  def.opts = [...(def.opts || []), ...nameOpt(def), ...iconOpt(def), ...bigOpts(def),
    ...(def.square ? [{ ...SQUARE, when: c => def.square(c) && isSmall(c) }] : []),
    ...(def.noClear ? [] : [{ ...TRANSPARENT, when: c => canClear(def, c) }]),
    ...(def.noCorners ? [] : [{ ...CORNERS, when: c => shown(c) && (drawn(c) || !(canClear(def, c) && (c.transparent || (isIcon(c) && c.tile_bg === false)))) }]), ...images];
  def.defaults = Object.assign({}, ...def.opts.map(o => ({ [o.k]: o.d !== undefined ? o.d : IMG_DEFAULTS[o.k] })), own ? IMG_DEFAULTS : {}); KINDS[def.id] = def; return def;
}

/* ---------- the card ---------- */
let SEQ = 0;
class NocturneCard extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); this._refs = []; this._id = ++SEQ; this._subs = []; this._fc = {}; }
  static getConfigElement() { return document.createElement('nocturne-card-editor'); }
  static getStubConfig(hass, entities) { const pick = d => (entities || []).find(e => e.startsWith(d + '.')); const e = pick('light'); return e ? { type: 'custom:nocturne-card', kind: 'light', entity: e } : { type: 'custom:nocturne-card', kind: 'light' }; }

  setConfig(config) {
    if (!config || !config.kind) throw new Error('Choose a kind (for example kind: light)');
    const k = KINDS[config.kind]; if (!k) throw new Error(`Unknown kind "${config.kind}". Kinds: ${Object.keys(KINDS).join(', ')}`);
    this.k = k; this.cfg = config; this.o = Object.assign({}, k.defaults, config);
    this._watch = null; this._unsub(); this._rendered = false; this._connected_once = false;
    if (this._hass) this._update(true);
    this.style.setProperty('--rows', this._grid().rows);
  }
  get hass() { return this._hass; }
  /* Home Assistant sets this in the card editor and in dashboard edit mode */
  get preview() { return !!this._preview; }
  set preview(v) { const changed = !!v !== !!this._preview; this._preview = v; if (changed && this._hass && this.k && this.k.noWatch) this.refresh(); }
  set hass(h) {
    const old = this._hass, first = !old; this._hass = h; if (!this.k) return; this._update(first);
    /* a new theme can change the corners without resizing anything; HA applies it just after handing over hass */
    if (old && (old.themes !== h.themes || old.selectedTheme !== h.selectedTheme)) setTimeout(() => this.isConnected && this.refresh(), 100);
  }
  connectedCallback() { if (this.k && this._hass) { if (this.k.connect) this.k.connect(this); this._update(true); } }
  disconnectedCallback() { this._unsub(); }
  _unsub() { if (this._ro) this._ro.disconnect(); if (this._rro) this._rro.disconnect(); this._subs.forEach(p => typeof p === 'function' ? p() : Promise.resolve(p).then(u => typeof u === 'function' && u()).catch(() => {})); this._subs = []; }

  /* which entities does this card depend on? every entity id found in the config, plus whatever the kind adds */
  _entityIds() {
    if (this._watch) return this._watch;
    /* a kind that shows no states (the menu) is drawn once, so its animations are not cut off */
    if (this.k.noWatch) return this._watch = [];
    const ids = new Set(), walk = v => { if (typeof v === 'string') { if (ENTITY_RE.test(v)) ids.add(v); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(this.cfg); (this.k.extraIds ? this.k.extraIds(this) : []).forEach(i => i && ids.add(i));
    return this._watch = [...ids];
  }
  _update(force) {
    const ids = this._entityIds(), refs = ids.map(i => this._hass.states[i]);
    const extra = this.k.sig ? this.k.sig(this) : '';
    const changed = force || extra !== this._extra || refs.length !== this._refs.length || refs.some((r, i) => r !== this._refs[i]);
    if (!changed || this._busy) { if (changed) this._dirty = true; return; }
    this._refs = refs; this._extra = extra; this._rendered = false;
    if (!this._connected_once) { this._connected_once = true; if (this.k.connect) this.k.connect(this); }
    this._render();
  }
  refresh() { this._rendered = false; this._render(); }

  /* corners: a % of the card's short side (counted up to 150px), so smaller tiles get tighter corners. Set it for a whole theme (nc-corners) or per card
     (corners). With neither, or with corners: fixed, the card keeps its 28px */
  _cornerPct() {
    let p = this.o.corners;
    if (p === 'fixed') return null;
    if (p === undefined || p === null || p === '') p = this.isConnected ? getComputedStyle(this).getPropertyValue('--nc-corners') : '';
    const n = parseFloat(p); return isNaN(n) ? null : clamp(n, 0, 50);
  }
  _radius(w, h) { const n = this._cornerPct(); return n === null ? null : Math.round(n / 100 * Math.min(w, h, 150)); }
  _corners() {
    if (this._rro) { this._rro.disconnect(); this._rro = null; }
    const el = this.shadowRoot.querySelector('.nc,.bc,.lc'); if (!el) return;
    const apply = () => {
      const n = this._cornerPct(), W = el.offsetWidth, H = el.offsetHeight;
      if (n === null) { this.style.removeProperty('--nc-cr'); el.style.removeProperty('--nc-r'); return; }
      this.style.setProperty('--nc-cr', n);
      if (W && H) el.style.setProperty('--nc-r', this._radius(W, H) + 'px');
    };
    apply(); if (typeof ResizeObserver !== 'undefined') { this._rro = new ResizeObserver(apply); this._rro.observe(el); }
  }

  /* ---- state helpers used by the kinds ---- */
  S(id) { return id && this._hass ? this._hass.states[id] : undefined; }
  st(id) { const s = this.S(id); return s ? s.state : undefined; }
  at(id, k) { const s = this.S(id); return s && s.attributes ? s.attributes[k] : undefined; }
  get e() { if (this.cfg.entity) return this.cfg.entity; const l = this.list(); return l.length ? l[0].entity : undefined; }
  /* entities as [{entity, name, icon}] from strings or objects */
  list() { return [].concat(this.cfg.entities || this.cfg.entity || []).filter(Boolean).map(x => typeof x === 'string' ? { entity: x } : x); }
  fname(id) { const s = this.S(id); return (s && s.attributes && s.attributes.friendly_name) || nice(first(id)); }
  get title() { return this.cfg.name || this.k.title || (this.e ? this.fname(this.e) : this.k.name); }
  get icon() { return this.cfg.icon || (this.e && this.at(this.e, 'icon')) || this.k.icon; }
  call(d, s, data) { return this._hass.callService(d, s, data); }
  url(p) { return p && this._hass.hassUrl ? this._hass.hassUrl(p) : p; }

  _render() {
    if (!this._hass || !this.k) return;
    let body;
    try { body = this.k.domains && !this.e ? `<div class="nc tile" style="--rows:3;padding:16px"><div class="in" style="display:grid;align-content:center;gap:6px"><span class="ic">${icn(this.k.icon)}</span><b>${esc(this.k.name)}</b><span style="font-size:12px;color:var(--secondary-text-color)">Choose an entity in the card editor</span></div></div>` : this.k.render(this); this.style.setProperty('--rows', this._grid().rows); } catch (err) { console.error('[nocturne-card]', err); body = `<div class="nc tile" style="--rows:3;padding:16px"><div class="in"><b>nocturne-card</b><span style="font-size:12px;color:var(--n-bad)">${esc(err.message)}</span></div></div>`; }
    this.classList.toggle('sq', this._isSq());
    this.shadowRoot.innerHTML = `<style>${CSS}</style>${body}`;
    if (!this._bound) this._bind();
    if (this.k.big && this.k.big(this.o) && this.o.show_name === false) { const el = this.shadowRoot.querySelector('.nc,.bc'); if (el) el.classList.add('noname'); }
    if (this.o.transparent && canClear(this.k, this.o)) { const el = this.shadowRoot.querySelector('.nc,.bc,.lc'); if (el) el.classList.add('clear'); }
    if (iconHidden(this.k, this.o)) { const el = this.shadowRoot.querySelector('.nc,.bc,.lc'); if (el) el.classList.add('noicon'); }
    this._bigIcon();
    if (this.k.after) this.k.after(this, this.shadowRoot);
    this._corners();
    this._dirty = false;
  }

  /* icon_style: large. The tile's own icon moves into a layer behind the text, so its tap action, colour and animation come with it */
  _bigIcon() {
    const k = this.k, o = this.o; if (!k.big || o.icon_style !== 'large' || o.size === 'wide' || !k.big(o) || iconHidden(k, o)) return;
    const el = this.shadowRoot.querySelector('.nc,.bc'); if (!el) return;
    const ic = el.querySelector(':scope > .disc, :scope > .in .ic, :scope > .face .ic, :scope > .grid > .imgcell'); if (!ic) return;
    const inner = ic.classList.contains('disc') ? ic.querySelector('.ic') : ic, wrap = document.createElement('div');
    wrap.className = 'lgw';
    wrap.style.cssText = `--ics:${clamp(+o.icon_scale || 70, 30, 120)};--ica:${clamp(+o.icon_transparency || 0, 0, 90)}`;
    ic.classList.add('lgi'); if (inner.classList.contains('lit') && (el.classList.contains('on') || el.classList.contains('sc'))) ic.classList.add('glow');
    el.classList.add('lg'); wrap.appendChild(ic); el.insertBefore(wrap, el.querySelector(':scope > .in, :scope > .face, :scope > .grid, :scope > .lbl'));
  }

  /* ---- interaction ---- */
  _bind() {
    this._bound = true; const r = this.shadowRoot;
    r.addEventListener('click', ev => {
      const t = ev.target.closest('[data-svc]');
      if (t) { ev.stopPropagation(); const [d, s] = t.dataset.svc.split('.'); this.call(d, s, JSON.parse(t.dataset.d || '{}')); t.classList.add('fired'); setTimeout(() => t.classList.remove('fired'), 700); return; }
      const a = ev.target.closest('[data-act]');
      if (a) { ev.stopPropagation(); this._act(a.dataset.act, a.dataset.e || this.e, a); return; }
      if (ev.target.closest('input,select,textarea,a,.mc,.pad')) return;
      if (this._held) { this._held = false; return; }
      this._action(this.cfg.tap_action || (this.k.tapFor ? this.k.tapFor(this) : this.k.tap) || { action: 'more-info' });
    });
    r.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[role=button],[role=switch]')) { ev.preventDefault(); ev.target.click(); } });
    r.addEventListener('input', ev => { const i = ev.target; if (!i.matches || !i.matches('input.sl')) return; this._busy = true; i.style.setProperty('--p', ((i.value - i.min) / (i.max - i.min)) * 100 + '%'); const lab = i.closest('.nc,.bc'); if (lab) lab.style.setProperty('--lv', i.value + '%'); });
    r.addEventListener('change', ev => { const i = ev.target; if (!i.matches || !i.matches('input.sl[data-sl]')) return; const [d, s] = i.dataset.sl.split('.'); const data = JSON.parse(i.dataset.d || '{}'); data[i.dataset.key] = Math.round(parseFloat(i.value) * parseFloat(i.dataset.scale || 1) * 100) / 100; this.call(d, s, data); this._busy = false; setTimeout(() => this._dirty && this._update(true), 400); });
    r.addEventListener('pointerup', () => { if (this._busy) { this._busy = false; setTimeout(() => this._dirty && this._update(true), 400); } });
    let timer;
    r.addEventListener('pointerdown', ev => { if (ev.target.closest('input,select,button,[data-svc],.mc,.pad')) return; const hold = this.cfg.hold_action || (this.k.holdFor ? this.k.holdFor(this) : this.k.hold); if (!hold || hold.action === 'none') return; timer = setTimeout(() => { this._held = true; this._action(hold); }, 500); });
    ['pointerup', 'pointerleave', 'pointercancel', 'scroll'].forEach(n => r.addEventListener(n, () => clearTimeout(timer)));
  }
  _act(a, id, el) {
    const e = id || this.e;
    if (a === 'toggle') return this.toggle(e);
    if (a === 'more-info') return fire(this, 'hass-more-info', { entityId: e });
    if (a === 'popup') return this._action({ action: 'popup' });
    if (this.k.act) this.k.act(this, a, e, el);
  }
  toggle(id) {
    const d = dom(id), s = this.st(id);
    if (this.k.toggle) return this.k.toggle(this, id);
    if (d === 'lock') return this.call('lock', s === 'locked' ? 'unlock' : 'lock', { entity_id: id });
    if (d === 'climate') return this.call('climate', s === 'off' ? 'turn_on' : 'turn_off', { entity_id: id });
    if (d === 'media_player') return this.call('media_player', ['off', 'unavailable'].includes(s) ? 'turn_on' : 'turn_off', { entity_id: id });
    if (d === 'scene' || d === 'script') return this.call(d, 'turn_on', { entity_id: id });
    if (d === 'button' || d === 'input_button') return this.call(d, 'press', { entity_id: id });
    if (d === 'vacuum') return this.call('vacuum', s === 'cleaning' ? 'return_to_base' : 'start', { entity_id: id });
    if (d === 'alarm_control_panel') return fire(this, 'hass-more-info', { entityId: id });
    return this.call('homeassistant', 'toggle', { entity_id: id });
  }
  _action(cfg) {
    const a = cfg.action || 'more-info', e = cfg.entity || this.e;
    if (a === 'none') return;
    if (a === 'toggle') return this.toggle(e);
    if (a === 'more-info') return fire(this, 'hass-more-info', { entityId: e });
    if (a === 'navigate') { history.pushState(null, '', cfg.navigation_path); return window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
    if (a === 'url') return window.open(cfg.url_path, cfg.new_tab === false ? '_self' : '_blank');
    if (a === 'perform-action' || a === 'call-service') { const [d, s] = String(cfg.perform_action || cfg.service).split('.'); return this.call(d, s, Object.assign({}, cfg.data || cfg.service_data, cfg.target || {})); }
    if (a === 'popup' && this.k.popup) return this.k.popup(this);
    if (a === 'popup') return fire(this, 'hass-more-info', { entityId: e });
  }

  _grid() { if (!this.k) return { columns: 6, rows: 3 }; const g = this.k.gridFor ? this.k.gridFor(this) : this.k.grid; return { columns: ['wide', 'slim'].includes(this.o.size) ? 12 : g.columns, rows: g.rows }; }
  /* square tiles: the height follows the width, so the tile needs no fixed number of rows */
  _isSq() {
    const k = this.k; if (!(k && this.o.square && k.square && k.square(this.o))) return false;
    /* a kind with its own size setting stays square at any width, unless a fixed number of rows was chosen: then it fits that space */
    return k.ownSquare ? typeof ((this.cfg && this.cfg.grid_options) || {}).rows !== 'number' : this._grid().columns <= 6;
  }
  getCardSize() { return this._grid().rows; }
  getGridOptions() { const g = this._grid(); const min = (this.k && this.k.minColumns) || 3; return this._isSq() || (this.k && this.k.autoRows && this.k.autoRows(this.o)) ? { columns: g.columns, rows: 'auto', min_columns: min } : { columns: g.columns, rows: g.rows, min_columns: min, min_rows: 2 }; }
}
