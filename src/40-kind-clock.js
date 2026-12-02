/* ============ clock: digital and analogue ============ */
const CLK_DAY = '#ffc15a', CLK_NIGHT = '#9aa7ff';

/* time in the chosen zone: formatters are cached on the card until the settings change */
function clkFmt(c) {
  const h = c._hass, o = c.o, loc = (h.locale && h.locale.language) || navigator.language || 'en';
  const zone = o.timezone || (h.locale && h.locale.time_zone === 'server' && h.config && h.config.time_zone) || undefined;
  const tf = h.locale && h.locale.time_format;
  const key = [loc, zone, o.hour_format, tf].join('|');
  if (c._fk === key) return c._fm;
  let tz = zone, bad = false;
  try { new Intl.DateTimeFormat('en', { timeZone: tz }); } catch (e) { tz = undefined; bad = true; }
  const h12 = o.hour_format === '12' ? true : o.hour_format === '24' ? false : tf === '12' ? true : tf === '24' ? false : !!new Intl.DateTimeFormat(loc, { hour: 'numeric' }).resolvedOptions().hour12;
  const num = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const dp = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: 'numeric', hour12: true });
  const long = new Intl.DateTimeFormat(loc, { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' });
  const short = new Intl.DateTimeFormat(loc, { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' });
  const wk = new Intl.DateTimeFormat(loc, { timeZone: tz, weekday: 'short' }), dn = new Intl.DateTimeFormat(loc, { timeZone: tz, day: 'numeric' });
  const abbr = new Intl.DateTimeFormat(loc, { timeZone: tz, timeZoneName: 'short' });
  const parts = d => Object.fromEntries(num.formatToParts(d).map(x => [x.type, +x.value]));
  const period = d => (dp.formatToParts(d).find(x => x.type === 'dayPeriod') || {}).value || '';
  const pad = n => String(n).padStart(2, '0');
  const hm = d => { const p = parts(d); return h12 ? `${p.hour % 12 || 12}:${pad(p.minute)} ${period(d)}` : `${pad(p.hour)}:${pad(p.minute)}`; };
  c._fk = key;
  return c._fm = { tz, bad, h12, parts, period, pad, hm, long: d => long.format(d), short: d => short.format(d), wk: d => wk.format(d).toUpperCase(), dn: d => dn.format(d), abbr: d => (abbr.formatToParts(d).find(x => x.type === 'timeZoneName') || {}).value || '' };
}

/* the remaining time of a timer entity as H:MM:SS or M:SS */
function clkRemain(c, id, now) {
  const s = c.S(id); if (!s) return null;
  let sec = null;
  if (s.state === 'active' && s.attributes.finishes_at) sec = Math.max(0, Math.ceil((Date.parse(s.attributes.finishes_at) - now) / 1000));
  else if (s.state === 'paused' && s.attributes.remaining) { const m = String(s.attributes.remaining).split(':').map(Number); if (m.length === 3) sec = m[0] * 3600 + m[1] * 60 + Math.floor(m[2]); }
  if (sec == null || isNaN(sec)) return null;
  const hh = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60, p2 = n => String(n).padStart(2, '0');
  return { text: hh ? `${hh}:${p2(mm)}:${p2(ss)}` : `${mm}:${p2(ss)}`, paused: s.state === 'paused' };
}

/* day or night, by the sun, or by the hour when the clock shows another time zone */
function clkNight(c, F) {
  if (!c.o.timezone) { const s = c.st('sun.sun'); if (s) return s === 'below_horizon'; }
  const hr = F.parts(new Date()).hour; return hr < 6 || hr >= 19;
}

/* the weather beside or under the clock: redrawn only when the condition, day or night, or the temperature changes, so the animation runs on */
function clkWeather(c, el) {
  const box = el.querySelector('[data-wx]'); if (!box) return;
  const s = c.S(c.o.weather_entity), ok = s && !['unavailable', 'unknown'].includes(s.state);
  box.hidden = !ok; if (!ok) return;
  const a = s.attributes, hourly = (c._fc.hourly && c._fc.hourly.length ? c._fc.hourly : a.forecast_hourly) || [], cond = wxNow(hourly, s.state);
  const sun = c.st('sun.sun'), hr = new Date().getHours(), night = sun ? sun === 'below_horizon' : hr < 6 || hr >= 19;
  const temp = a.temperature != null ? Math.round(a.temperature) + '°' : '–', key = [cond, night, temp].join('|');
  if (box.dataset.v === key) return;
  box.dataset.v = key; box.setAttribute('aria-label', `${WX_TXT[cond] || nice(cond)}, ${temp}`); box.title = WX_TXT[cond] || nice(cond);
  box.innerHTML = `${wxAnimIcon(cond, night, 'var(--wxs)')}<b>${temp}</b>`;
}

/* a small clock is drawn for 184px and scaled down to the space it gets, so every part shrinks together */
function clkFit(c) {
  const el = c.shadowRoot && c.shadowRoot.querySelector('.clk'); if (!el || el.classList.contains('wide')) return;
  const box = el.querySelector(':scope > .wxw, :scope > .cq'), W = el.clientWidth, H = el.clientHeight; if (!box || !W || !H) return;
  const k = Math.min(1, W / 184, H / 184), css = k < 1 ? `right:auto;bottom:auto;width:${W / k}px;height:${H / k}px;transform:scale(${k});transform-origin:0 0` : '';
  el.classList.toggle('tiny', Math.min(W, H) < 100);
  if (box.dataset.fit !== css) { box.dataset.fit = css; box.style.cssText = css; }
}

function clkDial(o, wide) {
  const mk = o.markers, X = (r, a) => [(100 + r * Math.sin(a * Math.PI / 180)).toFixed(2), (100 - r * Math.cos(a * Math.PI / 180)).toFixed(2)];
  let g = '';
  if (mk !== 'dots') for (let i = 0; i < 60; i++) { const hr = i % 5 === 0, a = i * 6; if (mk === 'numbers' && hr) continue; const p = X(hr ? 80 : 85, a), q = X(90, a); g += `<line class="${hr ? 'mj' : 'mn'}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; }
  if (mk === 'dots') for (let i = 0; i < 12; i++) { const p = X(84, i * 30); g += `<circle class="dot${i % 3 ? '' : ' q'}" cx="${p[0]}" cy="${p[1]}" r="${i % 3 ? 2.4 : 3.8}"/>`; }
  if (mk === 'numbers') for (let i = 1; i <= 12; i++) { const p = X(72, i * 30); g += `<text class="nb" x="${p[0]}" y="${p[1]}">${i}</text>`; }
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle class="face" cx="100" cy="100" r="97"/>${o.ring ? '<circle class="ring" cx="100" cy="100" r="93" pathLength="1" transform="rotate(-90 100 100)"/>' : ''}${g}
    ${o.show_date && !wide ? '<text class="dw" x="100" y="140" data-dw></text>' : ''}${wide ? '' : '<text class="lb" x="100" y="68" data-lbl></text>'}
    <g class="h hr" data-hr><line x1="100" y1="108" x2="100" y2="56"/></g><g class="h mi" data-mi><line x1="100" y1="110" x2="100" y2="32"/></g>
    ${o.show_seconds ? '<g class="h se" data-se><line x1="100" y1="120" x2="100" y2="20"/><circle cx="100" cy="100" r="4.5"/></g>' : ''}<circle class="cap" cx="100" cy="100" r="5"/></svg>`;
}

function clkTick(c) {
  const r = c.shadowRoot, el = r && r.querySelector('.clk'); if (!el || !c._hass) return;
  const o = c.o, F = clkFmt(c), now = Date.now(), d = new Date(now), p = F.parts(d), set = (sel, v) => { const n = el.querySelector(sel); if (n && n.dataset.v !== v) { n.dataset.v = v; n.innerHTML = v; } };
  const tm = F.h12 ? `${p.hour % 12 || 12}` : F.pad(p.hour);
  const secs = o.show_seconds ? `<small class="sc">${F.pad(p.second)}</small>` : '', ap = F.h12 ? `<small class="ap">${F.period(d)}</small>` : '';
  set('[data-tm]', `${tm}<i class="co${o.blink ? ' bl' : ''}">:</i>${F.pad(p.minute)}${secs}${ap}`);
  /* weather at one side of a narrow slim bar leaves room for the short date only */
  const beside = el.classList.contains('cw-left') || el.classList.contains('cw-right');
  const tight = el.classList.contains('slim') && beside && el.offsetWidth < (el.classList.contains('cw-row') ? 440 : 320);
  set('[data-dt]', el.classList.contains('wide') && !el.classList.contains('an') && !tight ? F.long(d) : F.short(d));
  const nt = clkNight(c, F), want = o.tint ? (nt ? CLK_NIGHT : CLK_DAY) : '';
  if (el.dataset.nt !== String(nt)) { el.dataset.nt = String(nt); el.classList.toggle('night', nt); el.style.setProperty('--lc', want || 'var(--accent-color)'); }
  const tmr = o.timer_entity && clkRemain(c, o.timer_entity, now), tn = el.querySelector('[data-tmr]');
  if (tn) { tn.closest('.pchip').hidden = !tmr; if (tmr) { tn.textContent = tmr.text; tn.closest('.pchip').classList.toggle('pz', tmr.paused); } }
  const al = el.querySelector('[data-al]');
  if (al) { const t = o.alarm_entity && Date.parse(c.st(o.alarm_entity)); const ok = t && t > now; al.closest('.pchip').hidden = !ok; if (ok) { const a = new Date(t); al.textContent = (F.dn(a) !== F.dn(d) ? F.wk(a) + ' ' : '') + F.hm(a); } }
  const lbl = el.querySelector('[data-lbl]'); if (lbl && !lbl.dataset.v) { lbl.dataset.v = '1'; lbl.textContent = (c.cfg.name || '').toUpperCase(); }
  const dw = el.querySelector('[data-dw]'); if (dw) dw.textContent = tmr && el.classList.contains('an') && !el.classList.contains('wide') ? tmr.text : `${F.wk(d)} ${F.dn(d)}`;
  clkWeather(c, el);
  const hr = el.querySelector('[data-hr]');
  if (hr) {
    const ms = o.smooth ? d.getMilliseconds() : 0, sec = p.second + ms / 1000, min = p.minute + sec / 60, hh = (p.hour % 12) + min / 60;
    const first = !el.dataset.init; if (first) el.classList.add('noanim');
    let sa = sec * 6; if (c._sp != null && sa < c._sp - 1) c._turn = (c._turn || 0) + 1; c._sp = sa; sa += (c._turn || 0) * 360;
    hr.style.transform = `rotate(${hh * 30}deg)`; el.querySelector('[data-mi]').style.transform = `rotate(${min * 6}deg)`;
    const se = el.querySelector('[data-se]'); if (se) se.style.transform = `rotate(${sa}deg)`;
    const rg = el.querySelector('.ring'); if (rg) rg.style.strokeDashoffset = String(1 - sec / 60);
    if (first) { el.dataset.init = '1'; void el.offsetWidth; requestAnimationFrame(() => el.classList.remove('noanim')); }
  }
}

const isDial = c => c.variant === 'analog' && c.size !== 'slim';
kind({
  id: 'clock', name: 'Clock', domains: null, noEntity: true, noIcon: true, noNameIf: c => c.size === 'slim', icon: 'clock-outline', grid: { columns: 6, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  square: c => c.size !== 'wide' && c.size !== 'slim',
  opts: [
    { k: 'variant', l: 'Clock face', t: 'seg', o: [['digital', 'Digital'], ['analog', 'Analogue']], d: 'digital', when: c => c.size !== 'slim' },
    { ...SIZE, o: [...SIZE.o, ['slim', 'Slim bar']] },
    { k: 'tile_width', l: 'Size: width out of 12 (4 puts three across, 6 two)', t: 'range', min: 2, max: 12, d: 4, when: c => !c.size || c.size === 'small' },
    { k: 'timezone', l: 'Time zone (empty uses yours)', t: 'text', pick: () => (Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : []).map(z => ({ value: z, label: z.replace(/_/g, ' ') })) },
    { k: 'hour_format', l: 'Hours', t: 'seg', o: [['auto', 'From your profile'], ['12', '12 hour'], ['24', '24 hour']], d: 'auto', when: c => !isDial(c) || c.size === 'wide' },
    { k: 'show_seconds', l: 'Seconds', t: 'sw', d: true },
    { k: 'show_date', l: 'Date', t: 'sw', d: true },
    { k: 'blink', l: 'Blinking colon', t: 'sw', d: true, when: c => c.size === 'slim' || c.variant !== 'analog' },
    { k: 'markers', l: 'Dial markers', t: 'seg', o: [['ticks', 'Ticks'], ['numbers', 'Numbers'], ['dots', 'Dots']], d: 'ticks', when: isDial },
    { k: 'smooth', l: 'Sweeping second hand', t: 'sw', d: false, when: c => isDial(c) && !!c.show_seconds },
    { k: 'ring', l: 'Seconds ring around the dial', t: 'sw', d: true, when: isDial },
    { k: 'tint', l: 'Warm by day and cool at night (follows sun.sun)', t: 'sw', d: true },
    { k: 'weather_entity', l: 'Weather: show the current icon and temperature', t: 'entity', domains: ['weather'] },
    { k: 'weather_position', l: 'Weather position', t: 'seg', o: [['below', 'Below'], ['left', 'Left'], ['right', 'Right']], d: 'right', when: c => !!c.weather_entity },
    { k: 'weather_layout', l: 'Weather icon and temperature', t: 'seg', o: [['row', 'Side by side'], ['stacked', 'Stacked']], d: 'row', when: c => !!c.weather_entity && c.size === 'slim' },
    { k: 'alarm_entity', l: 'Next alarm (a sensor whose state is a date and time)', t: 'entity', domains: ['sensor'], when: c => c.size !== 'slim' && !(isDial(c) && c.size !== 'wide'), rel: { domain: 'sensor', classes: ['timestamp'], match: /alarm/i } },
    { k: 'timer_entity', l: 'Timer to count down', t: 'entity', domains: ['timer'], when: c => c.size !== 'slim' },
  ],
  extraIds: () => ['sun.sun'],
  gridFor: c => ({ columns: clamp(Math.round(+c.o.tile_width) || 4, 2, 12), rows: 3 }),
  ownSquare: true, minColumns: 2, resetLayout: ['size', 'tile_width'],
  autoRows: o => o.size === 'slim',
  /* the hourly forecast says what the sky is doing this hour; a weather entity without one falls back to its state */
  connect(c) {
    const id = c.o.weather_entity; if (!id || c._wxSub || !c._hass || !c._hass.connection) return;
    c._wxSub = true; let sub = null;
    try { sub = c._hass.connection.subscribeMessage(ev => { c._fc.hourly = ev.forecast || []; clkTick(c); }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: id }); sub.catch(() => {}); } catch (_) {}
    c._subs.push(() => { c._wxSub = false; c._fc.hourly = null; if (sub) Promise.resolve(sub).then(u => typeof u === 'function' && u()).catch(() => {}); });
  },
  after(c) {
    clkTick(c);
    if (c._cro) { c._cro.disconnect(); c._cro = null; }
    const el = c.shadowRoot.querySelector('.clk');
    if (el && typeof ResizeObserver !== 'undefined') { c._cro = new ResizeObserver(() => clkFit(c)); c._cro.observe(el); }
    clkFit(c);
    if (!c._clk) { c._clk = setInterval(() => clkTick(c), c.o.smooth && c.o.variant === 'analog' ? 60 : 250); c._subs.push(() => { clearInterval(c._clk); c._clk = null; if (c._cro) { c._cro.disconnect(); c._cro = null; } }); }
  },
  render(c) {
    const o = c.o, wide = o.size === 'wide', analog = o.variant === 'analog', F = clkFmt(c), chips = [];
    const wx = o.weather_entity ? `<div class="wxc" data-wx data-act="more-info" data-e="${esc(o.weather_entity)}" role="button" tabindex="0" hidden></div>` : '';
    const hw = wx ? `hw cw-${['below', 'left'].includes(o.weather_position) ? o.weather_position : 'right'}` : '';
    if (o.size === 'slim') return `<div class="nc clk wide slim ${o.tint ? 'tint' : ''} ${hw} ${wx && o.weather_layout === 'row' ? 'cw-row' : ''}">${imgLayer(c)}<div class="tm" data-tm></div>${o.show_date ? '<div class="dt" data-dt></div>' : ''}${wx}</div>`;
    if (o.alarm_entity) chips.push(`<span class="pchip" hidden>${icn('alarm', 15)}<b data-al></b></span>`);
    if (o.timer_entity) chips.push(`<span class="pchip" hidden>${icn('timer-sand', 15)}<b data-tmr></b></span>`);
    const zone = o.timezone ? `<span class="tz">${esc(F.bad ? 'Unknown time zone' : F.abbr(new Date()))}</span>` : '';
    const lab = c.cfg.name ? `<span class="lbl">${esc(c.cfg.name)}</span>` : '';
    const read = `<div class="tm" data-tm></div>${o.show_date ? '<div class="dt" data-dt></div>' : ''}`;
    const info = `<div class="info">${analog ? '' : lab}${zone}${chips.length ? `<div class="chs">${chips.join('')}</div>` : ''}</div>`;
    const cls = `clk ${analog ? 'an' : 'dg'} ${wide ? 'wide' : ''} ${o.tint ? 'tint' : ''} ${o.smooth ? 'sm' : ''}`;
    const body = analog ? `<div class="cq"><div class="dial">${clkDial(o, wide)}</div>${wide ? `<div class="side">${lab}${read}${info}</div>` : ''}</div>` : `<div class="cq"><div class="main">${read}</div>${info}</div>`;
    /* a slot of one or two rows: let the clock shrink into it */
    const rows = (c.cfg.grid_options || {}).rows, low = !wide && typeof rows === 'number' && rows < 3 ? 'low' : '';
    return `<div class="nc ${cls} ${hw} ${low}" style="--rows:3">${imgLayer(c)}${wx ? `<div class="wxw">${body}${wx}</div>` : body}</div>`;
  },
});
