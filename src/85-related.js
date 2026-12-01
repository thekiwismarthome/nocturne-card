/* ============ related entities: the sensors that go with the card's main entity ============ */
/* rel: { domain, classes?, match?, prefer?, avoid?, from?: 'trackers', auto? }. "Near" ones are on the same device; the best of them can be filled in. */
function relDevices(hass, cfg, r) {
  const E = hass.entities || {}, main = hass.states[cfg.entity], a = (main && main.attributes) || {};
  const ids = r.from === 'trackers' ? [a.source, ...(a.device_trackers || [])] : [cfg.entity];
  return new Set(ids.map(i => i && E[i] && E[i].device_id).filter(Boolean));
}
function related(hass, cfg, r) {
  if (!hass || !hass.states) return { near: [], other: [], rest: [] };
  const E = hass.entities || {}, devs = relDevices(hass, cfg, r), name = id => String(hass.states[id].attributes.friendly_name || id);
  const fits = id => (!r.classes || r.classes.includes(hass.states[id].attributes.device_class)) && (!r.match || r.match.test(id) || r.match.test(name(id)));
  const same = id => !!E[id] && devs.has(E[id].device_id);
  const rank = id => { const p = (r.prefer || []).findIndex(x => x.test(id) || x.test(name(id))); return (r.avoid && r.avoid.test(id) ? 100 : 0) + (p < 0 ? 50 : p); };
  const byName = (a, b) => name(a).localeCompare(name(b));
  const all = Object.keys(hass.states).filter(id => dom(id) === r.domain && !(E[id] && E[id].hidden));
  const near = all.filter(i => same(i) && fits(i)).sort((a, b) => rank(a) - rank(b) || a.length - b.length || a.localeCompare(b));
  /* nothing on the device is an obvious match: still list what the device has before everything else */
  const other = near.length ? [] : all.filter(same).sort(byName);
  const rest = all.filter(i => !same(i) && fits(i)).sort(byName);
  return { near, other, rest, best: near[0] };
}
/* dropdown choices: this device's first (marked), then the rest; the saved value is always listed */
function relChoices(hass, cfg, o) {
  const R = related(hass, cfg, o.rel), ids = [...R.near, ...R.other, ...R.rest], cur = cfg[o.k];
  if (cur && !ids.includes(cur)) ids.unshift(cur);
  const name = id => String((hass.states[id] && hass.states[id].attributes.friendly_name) || id), count = {};
  ids.forEach(i => { count[name(i)] = (count[name(i)] || 0) + 1; });
  const mine = new Set([...R.near, ...R.other]);
  return ids.map(i => ({ value: i, label: (mine.has(i) ? '★ ' : '') + name(i) + (count[name(i)] > 1 ? ` (${i})` : '') }));
}
const relOpts = (k, cfg, hass) => k.opts.filter(o => o.rel && o.rel.auto && (!o.when || o.when(cfg, hass)));
/* a new main entity: fill its related ones, but keep anything chosen by hand that did not come from the old entity */
function relFill(hass, k, next, old) {
  const full = c => Object.assign({}, k.defaults, c);
  /* in the kind's own order, so an option that depends on an earlier one sees it filled */
  k.opts.filter(o => o.rel && o.rel.auto).forEach(o => {
    const cfg = full(next); if (o.when && !o.when(cfg, hass)) return;
    const cur = next[o.k], was = old.entity ? related(hass, full(old), o.rel).near : [];
    if (cur && !was.includes(cur)) return;
    const best = related(hass, cfg, o.rel).best;
    if (best) next[o.k] = best; else delete next[o.k];
  });
  return next;
}
