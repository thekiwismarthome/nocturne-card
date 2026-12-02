/* ============ floating menu: page buttons that float over the dashboard, in six animated styles ============ */
const MENU_STYLES = [['orb', 'Orb'], ['liquid', 'Liquid'], ['pill', 'Growing pill'], ['dock', 'Dock'], ['notch', 'Notch'], ['bloom', 'Bloom']];
const MENU_EDGES = [['bottom', 'Bottom'], ['top', 'Top'], ['left', 'Left'], ['right', 'Right']];

/* ---- the pages of the dashboard, used when no buttons are listed ---- */
const MENU_VIEWS = {};
const menuDash = () => location.pathname.split('/')[1] || 'lovelace';
function menuViewItems(cfg, dash, user) {
  const may = v => v.visible === undefined || v.visible === true || (Array.isArray(v.visible) && v.visible.some(x => x.user === user));
  return ((cfg && cfg.views) || []).map((v, i) => ({ v, i })).filter(x => !x.v.subview && may(x.v))
    .map(({ v, i }) => ({ name: v.title || nice(v.path || 'View ' + (i + 1)), icon: v.icon || 'mdi:view-dashboard', path: `/${dash}/${v.path ?? i}`, first: i === 0 })).slice(0, 8);
}
/* asks once per card (the cached list shows at once), and calls back only if the list has changed */
function menuLoad(owner, hass, changed) {
  const dash = menuDash(); if (!hass || !hass.callWS || owner._viewsFor === dash) return;
  owner._viewsFor = dash;
  const keep = list => { const was = JSON.stringify(MENU_VIEWS[dash]); MENU_VIEWS[dash] = list; if (JSON.stringify(list) !== was) changed(); };
  Promise.resolve(hass.callWS({ type: 'lovelace/config', url_path: dash === 'lovelace' ? null : dash })).then(cfg => keep(menuViewItems(cfg, dash, hass.user && hass.user.id))).catch(() => keep(MENU_VIEWS[dash] || []));
}

/* which button is the page being shown (the longest matching path); -1 if none */
const menuPath = p => { let s = String(p || '').split(/[?#]/)[0]; try { s = decodeURI(s); } catch (_) {} return s.replace(/\/+$/, ''); };
function menuActive(items, path) {
  const here = menuPath(path), dash = here.split('/')[1] || 'lovelace'; let best = -1, len = 0;
  items.forEach((it, i) => { const p = menuPath(it.path); if (p && (here === p || here.startsWith(p + '/')) && p.length > len) { best = i; len = p.length; } });
  /* a dashboard address without a page, or page 0, is the first page */
  if (here === '/' + dash || here === `/${dash}/0`) {
    const f = (MENU_VIEWS[dash] || []).find(v => v.first), want = [f && menuPath(f.path), `/${dash}/0`];
    const i = items.findIndex(it => want.includes(menuPath(it.path))); if (i >= 0) return i;
  }
  return best;
}
/* remembers the page we just came from, so the menu on the new page can animate across from it */
let MENU_MOVE = { from: null, to: null, at: 0 }, MENU_TAP = 0;
function menuTrack() {
  if (MENU_MOVE.to !== location.pathname) MENU_MOVE = { from: MENU_MOVE.to, to: location.pathname, at: Date.now() };
  return Date.now() - MENU_MOVE.at < 1500 ? MENU_MOVE.from : null;
}
window.addEventListener('location-changed', menuTrack);

const menuStill = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const menuAnim = o => menuStill() ? 'off' : o.animation;
const menuEdge = o => window.innerWidth < 768 && o.edge_phone !== 'same' ? o.edge_phone : o.edge;
/* icons sized by the menu's CSS (icn() would pin them to one size) */
const menuIcon = (n, cls = '') => `<ha-icon class="${cls}" icon="${esc(mdi(n))}"></ha-icon>`;
const menuUp = (el, tags) => { let n = el; while (n) { if (tags.includes(n.tagName)) return n; n = n.assignedSlot || n.parentNode || n.host; } return null; };

/* ---- placing ---- */
/* the live menu covers the dashboard's own area: right of Home Assistant's sidebar and below its header */
function menuCover(m) {
  if (!m.live) return;
  const area = menuUp(m.c, ['HUI-VIEW-CONTAINER']), r = area && area.getBoundingClientRect(), top = menuUp(m.c, ['HUI-ROOT']), head = top && top.shadowRoot && top.shadowRoot.querySelector('.header');
  Object.assign(m.root.style, { left: (r && r.width ? r.left : 0) + 'px', width: r && r.width ? r.width + 'px' : '100%', top: (head ? head.offsetHeight : 0) + 'px' });
}
function menuPlace(m) {
  menuCover(m);
  const o = m.c.o, W = m.root.clientWidth, H = m.root.clientHeight; if (!W || !H) return false;
  if (m.fab) { menuFan(m, W, H); return true; }
  const p = m.edge, vert = p === 'left' || p === 'right', t = clamp(+o.along, 0, 100) / 100, gap = clamp(+o.offset || 0, 0, 80), bar = m.bar, st = bar.style, room = (vert ? H : W) - 16;
  let sz = clamp(+o.button_size || 48, 30, 72);
  const fit = () => {
    st.setProperty('--sz', sz + 'px'); if (m.style === 'notch') st.setProperty('--pad', Math.ceil(sz * .55) + 'px');
    if (m.style !== 'pill') return vert ? bar.offsetHeight : bar.offsetWidth;
    /* the pill grows with the chosen name, so measure it with the longest one open */
    const long = Math.max(0, ...m.btns.map(b => b.querySelector('.mlb').scrollWidth)); st.setProperty('--lw', long + 2 + 'px');
    return vert ? bar.offsetHeight : m.btns.length * (sz + 4) + 24 + long;
  };
  while (fit() > room && sz > 28) sz--;
  m.sz = sz; st.left = st.right = st.top = st.bottom = st.transform = st.margin = '';
  const w = bar.offsetWidth, h = bar.offsetHeight, side = vert ? p : (p === 'top' ? 'top' : 'bottom');
  st[side] = gap + 'px';
  const axis = vert ? 'top' : 'left';
  if (m.style === 'pill') { st[axis] = t * 100 + '%'; st.transform = `translate${vert ? 'Y' : 'X'}(${-t * 100}%)`; st[vert ? 'marginTop' : 'marginLeft'] = 12 - t * 24 + 'px'; }
  else st[axis] = 12 + t * Math.max(0, (vert ? H - h : W - w) - 24) + 'px';
  menuLight(m);
  return true;
}
/* bloom: an arc of buttons that opens away from the edge, turning toward the middle near a corner; a second arc if one is full */
function menuFan(m, W, H) {
  const o = m.c.o, p = m.edge, t = clamp(+o.along, 0, 100) / 100, gap = clamp(+o.offset || 0, 0, 80), sz = clamp(+o.button_size || 48, 30, 56), F = Math.round(sz * 1.2), vert = p === 'left' || p === 'right', lab = o.labels !== false;
  const fx = p === 'left' ? gap : p === 'right' ? W - F - gap : 12 + t * (W - F - 24), fy = p === 'top' ? gap : p === 'bottom' ? H - F - gap : 12 + t * Math.max(0, H - F - 24);
  Object.assign(m.fab.style, { left: fx + 'px', top: fy + 'px', width: F + 'px', height: F + 'px' }); m.fab.style.setProperty('--sz', sz + 'px');
  m.btns.forEach(b => b.style.setProperty('--sz', sz + 'px'));
  const n = m.btns.length, cx = fx + F / 2, cy = fy + F / 2, base = { bottom: -90, top: 90, left: 0, right: 180 }[p], turn = (0.5 - t) * (p === 'bottom' || p === 'left' ? 1 : -1);
  const span = 180 - 90 * Math.abs(t - .5) * 2, mid = base + turn * 90, space = sz + (lab ? 24 : 6), rad = span * Math.PI / 180;
  /* near is the closest ring that keeps the buttons and their names clear of the round button */
  const near = F / 2 + sz / 2 + (lab ? 28 : 14), fits = r => Math.floor(rad / (2 * Math.asin(Math.min(1, space / (2 * r)))) + 1e-6) + 1, limit = Math.max(near, Math.min(vert ? W : H, 420) * .6);
  const r0 = Math.min(limit, Math.max(near, space / (2 * Math.sin(rad / Math.max(1, n - 1) / 2))));
  let rings = [[n, r0]];
  if (fits(r0) < n) { const r1 = near + 4, n1 = Math.min(n - 1, Math.max(2, fits(r1))); rings = [[n1, r1], [n - n1, r1 + space + 8]]; }
  let i = 0;
  rings.forEach(([k, r], j) => { for (let q = 0; q < k; q++, i++) {
    const f = k === 1 ? .5 : j ? (q + .5) / k : q / (k - 1), a = (mid - span / 2 + span * f) * Math.PI / 180, b = m.btns[i];
    b.dataset.x = clamp(cx + r * Math.cos(a) - sz / 2, 4, W - sz - 4); b.dataset.y = clamp(cy + r * Math.sin(a) - sz / 2, 4, H - sz - (lab ? 20 : 4));
  } });
  const at = m.btns.map(b => [+b.dataset.x, +b.dataset.y]);
  if (at.some(([x, y], i) => Math.hypot(x + sz / 2 - cx, y + sz / 2 - cy) < (F + sz) / 2 - 1 || at.some((q, j) => j > i && Math.hypot(x - q[0], y - q[1]) < sz - 1))) {
    const free = menuSpots(n, cx, cy, W, H - sz - (lab ? 20 : 4), sz, near, space, base) || menuSpots(n, cx, cy, W, H - sz - (lab ? 20 : 4), sz, near, sz + 2, base);
    if (free) m.btns.forEach((b, k) => { b.dataset.x = free[k][0]; b.dataset.y = free[k][1]; });
  }
  m.home = [cx - sz / 2, cy - sz / 2]; menuFly(m);
}
/* in a corner or on a narrow screen the arcs can run out of room: then use only the parts of each arc that are on the screen, adding arcs as needed */
function menuSpots(n, cx, cy, W, maxY, sz, near, space, base) {
  const out = [];
  for (let r = near + 4; out.length < n && r < Math.max(W, maxY); r += space + 8) {
    const fit = [];
    for (let d = -90; d <= 90; d++) {
      const a = (base + d) * Math.PI / 180, x = cx + r * Math.cos(a) - sz / 2, y = cy + r * Math.sin(a) - sz / 2;
      if (x >= 4 && x <= W - sz - 4 && y >= 4 && y <= maxY && fit.every(q => Math.hypot(x - q[0], y - q[1]) >= space)) fit.push([x, y]);
    }
    const k = Math.min(n - out.length, fit.length);
    for (let i = 0; i < k; i++) out.push(fit[k === 1 ? (fit.length - 1) >> 1 : Math.round(i * (fit.length - 1) / (k - 1))]);
  }
  return out.length === n ? out : null;
}
function menuFly(m) {
  m.btns.forEach(b => { b.style.transform = m.open ? `translate(${b.dataset.x}px,${b.dataset.y}px)` : `translate(${m.home[0]}px,${m.home[1]}px) scale(.4)`; b.tabIndex = m.open ? 0 : -1; });
}
function menuOpen(m, on) { if (!m.fab) return; m.open = on; m.root.classList.toggle('open', on); m.fab.setAttribute('aria-expanded', on); if (m.home) menuFly(m); menuIdle(m); }
/* bloom closes by itself once left alone; touching or pointing at its buttons starts the count again */
function menuIdle(m) {
  clearTimeout(m.closer); const o = m.c.o;
  if (m.open && o.auto_close !== false) m.closer = setTimeout(() => menuOpen(m, false), clamp(+o.close_after || 5, 1, 60) * 1000);
}

/* ---- the highlight ---- */
function menuLight(m, from) {
  if (m.fab) return;
  const b = m.btns[m.cur], ind = m.ind, p = m.edge, vert = p === 'left' || p === 'right';
  m.btns.forEach(x => { x.style.removeProperty('--ox'); x.style.removeProperty('--oy'); });
  if (m.style === 'notch') return menuNotch(m);
  ind.style.opacity = b ? 1 : 0; if (!b) return;
  const x = b.offsetLeft, y = b.offsetTop, w = b.offsetWidth, h = b.offsetHeight;
  const set = (X, Y, W, H) => { ind.style.transform = `translate(${X}px,${Y}px)`; ind.style.width = W + 'px'; ind.style.height = H + 'px'; };
  clearTimeout(m.settle);
  if (m.style === 'orb') {
    const D = m.sz * 1.1, cx = x + w / 2, cy = y + h / 2, lift = m.sz * .42;
    const X = p === 'left' ? cx + lift : p === 'right' ? cx - lift : cx, Y = p === 'top' ? cy + lift : p === 'bottom' ? cy - lift : cy;
    b.style.setProperty('--ox', X - cx + 'px'); b.style.setProperty('--oy', Y - cy + 'px'); set(X - D / 2, Y - D / 2, D, D);
    if (from != null && m.anim === 'full') { ind.classList.remove('land'); void ind.offsetWidth; ind.classList.add('land'); }
    return;
  }
  const a = m.btns[from];
  if (m.style === 'liquid' && a && m.anim === 'full') {
    /* first stretch across both buttons, then snap onto the new one */
    const X = Math.min(a.offsetLeft, x), Y = Math.min(a.offsetTop, y), R = Math.max(a.offsetLeft + a.offsetWidth, x + w), B = Math.max(a.offsetTop + a.offsetHeight, y + h);
    ind.classList.remove('settle'); set(vert ? X + 6 : X, vert ? Y : Y + 6, vert ? R - X - 12 : R - X, vert ? B - Y : B - Y - 12);
    m.settle = setTimeout(() => { ind.classList.add('settle'); set(x, y, w, h); }, 190); return;
  }
  set(x, y, w, h);
}
/* notch: the chosen button rises out of the bar, joined to it by light in the button's own colour (a swell, or a melt).
   Everything is drawn as if the bar were at the bottom: u runs along it, v goes into it from the side that faces the page.
   One transform turns that to the other edges. */
function menuNotchLayers(id, look) {
  const stop = (o, a, cls = 'c') => `<stop offset="${o}" class="${cls}" stop-opacity="${a}"/>`;
  return `<svg class="nfx" aria-hidden="true"><defs>
    <clipPath id="nb${id}"><rect class="inbar"/></clipPath>
    <clipPath id="nc${id}"><rect class="inbar"/><rect class="above"/></clipPath>
    <radialGradient id="np${id}" gradientUnits="userSpaceOnUse">${stop(0, 1)}${stop(.35, .72)}${stop(.7, .25)}${stop(1, 0)}</radialGradient>
    <linearGradient id="ne${id}" gradientUnits="userSpaceOnUse">${stop(0, 0)}${stop(.5, 1, 'w')}${stop(1, 0)}</linearGradient>
    <linearGradient id="nd${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0">${stop(0, 1)}${stop(.55, .7)}${stop(1, 0)}</linearGradient>
    <radialGradient id="ng${id}"><stop offset="0" stop-color="#fff"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="nm${id}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1600" height="1600"><ellipse class="fade" fill="url(#ng${id})"/></mask>
    <filter id="ns${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>
  </defs><g class="nmap"><g clip-path="url(#nc${id})"><g class="nlight">
    <g clip-path="url(#nb${id})"><ellipse class="pool" fill="url(#np${id})"/></g><path class="edge" stroke="url(#ne${id})"/>
    <g mask="url(#nm${id})">${look === 'melt' ? `<path class="drip" fill="url(#nd${id})"/>` : `<path class="wave2" fill="url(#nd${id})" filter="url(#ns${id})"/><path class="wave" fill="url(#nd${id})"/><path class="crest" stroke="url(#ne${id})"/>`}</g>
  </g></g></g></svg>`;
}
/* the sizes in u and v; rise 0 keeps the button inside the bar, 100 lifts it just clear */
function menuNotchGeo(m) {
  const vert = m.edge === 'left' || m.edge === 'right', L = vert ? m.bar.offsetHeight : m.bar.offsetWidth, T = vert ? m.bar.offsetWidth : m.bar.offsetHeight, D = m.sz * .92;
  const rise = clamp(+(m.c.o.rise ?? 55), 0, 100) / 100;
  return { vert, L, T, D, bv: T / 2 - rise * (T / 2 + D / 2 + 12) };
}
/* from u (along) and v (across) to x and y inside the bar */
const menuXY = (edge, T, u, v) => edge === 'bottom' ? [u, v] : edge === 'top' ? [u, T - v] : edge === 'left' ? [T - v, u] : [v, u];
function menuNotchDraw(m, now = 0) {
  if (!m.n) return;
  const { vert, L, T, D, bv } = menuNotchGeo(m), sz = m.sz, { b: bu, p: pu, g } = m.n, E = Math.round(sz * 1.6), R = Math.min(24, T / 2), lo = R * .6, hi = L - lo;
  const svg = m.bar.querySelector('.nfx'), q = s => svg.querySelector(s), set = (n, a) => { for (const k in a) n.setAttribute(k, a[k]); }, f = n => n.toFixed(1), keep = u => clamp(u, lo, hi), mix = (a, b, k) => a + (b - a) * k;
  const W = (vert ? T : L) + 2 * E, H = (vert ? L : T) + 2 * E;
  Object.assign(svg.style, { left: -E + 'px', top: -E + 'px', width: W + 'px', height: H + 'px' });
  const turn = { bottom: '1,0,0,1,0,0', top: `1,0,0,-1,0,${T}`, left: `0,1,-1,0,${T},0`, right: '0,1,1,0,0,0' }[m.edge];
  set(q('.nmap'), { transform: `translate(${E},${E}) matrix(${turn})` });
  svg.querySelectorAll('.inbar').forEach(r => set(r, { x: 0, y: 0, width: L, height: T, rx: R }));
  /* nothing is drawn past the ends of the bar, above it or on it */
  set(q('.above'), { x: lo, y: -E, width: Math.max(0, hi - lo), height: E + R });
  q('.nlight').setAttribute('opacity', clamp(+m.c.o.glow || 75, 0, 100) / 100 * g);
  const pr = sz * 1.75 + Math.abs(bu - pu) / 2;
  set(q(`#np${m.c._id}`), { cx: pu, cy: 2, r: pr }); set(q('.pool'), { cx: pu, cy: 2, rx: pr, ry: pr });
  set(q(`#ne${m.c._id}`), { x1: pu - sz * 1.5, x2: pu + sz * 1.5, y1: 0, y2: 0 });
  q('.edge').setAttribute('d', `M ${f(keep(pu - sz * 1.5))} .8 H ${f(keep(pu + sz * 1.5))}`);
  set(q('.fade'), { cx: pu, cy: -34, rx: D * 1.75, ry: 34 + T * .68 });
  const down = q(`#nd${m.c._id}`);
  if (q('.drip')) {
    const a = clamp(-D * .2, bv - D * .3, bv + D * .08), hx = Math.sqrt(Math.max(0, (D / 2) ** 2 - (a - bv) ** 2)) - .5, foot = T * .42, c1 = mix(a, 0, .75);
    q('.drip').setAttribute('d', `M ${f(bu - hx)} ${f(a)} C ${f(bu - hx * .9)} ${f(c1)} ${f(keep(pu - D * .66))} -1 ${f(keep(pu - D * 1.35))} 3 L ${f(keep(pu - D * .8))} ${f(foot)} L ${f(keep(pu + D * .8))} ${f(foot)} L ${f(keep(pu + D * 1.35))} 3 C ${f(keep(pu + D * .66))} -1 ${f(bu + hx * .9)} ${f(c1)} ${f(bu + hx)} ${f(a)} Z`);
    set(down, { y1: a, y2: foot });
  } else {
    /* the hill flattens as the button is set lower, so at 0 nothing sticks out of the bar */
    const up = Math.min(1, clamp(+(m.c.o.rise ?? 55), 0, 100) / 55), h = clamp(-bv + D * .08, D * .34 * up, 80), breathe = m.anim === 'full' ? Math.sin(now / 500) * 1.5 * up : 0;
    /* each side of the hill narrows as it nears an end of the bar, so it always comes down onto it */
    const hill = (hh, s) => {
      const left = Math.min(s, Math.max(4, (pu - lo) / 2.3)), right = Math.min(s, Math.max(4, (hi - pu) / 2.3)), pts = [];
      for (let i = -30; i <= 30; i++) { const k = Math.exp(-((i / 10) ** 2)); pts.push(`${f(keep(pu + i / 10 * (i < 0 ? left : right) + (bu - pu) * k))} ${f(1 - hh * k)}`); }
      return { top: 'M ' + pts.join(' L '), all: `M ${f(keep(pu - left * 3))} ${f(T * .6)} L ${pts.join(' L ')} L ${f(keep(pu + right * 3))} ${f(T * .6)} Z` };
    };
    const near = hill(h + breathe, D * .62);
    q('.wave').setAttribute('d', near.all); q('.crest').setAttribute('d', near.top); q('.wave2').setAttribute('d', hill(h * 1.25 - breathe, D * .85).all);
    set(down, { y1: -h, y2: T * .55 });
  }
  const [x, y] = menuXY(m.edge, T, bu, bv);
  Object.assign(m.ind.style, { opacity: g, width: D + 'px', height: D + 'px', transform: `translate(${x - D / 2}px,${y - D / 2}px)` });
  /* the chosen icon rides on the button */
  const cur = m.btns[m.cur];
  if (cur) { cur.style.setProperty('--ox', x - cur.offsetLeft - cur.offsetWidth / 2 + 'px'); cur.style.setProperty('--oy', y - cur.offsetTop - cur.offsetHeight / 2 + 'px'); }
}
function menuNotch(m) {
  const b = m.btns[m.cur], { vert } = menuNotchGeo(m);
  const at = b ? (vert ? b.offsetTop + b.offsetHeight / 2 : b.offsetLeft + b.offsetWidth / 2) : (m.n ? m.n.b : 0);
  cancelAnimationFrame(m.raf);
  const still = !m.n || !m.n.g || !b || m.anim === 'off' || m.root.classList.contains('noanim');
  m.from = still ? null : { b: m.n.b, p: m.n.p, t: performance.now() };
  if (still) m.n = { b: at, p: at, g: b ? 1 : 0 };
  m.to = at; menuNotchDraw(m); menuNotchRun(m);
}
/* the move from one button to the next, and (swell, full animation) a slow breathing once it has arrived */
function menuNotchRun(m) {
  const breathing = () => m.anim === 'full' && m.c.o.notch_look !== 'melt' && m.n.g;
  if (!m.from && !breathing()) return;
  let drawn = 0;
  const out = t => 1 - (1 - t) ** 3, back = t => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2, mix = (a, b, k) => a + (b - a) * k;
  const step = now => {
    /* a card that has been taken off the page, or drawn again, stops animating */
    if (!m.root.isConnected) return;
    const moving = !!m.from;
    if (moving) {
      const full = m.anim === 'full', t = clamp((now - m.from.t) / (full ? 620 : 180), 0, 1);
      /* the button leads and the light on the bar follows, so the join stretches and then settles */
      m.n = { b: mix(m.from.b, m.to, full ? out(clamp(t / .65, 0, 1)) : out(t)), p: mix(m.from.p, m.to, full ? back(clamp((t - .08) / .92, 0, 1)) : out(t)), g: 1 };
      if (t === 1) { m.from = null; m.n = { b: m.to, p: m.to, g: 1 }; }
    }
    /* breathing is redrawn about twenty times a second, to go easy on tablets */
    if (moving || now - drawn > 48) { drawn = now; menuNotchDraw(m, now); }
    if (m.from || breathing()) m.raf = requestAnimationFrame(step);
  };
  m.raf = requestAnimationFrame(step);
}
function menuSelect(m, i) {
  const from = m.cur; if (from === i) return; m.cur = i;
  m.btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'page' : 'false'));
  if (m.style === 'dock' && m.anim === 'full' && m.btns[i]) { const b = m.btns[i]; b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); }
  if (!['dock', 'pill', 'bloom'].includes(m.style)) menuLight(m, from);
}
/* dock: the buttons swell under the finger or pointer */
function menuMagnify(m) {
  const rest = () => m.btns.forEach(b => { b.style.transform = ''; });
  m.bar.addEventListener('pointermove', e => {
    const vert = m.edge === 'left' || m.edge === 'right', r = m.bar.getBoundingClientRect();
    m.btns.forEach(b => { const mid = vert ? r.top + b.offsetTop + b.offsetHeight / 2 : r.left + b.offsetLeft + b.offsetWidth / 2, d = Math.abs((vert ? e.clientY : e.clientX) - mid); b.style.transform = `scale(${(1 + .45 * Math.max(0, 1 - d / 110)).toFixed(3)})`; });
  });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => m.bar.addEventListener(n, rest));
}

kind({
  id: 'menu', name: 'Floating menu', title: 'Menu', icon: 'menu', noEntity: true, noName: true, noIcon: true, noImage: true, noClear: true, noCorners: true, noActions: true, noWatch: true,
  grid: { columns: 12, rows: 1 }, autoRows: () => true, minColumns: 3, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [
    { k: 'menu_style', l: 'Style', t: 'select', o: MENU_STYLES, d: 'orb' },
    { k: 'items', l: 'Buttons (leave empty to show the pages of this dashboard)', t: 'list', fields: {
      name: { label: 'Name', selector: { text: {} } },
      icon: { label: 'Icon', selector: { icon: {} } },
      path: { label: 'Page to open', selector: { navigation: {} } },
      action: { label: 'Or run an action instead', selector: { ui_action: {} } } } },
    { k: 'animation', l: 'Animation (Light or Off for slower devices)', t: 'seg', o: [['full', 'Full'], ['light', 'Light'], ['off', 'Off']], d: 'full' },
    { k: 'edge', l: 'Screen edge', t: 'seg', o: MENU_EDGES, d: 'bottom' },
    { k: 'edge_phone', l: 'Screen edge on a phone', t: 'seg', o: [['same', 'The same'], ...MENU_EDGES], d: 'same' },
    { k: 'along', l: 'Position along the edge (0 = left or top, 100 = right or bottom)', t: 'range', min: 0, max: 100, u: '%', d: 50 },
    { k: 'offset', l: 'Gap from the edge', t: 'range', min: 0, max: 48, u: 'px', d: 12 },
    { k: 'button_size', l: 'Button size', t: 'range', min: 36, max: 64, u: 'px', d: 48 },
    /* the growing pill is how its name shows which page is open, so it always has names */
    { k: 'labels', l: 'Show the names', t: 'sw', d: true, when: c => c.menu_style !== 'pill' },
    { k: 'blur', l: 'Glass blur', t: 'sw', d: true, when: c => c.animation === 'full' && !c.transparent },
    { ...TRANSPARENT },
    { k: 'notch_look', l: 'How the button joins the bar', t: 'seg', o: [['swell', 'Swell'], ['melt', 'Melt']], d: 'swell', when: c => c.menu_style === 'notch' },
    { k: 'rise', l: 'How far the button rises (0 = inside the bar)', t: 'range', min: 0, max: 100, u: '%', d: 55, when: c => c.menu_style === 'notch' },
    { k: 'glow', l: 'Glow strength', t: 'range', min: 10, max: 100, u: '%', d: 75, when: c => c.menu_style === 'notch' },
    { k: 'auto_close', l: 'Close by itself', t: 'sw', d: true, when: c => c.menu_style === 'bloom' },
    { k: 'close_after', l: 'Close after', t: 'range', min: 1, max: 30, u: 's', d: 5, when: c => c.menu_style === 'bloom' && c.auto_close !== false },
    { k: 'make_room', l: 'Leave room where this card sits (put it last, so the menu does not cover the bottom cards)', t: 'sw', d: true, when: c => c.edge === 'bottom' || c.edge_phone === 'bottom' },
  ],
  render(c) {
    const o = c.o, own = [].concat(o.items || []).filter(Boolean);
    menuLoad(c, c.hass, () => { if (c.isConnected) c.refresh(); });
    const items = own.length ? own : (MENU_VIEWS[menuDash()] || []); c._items = items;
    const live = !c.preview, style = MENU_STYLES.some(s => s[0] === o.menu_style) ? o.menu_style : 'orb', anim = menuAnim(o), edge = menuEdge(o), vert = edge === 'left' || edge === 'right', fan = style === 'bloom';
    const high = fan ? 300 : vert ? Math.max(260, items.length * 62 + 60) : 170;
    if (!items.length) return live ? '<div class="mroom"></div>' : '<div class="mstage" style="height:90px"><span class="mmsg">Add buttons in the card editor</span></div>';
    const cls = `ms-${style} ${style === 'notch' && o.notch_look === 'melt' ? 'look-melt' : ''} e-${edge} ${vert ? 'ev' : 'eh'} an-${anim} noanim ${live ? 'live' : ''} ${style !== 'pill' && o.labels === false ? 'mnolbl' : ''} ${o.blur !== false && anim === 'full' && !o.transparent ? 'mblur' : ''} ${o.transparent ? 'mclear' : ''}`;
    const look = o.notch_look === 'melt' ? 'melt' : 'swell', layers = style === 'notch' ? menuNotchLayers(c._id, look) : '';
    const btns = items.map((it, i) => { const name = it.name || nice(menuPath(it.path).split('/').pop() || 'Button ' + (i + 1)); return `<button class="mit ${fan ? 'fly' : ''}" style="--i:${i}" data-act="mgo" data-i="${i}" aria-label="${esc(name)}" title="${esc(name)}">${menuIcon(it.icon || 'circle-medium')}<span class="mlb">${esc(name)}</span></button>`; }).join('');
    const root = `<div class="mr ${cls}" style="--mg:${clamp(+o.glow || 75, 0, 100) / 100}">${fan ? '<div class="mscrim" data-act="mclose"></div>' : ''}<div class="mbar">${layers}<i class="mind"></i>${btns}</div>${fan ? `<button class="mfab" data-act="mfab" aria-label="Menu" aria-expanded="false">${menuIcon('menu', 'm')}${menuIcon('close', 'x')}</button>` : ''}</div>`;
    return live ? `<div class="mroom"></div>${root}` : `<div class="mstage" style="height:${high}px">${root}</div>`;
  },
  after(c, shadow) {
    if (c._menuStop) c._menuStop();
    const root = shadow.querySelector('.mr'); if (!root || !c.isConnected) return;
    const style = root.className.match(/ms-(\w+)/)[1];
    const m = c._menu = { c, root, style, anim: menuAnim(c.o), edge: menuEdge(c.o), live: !c.preview, bar: root.querySelector('.mbar'), ind: root.querySelector('.mind'), btns: [...root.querySelectorAll('.mit')], fab: root.querySelector('.mfab'), cur: -1, open: false, sz: +c.o.button_size || 48 };
    const room = shadow.querySelector('.mroom'), items = c._items;
    const here = menuActive(items, location.pathname), prev = menuTrack(), was = m.live && prev ? menuActive(items, prev) : -1;
    /* draw the menu as it was on the last page without animating, then move to where it is now */
    const start = !m.live ? Math.max(0, here) : (was >= 0 && m.anim !== 'off' ? was : here);
    m.cur = start; m.btns.forEach((b, k) => b.setAttribute('aria-current', k === start ? 'page' : 'false'));
    const place = () => {
      if (m.live && menuEdge(c.o) !== m.edge) return c.refresh();
      if (!menuPlace(m)) return;
      if (room) room.style.height = m.live && c.o.make_room && m.edge === 'bottom' ? (m.fab || m.bar).offsetHeight + (+c.o.offset || 0) + 'px' : '0px';
    };
    place();
    if (m.fab && m.live && Date.now() - MENU_TAP < 1500 && m.anim !== 'off') menuOpen(m, true);
    let ready = false;
    const go = () => { if (ready || c._menu !== m || !c.isConnected) return; ready = true; m.root.classList.remove('noanim'); if (m.live) menuSelect(m, menuActive(items, location.pathname)); menuOpen(m, false); };
    requestAnimationFrame(() => requestAnimationFrame(go));
    if (style === 'dock' && m.anim === 'full') menuMagnify(m);
    if (m.fab) ['pointermove', 'pointerdown', 'focusin', 'keydown'].forEach(n => m.bar.addEventListener(n, () => menuIdle(m)));
    const moved = () => setTimeout(() => { if (c._menu !== m || !c.isConnected || !m.live) return; menuCover(m); menuOpen(m, false); menuSelect(m, menuActive(items, location.pathname)); }, 0);
    const key = e => { if (e.key === 'Escape') menuOpen(m, false); };
    window.addEventListener('location-changed', moved); window.addEventListener('popstate', moved); window.addEventListener('resize', place); window.addEventListener('keydown', key);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(place); ro.observe(root); const area = m.live && menuUp(c, ['HUI-VIEW-CONTAINER']); if (area) ro.observe(area); }
    c._menuStop = () => { c._menuStop = null; if (ro) ro.disconnect(); cancelAnimationFrame(m.raf); clearTimeout(m.settle); clearTimeout(m.closer); window.removeEventListener('location-changed', moved); window.removeEventListener('popstate', moved); window.removeEventListener('resize', place); window.removeEventListener('keydown', key); };
    c._subs.push(() => c._menuStop && c._menuStop());
  },
  act(c, a, e, el) {
    const m = c._menu; if (!m) return;
    if (a === 'mfab') return menuOpen(m, !m.open);
    if (a === 'mclose') return menuOpen(m, false);
    if (a !== 'mgo') return;
    const i = +el.dataset.i, it = c._items[i]; if (!it) return;
    /* in the editor and in edit mode a tap only shows the animation */
    if (!m.live) { menuSelect(m, i); return menuOpen(m, false); }
    const run = it.action && it.action.action && it.action.action !== 'none';
    el.classList.add('press'); setTimeout(() => el.classList.remove('press'), 180);
    if (m.fab) MENU_TAP = Date.now();
    menuOpen(m, false);
    if (run) return c._action(it.action);
    if (it.path && menuPath(it.path) !== menuPath(location.pathname)) c._action({ action: 'navigate', navigation_path: it.path });
  },
  /* the editor's button: copy the dashboard's pages into the list, to rename, reorder or remove them */
  fill(editor, cfg, hass) {
    if ((cfg.items || []).length) return null;
    menuLoad(editor, hass, () => editor._render());
    const views = MENU_VIEWS[menuDash()] || []; if (!views.length) return null;
    return { text: `Copy this dashboard's pages into the list, to change them: ${views.map(v => v.name).join(', ')}`, apply: next => { next.items = views.map(({ name, icon, path }) => ({ name, icon, path })); } };
  },
});
