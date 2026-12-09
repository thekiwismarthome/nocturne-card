/* nocturne-card 2026.12.1 | https://github.com/thekiwismarthome/nocturne-card | MIT */
(() => {
'use strict';
/* ============================================================
   Nocturne Tile & Pill Card: one Home Assistant card for every Nocturne tile.
   Pick a kind (light, climate, media, weather ...), pick an entity of that
   kind, set the options. Styled by the nocturne_glass themes, and still
   looks fine on any other theme.
   ============================================================ */
const VERSION = "2026.12.1";
const CSS = ".sl { display: block; width: 100%; height: 22px; margin: 0; appearance: none; background: none; cursor: pointer; --p: 50%; --fc: var(--accent-color); } .sl::-webkit-slider-runnable-track { height: 8px; border-radius: 99px; background: linear-gradient(90deg, var(--primary-color) 0, var(--fc) var(--p), var(--n-well) var(--p)); box-shadow: var(--n-inset); } .sl::-moz-range-track { height: 8px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); } .sl::-moz-range-progress { height: 8px; border-radius: 99px; background: var(--fc); } .sl::-webkit-slider-thumb { appearance: none; width: 12px; height: 12px; margin-top: -2px; border-radius: 50%; background: var(--n-c2); border: 3px solid var(--fc); box-shadow: 0 0 12px var(--n-glow); box-sizing: content-box; } .sl::-moz-range-thumb { width: 6px; height: 6px; border-radius: 50%; background: var(--n-c2); border: 3px solid var(--fc); } .sl:disabled { opacity: .35; } .bc, .nc { position: relative; border-radius: var(--nc-r, 28px); color: var(--primary-text-color); font-family: var(--ha-font-family-body); background: var(--n-card-bg); box-shadow: var(--n-card-shadow); -webkit-backdrop-filter: var(--n-blur); backdrop-filter: var(--n-blur); text-align: left; } .bc::before, .nc::before { content: \"\"; position: absolute; inset: 0; border-radius: inherit; background: var(--n-sheen); pointer-events: none; z-index: 1; } .bc { width: 166px; padding: 18px; box-sizing: border-box; overflow: visible; } .bc.w { width: 338px; } .bc > .grid { position: relative; z-index: 2; display: grid; height: 100%; } .bc .imglayer, .nc .imglayer { position: absolute; inset: 0; border-radius: inherit; background-repeat: no-repeat; pointer-events: none; z-index: 0; overflow: hidden; } .bc .imglayer.fade::after, .nc .imglayer.fade::after { content: \"\"; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,12,28,.1), rgba(10,12,28,.78)); } .bc .imgcell { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; justify-self: start; background: var(--n-raised); box-shadow: var(--n-shadow-md); cursor: pointer; } .bc .well { background: var(--n-well); border-radius: 99px; box-shadow: var(--n-inset); } .bc .pill { font-size: 10.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding: 5px 10px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); gap: 0; } .bc .bar { height: 8px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); overflow: hidden; } .bc .bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--primary-color), var(--accent-color)); } .bc .f-ctl .well { min-height: 34px; box-sizing: border-box; display: flex; align-items: center; } .bc .row { display: flex; align-items: center; gap: 10px; font-size: 11.5px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; } .bc .row .bar { flex: 1; } .bc .big { font-family: var(--n-font-display); font-size: 24px; font-weight: 400; letter-spacing: -.02em; line-height: 1; } .nctog { position: relative; width: 54px; height: 30px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); cursor: pointer; flex: none; } .nctog i { position: absolute; top: 4px; left: 4px; width: 22px; height: 22px; border-radius: 50%; transition: transform .3s cubic-bezier(.4,1.4,.5,1), background .3s, box-shadow .3s; background: radial-gradient(circle at 35% 30%, var(--n-knob), var(--n-c2) 90%); box-shadow: 2px 2px 5px var(--n-lo); } .nctog.on i { transform: translateX(24px); background: radial-gradient(circle at 35% 30%, #fff, var(--tog-a, var(--accent-color)) 35%, var(--tog-p, var(--primary-color)) 85%); box-shadow: 0 0 14px var(--tog-g, var(--n-glow)), 0 0 2px var(--tog-a, var(--accent-color)); } .ncround { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; border: 0; padding: 0; background: var(--n-raised); box-shadow: var(--n-shadow-sm); color: var(--secondary-text-color); cursor: pointer; flex: none; } .ncround ha-icon { --mdc-icon-size: 19px; } .ncpill { display: flex; align-items: center; justify-content: center; gap: 4px; border: 0; padding: 9px 2px; border-radius: 99px; background: var(--n-raised); box-shadow: var(--n-shadow-sm); color: var(--secondary-text-color); font: 700 11.5px var(--ha-font-family-body); cursor: pointer; } .ncpill ha-icon { --mdc-icon-size: 14px; } .ncpill.pri { background: linear-gradient(145deg, #8f7bff, #5f8cff); color: #fff; box-shadow: 0 0 14px var(--n-glow), var(--n-shadow-sm); } .ncchip { display: grid; justify-items: center; gap: 5px; font-size: 10.5px; color: var(--secondary-text-color); text-align: center; background: none; border: 0; padding: 0; } .ncchip .c { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: var(--n-raised); box-shadow: var(--n-shadow-sm); } .ncchip ha-icon { --mdc-icon-size: 17px; } .ncscene { display: grid; justify-items: center; gap: 7px; font-size: 11.5px; font-weight: 600; color: var(--secondary-text-color); background: none; border: 0; padding: 0; cursor: pointer; } .ncscene .c { width: 100%; max-width: 62px; aspect-ratio: 1; border-radius: 20px; display: grid; place-items: center; background: var(--n-raised); box-shadow: var(--n-shadow-md); } .ncscene ha-icon { --mdc-icon-size: 22px; } .ncscene.fired .c { box-shadow: var(--n-inset-lg); color: var(--accent-color); filter: drop-shadow(0 0 7px var(--n-glow)); } .ncgrid { display: grid; gap: 8px; } .ncmslider { position: relative; height: 22px; } .ncmslider input { position: absolute; inset: 0; width: 100%; margin: 0; } .ncm { position: relative; display: block; width: 48px; outline: none; -webkit-tap-highlight-color: transparent; } .ncm-menu { position: absolute; left: -4px; top: 58px; z-index: 30; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 6px; border-radius: 28px; background: linear-gradient(160deg, rgba(255,255,255,.16), rgba(255,255,255,.04)); background-color: color-mix(in srgb, var(--card-background-color, #1c1c24) 90%, transparent); -webkit-backdrop-filter: blur(18px) saturate(170%); backdrop-filter: blur(18px) saturate(170%); box-shadow: inset 0 1px 1px rgba(255,255,255,.4), inset 0 0 0 1px rgba(255,255,255,.12), 0 14px 30px rgba(0,0,0,.4); opacity: 0; visibility: hidden; transform: translateY(-8px) scale(.94); transform-origin: 28px 0; transition: opacity .2s, transform .25s cubic-bezier(.3,1.4,.5,1), visibility .2s; } .ncm:focus-within .ncm-menu { opacity: 1; visibility: visible; transform: none; } .ncm-i { all: unset; box-sizing: border-box; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; transition: background .2s, transform .15s; } .ncm-i:hover { background: rgba(255,255,255,.14); } .ncm-i:active { transform: scale(.92); } .ncm-i.sel { background: linear-gradient(145deg, var(--accent-color), var(--primary-color)); box-shadow: 0 0 14px var(--n-glow); } @keyframes ncspin { to { transform: rotate(360deg); } } @keyframes ncrise { 0% { transform: translateY(0) scale(.6); opacity: 0; } 15% { opacity: .9; } 100% { transform: translateY(-120px) scale(1.1); opacity: 0; } } @keyframes ncfall { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: .85; } 100% { transform: translateY(120px) translateX(10px); opacity: 0; } } @keyframes ncbreathe { 0%, 100% { opacity: .2; transform: scale(1); } 50% { opacity: .42; transform: scale(1.08); } } @keyframes ncpulse { 0%, 100% { box-shadow: var(--n-card-shadow), 0 0 0 0 rgba(255,90,100,0); } 50% { box-shadow: var(--n-card-shadow), 0 0 38px 4px rgba(255,90,100,.55); } } @keyframes ncdraw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } } @keyframes ncpop { 0% { transform: translate(-50%,-50%) scale(.88); opacity: .4; } 100% { transform: translate(-50%,-50%) scale(1); opacity: 1; } } @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } } .nc { width: 166px; height: 183px; padding: 14px; box-sizing: border-box; } .nc.wide { width: 338px; } .nc.tall { height: auto; } .nc > .in { position: relative; z-index: 2; height: 100%; } .nc.on.lit { background: linear-gradient(160deg, color-mix(in srgb, var(--lc) calc(var(--lv, 80%) * .4), rgba(255,255,255,.12)), rgba(255,255,255,.04)); } .tile .in { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: \"ic . tg\" \"nm nm nm\" \"sl sl sl\"; grid-template-rows: auto 1fr auto; row-gap: 4px; } .tile.wide .in { grid-template-areas: \"ic nm tg\" \"ic sl tg\"; grid-template-rows: auto auto; align-content: center; column-gap: 14px; } .tile .ic { grid-area: ic; } .tile .tgw { grid-area: tg; justify-self: end; align-self: start; } .tile .nm { grid-area: nm; align-self: end; min-width: 0; } .tile .slw { grid-area: sl; align-self: end; } .tile.wide .tgw { align-self: center; } .tile.wide .slw { align-self: start; } .ic { width: 46px; height: 46px; border-radius: 50%; border: 0; display: grid; place-items: center; background: var(--n-raised); box-shadow: var(--n-shadow-md); color: var(--secondary-text-color); padding: 0; cursor: pointer; } .ic ha-icon { --mdc-icon-size: 22px; } .on .ic.lit { background: linear-gradient(160deg, var(--lc), color-mix(in srgb, var(--lc) 60%, #ff7a2a)); color: #2e1806; box-shadow: 0 0 calc(var(--lv, 80%) * .3) color-mix(in srgb, var(--lc) 70%, transparent), var(--n-shadow-sm); } .nm b { display: block; font-family: var(--ha-font-family-body, Manrope, system-ui, sans-serif); font-weight: 600; font-size: 14px; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .nm span { display: block; font-size: 12px; color: var(--secondary-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .nc { --lc: var(--n-warm); } .water { --lc: var(--n-water); } .air { --lc: var(--n-air); } .accent { --lc: var(--primary-color); } .warm { --lc: var(--n-warm); } .good { --lc: var(--n-ok); } .nc .nctog { --tog-a: var(--lc); --tog-g: var(--lc); --tog-p: color-mix(in srgb, var(--lc) 70%, #000); } .spin .ic ha-icon { animation: ncspin var(--spd, 1.2s) linear infinite; } .sens .in { display: grid; grid-template-rows: auto 1fr auto; align-content: space-between; } .sens .top { display: flex; align-items: center; gap: 12px; } .sens .nm { align-self: end; } .sens .bot { display: grid; gap: 7px; } .big { font: 400 32px/1 var(--n-font-display); letter-spacing: -.02em; } .big small { font-size: 13px; color: var(--secondary-text-color); margin-left: 2px; } .chip { display: inline-flex; align-items: center; font: 700 10px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); padding: 5px 10px; border-radius: 999px; background: var(--n-well); box-shadow: var(--n-inset); } .btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border: 0; border-radius: 999px; padding: 7px 13px; font: 600 12px var(--ha-font-family-body, Manrope, system-ui, sans-serif); background: var(--n-raised); box-shadow: var(--n-shadow-sm); color: var(--primary-text-color); } .btn[aria-pressed=true] { background: linear-gradient(145deg, #8f7bff, #5f8cff); color: #fff; } .cam { padding: 0; overflow: hidden; } .cam .view { position: absolute; inset: 0; background: radial-gradient(60% 50% at 70% 30%, rgba(255,193,90,.35), transparent 70%), linear-gradient(180deg, #1a2342, #0b1020 60%, #1b2a2a); } .cam .view::before { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 42%; background: linear-gradient(180deg, #24303a, #10161c); clip-path: polygon(0 40%, 100% 0, 100% 100%, 0 100%); } .cam .view::after { content: \"\"; position: absolute; left: 18%; bottom: 22%; width: 38%; height: 26%; border-radius: 10px 30px 8px 8px; background: #2a3550; box-shadow: 0 6px 12px rgba(0,0,0,.5); } .cam .lab { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; padding: 10px 14px; background: linear-gradient(180deg, transparent, rgba(0,0,0,.6)); font: 600 14px var(--ha-font-family-body, Manrope, system-ui, sans-serif); } .cam .live { position: absolute; z-index: 2; top: 12px; right: 12px; display: inline-flex; align-items: center; gap: 6px; font: 700 10px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .12em; padding: 4px 9px; border-radius: 99px; background: rgba(0,0,0,.45); } .cam .live i { width: 7px; height: 7px; border-radius: 50%; background: var(--n-bad); box-shadow: 0 0 8px var(--n-bad); } .avs { display: flex; gap: 6px; align-items: flex-start; } .av { display: grid; justify-items: center; gap: 4px; font-size: 10.5px; color: var(--secondary-text-color); } .av i { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; font: 600 15px var(--n-font-display); font-style: normal; background: linear-gradient(160deg, #6d5cf0, #2b8fb8); box-shadow: 0 0 0 2.5px rgba(255,255,255,.12); } .av.home i { box-shadow: 0 0 0 2.5px var(--accent-color), 0 0 12px rgba(159,244,255,.4); } .av.away i { filter: grayscale(.7) brightness(.7); } .pc { --acc: var(--accent-color); } .pc .in { display: flex; flex-direction: column; justify-content: space-between; gap: 6px; } .pav { position: relative; width: var(--a); height: var(--a); flex: none; } .pav svg.ring { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; } .pav .face { position: absolute; inset: 7px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(160deg, var(--p1), var(--p2)); color: #fff; font: 600 calc(var(--a) * .3) var(--n-font-display); letter-spacing: -.01em; box-shadow: var(--n-shadow-sm); overflow: hidden; } .pav .face ha-icon { --mdc-icon-size: calc(var(--a) * .5); } .pc.away .pav .face, .pc.unk .pav .face { filter: grayscale(.75) brightness(.78); } .pav .dot { position: absolute; right: 1px; bottom: 1px; width: 17px; height: 17px; border-radius: 50%; border: 3px solid #1b1e3c; background: var(--n-ok); box-sizing: border-box; box-shadow: 0 0 8px color-mix(in srgb, var(--n-ok) 60%, transparent); } .pc.away .pav .dot { background: #8b8fa8; box-shadow: none; } .pc.unk .pav .dot { background: var(--n-warn); box-shadow: none; } .pc .pn { display: block; font: 600 16px/1.2 var(--ha-font-family-body, Manrope, system-ui, sans-serif); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pc .ps { display: block; font-size: 12.5px; color: var(--secondary-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 2px; } .pc .ps b { font-weight: 600; color: var(--acc); } .pc.away .ps b { color: var(--primary-text-color); } .pc.unk .ps b { color: var(--n-warn); } .pchip { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px 5px 8px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); font: 700 11.5px var(--ha-font-family-body, Manrope, system-ui, sans-serif); color: var(--secondary-text-color); white-space: nowrap; } .pchip ha-icon { --mdc-icon-size: 15px; } .pchip.low { color: var(--n-bad); } .pchip.chg { color: var(--n-ok); } .pc .chips { display: flex; flex-wrap: wrap; gap: 6px; } .pc .prow { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; } .pc.side .in { flex-direction: row; align-items: center; gap: 16px; justify-content: flex-start; } .pc.side .info { display: flex; flex-direction: column; gap: 10px; min-width: 0; flex: 1; } .pc.photo .face-bg { position: absolute; inset: 0; border-radius: inherit; z-index: 0; background: radial-gradient(70% 55% at 50% 30%, color-mix(in srgb, var(--p2) 60%, transparent), transparent 75%), linear-gradient(160deg, var(--p1), var(--p2)); display: grid; place-items: center; color: rgba(255,255,255,.28); } .pc.photo.away .face-bg, .pc.photo.unk .face-bg { filter: grayscale(.8) brightness(.7); } .pc.photo .face-bg ha-icon { --mdc-icon-size: 128px; margin-top: -18px; } .pc.photo .face-bg::after { content: \"\"; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,12,28,.05) 30%, rgba(10,12,28,.8)); } .pc.photo .pn, .pc.photo .ps { text-shadow: 0 1px 6px rgba(0,0,0,.5); } .pc.photo .ps { color: rgba(255,255,255,.82); } .pstat { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px 4px 8px; border-radius: 99px; background: rgba(0,0,0,.38); font: 700 11px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .02em; } .pstat i { width: 8px; height: 8px; border-radius: 50%; background: var(--n-ok); box-shadow: 0 0 6px var(--n-ok); } .pc.away .pstat i { background: #aab; box-shadow: none; } .pc.unk .pstat i { background: var(--n-warn); box-shadow: none; } .rangeline { display: flex; align-items: center; gap: 8px; } :host { display: block; height: 100%; --n-raised: var(--nc-raised, linear-gradient(160deg, rgba(255,255,255,.20), rgba(255,255,255,.05))); --n-shadow-sm: var(--nc-shadow-sm, inset 0 1px 1px rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.14), 0 4px 12px rgba(0,0,0,.25)); --n-shadow-md: var(--nc-shadow-md, inset 0 1px 1px rgba(255,255,255,.55), inset 0 0 0 1px rgba(255,255,255,.16), 0 8px 20px rgba(0,0,0,.28)); --n-shadow-lg: var(--nc-shadow-lg, inset 0 2px 2px rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.16), inset 0 -18px 40px rgba(255,255,255,.05), 0 18px 40px rgba(0,0,0,.38)); --n-inset: var(--nc-inset, inset 0 1px 3px rgba(0,0,0,.38), inset 0 0 0 1px rgba(255,255,255,.08)); --n-inset-lg: var(--nc-inset-lg, inset 0 2px 8px rgba(0,0,0,.42), inset 0 0 0 1px rgba(255,255,255,.12)); --n-well: var(--nc-well, rgba(0,0,0,.24)); --n-knob: var(--nc-knob, rgba(255,255,255,.75)); --n-dim: var(--nc-dim, rgba(240,242,255,.32)); --n-blur: var(--nc-blur, blur(24px) saturate(180%)); --n-sheen: var(--nc-sheen, radial-gradient(120% 70% at 15% -10%, rgba(255,255,255,.16), transparent 55%)); --n-ok: var(--nc-ok, #7cf3c4); --n-warn: var(--nc-warn, #f2c46b); --n-bad: var(--nc-bad, #ff7a85); --n-c1: var(--nc-c1, rgba(255,255,255,.16)); --n-c2: var(--nc-c2, rgba(18,20,34,.55)); --n-glow: var(--nc-glow, rgba(124,108,255,.65)); --n-on-accent: var(--nc-on-accent, #0d0a2e); --n-lo: var(--nc-lo, rgba(0,0,0,.4)); --n-font-display: var(--nc-font-display, Sora, Manrope, system-ui, sans-serif); --n-water: #6ec8ff; --n-air: #8fe6ff; --n-warm: #ffc15a; --n-card-bg: var(--ha-card-background, var(--card-background-color, #1c1c24)); --n-card-shadow: var(--ha-card-box-shadow, 0 2px 10px rgba(0,0,0,.25)); } *, *::before, *::after { box-sizing: border-box; } .nc, .bc { width: 100%; height: 100%; min-height: calc(var(--rows, 3) * 64px - 8px); } .nc.wide, .bc.w { width: 100%; } .nc.cam { min-height: 0; } .nctog { --tog-a: var(--lc, var(--accent-color)); } .nc .sl, .bc .sl { --fc: var(--lc, var(--accent-color)); } .bc .imgcell { cursor: pointer; } .ncchip { cursor: pointer; font-family: inherit; } .btn { cursor: pointer; font-family: inherit; } button { font-family: inherit; } ha-icon { display: inline-flex; } .ncchip { min-width: 0; max-width: 100%; } .ncchip .cl { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .cam .view { background: linear-gradient(160deg, #1a2342, #0b1020); } .cam .view::before, .cam .view::after { display: none; } .bc .imgcell { overflow: hidden; } .lc { --c: 255,170,60; --glow: rgba(255,170,60,.4); --p: .7; position: relative; width: 100%; height: 100%; min-height: calc(var(--rows, 7) * 64px - 8px); padding: 18px; display: grid; gap: 18px; align-content: start; border-radius: var(--nc-r, 28px); background: var(--n-card-bg); box-shadow: var(--n-card-shadow); backdrop-filter: var(--n-blur); -webkit-backdrop-filter: var(--n-blur); overflow: hidden; color: var(--primary-text-color); font-family: var(--ha-font-family-body, Manrope, system-ui, sans-serif); text-align: left; } .lc::before { content: \"\"; position: absolute; inset: 0; background: radial-gradient(85% 62% at 50% 40%, var(--glow), transparent 72%); opacity: 0; transition: opacity .4s; pointer-events: none; } .lc.on::before { opacity: 1; } .lc > * { position: relative; min-width: 0; } .lc > .imglayer { position: absolute; } .lc.wide { grid-template-columns: auto 1fr; grid-template-areas: \"wheel hd\" \"wheel ctl\"; gap: 18px 28px; align-items: start; } .lc.wide .hd { grid-area: hd; } .lc.wide .wheel { grid-area: wheel; } .lc.wide .ctl { grid-area: ctl; align-self: end; } @media (max-width: 520px) { .lc.wide { grid-template-columns: 1fr; grid-template-areas: \"hd\" \"wheel\" \"ctl\"; } } .lc .hd { display: flex; align-items: center; gap: 12px; } .lc .hd .t { flex: 1; min-width: 0; } .lc .nm { font-weight: 600; font-size: 16px; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .lc .st { color: var(--secondary-text-color); font-size: 13px; display: block; font-variant-numeric: tabular-nums; } .lc .disc { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--n-well); box-shadow: var(--n-inset); color: var(--n-dim); transition: all .3s; flex: none; cursor: pointer; } .lc.on .disc { background: var(--n-raised); box-shadow: var(--n-shadow-sm), 0 0 22px rgba(var(--c), .6); color: rgb(var(--c)); } .lc .nctog { --tog-a: rgb(var(--c)); --tog-g: rgba(var(--c), .6); --tog-p: rgb(var(--c)); } .lc .wheel { justify-self: center; position: relative; width: var(--w, 232px); height: var(--w, 232px); border-radius: 50%; padding: 12px; background: var(--n-raised); box-shadow: var(--n-shadow-sm), 0 14px 30px rgba(0,0,0,.3); } .lc .pad { position: relative; width: 100%; height: 100%; border-radius: 50%; touch-action: none; cursor: crosshair; outline-offset: 6px; } .lc .pad canvas { display: block; width: 100%; height: 100%; border-radius: 50%; transition: filter .4s; } .lc:not(.on) .pad canvas { filter: saturate(.15) brightness(.45); } .lc .pad::after { content: \"\"; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 3px 10px rgba(0,0,0,.45), inset 0 0 0 1px rgba(255,255,255,.14); pointer-events: none; } .lc .thumb { position: absolute; z-index: 1; width: 32px; height: 32px; margin: -16px 0 0 -16px; border-radius: 50%; background: rgb(var(--c)); border: 3px solid #fff; box-shadow: 0 3px 10px rgba(0,0,0,.5), 0 0 20px rgba(var(--c), .85); pointer-events: none; } .lc:not(.on) .thumb { opacity: .5; } .lc .ctl { display: grid; gap: 12px; } .lc .br { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px; color: var(--secondary-text-color); } .lc .chips { display: flex; flex-wrap: wrap; gap: 8px; } .lc .chip { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: var(--n-well); box-shadow: var(--n-inset); font: 600 12.5px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: 0; text-transform: none; color: var(--secondary-text-color); } .lc .chip i { width: 12px; height: 12px; border-radius: 50%; background: rgb(var(--c)); box-shadow: 0 0 8px rgba(var(--c), .8); } .nc.sx { background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; padding: 0; overflow: visible; --b: calc(100% - 20px); --s: 1; --sw: calc(84px * var(--s)); --sh: calc(40px * var(--s)); } .nc.sx::before { display: none; } .nc.sx.on, .nc.sx.lit, .nc.sx.on.lit { background: none; box-shadow: none; } .sx .shape { position: absolute; inset: 0; background: var(--n-sheen), var(--n-card-bg); -webkit-backdrop-filter: var(--n-blur); backdrop-filter: var(--n-blur); -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; overflow: hidden; } .sx .shape .imglayer { border-radius: 0; } .sx .shape::after { content: \"\"; position: absolute; inset: 0; opacity: 0; transition: opacity .4s; pointer-events: none; background: radial-gradient(90% 80% at 50% var(--b), color-mix(in srgb, var(--lc) 45%, transparent), transparent 70%); } .nc.sx.on .shape { background: var(--n-sheen), linear-gradient(160deg, color-mix(in srgb, var(--lc) calc(var(--lv, 80%) * .3), rgba(255,255,255,.12)), rgba(255,255,255,.04)); } .sx.on .shape::after { opacity: 1; } .sx .rim { position: absolute; inset: 0; pointer-events: none; z-index: 1; -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; background: linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,.16) 50%, rgba(255,255,255,.22)); transition: background .3s; } .sx.on .rim { background: linear-gradient(180deg, rgba(255,255,255,.6), color-mix(in srgb, var(--lc) 30%, transparent) 50%, color-mix(in srgb, var(--lc) 65%, transparent)); } .sx .face { position: absolute; inset: 0; z-index: 2; padding: calc(8px + 6px * var(--s, 1)) calc(8px + 6px * var(--s, 1)) calc(var(--sh) + 6px + var(--g, 0px)); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; min-height: 0; pointer-events: none; } .sx .face > * { pointer-events: auto; } .sx .face .ic { flex: none; width: calc(30px + 10px * var(--s, 1)); height: calc(30px + 10px * var(--s, 1)); } .sx .face .nm { align-self: stretch; min-width: 0; } .sx .face .slw { align-self: stretch; margin-top: auto; } .sx .sw { position: absolute; z-index: 3; left: 50%; top: calc(var(--b) - var(--sh) / 2); margin-left: -42px; width: var(--sw); height: var(--sh); padding: 0; border: 0; border-radius: 999px; cursor: pointer; background: var(--n-well); -webkit-backdrop-filter: var(--n-blur); backdrop-filter: var(--n-blur); box-shadow: var(--n-inset-lg), 0 10px 22px rgba(0,0,0,.35); transition: background .3s, box-shadow .3s; } .sx .sw::after { content: \"\"; position: absolute; top: calc(4px * var(--s)); left: calc(4px * var(--s)); width: calc(32px * var(--s)); height: calc(32px * var(--s)); border-radius: 50%; background: var(--n-knob); box-shadow: 0 2px 6px rgba(0,0,0,.4); transition: transform .3s cubic-bezier(.3,1.4,.5,1), background .3s; } .sx.on .sw { background: linear-gradient(135deg, var(--lc), color-mix(in srgb, var(--lc) 60%, #ff7a2a)); box-shadow: inset 0 1px 3px rgba(0,0,0,.25), inset 0 0 0 1px rgba(255,255,255,.35), 0 0 26px color-mix(in srgb, var(--lc) 70%, transparent), 0 10px 22px rgba(0,0,0,.3); } .sx.on .sw::after { transform: translateX(calc(44px * var(--s))); background: #fff; } .sx .sw:focus-visible { outline: 2px solid var(--accent-color); outline-offset: 3px; } .sx.cl .face { align-items: stretch; text-align: left; gap: 8px; } .sx.cl .hd { display: flex; align-items: center; gap: 10px; min-width: 0; } .sx.cl .hd .nm { flex: 1; } .sx.cl .slw .ncround { width: 34px; height: 34px; } .sx.cl .slw .ncround ha-icon { --mdc-icon-size: 17px; } .sx.cl .nm span { white-space: normal; font-size: 11.5px; line-height: 1.25; } .sx.cl .hd .nm b { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; } :host(.sq) { height: auto; } :host(.sq) .nc, :host(.sq) .bc { height: auto; aspect-ratio: 1; min-height: 0; } :host(.sq) .bc { padding: 16px; } :host(.sq) .bc .imgcell { width: 42px; height: 42px; } :host(.sq) .bc .f-ctl { margin-top: 6px !important; } :host(.sq) .bc .f-ctl .ncround { width: 38px; height: 38px; } :host(.sq) .bc .grid > div[style*=\"grid-area:n\"] { margin-top: 6px !important; } .sx .sw { margin-left: 0; left: calc(var(--lo, 0px) + var(--t, .5) * (100% - var(--sw) - var(--lo, 0px) * 2)); } .sx .shape::after { background: radial-gradient(90% 80% at calc(var(--lo, 0px) + var(--sw) / 2 + var(--t, .5) * (100% - var(--sw) - var(--lo, 0px) * 2)) var(--b), color-mix(in srgb, var(--lc) 45%, transparent), transparent 70%); } .sx.al-left .face:not(:has(.hd)) { align-items: flex-start; text-align: left; } .sx.al-right .face:not(:has(.hd)) { align-items: flex-end; text-align: right; } .sx.sm .nm span { display: none; } .clk { --lc: var(--accent-color); } .nc.clk.tint { background: radial-gradient(120% 90% at 12% 0%, color-mix(in srgb, var(--lc) 20%, transparent), transparent 62%), var(--n-card-bg); box-shadow: var(--n-card-shadow), 0 0 36px color-mix(in srgb, var(--lc) 14%, transparent); } .clk .cq { position: absolute; inset: 0; z-index: 2; padding: 16px; container-type: size; display: grid; min-width: 0; } .clk .tm { font: 300 clamp(28px, 25cqw, 90px)/1 var(--n-font-display); letter-spacing: -.03em; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--primary-text-color); text-shadow: 0 0 22px color-mix(in srgb, var(--lc) 45%, transparent); } .clk .tm .co { font-style: normal; margin: 0 .02em; position: relative; top: -.04em; } .clk .tm .co.bl { animation: ncblink 1s steps(1) infinite; } .clk .tm small { font-size: .3em; letter-spacing: 0; margin-left: .25em; color: var(--secondary-text-color); font-weight: 500; text-shadow: none; } .clk .tm small.sc { color: var(--lc); } .clk .dt { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; } .clk .info { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; min-width: 0; } .clk .lbl { font: 700 11px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); } .clk .tz { font: 700 10.5px var(--ha-font-family-body, Manrope, system-ui, sans-serif); padding: 3px 8px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); color: var(--secondary-text-color); } .clk .chs { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; } .pchip[hidden] { display: none; } .pchip.pz b { opacity: .6; } .clk .pchip b { font-variant-numeric: tabular-nums; } @keyframes ncblink { 0%, 100% { opacity: 1; } 50% { opacity: .25; } } .dg .cq { grid-template-rows: 1fr auto; justify-items: center; align-items: center; text-align: center; row-gap: 6px; } .dg .main { display: grid; justify-items: center; gap: 6px; min-width: 0; max-width: 100%; } .dg.wide .cq { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 1fr; justify-items: start; text-align: left; column-gap: 16px; } .dg.wide .main { justify-items: start; } .dg.wide .tm { font-size: clamp(32px, 14cqw, 80px); } .dg.wide .info { flex-direction: column; align-items: flex-end; justify-content: center; } .dg.wide .chs { flex-direction: column; align-items: flex-end; } .an .cq { place-items: center; } .an .dial { height: min(100cqh, 100cqw); aspect-ratio: 1; } .an .dial svg { display: block; width: 100%; height: 100%; overflow: visible; } .an.wide .cq { grid-template-columns: auto minmax(0, 1fr); gap: 20px; justify-items: start; } .an.wide .dial { height: 100cqh; } .an .side { display: grid; gap: 6px; min-width: 0; align-content: center; justify-items: start; } .an .side .tm { font-size: clamp(30px, 11cqw, 64px); } .an .side .info { justify-content: flex-start; } .an svg .face { fill: var(--n-well); stroke: rgba(255,255,255,.16); stroke-width: 1.2; } .an svg .ring { fill: none; stroke: var(--lc); stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: .9; filter: drop-shadow(0 0 3px var(--lc)); transition: stroke-dashoffset .3s linear; } .an svg .mn { stroke: var(--n-dim); stroke-width: 1; stroke-linecap: round; } .an svg .mj { stroke: var(--primary-text-color); opacity: .85; stroke-width: 2.2; stroke-linecap: round; } .an svg .dot { fill: var(--primary-text-color); opacity: .5; } .an svg .dot.q { opacity: .95; } .an svg .nb { fill: var(--primary-text-color); font: 500 15px var(--n-font-display); text-anchor: middle; dominant-baseline: central; } .an svg .dw { fill: var(--secondary-text-color); font: 700 9.5px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .12em; text-anchor: middle; } .an svg .lb { fill: var(--secondary-text-color); font: 700 8px var(--ha-font-family-body, Manrope, system-ui, sans-serif); letter-spacing: .2em; text-anchor: middle; } .an svg .h { transform-origin: 100px 100px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.55)); } .an svg .se { transition: transform .35s cubic-bezier(.3,1.6,.5,1); } .an.sm svg .se, .an.sm svg .ring { transition: none; } .an svg .hr line { stroke: var(--primary-text-color); stroke-width: 6; stroke-linecap: round; } .an svg .mi line { stroke: var(--primary-text-color); stroke-width: 3.6; stroke-linecap: round; } .an svg .se line { stroke: var(--lc); stroke-width: 1.6; stroke-linecap: round; } .an svg .se circle { fill: var(--lc); } .an svg .cap { fill: var(--n-c2); stroke: var(--lc); stroke-width: 2; } .clk.noanim * { transition: none !important; } .nc.clk.low { min-height: 0; } .clk.tiny .dt, .clk.tiny .info, .clk.tiny svg .dw, .clk.tiny svg .lb, .clk.tiny .tm small { display: none; } .clk.tiny .cq { padding: 10px; } .clk.tiny.dg .cq { grid-template-rows: 1fr; } .clk.tiny.dg .tm { font-size: min(34cqw, 60cqh); } .clk.tiny.hw .cq { padding: 0; } .clk.tiny.hw .wxw { flex-direction: column; gap: 4px; } .clk.tiny.hw .wxc { --wxs: 58px; flex-direction: row; gap: 8px; } .clk.tiny.hw .wxc b { font-size: 34px; margin-top: 0; } .clk .wxw { position: absolute; inset: 0; z-index: 2; box-sizing: border-box; display: flex; align-items: stretch; gap: 8px; padding: 12px; container-type: size; } .clk .wxw > .cq { position: relative; inset: auto; flex: 1; padding: 0; min-width: 0; min-height: 0; } .clk.cw-left .wxw { flex-direction: row-reverse; } .clk.cw-below .wxw { flex-direction: column; gap: 4px; } .clk .wxc { --wxs: clamp(32px, min(44cqh, 26cqw), 104px); flex: none; align-self: center; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; cursor: pointer; } .clk .wxc[hidden] { display: none; } .clk .wxc svg { margin: calc(var(--wxs) * -.06) 0 !important; } .clk .wxc b { font: 500 max(14px, calc(var(--wxs) * .4))/1 var(--n-font-display); margin-top: 3px; color: var(--primary-text-color); } .clk.cw-below .wxc { --wxs: clamp(30px, min(25cqh, 34cqw), 84px); } .dg.hw .tm { font-size: clamp(18px, min(25cqw, 40cqh), 90px); } .dg.wide.hw .tm { font-size: clamp(24px, min(15cqw, 56cqh), 80px); } .an.hw .side .tm { font-size: clamp(22px, min(13cqw, 40cqh), 64px); } .dg.wide.cw-below .cq { grid-template-columns: auto auto; justify-content: center; column-gap: 24px; } .dg.wide.cw-below .cq:has(> .info:empty) { grid-template-columns: auto; } .dg.wide.cw-below .main { justify-items: center; text-align: center; } .dg.cw-below .cq { row-gap: 3px; } .dg.cw-below .main { gap: 3px; } .an.wide.cw-below .cq { justify-content: center; grid-template-columns: auto auto; } .an.wide.cw-below .side { gap: 1px; } .an.wide.cw-below .side .tm { font-size: clamp(20px, min(12cqw, 30cqh), 52px); } .an.wide.cw-below .info:empty { display: none; } .an.wide.cw-below .info .pchip { padding-block: 1px; } .an.wide.hw:not(.cw-below) .wxc { --wxs: clamp(32px, min(44cqh, 19cqw), 104px); } .an.wide.hw:not(.cw-below) .cq { gap: 12px; } .an.wide.hw:not(.cw-below) .dial { height: min(100cqh, 46cqw); align-self: center; } .an.wide.hw:not(.cw-below) .side .tm { font-size: clamp(20px, min(12cqw, 40cqh), 64px); } .iclist { display: grid; gap: 10px; } .icrow { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; min-height: 58px; padding: 9px 12px; border: 0; border-radius: 22px; background: var(--n-well); box-shadow: var(--n-inset); color: var(--primary-text-color); font: inherit; text-align: left; cursor: pointer; } .icrow:disabled { opacity: .5; cursor: default; } .icrow .av { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none; background: var(--n-raised); box-shadow: var(--n-shadow-sm); color: var(--secondary-text-color); } .icrow .nm { flex: 1; min-width: 0; } .icrow .call { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; flex: none; background: linear-gradient(145deg, #62e48e, #25b45f); color: #04210f; box-shadow: 0 0 14px rgba(70,220,130,.45), var(--n-shadow-sm); transition: transform .15s; } .icrow:not(:disabled):active .call { transform: scale(.92); } .icrow.busy { cursor: default; } .icrow.busy .av { color: var(--n-warn); } .icme { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 14px; border-radius: 22px; background: rgba(70,220,130,.12); box-shadow: inset 0 0 0 1px rgba(70,220,130,.42); font-size: 13.5px; } .icme > span { flex: 1; min-width: 0; } .icme .live { width: 9px; height: 9px; border-radius: 50%; background: var(--n-ok); box-shadow: 0 0 9px var(--n-ok); animation: icpulse 1.4s ease-in-out infinite; flex: none; } .icend { background: linear-gradient(145deg, #ff7a85, #e0334a) !important; color: #fff !important; box-shadow: 0 0 12px rgba(255,80,100,.4) !important; } .icend.sm { width: 32px; height: 32px; } .icmsg { padding: 16px; text-align: center; color: var(--secondary-text-color); font-size: 13px; line-height: 1.4; } .icm.on .nm span { color: var(--n-ok); } @keyframes icpulse { 50% { opacity: .35; transform: scale(.8); } } .icl.on { box-shadow: var(--n-card-shadow), 0 0 30px rgba(70,220,130,.22); } .chm .ic.ring { position: relative; width: 52px; height: 52px; background: transparent; box-shadow: none; } .chm .ic.ring::before { content: \"\"; position: absolute; inset: 7px; border-radius: 50%; background: var(--n-raised); box-shadow: var(--n-shadow-sm); } .chm .ic.ring.lit::before { background: linear-gradient(160deg, var(--lc), color-mix(in srgb, var(--lc) 60%, #1a8f4d)); box-shadow: 0 0 16px color-mix(in srgb, var(--lc) 60%, transparent); } .chm .ic.ring.lit { color: #04210f; box-shadow: none; } .chm .ic.ring ha-icon { position: relative; --mdc-icon-size: 21px; } .chm .ic.ring .chr { position: absolute; inset: -3px; width: 58px; height: 58px; } .ic.ring .chr { overflow: visible; } .chm .tgw .pchip { color: var(--primary-text-color); } .chbar { height: 7px; border-radius: 99px; background: var(--n-well); box-shadow: var(--n-inset); overflow: hidden; } .chbar i { display: block; height: 100%; border-radius: 99px; transition: width .5s; } .chm.on .nm span { color: var(--n-ok); } .sc.tap { cursor: pointer; } .sc.tap:active { transform: scale(.985); } .icm:not(.on) .ic { color: var(--n-ok); } .tile.ctr .in { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 6px; } .tile.ctr .in .ic { flex: none; } .tile.ctr .in .nm { align-self: stretch; } .tile.ctr .in .slw { align-self: stretch; margin-top: auto; } .tile.ctr .in .tgw { position: absolute; top: 0; right: 0; } .tile.ctr .in { justify-content: flex-start; padding-top: 8px; position: relative; } .tile.ctr .in .ic:not(.ring) { width: 54px; height: 54px; } .tile.ctr .in .ic ha-icon { --mdc-icon-size: 26px; } .tile.ctr.chm .tgw { margin: -6px -6px 0 0; } .tile.ctr.chm .tgw .pchip { font-size: 11px; padding: 2px 6px; gap: 2px; } .tile.ctr.chm .tgw .pchip ha-icon { --mdc-icon-size: 11px; } .nc.ico { position: relative; width: 100%; padding: 5px; box-sizing: border-box; overflow: hidden; container-type: inline-size; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; text-align: center; } .nc.ico > :where(:not(.imglayer)) { position: relative; z-index: 1; } .nc.ico .disc { width: 60cqw; height: 60cqw; max-width: 130px; max-height: 130px; display: grid; place-items: center; pointer-events: none; } .nc.ico.noname .disc { width: 70cqw; height: 70cqw; } .nc.ico .disc .ic { width: 92%; height: 92%; } .nc.ico .disc.ringed .ic { width: 74%; height: 74%; } .nc.ico .ic ha-icon { --mdc-icon-size: clamp(22px, 30cqw, 56px); } .nc.ico.noname .ic ha-icon { --mdc-icon-size: clamp(26px, 36cqw, 64px); } .nc.ico .lvr { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } .nc.ico .lvr circle { fill: none; stroke-width: 5; } .nc.ico .lvr .bg { stroke: rgba(255,255,255,.12); } .nc.ico .lvr .fg { stroke: var(--lc); stroke-linecap: round; filter: drop-shadow(0 0 4px var(--lc)); } .nc.ico .lbl { display: block; max-width: 100%; margin-top: 3cqw; font-size: clamp(11px, 11.5cqw, 15px); font-weight: 600; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; } .nc.ico > .fill { position: absolute; left: 0; right: 0; bottom: 0; z-index: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--lc) 62%, transparent), color-mix(in srgb, var(--lc) 22%, transparent)); border-top: 2px solid var(--lc); transition: height .35s; pointer-events: none; } .nc.ico > .fill[style*=\"height:0%\"] { border: 0; } .nc.ico .bdg { position: absolute; top: 4px; right: 4px; z-index: 2; display: flex; align-items: center; gap: 2px; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 99px; background: var(--n-well); } .nc.ico.chm .ic.lit { color: #04210f; } .nc.ico .icimg { display: block; width: 100%; height: 100%; border-radius: 50%; background: center/cover; } .nc.ico.sc.art .ic { background: none; padding: 0; } .nc.ico.bare, .nc.ico.bare.on, .nc.ico.bare.on.lit { background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; } .nc.ico.bare::before { display: none; } .nc.ico:active .disc { transform: scale(.94); } .nc.ico .disc { transition: transform .15s; } .bc.auto { height: auto !important; min-height: 0 !important; } .ncqs { display: grid; gap: var(--cg, 8px); margin-top: 12px; } .ncq { position: relative; display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; } .ncq .qa { display: grid; place-items: center; width: 100%; aspect-ratio: 1; border-radius: min(22px, calc(var(--nc-cr, 22) * 1cqw)); background: var(--n-raised) center/cover; box-shadow: var(--n-shadow-sm); } .ncqs.art .ncq, .ncqs.names .ncq { container-type: inline-size; } .ncq em { font-style: normal; font-size: 11px; font-weight: 600; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .ncq.now .qa { outline: 3px solid var(--accent-color); outline-offset: 1px; box-shadow: 0 0 16px var(--n-glow); } .ncqs.art, .ncqs.names { grid-auto-flow: column; grid-auto-columns: calc((100% - var(--gaps) * var(--cg)) / var(--n)); overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; padding: 4px; margin: 8px -4px -4px; } .ncqs.art .ncq, .ncqs.names .ncq { scroll-snap-align: start; } .ncqs.art.wrap, .ncqs.names.wrap { grid-auto-flow: row; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); overflow: visible; } .ncqs.pill { display: flex; overflow-x: auto; scrollbar-width: none; padding: 4px; margin: 8px -4px -4px; } .ncqs.pill .ncq { flex: none; flex-direction: row; gap: 7px; padding: 5px 13px 5px 5px; border-radius: 99px; background: var(--n-raised); box-shadow: var(--n-shadow-sm); } .ncqs.pill .qa { width: 34px; border-radius: 50%; box-shadow: none; } .ncqs.pill em { font-size: 12.5px; max-width: 130px; } .ncqs.pill .ncq.now { background: linear-gradient(145deg, var(--primary-color), #5f8cff); } .ncqs.pill .ncq.now .qa { outline: 0; box-shadow: none; } .bc.mv { display: block; } .bc.mv .mbody { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 10px; min-width: 0; } .bc.mv .mbody > .ncqs { margin-top: -2px; } .bc.mv .mrow { display: flex; align-items: center; gap: 12px; min-width: 0; } .bc.mv .mart { flex: none; display: grid; place-items: center; width: 56px; height: 56px; border-radius: min(22px, calc(var(--nc-cr, 28.6) * .56px)); background: var(--n-raised) center/cover; box-shadow: var(--n-shadow-md); cursor: pointer; } .bc.mv.slim .mart { border-radius: 50%; } .bc.mv .mart.spin { animation: ncspin 12s linear infinite; } .bc.mv.big .mart { width: 132px; height: 132px; border-radius: min(30px, calc(var(--nc-cr, 17) * 1.32px)); } .bc.mv .minfo { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 14px; } .bc.mv .mtx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; } .bc.mv .minfo .mtx { flex: none; } .bc.mv .mtx b { font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .bc.mv.big .mtx b { font-size: 19px; } .bc.mv .mtx span { font-size: 12.5px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .bc.mv .mctl { display: flex; align-items: center; gap: 10px; } .bc.mv.big .mctl .ncround { width: 48px; height: 48px; } .nc.clk.slim { width: 100%; height: auto; min-height: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; } .clk.slim > :not(.imglayer) { position: relative; z-index: 2; } .clk.slim .tm { font-size: 44px; } .clk.slim .dt { font-size: 16px; } .nc.clk.slim.hw { padding-block: 10px; container-type: inline-size; } .clk.slim.hw .dt { margin-left: auto; min-width: 0; } .clk.slim .wxc { --wxs: 40px; } .clk.slim.cw-left .wxc { order: -1; } .clk.slim.cw-below { flex-wrap: wrap; justify-content: center; row-gap: 4px; } .clk.slim.cw-below .dt { margin-left: 0; } .clk.slim.cw-below .wxc { width: 100%; } @container (max-width: 300px) { .clk.slim.hw .tm { font-size: 34px; } .clk.slim.hw .dt { font-size: 13px; } } .clk.slim.cw-row .wxc { --wxs: 46px; flex-direction: row; gap: 6px; } .clk.slim.cw-row .wxc b { font-size: 22px; margin-top: 0; } .clk.slim.cw-row.cw-below .wxc { --wxs: 36px; } .clk.slim.cw-row.cw-below .wxc b { font-size: 19px; } @container (max-width: 270px) { .clk.slim.cw-row .tm { font-size: 30px; } .clk.slim.cw-row .wxc { --wxs: 38px; gap: 3px; } .clk.slim.cw-row .wxc b { font-size: 18px; } } .tile.ctr { container-type: inline-size; } @container (max-width: 125px) { .tile.ctr .in .slw, .tile.ctr .in .nm span { display: none; } .tile.ctr .in { justify-content: center; padding-top: 0; } .tile.ctr .in .ic:not(.ring) { width: 48px; height: 48px; } } .nc.lg > .lgw, .bc.lg > .lgw { position: absolute; inset: 0; z-index: 1; border-radius: inherit; overflow: hidden; pointer-events: none; container-type: size; } .lg .lgw .lgi.lgi { position: absolute; left: 50%; top: 42%; transform: translate(-50%, -50%); width: calc(var(--ics) * 1cqmin); height: calc(var(--ics) * 1cqmin); max-width: none; max-height: none; margin: 0; padding: 0; border: 0; border-radius: 50%; display: grid; place-items: center; background: none !important; box-shadow: none; color: var(--secondary-text-color); opacity: calc(1 - var(--ica) / 100); pointer-events: auto; } .lg .lgw .lgi ha-icon { --mdc-icon-size: calc(var(--ics) * 1cqmin) !important; } .lg .lgw .lgi.glow { color: color-mix(in srgb, var(--lc) 85%, #fff) !important; filter: drop-shadow(0 0 4cqmin color-mix(in srgb, var(--lc) 60%, transparent)); } .lg .lgw .lgi .icimg { width: 100%; height: 100%; } .icm.lg:not(.on) .lgw .lgi.lgi { color: var(--n-ok); } .lg .lgw .ic.ring::before { display: none; } .lg .lgw .ic.ring .chr { inset: 0; width: 100%; height: 100%; } .lg .lgw .ic.ring ha-icon, .lg .lgw .disc.ringed ha-icon { --mdc-icon-size: calc(var(--ics) * .55cqmin) !important; } .lg .lgw .disc.lgi { pointer-events: none; } .lg .lgw .disc.lgi .ic { width: 100%; height: 100%; background: none !important; box-shadow: none; color: inherit !important; } .nc.ico.lg { justify-content: flex-end; padding-bottom: 8px; } .nc.ico.lg > .lbl { z-index: 2; } .nc.ico.noname .lgw .lgi.lgi { top: 50%; } .lg > .in, .lg > .grid { pointer-events: none; } .lg > .in :is(button, input, a, [data-act], [data-svc], .tgw), .lg > .grid :is(button, input, a, [data-act], [data-svc], .nctog) { pointer-events: auto; } .lg .nm b, .lg .nm span, .lg > .grid > div[style*=\"grid-area:n\"], .lg > .grid > div[style*=\"grid-area:l\"], .lg .big, .lg > .lbl { text-shadow: 0 1px 6px rgba(0, 0, 0, .45); } .tile.ctr.lg > .in { justify-content: flex-end; padding-top: 0; } .tile.ctr.lg > .in > .nm { margin-top: auto; } .tile.ctr.lg > .in > .slw { margin-top: 0; } .nc.lg > .in[style*=\"flex-direction:column\"] { justify-content: flex-end !important; } .sx.lg .face .nm { margin-top: auto; } .sx.lg .face .slw { margin-top: 0; } .sx.cl.lg .face { justify-content: flex-end; } .sx.cl.lg .hd .nm { margin-top: 0; } .bc.lg > .grid { grid-template-rows: 1fr auto auto auto !important; } .noname .nm b, .bc.noname > .grid > div[style*=\"grid-area:n\"] { display: none !important; } .nc.lg.noname:not(:has(.nm span, .slw, .bot, .big, .sw)) > .lgw > .lgi.lgi, .bc.lg.noname:not(:has(.f-ctl, .grid > div[style*=\"grid-area:l\"])) > .lgw > .lgi.lgi { top: 50%; } .nc.clear, .bc.clear, .lc.clear, .nc.clear.on, .nc.clear.on.lit, .nc.ico.clear.on.lit { background: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; } .nc.clear:not([style*=\"ncpulse\"]), .bc.clear:not([style*=\"ncpulse\"]), .lc.clear { box-shadow: none !important; } .nc.clear::before, .bc.clear::before, .lc.clear::before, .nc.clear > .shape, .nc.clear > .rim { display: none !important; } .mstage { position: relative; overflow: hidden; border-radius: var(--nc-r, 28px); background: radial-gradient(60% 70% at 8% 0%, color-mix(in srgb, var(--primary-color, #7c6cff) 35%, transparent), transparent 70%), radial-gradient(60% 70% at 100% 60%, color-mix(in srgb, var(--accent-color, #4de3ff) 22%, transparent), transparent 70%), var(--primary-background-color, #080b16); box-shadow: inset 0 0 0 1px var(--divider-color, rgba(255,255,255,.12)); } .mmsg { position: absolute; inset: 0; display: grid; place-items: center; font-size: 13px; color: var(--secondary-text-color); } .mr { --sz: 48px; --md: .45s; --me: cubic-bezier(.3,1.45,.5,1); --ma: var(--accent-color, #4de3ff); --mp: var(--primary-color, #7c6cff); --mfg: var(--primary-text-color, #f0f2ff); --mon: var(--nc-on-accent, var(--text-primary-color, #fff)); --mbg: color-mix(in srgb, var(--card-background-color, #151a2c) 94%, transparent); --msheen: var(--nc-raised, linear-gradient(160deg, rgba(255,255,255,.14), rgba(255,255,255,.04))); --msh: var(--nc-shadow-lg, inset 0 0 0 1px rgba(255,255,255,.1), 0 14px 30px rgba(0,0,0,.4)); position: absolute; inset: 0; z-index: 5; pointer-events: none; font-family: var(--ha-font-family-body, Manrope, system-ui, sans-serif); color: var(--mfg); } .mr.live { position: fixed; right: auto; bottom: env(safe-area-inset-bottom, 0px); } .mr.mblur { --mbg: color-mix(in srgb, var(--card-background-color, #151a2c) 48%, transparent); } .mbar { position: absolute; z-index: 5; display: flex; gap: 4px; padding: 8px; border-radius: 999px; background: var(--msheen), var(--mbg); box-shadow: var(--msh); pointer-events: auto; } .mblur .mbar, .mblur .mit.fly { -webkit-backdrop-filter: var(--nc-blur, blur(16px) saturate(170%)); backdrop-filter: var(--nc-blur, blur(16px) saturate(170%)); } .ev .mbar { flex-direction: column; border-radius: 34px; } .mit { position: relative; z-index: 2; display: flex; flex-direction: column; flex: none; align-items: center; justify-content: center; gap: 1px; width: var(--sz); min-height: var(--sz); margin: 0; padding: 0; border: 0; border-radius: 999px; background: none; color: color-mix(in srgb, var(--mfg) 78%, transparent); font-family: inherit; font-size: 10px; font-weight: 600; line-height: 1.2; cursor: pointer; pointer-events: auto; -webkit-tap-highlight-color: transparent; transition: transform var(--md) var(--me), color .25s, opacity .25s, scale .15s; } .mit:focus-visible, .mfab:focus-visible { outline: 2px solid var(--ma); outline-offset: 2px; } .mit ha-icon { --mdc-icon-size: calc(var(--sz) * .46); display: flex; } .mit.press { scale: .9; } .mlb { max-width: calc(var(--sz) + 2px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .mnolbl .mlb { display: none; } .mit[aria-current=\"page\"] { color: var(--mon); } .mind { position: absolute; left: 0; top: 0; z-index: 1; border-radius: 999px; opacity: 0; pointer-events: none; transition: transform var(--md) var(--me), width var(--md) var(--me), height var(--md) var(--me), opacity .25s; } .ms-orb .mind { background: radial-gradient(circle at 35% 28%, #fff, var(--ma) 38%, var(--mp) 92%); box-shadow: 0 0 0 5px rgba(255,255,255,.08), 0 0 28px var(--nc-glow, rgba(124,108,255,.7)), 0 10px 20px rgba(0,0,0,.35); } .ms-orb .mit[aria-current=\"page\"], .ms-notch .mit[aria-current=\"page\"] { transform: translate(var(--ox, 0px), var(--oy, 0px)); } .ms-orb .mit[aria-current=\"page\"] .mlb, .ms-notch .mit[aria-current=\"page\"] .mlb { display: none; } .ms-orb.an-full .mind.land::after { content: \"\"; position: absolute; inset: 0; border-radius: inherit; border: 2px solid var(--ma); animation: mring .6s ease-out forwards; } @keyframes mring { from { transform: scale(1); opacity: .9; } to { transform: scale(1.7); opacity: 0; } } .ms-liquid .mind { background: linear-gradient(145deg, var(--mp), var(--ma)); box-shadow: 0 0 20px var(--nc-glow, rgba(124,108,255,.7)), inset 0 1px 1px rgba(255,255,255,.5); } .ms-liquid.an-full .mind { transition: transform .22s cubic-bezier(.4,0,.2,1), width .22s cubic-bezier(.4,0,.2,1), height .22s cubic-bezier(.4,0,.2,1), opacity .25s; } .ms-liquid.an-full .mind.settle { transition: transform .38s cubic-bezier(.3,1.7,.45,1), width .38s cubic-bezier(.3,1.7,.45,1), height .38s cubic-bezier(.3,1.7,.45,1), opacity .25s; } .ms-pill .mind, .ms-dock .mind { display: none; } .ms-pill .mit { flex-direction: row; gap: 0; width: auto; min-width: var(--sz); padding: 0 calc(var(--sz) * .27); font-size: 12.5px; transition: background var(--md), color .25s, box-shadow var(--md), scale .15s; } .ms-pill .mlb { display: block; max-width: 0; opacity: 0; transition: max-width var(--md) var(--me), opacity .25s, margin var(--md) var(--me); } .ms-pill .mit[aria-current=\"page\"] { background: linear-gradient(145deg, var(--mp), var(--ma)); box-shadow: 0 0 18px var(--nc-glow, rgba(124,108,255,.6)); } .ms-pill .mit[aria-current=\"page\"] .mlb { max-width: var(--lw, 110px); opacity: 1; margin-left: 7px; } .ms-pill.ev .mbar { align-items: flex-start; } .ms-pill.e-right .mbar { align-items: flex-end; } .ms-pill.e-right .mit { flex-direction: row-reverse; } .ms-pill.e-right .mit[aria-current=\"page\"] .mlb { margin: 0 7px 0 0; } .ms-dock .mbar { border-radius: 24px; gap: 7px; padding: 9px; align-items: flex-end; } .ms-dock.ev .mbar { align-items: flex-start; } .ms-dock.e-right .mbar { align-items: flex-end; } .ms-dock .mit { border-radius: 30%; background: linear-gradient(160deg, color-mix(in srgb, var(--mfg) 18%, transparent), color-mix(in srgb, var(--mfg) 6%, transparent)); box-shadow: inset 0 1px 1px rgba(255,255,255,.3), 0 5px 10px rgba(0,0,0,.25); transform-origin: 50% 100%; transition: transform .16s ease-out, background .25s, scale .15s; } .ms-dock.e-top .mit { transform-origin: 50% 0; } .ms-dock.e-left .mit { transform-origin: 0 50%; } .ms-dock.e-right .mit { transform-origin: 100% 50%; } .ms-dock.an-full .mbar { touch-action: none; } .ms-dock .mit[aria-current=\"page\"] { background: linear-gradient(160deg, var(--mp), var(--ma)); } .ms-dock.an-full .mit.hop ha-icon { animation: mhop .6s ease-out; } @keyframes mhop { 0%, 100% { translate: 0 0; } 30% { translate: 0 -12px; } 55% { translate: 0 0; } 75% { translate: 0 -4px; } } .ms-notch .mbar { gap: 3px; padding: 8px var(--pad, 26px); border-radius: 24px; } .ms-notch .mit { transition: color .25s, scale .15s; } .ms-notch.ev .mbar { padding: var(--pad, 26px) 8px; border-radius: 24px; } .ms-notch { --mc: color-mix(in srgb, var(--ma) 50%, var(--mp)); } .nfx { position: absolute; z-index: 0; overflow: visible; pointer-events: none; } .nfx stop.c { stop-color: var(--mc); } .nfx stop.w { stop-color: color-mix(in srgb, var(--mc) 30%, #fff); } .nfx .edge, .nfx .crest { fill: none; stroke-width: 1.6; } .nfx .crest { stroke-width: 2; } .nfx .wave2 { opacity: .45; } .ms-notch .mind { background: radial-gradient(circle at 35% 28%, color-mix(in srgb, var(--mc) 25%, #fff), var(--mc) 68%); box-shadow: 0 0 calc(var(--sz) * .34) color-mix(in srgb, var(--mc) calc(var(--mg, .75) * 100%), transparent), 0 0 calc(var(--sz) * .1) color-mix(in srgb, var(--mc) calc(var(--mg, .75) * 100%), transparent); transition: opacity .25s; } .ms-notch.look-melt .mind { box-shadow: none; --to: 180deg; -webkit-mask: linear-gradient(var(--to), #000 52%, transparent 98%); mask: linear-gradient(var(--to), #000 52%, transparent 98%); } .ms-notch.look-melt.e-top .mind { --to: 0deg; } .ms-notch.look-melt.e-left .mind { --to: 270deg; } .ms-notch.look-melt.e-right .mind { --to: 90deg; } .ms-bloom .mbar { display: contents; } .ms-bloom .mind { display: none; } .mfab { position: absolute; z-index: 6; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; cursor: pointer; pointer-events: auto; color: var(--mon); background: radial-gradient(circle at 35% 28%, #fff, var(--ma) 40%, var(--mp) 95%); box-shadow: 0 0 0 5px rgba(255,255,255,.08), 0 0 26px var(--nc-glow, rgba(124,108,255,.65)), 0 10px 22px rgba(0,0,0,.4); -webkit-tap-highlight-color: transparent; } .mfab ha-icon { grid-area: 1 / 1; display: flex; --mdc-icon-size: calc(var(--sz) * .56); transition: opacity .25s, transform .35s cubic-bezier(.3,1.5,.5,1); } .mfab ha-icon.x { opacity: 0; transform: rotate(-90deg); } .open .mfab ha-icon.x { opacity: 1; transform: none; } .open .mfab ha-icon.m { opacity: 0; transform: rotate(90deg); } .mscrim { position: absolute; inset: 0; z-index: 4; background: rgba(4,6,14,.5); opacity: 0; pointer-events: none; transition: opacity .3s; } .open .mscrim { opacity: 1; pointer-events: auto; } .mit.fly { position: absolute; left: 0; top: 0; z-index: 6; background: var(--msheen), var(--mbg); box-shadow: var(--msh); color: var(--mfg); opacity: 0; pointer-events: none; transition: transform var(--md) var(--me), opacity .22s, scale .15s; transition-delay: calc(var(--i) * 35ms); } .open .mit.fly { opacity: 1; pointer-events: auto; } .mit.fly[aria-current=\"page\"] { background: linear-gradient(145deg, var(--mp), var(--ma)); color: var(--mon); } .mit.fly .mlb { position: absolute; top: calc(100% + 3px); max-width: calc(var(--sz) + 22px); font-size: 11px; color: #fff; text-shadow: 0 1px 5px #000; } .mclear .mbar, .mclear .mit.fly { background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; } .mclear .mit { filter: drop-shadow(0 1px 4px rgba(0,0,0,.55)); } .mclear .mit.fly[aria-current=\"page\"] { background: linear-gradient(145deg, var(--mp), var(--ma)); } .mclear .nfx .pool, .mclear .nfx .edge { display: none; } .an-light .mit, .an-light .mlb, .an-light .mind { --md: .18s; --me: ease-out; transition-delay: 0ms; } .an-light .mfab ha-icon, .an-light .mscrim { transition: none; } .an-off *, .mr.noanim * { transition: none !important; animation: none !important; } .noicon .ic, .noicon .imgcell, .noicon .hd .disc, .noicon .pav { visibility: hidden; } .noicon .ic.ring { visibility: visible; background: none; box-shadow: none; pointer-events: none; } .noicon .ic.ring::before, .noicon .ic.ring > ha-icon { visibility: hidden; } ";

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

/* ====== climate dial: ported from the Nocturne dashboard's nc_climate_dial template ====== */
const climateDial = (entity, variables) => { const a=entity.attributes, min=a.min_temp||16, max=a.max_temp||31, t=a.temperature ?? min, on=entity.state!=='off';
    const MD={heat:['mdi:fire','Heat','var(--n-warn)','#ff6a3a','#ffc27a'],cool:['mdi:snowflake','Cool','var(--accent-color)','#2f9bff','#b8ecff'],dry:['mdi:water-percent','Dry','var(--n-ok)','#22c997','#c5ffe8'],auto:['mdi:thermostat-auto','Auto','var(--accent-color)','var(--primary-color)','var(--accent-color)'],heat_cool:['mdi:thermostat-auto','Auto','var(--accent-color)','var(--primary-color)','var(--accent-color)'],fan_only:['mdi:fan','Fan','var(--accent-color)','var(--primary-color)','var(--accent-color)']}, [mi,ml,mc,m1,m2]=MD[entity.state]||['mdi:power','Off','var(--n-dim)','var(--primary-color)','var(--accent-color)'];
    const kind=entity.state==='heat'?'rise':entity.state==='cool'?'fall':entity.state==='dry'?'rise':'spin';
    const P=on&&kind!=='spin'?[0,1,2,3,4,5,6].map(i=>{const l=10+((i*37)%78),sz=2+(i%3),du=(3.4+(i%4)*.7).toFixed(1),de=(-i*.8).toFixed(1);return `<i style="position:absolute;left:${l}%;${kind==='fall'?'top':'bottom'}:-6px;width:${sz}px;height:${sz}px;border-radius:50%;background:${kind==='rise'?m2:'#fff'};box-shadow:0 0 6px ${kind==='rise'?m1:'#fff'};opacity:0;animation:${kind==='fall'?'ncfall':'ncrise'} ${du}s linear ${de}s infinite"></i>`}).join(''):'';
    const FX=!on?'':kind==='spin'?`<div style="position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent 0,${m2} 12%,transparent 32%);opacity:.16;animation:ncspin 10s linear infinite"></div>`:`<div style="position:absolute;left:8%;right:8%;${kind==='fall'?'top':'bottom'}:-18%;height:60%;border-radius:50%;background:radial-gradient(closest-side,${m1},transparent);opacity:.3;filter:blur(10px);animation:ncbreathe 3.4s ease-in-out infinite"></div>${P}`;
    const f=Math.max(0,Math.min(1,(t-min)/(max-min))), A0=135, S=270, ang=A0+S*f;
    const pt=(r,d)=>{const x=d*Math.PI/180;return [(100+r*Math.cos(x)).toFixed(2),(100+r*Math.sin(x)).toFixed(2)]};
    const arc=(r,a0,a1)=>{const p0=pt(r,a0),p1=pt(r,Math.max(a1,a0+.01));return `M${p0} A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${p1}`};
    let ticks='';
    for(let i=0;i<=max-min;i++){const d=A0+S*i/(max-min),maj=(min+i)%5===0,p0=pt(maj?57:61,d),p1=pt(66,d);
      ticks+=`<line x1="${p0[0]}" y1="${p0[1]}" x2="${p1[0]}" y2="${p1[1]}" style="stroke:${d<=ang&&on?m2:'var(--n-dim)'};stroke-opacity:.75;stroke-width:${maj?1.6:1};stroke-linecap:round"/>`}
    const k=pt(88,ang), main=on?'url(#ncg)':'var(--n-dim)';
    return `<div style="position:relative;width:100%;max-width:${variables.dial||210}px;aspect-ratio:1;margin:0 auto;border-radius:50%;background:var(--n-raised);box-shadow:var(--n-shadow-lg)">
      <svg viewBox="0 0 200 200" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">
      <defs>
        <linearGradient id="ncg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:${m1}"/><stop offset="1" style="stop-color:${m2}"/></linearGradient>
        <radialGradient id="ncf" cx=".42" cy=".36" r=".75"><stop offset="0" style="stop-color:var(--n-c1)"/><stop offset="1" style="stop-color:var(--n-well)"/></radialGradient>
        <filter id="ncb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <circle cx="100" cy="100" r="88" style="fill:none;stroke:var(--n-well);stroke-width:14"/>
      <path d="${arc(88,A0,A0+S)}" style="fill:none;stroke:var(--n-dim);stroke-opacity:.35;stroke-width:3;stroke-linecap:round"/>
      ${on?`<path d="${arc(88,A0,ang)}" pathLength="1" filter="url(#ncb)" style="fill:none;stroke:${m1};stroke-width:9;stroke-linecap:round;opacity:.55;stroke-dasharray:1;animation:ncdraw .9s ease-out"/>`:''}
      <path d="${arc(88,A0,ang)}" pathLength="1" style="fill:none;stroke:${main};stroke-width:4;stroke-linecap:round;stroke-dasharray:1;animation:ncdraw .9s ease-out"/>
      <circle cx="100" cy="100" r="72" style="fill:url(#ncf);stroke:var(--primary-color);stroke-opacity:.3;stroke-width:1"/>
      ${ticks}
      ${on?`<circle cx="${k[0]}" cy="${k[1]}" r="11" filter="url(#ncb)" style="fill:${m1};opacity:.55"/>`:''}
      <circle cx="${k[0]}" cy="${k[1]}" r="7.5" style="fill:var(--n-c2);stroke:${on?m2:'var(--n-dim)'};stroke-width:3"/>
      </svg>
      <div style="position:absolute;inset:14%;border-radius:50%;overflow:hidden;pointer-events:none">${FX}</div>
      <div style="position:absolute;inset:0;pointer-events:none">
        <span style="position:absolute;left:0;right:0;top:calc(50% - 47px);text-align:center;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--secondary-text-color);font-weight:600">Target</span>
        <span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);animation:ncpop .4s ease-out;font-family:var(--n-font-display);font-weight:500;font-size:${Math.round((variables.dial||210)*0.22)}px;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums">${t}<span style="position:absolute;left:100%;top:3px;margin-left:3px;font-size:16px;letter-spacing:0">°C</span></span>
        <div style="position:absolute;left:0;right:0;top:69%;display:flex;flex-direction:column;align-items:center;gap:2px;color:${mc};filter:${on?'drop-shadow(0 0 6px '+mc+')':'none'}"><ha-icon icon="${mi}" style="margin:0;--mdc-icon-size:18px"></ha-icon><span style="font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;line-height:1">${ml}</span></div>
      </div></div>` };
const climateLeft = (entity, variables) => { const a=entity.attributes, on=entity.state!=='off';
    const ic={heat:'mdi:fire',cool:'mdi:snowflake',dry:'mdi:water-percent',auto:'mdi:thermostat-auto',fan_only:'mdi:fan'}[entity.state]||'mdi:air-conditioner';
    const WA=`onfocusin="clearTimeout(this._t);const r=this.getRootNode();this._t=setTimeout(()=>{const a=r.activeElement;if(a&&this.contains(a))a.blur()},10000)" onfocusout="clearTimeout(this._t)"`;
    const KA=`onpointerdown="const w=this.parentElement;w.dataset.was=w.matches(':focus-within')?'1':'0'" onclick="const w=this.parentElement;if(w.dataset.was==='1'){const a=w.getRootNode().activeElement;if(a)a.blur()}"`;
    const modes=a.hvac_modes||['auto','cool','dry','heat','off'];
    const MI={auto:['mdi:thermostat-auto','Auto','var(--accent-color)'],cool:['mdi:snowflake','Cool','var(--accent-color)'],dry:['mdi:water-percent','Dry','var(--n-ok)'],heat:['mdi:fire','Heat','var(--n-warn)'],fan_only:['mdi:fan','Fan','var(--accent-color)'],heat_cool:['mdi:thermostat-auto','Auto','var(--accent-color)'],off:['mdi:power','Off','var(--secondary-text-color)']};
    const eid=entity.entity_id;
    const pick=v=>`const h=document.querySelector('home-assistant').hass;${v==='off'?`h.callService('climate','turn_off',{entity_id:'${eid}'})`:`h.callService('climate','set_hvac_mode',{entity_id:'${eid}',hvac_mode:'${v}'})`};this.blur()`;
    const items=modes.map(m=>{const d=MI[m]||['mdi:thermostat',m,'var(--secondary-text-color)'];return `<button class="ncm-i${m===entity.state?' sel':''}" title="${d[1]}" aria-label="${d[1]}" style="color:${m===entity.state?'var(--n-on-accent)':d[2]}" onclick="${pick(m)}"><ha-icon icon="${d[0]}" style="margin:0;--mdc-icon-size:20px"></ha-icon></button>`}).join('');
    const knob=`<div class="ncm" tabindex="0" role="button" aria-haspopup="true" aria-label="Mode" ${WA}><div style="width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--n-raised);box-shadow:var(--n-shadow-md);color:${on?'var(--accent-color)':'var(--secondary-text-color)'};filter:${on?'drop-shadow(0 0 6px var(--n-glow))':'none'};cursor:pointer" ${KA}><ha-icon icon="${ic}" style="margin:0;--mdc-icon-size:22px"></ha-icon></div><div class="ncm-menu">${items}</div></div>`;
    const m=(k,v)=>`<div style="display:flex;flex-direction:column;line-height:1.25;margin-top:10px;width:60px"><span style="font-size:10.5px;color:var(--secondary-text-color)">${k}</span><b style="font-family:var(--n-font-display);font-weight:500;font-size:15px;white-space:normal">${v}</b></div>`;
    const FM={auto:['mdi:fan-auto','Auto'],quiet:['mdi:fan','Quiet'],low:['mdi:fan-speed-1','Low'],med:['mdi:fan-speed-2','Med'],high:['mdi:fan-speed-3','High'],'super high':['mdi:fan-plus','Super high']};
    const fmodes=a.fan_modes||Object.keys(FM);
    const fcur=a.fan_mode;
    const fpick=v=>`const h=document.querySelector('home-assistant').hass;h.callService('climate','set_fan_mode',{entity_id:'${eid}',fan_mode:'${v}'});this.blur()`;
    const fitems=fmodes.map(f=>{const d=FM[f]||['mdi:fan',f];return `<button class="ncm-i${f===fcur?' sel':''}" title="${d[1]}" aria-label="${d[1]}" style="color:${f===fcur?'var(--n-on-accent)':'var(--secondary-text-color)'}" onclick="${fpick(f)}"><ha-icon icon="${d[0]}" style="margin:0;--mdc-icon-size:20px"></ha-icon></button>`}).join('');
    const fd=FM[fcur]||['mdi:fan',fcur||'–'];
    const fanKnob=`<div class="ncm" tabindex="0" role="button" aria-haspopup="true" aria-label="Fan speed" style="margin-top:10px" ${WA}><div style="width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--n-raised);box-shadow:var(--n-shadow-md);color:${on?'var(--accent-color)':'var(--secondary-text-color)'};cursor:pointer" ${KA}><ha-icon icon="${fd[0]}" style="margin:0;--mdc-icon-size:22px"></ha-icon></div><div class="ncm-menu">${fitems}</div></div><div style="font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--secondary-text-color);margin:4px 0 0 -6px;width:60px;text-align:center;white-space:normal;line-height:1.15">${fd[1]}</div>`;
    return knob + fanKnob + m('Indoor', a.current_temperature!=null ? a.current_temperature+'°' : '–') + m('Humidity', a.current_humidity!=null ? Math.round(a.current_humidity)+'%' : '–') };

/* ============ simple tiles: light, switch, fan, cover, sensor, camera, actions ============ */

/* ----- light ----- */
const lightInfo = (c, id) => {
  const s = c.S(id), a = (s && s.attributes) || {}, on = !!s && s.state === 'on', modes = a.supported_color_modes || [];
  const caps = modes.some(m => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'].includes(m)) ? 'color' : modes.some(m => ['brightness', 'color_temp'].includes(m)) ? 'dim' : 'onoff';
  const lv = on ? (a.brightness != null ? Math.max(1, Math.round(a.brightness / 2.55)) : 100) : 0;
  let col = '#ffc15a'; if (on && a.hs_color) col = hsv(a.hs_color[0], a.hs_color[1] / 100); else if (on && a.rgb_color) col = `rgb(${a.rgb_color.slice(0, 3)})`;
  return { s, a, on, caps, lv, col };
};
kind({
  id: 'light', big: c => c.variant !== 'wheel', square: c => c.variant !== 'wheel', name: 'Light', domains: ['light'], icon: 'lightbulb', grid: { columns: 6, rows: 3 }, tap: { action: 'toggle' }, hold: { action: 'popup' },
  opts: [{ k: 'variant', l: 'Layout', t: 'seg', o: [['tile', 'Tile'], ['wheel', 'Colour wheel card']], d: 'tile' }, { k: 'layout', l: 'Wheel card shape', t: 'seg', o: [['tall', 'Tall'], ['wide', 'Wide']], d: 'tall', when: c => c.variant === 'wheel' }, { ...SIZE, when: c => c.variant !== 'wheel' }, { ...TILE_VIEW, when: c => c.variant !== 'wheel' && isSmall(c) }, { ...LEVEL, when: (c, h) => c.variant !== 'wheel' && isIcon(c) && canDim(c, h) }, ...ICON_OPTS.map(o => ({ ...o, when: c => c.variant !== 'wheel' && o.when(c) })), { k: 'show_slider', l: 'Brightness slider on the card', t: 'sw', d: true, when: (c, h) => (c.variant === 'wheel' || !isIcon(c)) && canDim(c, h) }, SHOW_STATE, ...SWITCH_OPTS],
  tapFor: c => c.o.variant === 'wheel' ? { action: 'none' } : { action: 'toggle' },
  holdFor: c => c.o.variant === 'wheel' ? { action: 'more-info' } : { action: 'popup' },
  gridFor: c => { if (c.o.variant !== 'wheel') return { columns: 6, rows: 3 }; const i = lightInfo(c, c.e), wide = c.o.layout === 'wide'; return wide ? { columns: 'full', rows: i.caps === 'color' ? 5 : 3 } : { columns: 12, rows: i.caps === 'color' ? 7 : i.caps === 'dim' ? 3 : 2 }; },
  after(c, root) { if (c.o.variant === 'wheel') wheelAfter(c, root); else sxAfter(c, root); },
  render(c) {
    if (c.o.variant === 'wheel') return wheelCard(c);
    const i = lightInfo(c, c.e), o = c.o, dim = i.caps !== 'onoff';
    const sub = o.show_state ? (i.on ? 'On' + (dim ? ` · ${i.lv}%` : '') : 'Off') : '';
    return tile(c, { cls: 'lit', on: i.on, lit: true, sub, level: dim ? i.lv : null, style: `--lv:${i.on ? i.lv : 0}%;--lc:${i.col}`, slider: dim && o.show_slider ? slider('light.turn_on', { entity_id: c.e }, 'brightness_pct', i.lv, { label: 'Brightness', dis: !i.on }) : '' });
  },
  popup: c => openLightPopup(c),
});

/* ----- the standalone colour wheel card (light, variant: wheel) ----- */
const hsvA = (h, s) => hsv(h, s).match(/\d+/g).map(Number);
function wheelCard(c) {
  const i = lightInfo(c, c.e), o = c.o, wide = o.layout === 'wide', color = i.caps === 'color', dim = i.caps !== 'onoff', hs = i.a.hs_color || [38, 60];
  const rgb = color && i.on ? hsvA(hs[0], hs[1] / 100) : (color ? hsvA(hs[0], hs[1] / 100) : [255, 170, 60]), lv = i.lv || (i.on ? 100 : 0), last = Math.max(1, lv);
  const g = c.k.gridFor(c);
  return `<div class="lc ${i.on ? 'on' : ''} ${wide ? 'wide' : ''}" style="--rows:${g.rows};--c:${rgb.join(',')};--glow:rgba(${rgb.join(',')},${(0.14 + 0.36 * lv / 100).toFixed(3)});--p:${((last - 1) / 99).toFixed(4)};--lc:rgb(${rgb.join(',')})">${imgLayer(c)}
    <div class="hd"><span class="disc" data-act="more-info">${icn(c.icon, 22)}</span><span class="t"><span class="nm">${esc(c.title)}</span><span class="st">${i.on ? 'On' + (dim ? ' · ' + lv + '%' : '') : 'Off'}</span></span>${tgl(i.on, 'toggle', c.e)}</div>
    ${color ? `<div class="wheel" style="--w:${wide ? 200 : 232}px"><div class="pad" data-pad data-h="${hs[0]}" data-s="${hs[1] / 100}" tabindex="0" role="application" aria-label="Colour wheel"><canvas></canvas><span class="thumb"></span></div></div>` : ''}
    <div class="ctl">${dim && o.show_slider ? `<div class="br">${icn('brightness-5', 20)}${slider('light.turn_on', { entity_id: c.e }, 'brightness_pct', last, { label: 'Brightness' })}${icn('brightness-7', 20)}</div>` : ''}${color ? `<div class="chips"><span class="chip"><i></i><span data-hs>Hue ${Math.round(hs[0])}° · Sat ${Math.round(hs[1])}%</span></span></div>` : ''}</div></div>`;
}
function wheelAfter(c, root) {
  const pad = root.querySelector('[data-pad]'); if (!pad) return;
  const cv = pad.querySelector('canvas'), thumb = pad.querySelector('.thumb'), card = root.querySelector('.lc'), id = c.e;
  const css = cv.clientWidth || 208, dpr = Math.min(window.devicePixelRatio || 1, 2), n = Math.round(css * dpr), R = n / 2; cv.width = cv.height = n;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(n, n), d = img.data;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x + .5 - R, dy = y + .5 - R, dist = Math.hypot(dx, dy); if (dist > R) continue; const h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, k = hsvA(h, Math.min(dist / R, 1)), p = (y * n + x) * 4; d[p] = k[0]; d[p + 1] = k[1]; d[p + 2] = k[2]; d[p + 3] = Math.round(255 * clamp(R - dist, 0, 1)); }
  ctx.putImageData(img, 0, 0);
  let h = +pad.dataset.h, s = +pad.dataset.s;
  const place = () => { const r = pad.clientWidth / 2, a = h * Math.PI / 180; thumb.style.left = r + Math.cos(a) * s * r + 'px'; thumb.style.top = r + Math.sin(a) * s * r + 'px'; const rgb = hsvA(h, s).join(','); card.style.setProperty('--c', rgb); card.style.setProperty('--lc', `rgb(${rgb})`); const t = card.querySelector('[data-hs]'); if (t) t.textContent = `Hue ${Math.round(h)}° · Sat ${Math.round(s * 100)}%`; };
  place();
  let down = false, last = 0;
  const send = () => c.call('light', 'turn_on', { entity_id: id, hs_color: [Math.round(h), Math.round(s * 100)] });
  const pick = (e, commit) => { const r = pad.getBoundingClientRect(), R2 = r.width / 2, dx = e.clientX - (r.left + R2), dy = e.clientY - (r.top + R2); h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360; s = clamp(Math.hypot(dx, dy) / R2, 0, 1); place(); const now = Date.now(); if (commit || now - last > 250) { last = now; send(); } };
  pad.addEventListener('pointerdown', e => { down = true; c._busy = true; pad.setPointerCapture(e.pointerId); pick(e); });
  pad.addEventListener('pointermove', e => down && pick(e));
  const end = e => { if (!down) return; down = false; pick(e, true); setTimeout(() => { c._busy = false; c._update(true); }, 400); };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', () => { down = false; c._busy = false; });
  pad.addEventListener('keydown', e => { const k = e.key; if (k === 'ArrowLeft') h = (h + 355) % 360; else if (k === 'ArrowRight') h = (h + 5) % 360; else if (k === 'ArrowUp') s = clamp(s + .05, 0, 1); else if (k === 'ArrowDown') s = clamp(s - .05, 0, 1); else return; e.preventDefault(); place(); send(); });
  const sl = root.querySelector('.lc input.sl'); if (sl) sl.addEventListener('input', () => { const st = card.querySelector('.st'); if (st) st.textContent = `On · ${sl.value}%`; card.style.setProperty('--glow', `rgba(${getComputedStyle(card).getPropertyValue('--c')},${(0.14 + 0.36 * sl.value / 100).toFixed(3)})`); });
}

/* the colour wheel popup (hold a light tile) */
function openLightPopup(c) {
  const id = c.e, i = lightInfo(c, id); if (!i.s) return;
  document.querySelectorAll('nocturne-popup').forEach(n => n.remove());
  const host = document.createElement('nocturne-popup'), sr = host.attachShadow({ mode: 'open' });
  const color = i.caps === 'color', dim = i.caps !== 'onoff', hs = i.a.hs_color || [38, 60];
  sr.innerHTML = `<style>${CSS}
    .ov{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;background:rgba(4,6,14,.6);backdrop-filter:blur(10px)}
    .pop{--lc:${i.col};width:min(340px,100%);border-radius:32px;padding:20px;background:var(--n-card-bg),var(--card-background-color,#12162b);background-color:var(--card-background-color,#12162b);box-shadow:var(--n-card-shadow);display:grid;gap:16px;justify-items:center;color:var(--primary-text-color);font-family:var(--ha-font-family-body,Manrope,system-ui,sans-serif)}
    .ph{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px}.ph b{font:600 17px var(--n-font-display)}
    canvas{width:220px;height:220px;border-radius:50%;touch-action:none;cursor:crosshair;box-shadow:0 0 0 5px rgba(255,255,255,.12),0 16px 40px rgba(0,0,0,.5)}
    .x{border:0;background:none;color:inherit;cursor:pointer;padding:4px}</style>
    <div class="ov"><div class="pop" role="dialog" aria-modal="true" aria-label="${esc(c.title)}"><div class="ph"><b>${esc(c.title)}</b><span style="display:flex;gap:12px;align-items:center">${tgl(i.on, 'p-toggle')}<button class="x" data-x aria-label="Close">${icn('close', 22)}</button></span></div>
    ${color ? '<canvas width="440" height="440"></canvas>' : ''}${dim ? slider('', {}, 'b', i.lv, { label: 'Brightness' }).replace('data-sl=""', '') : ''}</div></div>`;
  document.body.appendChild(host);
  const close = () => host.remove(); sr.querySelector('.ov').addEventListener('click', e => { if (e.target.classList.contains('ov') || e.target.closest('[data-x]')) close(); });
  sr.querySelector('.nctog').addEventListener('click', () => c.call('light', i.on ? 'turn_off' : 'turn_on', { entity_id: id }));
  const sl = sr.querySelector('input.sl'); if (sl) { sl.addEventListener('input', () => sl.style.setProperty('--p', sl.value + '%')); sl.addEventListener('change', () => c.call('light', 'turn_on', { entity_id: id, brightness_pct: +sl.value })); }
  const cv = sr.querySelector('canvas'); if (cv) {
    const S = 220, d = 2, ctx = cv.getContext('2d'), R = S / 2 * d; ctx.scale(1, 1);
    const draw = (h, s) => { const img = ctx.createImageData(cv.width, cv.height); for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) { const dx = x - R, dy = y - R, r = Math.hypot(dx, dy); if (r > R) continue; const hh = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, ss = r / R, k = (n => { const q = (n + hh / 60) % 6; return 1 - ss * Math.max(0, Math.min(q, 4 - q, 1)); }), p = (y * cv.width + x) * 4; img.data[p] = k(5) * 255; img.data[p + 1] = k(3) * 255; img.data[p + 2] = k(1) * 255; img.data[p + 3] = 255; } ctx.putImageData(img, 0, 0);
      const a = h * Math.PI / 180, mx = R + Math.cos(a) * s * R, my = R + Math.sin(a) * s * R; ctx.beginPath(); ctx.arc(mx, my, 14, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); };
    draw(hs[0], hs[1] / 100);
    let last = 0; const pick = (ev, commit) => { const b = cv.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width * 2 - 1, y = (ev.clientY - b.top) / b.height * 2 - 1, s = Math.min(1, Math.hypot(x, y)), h = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; draw(h, s); const now = Date.now(); if (commit || now - last > 250) { last = now; c.call('light', 'turn_on', { entity_id: id, hs_color: [Math.round(h), Math.round(s * 100)] }); } };
    let down = false; cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); pick(e); }); cv.addEventListener('pointermove', e => down && pick(e)); cv.addEventListener('pointerup', e => { down = false; pick(e, true); });
  }
  document.addEventListener('keydown', function esc_(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc_); } });
}

/* ----- switch / input_boolean / valve ----- */
const swOn = s => ['on', 'open', 'opening'].includes(s);
kind({
  id: 'switch', big: () => true, square: () => true, name: 'Switch', domains: ['switch', 'input_boolean', 'valve', 'automation', 'script'], icon: 'power', grid: { columns: 6, rows: 3 }, tap: { action: 'toggle' }, hold: { action: 'more-info' },
  opts: [SIZE, TILE_VIEW, ...ICON_OPTS, { k: 'accent', l: 'Accent colour', t: 'seg', o: [['accent', 'Accent'], ['water', 'Water'], ['air', 'Air'], ['warm', 'Warm']], d: 'accent' }, SHOW_STATE, ...SWITCH_OPTS],
  after: sxAfter,
  render(c) { const on = swOn(c.st(c.e)), valve = dom(c.e) === 'valve'; return tile(c, { cls: c.o.accent, on, lit: on, sub: c.o.show_state ? (valve ? (on ? 'Open' : 'Closed') : (on ? 'On' : 'Off')) : '' }); },
});

/* ----- fan ----- */
kind({
  id: 'fan', big: () => true, square: () => true, name: 'Fan', domains: ['fan'], icon: 'fan', grid: { columns: 6, rows: 3 }, tap: { action: 'toggle' }, hold: { action: 'more-info' },
  opts: [SIZE, { k: 'accent', l: 'Accent colour', t: 'seg', o: [['air', 'Air'], ['water', 'Water'], ['accent', 'Accent']], d: 'air' }, { k: 'steps', l: 'Speed control', t: 'seg', o: [['smooth', 'Smooth %'], ['3', '3 steps'], ['off', 'Hidden']], d: 'smooth', when: (c, h) => !isIcon(c) && canSpeed(c, h) }, TILE_VIEW, { ...LEVEL, when: (c, h) => isIcon(c) && canSpeed(c, h) }, ...ICON_OPTS, SHOW_STATE, ...SWITCH_OPTS],
  after: sxAfter,
  render(c) {
    const on = c.st(c.e) === 'on', o = c.o, pc = num(c.at(c.e, 'percentage')) ?? (on ? 100 : 0), sp = o.steps === '3' ? (Math.round(pc / 33) * 33 || 33) : Math.max(1, pc);
    const can = (num(c.at(c.e, 'supported_features')) || 0) & 1;
    return tile(c, { cls: o.accent + (on ? ' spin' : ''), on, lit: on, level: can ? pc : null, style: `--spd:${(2.2 - sp / 60).toFixed(2)}s`, sub: o.show_state ? (on ? pc + '%' : 'Off') : '', slider: o.steps !== 'off' && can ? slider('fan.set_percentage', { entity_id: c.e }, 'percentage', sp, { step: o.steps === '3' ? 33 : 1, min: o.steps === '3' ? 33 : 1, label: 'Speed', dis: !on }) : '' });
  },
});

/* ----- cover ----- */
kind({
  id: 'cover', big: () => true, square: () => true, name: 'Cover', domains: ['cover'], icon: 'garage', grid: { columns: 6, rows: 3 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [SIZE, { k: 'slider', l: 'Position slider', t: 'sw', d: true, when: canPosition }],
  toggle: (c, id) => c.call('cover', 'toggle', { entity_id: id }),
  render(c) {
    const o = c.o, s = c.st(c.e), pos = num(c.at(c.e, 'current_position')), feat = num(c.at(c.e, 'supported_features')) || 0, wide = o.size === 'wide', open = s !== 'closed';
    const bt = (svc, ic, l) => `<button class="ncround" style="width:40px;height:40px" ${svcAttr('cover.' + svc, { entity_id: c.e })} aria-label="${l}">${icn(ic, 22)}</button>`;
    const state = s === 'opening' ? 'Opening' : s === 'closing' ? 'Closing' : pos != null && pos > 0 && pos < 100 ? `Open ${pos}%` : open ? 'Open' : 'Closed';
    const sl = o.slider && (feat & 4) && pos != null;
    return `<div class="nc accent ${wide ? 'wide' : ''} ${open ? 'on' : ''}" style="--rows:${sl ? 4 : 3}">${imgLayer(c)}<div class="in" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px"><span class="ic ${open ? 'lit' : ''}" data-act="more-info">${icn(c.icon)}</span><div><div class="nm"><b>${esc(c.title)}</b><span>${state}</span></div><div style="display:flex;gap:8px;justify-content:${wide ? 'flex-start' : 'space-between'};margin:10px 0 ${sl ? 8 : 0}px">${feat & 1 ? bt('open_cover', 'chevron-up', 'Open') : ''}${feat & 8 ? bt('stop_cover', 'stop', 'Stop') : ''}${feat & 2 ? bt('close_cover', 'chevron-down', 'Close') : ''}</div>${sl ? slider('cover.set_cover_position', { entity_id: c.e }, 'position', pos, { min: 0, label: 'Position' }) : ''}</div></div></div>`;
  },
  gridFor: c => ({ columns: c.o.size === 'wide' ? 12 : 6, rows: c.o.slider ? 4 : 3 }),
});

/* ----- sensor ----- */
const isTempView = (c, h) => c.variant === 'temp' || (c.variant !== 'value' && (!attrsOf(c, h) || attrsOf(c, h).device_class === 'temperature'));
kind({
  id: 'sensor', big: () => true, square: () => true, name: 'Sensor', domains: ['sensor', 'binary_sensor', 'input_number', 'number'], icon: 'thermometer', grid: { columns: 6, rows: 3 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [{ k: 'variant', l: 'Layout', t: 'seg', o: [['auto', 'Auto'], ['temp', 'Temperature'], ['value', 'Plain value']], d: 'auto' }, { k: 'secondary_entity', l: 'Secondary entity (e.g. humidity)', t: 'entity', domains: ['sensor'], when: isTempView, rel: { domain: 'sensor', classes: ['humidity'], auto: true } }, { k: 'bar', l: 'Show bar for the secondary value', t: 'sw', d: true, when: (c, h) => isTempView(c, h) && !!c.secondary_entity }],
  extraIds: c => [c.cfg.secondary_entity],
  render(c) {
    const o = c.o, s = c.S(c.e), a = (s && s.attributes) || {}, dc = a.device_class; let v = o.variant; if (v === 'auto') v = dc === 'temperature' ? 'temp' : 'value';
    const val = s ? (num(s.state) != null ? (Math.round(num(s.state) * 10) / 10) : s.state) : '–', unit = a.unit_of_measurement || '';
    if (v === 'value') return `<div class="nc sens" style="--rows:3">${imgLayer(c)}<div class="in"><div class="top"><span class="ic" data-act="more-info">${icn(c.icon)}</span></div><div class="nm"><div class="big">${esc(val)}<small>${esc(unit)}</small></div><b style="margin-top:6px">${esc(c.title)}</b></div><div></div></div></div>`;
    const sec = o.secondary_entity && c.S(o.secondary_entity), h = sec ? num(sec.state) : null;
    return `<div class="nc sens" style="--rows:3">${imgLayer(c)}<div class="in"><div class="top"><span class="ic" data-act="more-info">${icn(c.cfg.icon || 'thermometer')}</span><div class="big">${esc(val)}<small>${esc(unit || '°C')}</small></div></div><div class="nm"><b>${esc(c.title)}</b></div><div class="bot">${h != null ? `${o.bar ? `<div class="bar" style="height:6px"><i style="width:${clamp(h, 0, 100)}%"></i></div>` : ''}<div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--secondary-text-color);align-items:center">${icn('water', 12)}<span>${Math.round(h)}${esc((sec.attributes || {}).unit_of_measurement || '%')}</span></div>` : ''}</div></div></div>`;
  },
});

/* ----- camera ----- */
kind({
  id: 'camera', noClear: true, noIcon: true, noNameIf: c => c.show_name === false, name: 'Camera', domains: ['camera'], icon: 'cctv', grid: { columns: 12, rows: 3 }, tap: { action: 'more-info' }, hold: { action: 'more-info' }, noImage: true,
  opts: [{ k: 'aspect', l: 'Shape', t: 'seg', o: [['wide', '16:9'], ['sq', 'Square'], ['tall', '4:3']], d: 'wide' }, { k: 'show_name', l: 'Show name', t: 'sw', d: true }, { k: 'live', l: 'Live badge', t: 'sw', d: true }],
  gridFor: c => ({ columns: c.o.aspect === 'sq' ? 6 : 12, rows: c.o.aspect === 'sq' ? 3 : c.o.aspect === 'tall' ? 4 : 3 }),
  sig: c => Math.floor(Date.now() / 10000),
  render(c) {
    const o = c.o, pic = c.at(c.e, 'entity_picture'), ratio = { wide: '16/9', sq: '1/1', tall: '4/3' }[o.aspect];
    return `<div class="nc cam" style="--rows:3;aspect-ratio:${ratio};height:auto;min-height:0"><div class="view" ${pic ? `style="background:url('${esc(c.url(pic))}') center/cover"` : ''}>${pic ? '' : `<span style="position:absolute;inset:0;display:grid;place-items:center;opacity:.4">${icn('cctv', 48)}</span>`}</div>${o.live ? '<span class="live"><i></i>LIVE</span>' : ''}${o.show_name ? `<div class="lab">${esc(c.title)}</div>` : ''}</div>`;
  },
});

/* ----- quick actions (scenes, scripts, buttons) ----- */
kind({
  id: 'actions', name: 'Quick actions', title: 'Quick Actions', domains: ['scene', 'script', 'button', 'input_button'], multi: true, icon: 'flash', grid: { columns: 12, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'labels', l: 'Show labels', t: 'sw', d: true }, { k: 'columns', l: 'Buttons per row', t: 'seg', o: [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], d: '4' }],
  gridFor: c => ({ columns: 12, rows: Math.ceil(Math.max(1, c.list().length) / (+c.o.columns || 4)) * 2 + 2 }),
  render(c) {
    const o = c.o, items = c.list(), cols = +o.columns || 4, iconFor = e => ({ scene: 'palette', script: 'script-text-play', button: 'gesture-tap-button', input_button: 'gesture-tap-button' }[dom(e)] || 'flash');
    const act = e => { const d = dom(e); return d === 'button' || d === 'input_button' ? [d, 'press'] : [d, 'turn_on']; };
    const btns = items.map(it => { const [d, s] = act(it.entity), nm = it.name || c.fname(it.entity); return `<button class="ncscene" ${svcAttr(d + '.' + s, { entity_id: it.entity })} aria-label="${esc(nm)}"><span class="c">${icn(it.icon || c.at(it.entity, 'icon') || iconFor(it.entity), 22)}</span>${o.labels ? esc(nm) : ''}</button>`; }).join('');
    return bcard(c, { name: c.title, icon: c.cfg.icon || 'flash', iconAct: false, label: '', rows: c.k.gridFor(c).rows, ctl: `<div class="ncgrid" style="grid-template-columns:repeat(${cols},1fr)">${btns}</div>` });
  },
});

/* ============ climate ============ */
const CLIMATE_RGB = { heat: '255,110,60', cool: '50,165,255', dry: '40,210,160', auto: '140,120,255', heat_cool: '140,120,255', fan_only: '80,200,255' };
const rndBtn = (icon, onclick, color) => `<button class="ncround" aria-label="${icon}" style="${color ? 'color:' + color : ''}" onclick="${onclick}">${icn(icon, 19)}</button>`;
kind({
  id: 'climate', iconSwitchIf: c => c.variant === 'compact', noIconIf: c => c.variant !== 'compact', big: c => c.variant === 'compact', square: c => c.variant === 'compact', name: 'Climate', domains: ['climate'], icon: 'thermostat', grid: { columns: 12, rows: 5 }, tap: { action: 'none' }, hold: { action: 'more-info' },
  opts: [{ k: 'variant', l: 'Layout', t: 'seg', o: [['dial', 'Dial'], ['compact', 'Compact']], d: 'dial' }, { k: 'side', l: 'Mode, fan, indoor and humidity column', t: 'sw', d: true, when: c => c.variant !== 'compact' }, { k: 'dial_size', l: 'Dial size', t: 'range', min: 140, max: 210, u: 'px', d: 210, when: c => c.variant !== 'compact' }, { k: 'step', l: 'Temperature step', t: 'seg', o: [['0.5', '0.5°'], ['1', '1°']], d: '1', when: c => c.variant !== 'compact' }, ...switchOpts(c => c.variant === 'compact')],
  after(c, root) { sxAfter(c, root); },
  gridFor: c => c.o.variant === 'compact' ? { columns: 6, rows: 3 } : { columns: 12, rows: 5 },
  render(c) {
    const id = c.e, s = c.S(id); if (!s) return bcard(c, { name: c.title, label: 'Entity not found', rows: 3, wide: false });
    const rgb = CLIMATE_RGB[s.state], g = glow(rgb, 0.3, 0.2), a = s.attributes, on = s.state !== 'off';
    if (c.o.variant === 'compact') {
      const modes = ['auto', 'cool', 'heat'].filter(m => (a.hvac_modes || ['auto', 'cool', 'heat']).includes(m)), MI = { auto: ['thermostat-auto', '#6ee7a8'], cool: ['snowflake', '#5ac8fa'], heat: ['fire', '#ff9248'], dry: ['water-percent', '#22c997'] };
      const t = a.temperature, label = on ? `${s.state === 'heat' ? 'Heating to' : s.state === 'cool' ? 'Cooling to' : 'Set to'} ${t ?? '–'}°C` : `Off · ${a.current_temperature ?? '–'}°C indoors`;
      const buttons = `<div class="ncgrid" style="grid-template-columns:repeat(${modes.length},1fr);justify-items:center">${modes.map(m => `<button class="ncround" style="${s.state === m ? `color:#fff;background:${MI[m][1]}` : ''}" aria-label="${m}" ${svcAttr(s.state === m ? 'climate.turn_off' : 'climate.set_hvac_mode', s.state === m ? { entity_id: id } : { entity_id: id, hvac_mode: m })}>${icn(MI[m][0], 19)}</button>`).join('')}</div>`;
      if (c.o.switch_style && c.o.switch_style !== 'standard') return sxTile(c, { cls: 'cl', on, style: `--lc:${rgb ? `rgb(${rgb})` : 'var(--n-warm)'}`, face: `<div class="hd"><span class="ic ${on ? 'lit' : ''}" data-act="more-info" role="button" tabindex="0" aria-label="More info">${icn(c.icon)}</span><div class="nm"><b>${esc(c.title)}</b><span style="${on ? 'color:var(--n-ok)' : ''}">${label}</span></div></div><div class="slw" style="margin-top:auto">${buttons}</div>` });
      return bcard(c, { name: c.title, icon: c.icon, iconColor: on ? 'var(--accent-color)' : undefined, label, labelColor: on ? 'var(--n-ok)' : undefined, tog: tgl(on, 'toggle', id), rows: 3, wide: false, bg: g.bg, shadow: g.shadow,
        ctl: buttons });
    }
    const step = parseFloat(c.o.step), t = a.temperature ?? a.min_temp ?? 21, mn = a.min_temp ?? 16, mx = a.max_temp ?? 31, vars = { dial: +c.o.dial_size };
    const label = on ? `${({ heat: 'Heating to', cool: 'Cooling to', dry: 'Drying at', auto: 'Auto at', heat_cool: 'Auto at', fan_only: 'Fan at' })[s.state] || s.state} ${t}°C` : `Off · set to ${t}°C`;
    const H = "document.querySelector('home-assistant').hass";
    return bcard(c, { name: c.title, icon: false, center: true, label, labelColor: on ? 'var(--n-ok)' : 'var(--secondary-text-color)', rows: 5, wide: true, bg: g.bg, shadow: g.shadow,
      areas: "'left dial up' 'left dial down' 'left dial pwr' 'n n n' 'l l l'", cols: '60px 1fr 60px', trows: '1fr 1fr 1fr auto auto', gridCss: 'row-gap:0;',
      fields: {
        left: c.o.side ? climateLeft(s, vars) : '', dial: climateDial(s, vars),
        up: rndBtn('plus', `${H}.callService('climate','set_temperature',{entity_id:'${id}',temperature:Math.min(${mx},${t}+${step})})`),
        down: rndBtn('minus', `${H}.callService('climate','set_temperature',{entity_id:'${id}',temperature:Math.max(${mn},${t}-${step})})`),
        pwr: rndBtn('power', `${H}.callService('climate','${on ? 'turn_off' : 'turn_on'}',{entity_id:'${id}'})`, on ? 'var(--accent-color)' : ''),
      },
      fieldCss: { left: 'align-self:center;justify-self:start;overflow:visible;position:relative;z-index:6;', dial: 'align-self:center;width:100%;padding:4px 0;overflow:visible;', up: 'justify-self:end;align-self:center;', down: 'justify-self:end;align-self:center;', pwr: 'justify-self:end;align-self:center;' } });
  },
});

/* ============ media player ============ */
const ART_MODES = { off: null, sharp: { op: 100, blur: 0, fade: false }, soft: { op: 55, blur: 0, fade: true }, blurred: { op: 75, blur: 18, fade: true } };
function artLayer(c, id) {
  const m = ART_MODES[c.o.artwork], pic = c.at(id, 'entity_picture'); if (!m || !pic) return '';
  return `<div class="imglayer ${m.fade ? 'fade' : ''}" style="background-image:url('${esc(c.url(pic))}');background-size:cover;background-position:center;opacity:${m.op / 100};filter:blur(${m.blur}px)${m.blur ? ';transform:scale(1.15)' : ''}"></div>`;
}
/* which player does the card start on? the one belonging to this device (Kiosk Satellite), else the pinned one */
function resolvePlayer(c) {
  const o = c.o, list = (o.players && o.players.length ? o.players : [c.e]).filter(p => c.S(p)), dn = (c._device || '').toLowerCase();
  if (o.start === 'last' && c._last && list.includes(c._last)) return { id: c._last, why: 'last used' };
  if (o.start === 'local' && dn) { const slug = dn.replace(/[^a-z0-9]+/g, '_'); const hit = list.find(p => c.fname(p).toLowerCase() === dn || first(p) === slug || first(p).startsWith(slug)); if (hit) return { id: hit, why: 'this device' }; }
  const pin = list.includes(o.pinned_player) ? o.pinned_player : (list.includes(c.e) ? c.e : list[0]);
  return { id: pin, why: 'pinned' };
}
/* the full player is the music card's own screen, so most of this card's options do not reach it */
const mediaFull = c => c.variant === 'full' && !!customElements.get('nocturne-music-card');
const mediaRow = c => !mediaFull(c) && !!(c.shortcuts || []).length;
const classicView = c => (c.media_view || 'classic') === 'classic';
const manyPlayers = c => [].concat(c.players || []).length > 0;
/* shuffle and repeat buttons only show for a player that can do either; with several players, or one that is off, any of them might */
const canShuffle = (c, h) => { if (manyPlayers(c) || mediaFull(c)) return true; const s = h && h.states && h.states[c.entity]; if (!s || s.state === 'off' || BAD_STATES.includes(s.state)) return true; const a = s.attributes || {}, f = +a.supported_features || 0; return a.shuffle !== undefined || a.repeat !== undefined || !!(f & (32768 | 262144)); };
kind({
  id: 'media', iconSwitchIf: c => !mediaFull(c) && classicView(c), noImageIf: mediaFull, noBgImageIf: c => !classicView(c), noIconIf: c => mediaFull(c) || !classicView(c), noNameIf: mediaFull, clearIf: c => !mediaFull(c), name: 'Media player', domains: ['media_player'], icon: 'speaker', grid: { columns: 12, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'variant', l: 'Layout', t: 'seg', o: [['compact', 'Compact tile'], ['full', 'Full player']], d: 'compact' }, { k: 'volume', l: 'Volume slider', t: 'sw', d: true }, { k: 'power', l: 'Power switch', t: 'seg', o: [['auto', 'If the player can'], ['show', 'Show'], ['hide', 'Hide']], d: 'auto', when: c => !mediaFull(c) }, { k: 'shuffle', l: 'Shuffle and repeat buttons', t: 'sw', d: true, when: canShuffle }, { k: 'spin', l: 'Rotate the artwork while playing', t: 'sw', d: true, when: c => mediaFull(c) || c.media_view === 'slim' || (classicView(c) && !!c.icon_artwork) },
    { k: 'icon_artwork', l: 'Show the artwork in the top-left button', t: 'sw', d: false, when: c => !mediaFull(c) && classicView(c) },
    { k: 'media_view', l: 'Compact tile style', t: 'seg', o: [['classic', 'Classic'], ['slim', 'Slim'], ['big', 'Big artwork']], d: 'classic', when: c => !mediaFull(c) },
    { k: 'shortcuts', l: 'Shortcuts (albums, playlists, stations; needs Music Assistant)', t: 'list', when: c => !mediaFull(c), fields: {
      name: { label: 'Name', required: true, selector: { text: {} } },
      media_type: { label: 'Type', selector: { select: { mode: 'dropdown', options: ['playlist', 'album', 'radio', 'artist', 'track'] } } },
      media_id: { label: 'What to play (name or URI; empty uses the name)', selector: { text: {} } },
      image: { label: 'Picture URL', selector: { text: {} } },
      icon: { label: 'Icon, when there is no picture', selector: { icon: {} } } } },
    { k: 'shortcut_style', l: 'Shortcut style', t: 'seg', o: [['art', 'Artwork'], ['names', 'Artwork and names'], ['pill', 'Name pills']], d: 'art', when: mediaRow },
    { k: 'shortcut_columns', l: 'Shortcuts per row', t: 'range', min: 4, max: 9, d: 5, when: c => mediaRow(c) && c.shortcut_style !== 'pill' },
    { k: 'shortcut_wrap', l: 'Extra shortcuts go on a second row (off: swipe sideways)', t: 'sw', d: false, when: c => mediaRow(c) && c.shortcut_style !== 'pill' },
    { k: 'shortcut_gap', l: 'Space between shortcuts', t: 'range', min: 0, max: 16, u: 'px', d: 8, when: c => mediaRow(c) && c.shortcut_style !== 'pill' },
    { k: 'artwork', l: 'Artwork as background', t: 'seg', o: [['off', 'Off'], ['sharp', 'Sharp'], ['soft', 'Soft'], ['blurred', 'Blurred']], d: 'off' },
    { k: 'players', l: 'Players this card can offer', t: 'entity', domains: ['media_player'], multi: true }, { k: 'pinned_player', l: 'Pinned player', t: 'entity', domains: ['media_player'], when: manyPlayers, include: c => [].concat(c.players || []) },
    { k: 'start', l: 'Start on', t: 'seg', o: [['local', 'This device'], ['pinned', 'Pinned player'], ['last', 'Last used']], d: 'local', when: manyPlayers }],
  gridFor: c => c.o.variant === 'full' && customElements.get('nocturne-music-card') ? { columns: 12, rows: 11 } : { columns: 12, rows: 3 },
  autoRows: o => o.variant !== 'full' && !!((o.shortcuts || []).length || (o.media_view && o.media_view !== 'classic')),
  extraIds: c => (c.o.players || []).concat(c.o.pinned_player),
  sig: c => c._device || '',
  connect(c) { if (c._deviceAsked) return; c._deviceAsked = true; try { const ks = window.kioskSatellite; const r = ks && ks.getDeviceInfo && ks.getDeviceInfo(); Promise.resolve(r).then(i => { const n = i && (i.name || i.deviceName); if (n) { c._device = n; c._update(true); } }).catch(() => {}); } catch (_) {} },
  render(c) {
    const o = c.o, r = resolvePlayer(c), id = r.id || c.e, s = c.S(id), a = (s && s.attributes) || {}; c._resolved = id;
    if (o.variant === 'full' && customElements.get('nocturne-music-card')) return `<div class="mc" style="--rows:11;min-height:695px;height:100%;position:relative"></div>`;
    const play = s && s.state === 'playing', on = s && !['off', 'unavailable'].includes(s.state);
    const label = a.media_title ? `${esc(a.media_title)}${a.media_artist ? ' · ' + esc(a.media_artist) : ''}` : esc(nice(s ? s.state : 'unavailable'));
    const T = (svc, ic, col) => round(ic, 'media_player.' + svc, { entity_id: id }, col);
    const pic = a.entity_picture, art = o.icon_artwork && pic ? `<div style="width:100%;height:100%;border-radius:50%;background:url('${esc(c.url(pic))}') center/cover;animation:ncspin 12s linear infinite;animation-play-state:${play && o.spin ? 'running' : 'paused'}"></div>` : '';
    /* power: only for players that say they can be turned on and off (supported_features 128 / 256), unless forced */
    const feat = num(a.supported_features) || 0, power = o.power === 'show' || (o.power !== 'hide' && !!(feat & (128 | 256)));
    const name = c.cfg.name || (s ? c.fname(id) : c.title);
    const canShuf = o.shuffle && (a.shuffle !== undefined || (feat & 32768)), canRep = o.shuffle && (a.repeat !== undefined || (feat & 262144));
    const sm = (icon, svc, data, on, label) => `<button class="ncround" style="width:34px;height:34px;${on ? 'color:var(--accent-color)' : ''}" aria-label="${label}" aria-pressed="${!!on}" ${svcAttr('media_player.' + svc, data)}>${icn(icon, 17)}</button>`;
    const rep = a.repeat || 'off', nextRep = { off: 'all', all: 'one', one: 'off' }[rep] || 'all';
    const shuf = canShuf ? sm(a.shuffle ? 'shuffle' : 'shuffle-disabled', 'shuffle_set', { entity_id: id, shuffle: !a.shuffle }, a.shuffle, 'Shuffle') : '';
    const rp = canRep ? sm(rep === 'one' ? 'repeat-once' : rep === 'all' ? 'repeat' : 'repeat-off', 'repeat_set', { entity_id: id, repeat: nextRep }, rep !== 'off', 'Repeat') : '';
    const vol = o.volume ? `<div class="ncmslider" style="flex:1;min-width:0">${slider('media_player.volume_set', { entity_id: id }, 'volume_level', Math.round((a.volume_level || 0) * 100), { min: 0, scale: 0.01, label: 'Volume' })}</div>` : '<div style="flex:1"></div>';
    const volRow = shuf || rp || o.volume ? `<div style="display:flex;align-items:center;gap:8px">${shuf}${vol}${rp}</div>` : '';
    /* shortcuts: chips that play an album, playlist or station on this player */
    const list = o.shortcuts || [], low = x => String(x || '').toLowerCase(), now = [a.media_album_name, a.media_title, a.media_channel, a.media_playlist].map(low).filter(Boolean);
    const cs = o.shortcut_style || 'art';
    const per = clamp(+o.shortcut_columns || 5, 3, 10), cn = per, swipe = !o.shortcut_wrap && list.length > cn, cg = o.shortcut_gap === undefined ? 8 : num(o.shortcut_gap) || 0;
    const chips = list.length ? `<div class="ncqs ${cs} ${o.shortcut_wrap ? 'wrap' : ''}" style="--n:${swipe ? cn + 0.35 : cn};--gaps:${swipe ? cn : cn - 1};--cg:${cg}px">${list.map(q => { const hit = on && play && now.includes(low(q.media_id || q.name)); return `<button class="ncq ${hit ? 'now' : ''}" aria-label="Play ${esc(q.name)}" ${svcAttr('music_assistant.play_media', { entity_id: id, media_type: q.media_type || 'playlist', media_id: q.media_id || q.name, enqueue: q.enqueue || 'replace' })}><span class="qa" ${q.image ? `style="background-image:url('${esc(c.url(q.image))}')"` : ''}>${q.image ? '' : icn(q.icon || 'music', 18)}</span>${cs === 'art' ? '' : `<em>${esc(q.name)}</em>`}</button>`; }).join('')}</div>` : '';
    const view = o.media_view || 'classic';
    if (view !== 'classic') {
      const cover = `<span class="mart ${play && o.spin && view === 'slim' ? 'spin' : ''}" data-act="more-info" ${pic ? `style="background-image:url('${esc(c.url(pic))}')"` : ''}>${pic ? '' : icn('music', 28)}</span>`;
      const trans = `<div class="mctl">${view === 'big' ? T('media_previous_track', 'skip-previous') : ''}${T('media_play_pause', play ? 'pause' : 'play', 'var(--accent-color)')}${T('media_next_track', 'skip-next')}${power ? tgl(on, 'toggle', id) : ''}</div>`;
      const title = esc(a.media_title || nice(s ? s.state : 'unavailable')), who = esc(a.media_title ? (a.media_artist || name) : name);
      const text = `<div class="mtx"><b>${title}</b><span>${who}</span></div>`;
      return `<div class="bc w auto mv ${view}">${artLayer(c, id)}<div class="mbody">${view === 'big'
        ? `<div class="mrow">${cover}<div class="minfo">${text}${trans}</div></div>${volRow}`
        : `<div class="mrow">${cover}${text}${trans}</div>${volRow}`}${chips}</div></div>`;
    }
    const html = bcard(c, { name, icon: c.cfg.icon || a.icon || c.k.icon, iconHtml: art, iconColor: play ? 'var(--accent-color)' : undefined, label, tog: power ? tgl(on, 'toggle', id) : '', rows: 3, wide: true, image: undefined, cls: chips ? 'auto' : '', areas: power ? "'i tr tog' 'n n n' 'l l l' 'ctl ctl ctl'" : "'i tr' 'n n' 'l l' 'ctl ctl'", cols: power ? 'auto 1fr auto' : 'auto 1fr',
      fields: { tr: `<div style="display:flex;gap:${power ? 6 : 10}px">${T('media_previous_track', 'skip-previous')}${T('media_play_pause', play ? 'pause' : 'play', 'var(--accent-color)')}${T('media_next_track', 'skip-next')}</div>` }, fieldCss: { tr: `justify-self:${power ? 'center' : 'end'};align-self:center;` },
      ctl: volRow + chips });
    return html.replace('<div class="grid"', `${artLayer(c, id)}<div class="grid"`);
  },
  after(c, root) {
    const host = root.querySelector('.mc'); if (!host) return;
    const o = c.o, id = c._resolved, sig = JSON.stringify([id, o.players, o.volume, o.shuffle, o.spin]);
    if (!c._mc) { c._mc = document.createElement('nocturne-music-card'); c._mc.style.cssText = 'display:block;height:100%'; c._mcSig = ''; }
    host.appendChild(c._mc);
    if (c._mcSig !== sig) { c._mcSig = sig; try { localStorage.removeItem('nmc:' + id); } catch (_) {} c._mc.setConfig({ entity: id, speakers: o.players && o.players.length ? o.players : [id], show_volume: o.volume, show_shuffle_repeat: o.shuffle, spin_art: o.spin, library_only: true }); }
    c._mc.hass = c._hass;
    const card = c._mc.shadowRoot && c._mc.shadowRoot.querySelector('.card'), art = c.at(id, 'entity_picture'), m = ART_MODES[o.artwork];
    if (card && m && art && !card.querySelector('.nkbg')) card.insertAdjacentHTML('afterbegin', `<div class="nkbg" style="position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;border-radius:inherit"><div style="position:absolute;inset:${m.blur ? '-12%' : '0'};background:url('${esc(c.url(art))}') center/cover no-repeat;opacity:${m.op / 100};filter:blur(${m.blur}px)"></div>${m.fade ? '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,12,28,.15),rgba(10,12,28,.82))"></div>' : ''}</div>`);
  },
});

/* ============ alarm panel ============ */
const chip = (ic, lab, col, id) => `<button class="ncchip" ${id ? `data-act="more-info" data-e="${esc(id)}"` : ''}><span class="c" style="color:${col}">${icn(ic, 17)}</span><span class="cl">${esc(lab)}</span></button>`;
kind({
  id: 'alarm', name: 'Alarm panel', domains: ['alarm_control_panel'], icon: 'shield-check-outline', grid: { columns: 12, rows: 4 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [{ k: 'lock_entity', l: 'Lock chip', t: 'entity', domains: ['lock'], rel: { domain: 'lock' } }, { k: 'door_entity', l: 'Door chip', t: 'entity', domains: ['binary_sensor'], rel: { domain: 'binary_sensor', classes: ['door', 'garage_door', 'opening'] } }, { k: 'presence_entity', l: 'Presence chip', t: 'entity', domains: ['binary_sensor'], rel: { domain: 'binary_sensor', classes: ['occupancy', 'presence', 'motion'] } }, { k: 'camera_entity', l: 'Camera chip', t: 'entity', domains: ['camera'] }, { k: 'presence_label', l: 'Presence chip label', t: 'text', when: c => !!c.presence_entity }, { k: 'camera_label', l: 'Camera chip label', t: 'text', when: c => !!c.camera_entity },
    { k: 'arm', l: 'Arm / disarm buttons', t: 'sw', d: false }, { k: 'code', l: 'Alarm code (stored in the dashboard, so only use if you accept that)', t: 'text', when: c => !!c.arm }],
  gridFor: c => ({ columns: 12, rows: c.o.arm ? 5 : 4 }),
  render(c) {
    const o = c.o, s = c.st(c.e) || 'unknown', armed = s.startsWith('armed'), trig = s === 'triggered', pend = s === 'arming' || s === 'pending';
    const rgb = trig ? '255,90,100' : armed ? '70,225,165' : pend ? '255,196,90' : null, g = glow(rgb, trig ? .42 : .24, .2);
    const LAB = { disarmed: 'Disarmed', armed_home: 'Armed · home', armed_away: 'Armed · away', armed_night: 'Armed · night', armed_vacation: 'Armed · vacation', arming: 'Arming…', pending: 'Entry delay', triggered: 'Triggered' };
    const chips = [];
    if (o.lock_entity) { const l = c.st(o.lock_entity) === 'locked'; chips.push(chip(l ? 'lock' : 'lock-open-variant', l ? 'Locked' : 'Unlocked', l ? 'var(--n-ok)' : 'var(--n-warn)', o.lock_entity)); }
    if (o.door_entity) { const d = c.st(o.door_entity) === 'on'; chips.push(chip(d ? 'door-open' : 'door-closed', d ? 'Door open' : 'Door shut', d ? 'var(--n-warn)' : 'var(--secondary-text-color)', o.door_entity)); }
    if (o.presence_entity) { const p = c.st(o.presence_entity) === 'on'; chips.push(chip('motion-sensor', o.presence_label || c.fname(o.presence_entity).replace(/ (area )?(state|presence|occupancy)$/i, ''), p ? 'var(--accent-color)' : 'var(--secondary-text-color)', o.presence_entity)); }
    if (o.camera_entity) chips.push(chip('cctv', o.camera_label || c.fname(o.camera_entity).split(/[ -]/)[0], 'var(--secondary-text-color)', o.camera_entity));
    const code = o.code ? { code: o.code } : {};
    const arm = o.arm ? `<div style="display:flex;gap:6px;margin-top:10px">${[['alarm_disarm', 'Disarm', 'disarmed'], ['alarm_arm_home', 'Home', 'armed_home'], ['alarm_arm_away', 'Away', 'armed_away'], ['alarm_arm_night', 'Night', 'armed_night']].map(m => `<button class="btn" aria-pressed="${s === m[2]}" ${svcAttr('alarm_control_panel.' + m[0], Object.assign({ entity_id: c.e }, code))}>${m[1]}</button>`).join('')}</div>` : '';
    return bcard(c, { name: c.title, icon: c.icon, iconColor: trig ? 'var(--n-bad)' : armed ? 'var(--n-ok)' : undefined, iconFilter: armed ? 'drop-shadow(0 0 6px var(--n-ok))' : undefined, label: LAB[s] || nice(s), labelColor: armed ? 'var(--n-ok)' : undefined, rows: o.arm ? 5 : 4, wide: true, bg: g.bg, shadow: g.shadow, anim: trig ? 'ncpulse 1.2s ease-in-out infinite' : '',
      ctl: (chips.length ? `<div class="ncgrid" style="grid-template-columns:repeat(${Math.max(chips.length, 4)},1fr)">${chips.join('')}</div>` : '') + arm });
  },
});

/* ============ lock ============ */
kind({
  id: 'lock', big: () => true, square: () => true, name: 'Lock', domains: ['lock'], icon: 'lock', grid: { columns: 6, rows: 3 }, tap: { action: 'none' }, hold: { action: 'more-info' },
  opts: [{ k: 'show_battery', l: 'Show battery in the label', t: 'sw', d: true }, { k: 'battery_entity', l: 'Battery sensor', t: 'entity', domains: ['sensor'], when: c => !!c.show_battery, rel: { domain: 'sensor', classes: ['battery'], avoid: /plus|low/i, auto: true } }, { k: 'confirm', l: 'Ask before locking or unlocking', t: 'sw', d: true }],
  extraIds: c => [c.o.battery_entity],
  toggle(c, id) { const l = c.st(id) === 'locked'; if (c.o.confirm && !window.confirm(`${l ? 'Unlock' : 'Lock'} ${c.title}?`)) return; c.call('lock', l ? 'unlock' : 'lock', { entity_id: id }); },
  render(c) {
    const s = c.st(c.e), locked = s === 'locked', unl = s === 'unlocked', a = (c.S(c.e) || {}).attributes || {}, bat = c.o.battery_entity ? num(c.st(c.o.battery_entity)) : a.battery_level;
    const g = glow(unl ? '255,190,90' : locked ? '70,225,165' : null, locked ? .12 : .24, .16);
    return bcard(c, { name: c.title, icon: c.cfg.icon || (locked ? 'lock' : 'lock-open-variant'), iconColor: locked ? 'var(--n-ok)' : 'var(--n-warn)', iconFilter: locked ? 'drop-shadow(0 0 6px var(--n-ok))' : '', label: `${locked ? 'Locked' : unl ? 'Unlocked' : nice(s || 'unknown')}${c.o.show_battery && bat != null ? ' · battery ' + bat + '%' : ''}`, tog: tgl(locked, 'toggle', c.e), areas: "'i tog' 'n n' 'l l'", trows: 'auto 1fr auto', rows: 3, bg: g.bg, shadow: g.shadow });
  },
});

/* ============ vacuum ============ */
kind({
  id: 'vacuum', big: () => true, square: () => true, name: 'Vacuum', domains: ['vacuum'], icon: 'robot-vacuum', grid: { columns: 6, rows: 3 }, tap: { action: 'none' }, hold: { action: 'more-info' },
  opts: [{ k: 'battery_entity', l: 'Battery sensor', t: 'entity', domains: ['sensor'], rel: { domain: 'sensor', classes: ['battery'], avoid: /plus|low/i, auto: true } }, { k: 'bin_entity', l: 'Bin full sensor', t: 'entity', domains: ['binary_sensor'], rel: { domain: 'binary_sensor', match: /bin[ _]?full|dust[ _a-z]*full|(^|[ _])bin$/i, auto: true } }, { k: 'ring', l: 'Battery ring around the icon', t: 'sw', d: true, when: c => c.icon_style !== 'large' }, { k: 'buttons', l: 'Start and Dock buttons', t: 'sw', d: true }],
  extraIds: c => [c.o.battery_entity, c.o.bin_entity],
  render(c) {
    const s = c.st(c.e) || 'unknown', o = c.o, bat = num(o.battery_entity ? c.st(o.battery_entity) : c.at(c.e, 'battery_level')), clean = s === 'cleaning', bin = o.bin_entity ? c.st(o.bin_entity) === 'on' : null;
    const ring = o.ring && bat != null ? `radial-gradient(closest-side, var(--card-background-color) 80%, transparent 82%), conic-gradient(var(--n-ok) ${bat}%, var(--n-well) 0)` : undefined;
    const lab = `${bat != null ? Math.round(bat) + '%' : nice(s)}${bin == null ? '' : bin ? ' · bin full' : ' · bin ok'}`;
    return bcard(c, { name: c.title, icon: c.icon, iconBg: ring, iconColor: clean ? 'var(--accent-color)' : undefined, label: lab, tog: `<span class="pill" style="color:${clean ? 'var(--accent-color)' : s === 'error' ? 'var(--n-bad)' : 'var(--n-ok)'}">${esc(s)}</span>`, rows: 3,
      ctl: o.buttons ? `<div class="ncgrid" style="grid-template-columns:1fr 1fr"><button class="ncpill pri" ${svcAttr('vacuum.' + (clean ? 'pause' : 'start'), { entity_id: c.e })}>${icn(clean ? 'pause' : 'play', 14)}${clean ? 'Pause' : 'Start'}</button><button class="ncpill" ${svcAttr('vacuum.return_to_base', { entity_id: c.e })}>${icn('home-import-outline', 14)}Dock</button></div>` : '' });
  },
});

/* ============ vehicle ============ */
kind({
  id: 'vehicle', big: () => true, square: () => true, name: 'Vehicle', domains: ['sensor'], icon: 'car-electric', grid: { columns: 6, rows: 3 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [{ k: 'range_entity', l: 'Range sensor', t: 'entity', domains: ['sensor'], when: c => !!c.show_range, rel: { domain: 'sensor', match: /(^|[ _.])range([ _]|$)/i, avoid: /fuel|v2/i, auto: true } }, { k: 'lock_entity', l: 'Lock', t: 'entity', domains: ['lock'], when: c => !!c.show_range, rel: { domain: 'lock', auto: true } }, { k: 'charging_entity', l: 'Charging sensor', t: 'entity', domains: ['binary_sensor'], rel: { domain: 'binary_sensor', classes: ['battery_charging'], prefer: [/charging$/i], auto: true } }, { k: 'time_entity', l: 'Charge time remaining sensor', t: 'entity', domains: ['sensor'], when: c => !!c.bar && !!c.charging_entity, rel: { domain: 'sensor', match: /remaining|to[ _]full/i, prefer: [/remaining[ _]time|time[ _]remaining/i, /time[ _]to/i, /minutes/i], auto: true } }, { k: 'show_range', l: 'Show range and lock state', t: 'sw', d: true }, { k: 'bar', l: 'Battery bar', t: 'sw', d: true }],
  extraIds: c => [c.o.range_entity, c.o.lock_entity, c.o.charging_entity, c.o.time_entity],
  render(c) {
    const o = c.o, b = Math.round(num(c.st(c.e)) || 0), ch = o.charging_entity && c.st(o.charging_entity) === 'on', t = o.time_entity ? c.st(o.time_entity) : '';
    const rng = o.range_entity ? c.st(o.range_entity) : null, lk = o.lock_entity ? c.st(o.lock_entity) : null, ru = (c.at(o.range_entity, 'unit_of_measurement')) || 'km';
    const lab = o.show_range ? [rng != null ? `${Math.round(num(rng) ?? 0)} ${ru}` : '', lk ? (lk === 'locked' ? 'locked' : 'unlocked') : ''].filter(Boolean).join(' · ') : '';
    return bcard(c, { name: c.title, icon: c.icon, iconBg: `radial-gradient(closest-side, var(--card-background-color) 80%, transparent 82%), conic-gradient(${b < 20 ? 'var(--n-bad)' : 'var(--n-ok)'} ${b}%, var(--n-well) 0)`, iconColor: ch ? 'var(--accent-color)' : undefined, iconFilter: ch ? 'drop-shadow(0 0 6px var(--n-glow))' : '', label: lab, tog: `<span class="pill" style="color:${ch ? 'var(--accent-color)' : 'var(--secondary-text-color)'}">${ch ? 'Charging' : 'Parked'}</span>`, rows: 3,
      ctl: o.bar ? barRow(b, `${b}%${ch && t && !BAD_STATES.includes(t) ? ' · ' + esc(t) : ''}`) : '' });
  },
});

/* ============ plants ============ */
kind({
  id: 'plants', name: 'Plants', title: 'Plants', domains: ['plant'], multi: true, icon: 'sprout', grid: { columns: 6, rows: 4 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'summary', l: 'Summary line', t: 'sw', d: true }],
  gridFor: c => ({ columns: 6, rows: 2 + Math.ceil(Math.max(2, c.list().length) * 0.75) }),
  render(c) {
    const items = c.list(), bad = items.filter(p => c.st(p.entity) === 'problem').length;
    const rows = items.map(p => { const s = c.S(p.entity); if (!s) return ''; const ok = s.state === 'ok', col = ok ? 'var(--n-ok)' : 'var(--n-warn)', n = p.name || (s.attributes.friendly_name || '').split(' ')[0];
      return `<div class="well" data-act="more-info" data-e="${esc(p.entity)}" style="display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer"><i style="width:8px;height:8px;border-radius:50%;background:${col};box-shadow:0 0 8px ${col}"></i><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--secondary-text-color)">${esc(n)}</span><b style="flex:none;font-size:12px">${ok ? 'OK' : 'Check'}</b></div>`; }).join('');
    return bcard(c, { name: c.title, icon: c.cfg.icon || 'sprout', iconAct: false, iconColor: bad ? 'var(--n-warn)' : 'var(--n-ok)', label: c.o.summary ? (bad ? `${bad} need attention` : 'All happy') : '', rows: c.k.gridFor(c).rows, ctl: `<div style="display:flex;flex-direction:column;gap:8px">${rows}</div>` });
  },
});

/* ============ appliance (time remaining) ============ */
const APP_ICONS = [[/wash/i, 'washing-machine'], [/dry/i, 'tumble-dryer'], [/dish/i, 'dishwasher'], [/oven|cook/i, 'stove'], [/coffee/i, 'coffee-maker']];
kind({
  id: 'appliance', name: 'Appliance', title: 'Appliances', domains: ['sensor'], multi: true, icon: 'washing-machine', grid: { columns: 6, rows: 4 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'summary', l: 'Summary line', t: 'sw', d: true }, { k: 'idle_values', l: 'Values that mean idle (comma separated)', t: 'text', d: '00:00,0:00:00,0' }],
  gridFor: c => ({ columns: 6, rows: 2 + Math.ceil(Math.max(2, c.list().length) * 0.75) }),
  render(c) {
    const idle = String(c.o.idle_values).split(',').map(x => x.trim()), busy = v => v != null && !idle.includes(String(v)) && !BAD_STATES.includes(v), items = c.list();
    const rows = items.map(it => { const v = c.st(it.entity), on = busy(v), nm = it.name || c.fname(it.entity).replace(/ time remaining.*$/i, '').replace(/^(aeg|bosch|miele|samsung|lg)\s+/i, ''), ic = it.icon || (APP_ICONS.find(x => x[0].test(nm)) || [0, 'timer-outline'])[1];
      return `<div class="well" data-act="more-info" data-e="${esc(it.entity)}" style="display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer">${icn(ic, 15, `color:${on ? 'var(--accent-color)' : 'var(--secondary-text-color)'}`)}<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--secondary-text-color)">${esc(nice(nm))}</span><b style="flex:none;font-size:12px;font-variant-numeric:tabular-nums;color:${on ? 'var(--primary-text-color)' : 'var(--secondary-text-color)'}">${on ? esc(v) : 'Idle'}</b></div>`; }).join('');
    const any = items.some(it => busy(c.st(it.entity)));
    return bcard(c, { name: c.title, icon: c.cfg.icon || 'washing-machine', iconAct: false, iconColor: any ? 'var(--accent-color)' : undefined, label: c.o.summary ? (any ? 'Running' : 'All idle') : '', rows: c.k.gridFor(c).rows, ctl: `<div style="display:flex;flex-direction:column;gap:8px">${rows}</div>` });
  },
});

/* ============ smoke alarms (any group of binary sensors) ============ */
kind({
  id: 'safety', big: () => true, name: 'Smoke alarms', title: 'Smoke Alarms', domains: ['binary_sensor'], multi: true, icon: 'smoke-detector-variant', grid: { columns: 6, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'summary', l: 'Summary line', t: 'sw', d: true }],
  render(c) {
    const ids = c.list().map(x => x.entity), hot = ids.filter(i => c.st(i) === 'on'), off = ids.filter(i => !c.S(i) || BAD_STATES.includes(c.st(i))), clean = i => c.fname(i).replace(/^Smoke Alarm\s*[-:]?\s*/i, '').replace(/ Smoke( \d+)?$/i, '');
    const lab = hot.length ? 'SMOKE · ' + hot.map(clean).join(', ') : off.length ? `${ids.length - off.length} clear · ${off.length} offline` : `All ${ids.length} clear`;
    const g = glow(hot.length ? '255,90,100' : null, .42, .25);
    const dots = ids.map(i => { const s = c.st(i), col = s === 'on' ? 'var(--n-bad)' : s === 'off' ? 'var(--n-ok)' : 'var(--nc-dim, rgba(240,242,255,.32))'; return `<i title="${esc(c.fname(i))}" data-act="more-info" data-e="${esc(i)}" style="width:8px;height:8px;border-radius:50%;background:${col};box-shadow:0 0 8px ${col};cursor:pointer"></i>`; }).join('');
    return bcard(c, { name: c.title, icon: c.cfg.icon || 'smoke-detector-variant', iconAct: false, iconColor: hot.length ? 'var(--n-bad)' : 'var(--n-ok)', iconFilter: `drop-shadow(0 0 ${hot.length ? 8 : 6}px ${hot.length ? 'var(--n-bad)' : 'var(--n-ok)'})`, label: c.o.summary ? esc(lab) : '', rows: 3, bg: g.bg, shadow: g.shadow, anim: hot.length ? 'ncpulse 1.2s ease-in-out infinite' : '',
      ctl: `<div class="well" style="display:flex;justify-content:space-between;padding:9px 12px">${dots}</div>` });
  },
});

/* ============ weather ============ */
const WX_ICON = { sunny: 'weather-sunny', 'clear-night': 'weather-night', cloudy: 'weather-cloudy', partlycloudy: 'weather-partly-cloudy', rainy: 'weather-rainy', pouring: 'weather-pouring', snowy: 'weather-snowy', 'snowy-rainy': 'weather-snowy-rainy', fog: 'weather-fog', hail: 'weather-hail', lightning: 'weather-lightning', 'lightning-rainy': 'weather-lightning-rainy', windy: 'weather-windy', 'windy-variant': 'weather-windy-variant', exceptional: 'alert-circle-outline' };
const WX_COL = { sunny: '#ffc15a', 'clear-night': '#a9b6ff', cloudy: '#c3cbe8', partlycloudy: '#ffd27a', rainy: '#6ec8ff', pouring: '#5aa8ff', snowy: '#e3f1ff', 'snowy-rainy': '#cfe6ff', fog: '#b9c2d9', hail: '#cfe6ff', lightning: '#ffe066', 'lightning-rainy': '#ffe066', windy: '#b9d6ff', 'windy-variant': '#b9d6ff', exceptional: '#ff7a85' };
const WX_TXT = { sunny: 'Sunny', 'clear-night': 'Clear', cloudy: 'Cloudy', partlycloudy: 'Partly cloudy', rainy: 'Rainy', pouring: 'Pouring', snowy: 'Snowy', 'snowy-rainy': 'Sleet', fog: 'Fog', hail: 'Hail', lightning: 'Thunderstorms', 'lightning-rainy': 'Thunderstorms', windy: 'Windy', 'windy-variant': 'Windy', exceptional: 'Exceptional' };
const wxIcon = (cond, px = 24) => icn(WX_ICON[cond] || 'weather-cloudy', px, `color:${WX_COL[cond] || '#c3cbe8'}`);
/* what it is doing now: the hourly entry nearest to this moment (within 90 min), else the entity's own state (some integrations report today's condition there) */
const wxNow = (hourly, state) => { const nowMs = Date.now(), near = hourly.reduce((b, h) => { const d = Math.abs(new Date(h.datetime).getTime() - nowMs); return h.condition && d < b.d ? { d, h } : b; }, { d: 90 * 60e3 + 1, h: null }).h; return near ? near.condition : state; };
const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
const bearing = b => typeof b === 'number' ? COMPASS[Math.round(b / 22.5) % 16] : (b || '');
const fmtHour = (d, c) => d.toLocaleTimeString(c._hass.locale && c._hass.locale.language, { hour: 'numeric' }).replace(/\s/g, '').toLowerCase();
const pill = (ic, main, sub) => `<span style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:99px;background:var(--n-well);box-shadow:var(--n-inset);font-size:12.5px;color:var(--secondary-text-color)">${icn(ic, 15)}<b style="color:var(--primary-text-color);font-weight:700">${main}</b>${sub ? esc(sub) : ''}</span>`;
/* animated weather icons, ported from the Nocturne dashboard's weather hero */
const WX_ANIM_CSS = '.rays{transform-origin:0 0;animation:nwspin 40s linear infinite}.cloud{animation:nwbob 6s ease-in-out infinite}.drop{animation:nwdrop 1.1s linear infinite}.flake{animation:nwflake 2.2s ease-in-out infinite}.bolt{animation:nwflash 3.2s ease-in-out infinite}.windl path{stroke-dasharray:60 14;animation:nwwind 2.4s linear infinite}.fogl{animation:nwfog 5s ease-in-out infinite}@keyframes nwspin{to{transform:rotate(360deg)}}@keyframes nwbob{50%{transform:translateX(1.6px)}}@keyframes nwdrop{0%{transform:translateY(-5px);opacity:0}25%{opacity:1}100%{transform:translateY(9px);opacity:0}}@keyframes nwflake{0%{transform:translateY(-3px);opacity:0}30%{opacity:1}100%{transform:translate(2px,9px);opacity:0}}@keyframes nwflash{0%,60%,100%{opacity:1}65%{opacity:.25}70%{opacity:1}75%{opacity:.4}}@keyframes nwwind{to{stroke-dashoffset:-74}}@keyframes nwfog{50%{transform:translateX(3px);opacity:.7}}@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}';
const WX_DEFS = '<defs><radialGradient id="wd-sun" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#FFEB85"/><stop offset="1" stop-color="#FF9F1C"/></radialGradient><linearGradient id="wd-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFBE3"/><stop offset="1" stop-color="#D8CEA0"/></linearGradient><linearGradient id="wd-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D3DCE8"/></linearGradient><linearGradient id="wd-cloud2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2DAE5"/><stop offset="1" stop-color="#A1AEBF"/></linearGradient><linearGradient id="wd-cloudd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AEB9C9"/><stop offset="1" stop-color="#6F7C8F"/></linearGradient></defs>';
function wxAnimIcon(cd, night, size) {
  const CLOUDP = 'M-12 12a10 10 0 0 1-1.5-19.9A14 14 0 0 1 13-10a11 11 0 0 1 1 22Z';
  const sunI = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="rays" stroke="#FFC93C" stroke-width="3.4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<line x1="0" y1="-17" x2="0" y2="-23" transform="rotate(${r})"/>`).join('')}</g><circle r="12.5" fill="url(#wd-sun)"/></g>`;
  const moonI = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M5-18A19 19 0 1 0 19 8 15 15 0 0 1 5-18Z" fill="url(#wd-moon)"/></g>`;
  const cloudI = (x, y, k, fl) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="cloud" d="${CLOUDP}" fill="url(#${fl || 'wd-cloud'})"/></g>`;
  const dropsI = (xs, y) => xs.map((x, i) => `<line class="drop" style="animation-delay:${(i * 0.37) % 1.1}s" x1="${x}" y1="${y || 46}" x2="${x - 3}" y2="${(y || 46) + 8}" stroke="#4FB2F5" stroke-width="3" stroke-linecap="round"/>`).join('');
  const flakeI = (xs, y) => xs.map((x, i) => `<circle class="flake" style="animation-delay:${(i * 0.6) % 2}s" cx="${x}" cy="${(y || 48) + (i % 2) * 5}" r="2.4" fill="#F4F8FF" stroke="#9fb3cc" stroke-width=".6"/>`).join('');
  const BOLT = '<path class="bolt" d="M35 36l-9 13h7l-4 11 13-16h-7l5-8Z" fill="#FFD43B" stroke="#F59F00" stroke-width="1" stroke-linejoin="round"/>';
  const sky = (x, y, k) => night ? moonI(x, y, k) : sunI(x, y, k);
  const body = () => {
    if (cd === 'sunny') return sky(32, 32, 1.05);
    if (cd === 'clear-night') return moonI(32, 32, 1.05);
    if (cd === 'partlycloudy') return sky(23, 22, .78) + cloudI(36, 38, .82);
    if (cd === 'cloudy') return cloudI(24, 26, .62, 'wd-cloud2') + cloudI(35, 38, .86);
    if (cd === 'rainy') return cloudI(32, 28, .92, 'wd-cloud2') + dropsI([24, 34, 44]);
    if (cd === 'pouring') return cloudI(32, 26, .92, 'wd-cloudd') + dropsI([19, 27, 35, 43, 51], 44);
    if (cd === 'lightning') return cloudI(32, 26, .92, 'wd-cloudd') + BOLT;
    if (cd === 'lightning-rainy') return cloudI(32, 26, .92, 'wd-cloudd') + BOLT + dropsI([20, 48], 44);
    if (cd === 'snowy') return cloudI(32, 28, .92) + flakeI([22, 32, 42]);
    if (cd === 'snowy-rainy') return cloudI(32, 28, .92, 'wd-cloud2') + dropsI([22, 42]) + flakeI([32]);
    if (cd === 'hail') return cloudI(32, 28, .92, 'wd-cloud2') + flakeI([22, 32, 42], 46);
    if (cd === 'fog') return cloudI(32, 24, .82, 'wd-cloud2') + '<g class="fogl" stroke="#B9C6D6" stroke-width="3.2" stroke-linecap="round"><line x1="12" y1="44" x2="52" y2="44"/><line x1="18" y1="51" x2="46" y2="51"/><line x1="14" y1="58" x2="38" y2="58"/></g>';
    if (cd === 'windy' || cd === 'windy-variant') return (cd === 'windy-variant' ? cloudI(34, 22, .7, 'wd-cloud2') : '') + '<g class="windl" fill="none" stroke="#B9C6D6" stroke-width="3.4" stroke-linecap="round"><path d="M8 36h30a6 6 0 1 0-6-6"/><path d="M8 45h40a6 6 0 1 1-6 6"/><path d="M8 54h18"/></g>';
    if (cd === 'exceptional') return '<circle cx="32" cy="32" r="22" fill="#FF6B6B"/><rect x="29" y="18" width="6" height="18" rx="3" fill="#fff"/><circle cx="32" cy="44" r="3.5" fill="#fff"/>';
    return cloudI(32, 32, .95);
  };
  return `<svg viewBox="0 0 64 64" style="width:${size};height:${size};flex:none;overflow:visible;margin:-14px -10px -14px -16px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.28))" aria-hidden="true"><style>${WX_ANIM_CSS}</style>${WX_DEFS}${body()}</svg>`;
}
/* the tint a condition gives the hero card */
const WX_TINT = (c, night) => ({ sunny: night ? '140,155,255' : '255,196,90', 'clear-night': '140,155,255', partlycloudy: night ? '140,155,255' : '255,214,140', cloudy: '170,185,215', rainy: '110,170,255', pouring: '90,150,255', lightning: '255,210,90', 'lightning-rainy': '255,210,90', snowy: '220,240,255', fog: '190,200,215' })[c] || '170,185,215';

const WX_PANELS = { hero: { rows: 5, label: 'Now and today' }, hourly: { rows: 4, label: 'Next 24 hours' }, daily: { rows: 5, label: '7-day forecast' }, details: { rows: 3, label: 'Details (wind, humidity, pressure ...)' } };
kind({
  id: 'weather', noIcon: true, noNameIf: c => c.panel !== 'hero', name: 'Weather', domains: ['weather'], icon: 'weather-partly-cloudy', grid: { columns: 12, rows: 5 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [{ k: 'panel', l: 'Panel', t: 'select', o: Object.entries(WX_PANELS).map(([k, v]) => [k, v.label]), d: 'hero' }, { k: 'location', l: 'Location name (default: entity name)', t: 'text', when: c => c.panel === 'hero' }, { k: 'feels_entity', l: 'Feels-like temperature sensor', t: 'entity', domains: ['sensor'], when: c => c.panel === 'hero', rel: { domain: 'sensor', match: /feels|apparent/i, auto: true } }, { k: 'warnings_entity', l: 'Warnings count sensor', t: 'entity', domains: ['sensor'], when: c => c.panel === 'hero', rel: { domain: 'sensor', match: /warning/i, auto: true } }, { k: 'hours', l: 'Hours shown', t: 'range', min: 6, max: 24, d: 12, when: c => c.panel === 'hourly' }, { k: 'days', l: 'Days shown', t: 'range', min: 3, max: 10, d: 7, when: c => c.panel === 'daily' }],
  gridFor: c => ({ columns: 12, rows: (WX_PANELS[c.o.panel] || WX_PANELS.hero).rows }),
  extraIds: c => ['sun.sun'],
  connect(c) {
    if (c._subs.length || !c._hass || !c._hass.connection) return;
    ['hourly', 'daily'].forEach(type => { try { const p = c._hass.connection.subscribeMessage(ev => { c._fc[type] = ev.forecast || []; c.refresh(); }, { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: c.e }); p.catch(() => {}); c._subs.push(p); } catch (_) {} });
    clearInterval(c._tick); c._tick = setInterval(() => c.isConnected && c.refresh(), 60000);
  },
  render(c) {
    const s = c.S(c.e); if (!s) return bcard(c, { name: c.title, label: 'Entity not found', rows: 3, wide: false });
    const a = s.attributes, p = c.o.panel, unit = a.temperature_unit || '°C', T = v => v == null ? '–' : Math.round(v) + '°';
    const hourly = (c._fc.hourly && c._fc.hourly.length ? c._fc.hourly : a.forecast_hourly || (a.forecast || []).filter(x => x.is_daytime === undefined)) || [], daily = (c._fc.daily && c._fc.daily.length ? c._fc.daily : a.forecast_daily || a.forecast || []) || [];
    const cond = wxNow(hourly, s.state);
    const wrap = (inner, rows, cls = '', st = '') => `<div class="bc w wx ${cls}" style="--rows:${rows};padding:16px;${st}">${imgLayer(c)}<div class="grid" style="display:block;position:relative;z-index:2;height:100%">${inner}</div></div>`;
    const now = new Date(), loc = c.o.location || c.cfg.name || a.friendly_name || c.title;
    if (p === 'hourly') {
      const hrs = hourly.filter(h => new Date(h.datetime).getTime() > now.getTime() - 3600e3).slice(0, +c.o.hours), temps = hrs.map(h => h.temperature), mn = Math.min(...temps), mx = Math.max(...temps), W = 100 / Math.max(hrs.length, 1);
      const pts = hrs.map((h, i) => `${(i + .5) * W},${mx === mn ? 50 : 100 - ((h.temperature - mn) / (mx - mn)) * 100}`);
      return wrap(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:15px">${esc(WX_PANELS.hourly.label)}</b><span style="font-size:12px;color:var(--secondary-text-color)">${daily[0] ? `High ${T(daily[0].temperature)} · Low ${T(daily[0].templow)}` : ''}</span></div>
        <div style="position:relative;overflow-x:auto;scrollbar-width:none"><div style="min-width:${hrs.length * 54}px;position:relative"><div style="display:grid;grid-template-columns:repeat(${hrs.length},1fr);text-align:center;font-size:12px;color:var(--secondary-text-color);gap:2px">${hrs.map((h, i) => `<div style="display:grid;gap:6px;justify-items:center"><span style="${i ? '' : 'color:var(--primary-text-color);font-weight:700'}">${i ? fmtHour(new Date(h.datetime), c) : 'Now'}</span>${wxIcon(h.condition, 24)}</div>`).join('')}</div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:70px;margin:6px 0;overflow:visible"><polyline points="${pts.join(' ')}" fill="none" stroke="var(--accent-color)" stroke-opacity=".8" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>
        <div style="display:grid;grid-template-columns:repeat(${hrs.length},1fr);text-align:center;gap:2px;font-family:var(--n-font-display);font-size:15px">${hrs.map((h, i) => `<div style="display:grid;gap:4px"><span style="${i ? 'color:var(--secondary-text-color)' : 'font-weight:700'}">${T(h.temperature)}</span><span style="font-size:10.5px;color:var(--n-water, #6ec8ff);min-height:13px">${h.precipitation_probability ? h.precipitation_probability + '%' : (h.precipitation ? h.precipitation + 'mm' : '')}</span></div>`).join('')}</div></div></div>`, 4);
    }
    if (p === 'daily') {
      const ds = daily.slice(0, +c.o.days), lo = Math.min(...ds.map(d => d.templow ?? d.temperature)), hi = Math.max(...ds.map(d => d.temperature));
      return wrap(`<b style="font-size:15px;display:block;margin-bottom:10px">${esc(WX_PANELS.daily.label)}</b><div style="display:grid;gap:9px">${ds.map((d, i) => { const dt = new Date(d.datetime), l = d.templow ?? d.temperature, L = (l - lo) / (hi - lo || 1) * 100, R = (d.temperature - lo) / (hi - lo || 1) * 100;
        return `<div style="display:grid;grid-template-columns:64px 30px 1fr 74px;align-items:center;gap:8px;font-size:13px"><span style="font-weight:${i ? 500 : 700}">${i ? dt.toLocaleDateString(c._hass.locale && c._hass.locale.language, { weekday: 'short' }) : 'Today'}</span>${wxIcon(d.condition, 22)}<span style="position:relative;height:8px;border-radius:99px;background:var(--n-well);box-shadow:var(--n-inset)"><i style="position:absolute;top:0;bottom:0;left:${L}%;right:${100 - R}%;border-radius:99px;background:linear-gradient(90deg,#6ec8ff,#ffc15a)"></i></span><span style="text-align:right;font-variant-numeric:tabular-nums"><span style="color:var(--secondary-text-color)">${T(l)}</span> ${T(d.temperature)}</span></div>`; }).join('')}</div>`, 5);
    }
    if (p === 'details') {
      const w = a.wind_speed, items = [['weather-windy', 'Wind', w != null ? `${Math.round(w)} ${a.wind_speed_unit || 'km/h'}` : null, bearing(a.wind_bearing)], ['water-percent', 'Humidity', a.humidity != null ? a.humidity + '%' : null], ['gauge', 'Pressure', a.pressure != null ? `${Math.round(a.pressure)} ${a.pressure_unit || 'hPa'}` : null], ['sun-wireless-outline', 'UV index', a.uv_index != null ? Math.round(a.uv_index) : null], ['thermometer-water', 'Dew point', a.dew_point != null ? T(a.dew_point) : null], ['eye-outline', 'Visibility', a.visibility != null ? `${a.visibility} ${a.visibility_unit || 'km'}` : null], ['cloud-outline', 'Cloud', a.cloud_coverage != null ? a.cloud_coverage + '%' : null], ['weather-dust', 'Gust', a.wind_gust_speed != null ? `${Math.round(a.wind_gust_speed)} ${a.wind_speed_unit || 'km/h'}` : null]].filter(x => x[2] != null);
      return wrap(`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">${items.map(x => `<div class="well" style="padding:12px 14px;display:grid;gap:4px"><span style="display:flex;gap:6px;align-items:center;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--secondary-text-color)">${icn(x[0], 14)}${x[1]}</span><b style="font:500 20px var(--n-font-display)">${esc(x[2])}${x[3] ? ` <small style="font-size:12px;color:var(--secondary-text-color)">${esc(x[3])}</small>` : ''}</b></div>`).join('')}</div>`, 3);
    }
    /* hero: now and today, with the animated icon */
    const d0 = daily[0] || {}, feels = c.o.feels_entity ? num(c.st(c.o.feels_entity)) : a.apparent_temperature, rain24 = hourly.slice(0, 24).reduce((t, h) => t + (h.precipitation || 0), 0);
    const sun = c.S('sun.sun'), night = sun ? sun.state === 'below_horizon' : (now.getHours() < 6 || now.getHours() >= 19), lang = c._hass.locale && c._hass.locale.language;
    const tint = WX_TINT(cond, night), bg = `background:radial-gradient(120% 100% at 0% 0%, rgba(${tint},.30), rgba(${tint},.07) 60%, transparent 85%), var(--n-card-bg);`;
    const warn = c.o.warnings_entity ? (+c.st(c.o.warnings_entity) || 0) : 0;
    const warnChip = warn ? `<div style="display:flex;align-items:center;gap:7px;padding:7px 12px 7px 9px;border-radius:99px;font-size:12.5px;font-weight:700;color:#fff;background:linear-gradient(160deg,rgba(255,196,90,.32),rgba(255,196,90,.10));box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,196,90,.55),0 0 18px rgba(255,196,90,.25)">${icn('alert-outline', 16, 'color:#ffc45a')}${warn} warning${warn > 1 ? 's' : ''}</div>` : '';
    const chip = (ic, v, sub) => `<div style="display:flex;align-items:center;gap:7px;padding:7px 12px 7px 9px;border-radius:99px;background:var(--n-well);box-shadow:var(--n-inset);font-size:12.5px;font-weight:600;white-space:nowrap">${icn(ic, 16, 'color:var(--secondary-text-color)')}<span>${v}</span><span style="color:var(--secondary-text-color);font-weight:500">${sub || ''}</span></div>`;
    return wrap(`<div style="display:flex;flex-direction:column;gap:12px;height:100%;container-type:inline-size;text-align:left;white-space:normal">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:12px;letter-spacing:.14em;font-weight:600;color:var(--secondary-text-color);text-transform:uppercase">${esc(loc)} · ${now.toLocaleDateString(lang, { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '')}</div><div style="font-family:var(--n-font-display);font-size:18px;letter-spacing:-.01em;color:var(--secondary-text-color)">${now.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '').toLowerCase()}</div></div>
      <div style="display:flex;align-items:center;justify-content:center;flex:1;gap:clamp(8px,3cqw,20px);flex-wrap:nowrap;min-width:0">${wxAnimIcon(cond, night, 'clamp(104px,40cqw,160px)')}
        <div><div style="font-family:var(--n-font-display);font-size:clamp(64px,28cqw,116px);line-height:.95;letter-spacing:-.04em;font-weight:300">${a.temperature != null ? Math.round(a.temperature) : '–'}<span style="font-size:clamp(24px,9cqw,40px);vertical-align:top;margin-left:2px;color:var(--secondary-text-color)">°</span></div>
        <div style="font-size:clamp(18px,5.6cqw,26px);font-weight:600;margin-top:6px">${esc(WX_TXT[cond] || nice(cond))}</div>
        <div style="font-size:clamp(12px,3.7cqw,17px);color:var(--secondary-text-color);margin-top:3px;white-space:nowrap">${[feels != null ? `Feels like ${T(feels)}` : '', d0.temperature != null ? `H ${T(d0.temperature)}` : '', d0.templow != null ? `L ${T(d0.templow)}` : ''].filter(Boolean).join(' · ')}</div></div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto">${warnChip}${a.humidity != null ? chip('water-percent', a.humidity + '%') : ''}${a.wind_speed != null ? chip('weather-windy', `${Math.round(a.wind_speed)} ${a.wind_speed_unit || 'km/h'}`, bearing(a.wind_bearing)) : ''}${hourly.length ? chip('weather-rainy', `${Math.round(rain24 * 10) / 10} ${a.precipitation_unit || 'mm'}`, 'next 24h') : ''}</div></div>`, 5, '', bg);
  },
});

/* ============ person ============ */
const hash = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const personColors = id => { const h = hash(id) % 360; return [`hsl(${h} 78% 62%)`, `hsl(${(h + 48) % 360} 70% 48%)`]; };
const initials = n => String(n || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
function distance(c, a) {
  const z = c.S('zone.home'); if (!z || a.latitude == null || a.longitude == null) return null; const R = 6371, rad = x => x * Math.PI / 180, la = rad(z.attributes.latitude), lb = rad(a.latitude), dl = rad(a.longitude - z.attributes.longitude), dp = lb - la;
  const h = Math.sin(dp / 2) ** 2 + Math.cos(la) * Math.cos(lb) * Math.sin(dl / 2) ** 2, km = 2 * R * Math.asin(Math.sqrt(h)), mi = (c._hass.config.unit_system || {}).length === 'mi';
  const v = mi ? km * 0.621371 : km; return v < 1 && !mi ? Math.round(v * 1000) + ' m' : (v < 10 ? Math.round(v * 10) / 10 : Math.round(v)) + (mi ? ' mi' : ' km');
}
function personBattery(c, id) {
  if (c.o.battery_entity) return num(c.st(c.o.battery_entity));
  const a = (c.S(id) || {}).attributes || {}, trackers = [a.source, ...(a.device_trackers || [])].filter(Boolean);
  for (const t of trackers) { const sn = first(t), cands = [`sensor.${sn}_battery_level`, `sensor.${sn}_battery`]; for (const x of cands) { const v = num(c.st(x)); if (v != null) return v; } const b = c.at(t, 'battery_level') ?? c.at(t, 'battery'); if (num(b) != null) return num(b); }
  return num(a.battery_level);
}
function sinceText(c, s) { if (!s) return ''; const d = new Date(s.last_changed), loc = c._hass.locale && c._hass.locale.language, t = d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '').toLowerCase(); return d.toDateString() === new Date().toDateString() ? t : `${d.toLocaleDateString(loc, { weekday: 'short' })} ${t}`; }
const accentOf = (c, id) => c.o.color || ({ auto: personColors(id)[0], accent: 'var(--accent-color)', water: 'var(--n-water)', warm: 'var(--n-warn)', good: 'var(--n-ok)' }[c.o.accent] || 'var(--accent-color)');
/* the avatar: picture, initials or icon, with a ring and a presence dot */
function avatar(c, id, A, ringMode, col, st) {
  const s = c.S(id), pic = s && s.attributes.entity_picture, [p1, p2] = personColors(id), name = c.fname(id), R = (A - 5) / 2, C = 2 * Math.PI * R, bat = ringMode === 'battery' ? personBattery(c, id) : null, low = bat != null && bat <= 20;
  const on = ringMode === 'battery' ? bat != null && st !== 'unknown' : st === 'home', pct = ringMode === 'battery' ? (bat ?? 0) / 100 : 1;
  const ring = ringMode === 'none' ? '' : `<svg class="ring" viewBox="0 0 ${A} ${A}"><circle cx="${A / 2}" cy="${A / 2}" r="${R}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="4"/>${on ? `<circle cx="${A / 2}" cy="${A / 2}" r="${R}" fill="none" stroke="${low ? 'var(--n-bad)' : col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}" style="filter:drop-shadow(0 0 5px ${col})"/>` : ''}</svg>`;
  const face = c.o.avatar === 'icon' ? icn(c.cfg.icon || 'account', Math.round(A * .5)) : (c.o.avatar === 'initials' || !pic) ? esc(initials(name)) : `<img src="${esc(c.url(pic))}" alt="" style="width:100%;height:100%;object-fit:cover">`;
  return `<div class="pav" style="--a:${A}px;--p1:${p1};--p2:${p2}">${ring}<div class="face">${face}</div><span class="dot"></span></div>`;
}
const personMode = (c, id) => { const s = c.st(id); return !s || BAD_STATES.includes(s) ? 'unknown' : s === 'home' ? 'home' : 'away'; };
kind({
  id: 'person', iconSwitchIf: c => c.avatar === 'icon' && c.layout !== 'photo', noIconIf: c => c.avatar !== 'icon', clearIf: c => c.layout !== 'photo', square: c => c.layout !== 'wide', name: 'Person', domains: ['person'], icon: 'account', grid: { columns: 6, rows: 3 }, tap: { action: 'more-info' }, hold: { action: 'more-info' },
  opts: [{ k: 'layout', l: 'Layout', t: 'seg', o: [['portrait', 'Portrait'], ['wide', 'Wide'], ['photo', 'Photo']], d: 'portrait' }, { k: 'avatar', l: 'Avatar', t: 'seg', o: [['photo', 'Picture'], ['initials', 'Initials'], ['icon', 'Icon']], d: 'photo' }, { k: 'ring', l: 'Ring shows', t: 'seg', o: [['presence', 'Home / away'], ['battery', 'Phone battery'], ['none', 'Nothing']], d: 'presence', when: c => c.layout !== 'photo' },
    { k: 'accent', l: 'Colour', t: 'select', o: [['auto', 'Their own colour'], ['accent', 'Theme accent'], ['water', 'Water'], ['warm', 'Warm'], ['good', 'Green']], d: 'auto', when: c => c.layout !== 'photo' && !c.color }, { k: 'color', l: 'Custom colour (any CSS colour, optional)', t: 'text', when: c => c.layout !== 'photo' },
    { k: 'show_since', l: 'Show “since” time', t: 'sw', d: true }, { k: 'show_battery', l: 'Phone battery', t: 'sw', d: true }, { k: 'show_place', l: 'Where they are (when away)', t: 'sw', d: true }, { k: 'show_distance', l: 'Distance from home (when away)', t: 'sw', d: true },
    { k: 'battery_entity', l: 'Phone battery sensor', t: 'entity', domains: ['sensor'], when: c => !!c.show_battery || (c.ring === 'battery' && c.layout !== 'photo'), rel: { domain: 'sensor', classes: ['battery'], avoid: /plus|low/i, prefer: [/phone.*battery[ _]level/i, /battery[ _]level/i], from: 'trackers', auto: true } }, { k: 'geocoded_entity', l: 'Address sensor (e.g. geocoded location)', t: 'entity', domains: ['sensor'], when: c => !!c.show_place, rel: { domain: 'sensor', match: /geocoded/i, from: 'trackers', auto: true } }],
  gridFor: c => ({ columns: c.o.layout === 'wide' ? 12 : 6, rows: 3 }),
  extraIds: c => { const a = (c.S(c.e) || {}).attributes || {}, t = [a.source, ...(a.device_trackers || [])].filter(Boolean); return [c.o.battery_entity, c.o.geocoded_entity, 'zone.home', ...t.flatMap(x => [`sensor.${first(x)}_battery_level`, x])]; },
  render(c) {
    const o = c.o, id = c.e, s = c.S(id), a = (s && s.attributes) || {}, m = personMode(c, id), home = m === 'home', away = m === 'away', unk = m === 'unknown', name = c.title, col = accentOf(c, id), [p1, p2] = personColors(id);
    const bat = o.show_battery && !unk ? personBattery(c, id) : null, low = bat != null && bat <= 20, dist = away && o.show_distance ? distance(c, a) : null;
    const place = away && o.show_place ? (s.state !== 'not_home' ? nice(s.state) : (o.geocoded_entity && c.st(o.geocoded_entity) && !BAD_STATES.includes(c.st(o.geocoded_entity)) ? String(c.st(o.geocoded_entity)).split(',')[0] : '')) : '';
    const stx = unk ? 'Unknown' : home ? 'Home' : 'Away', since = o.show_since && !unk ? sinceText(c, s) : '';
    const batChip = bat != null ? `<span class="pchip ${low ? 'low' : ''}">${icn('battery', 15)}${Math.round(bat)}%</span>` : '';
    const vars = `--acc:${col};--p1:${p1};--p2:${p2}`, cls = `pc ${away ? 'away' : ''} ${unk ? 'unk' : ''}`;
    if (o.layout === 'wide') { const A = 96; return `<div class="nc wide ${cls} side" style="--rows:3;${vars}">${imgLayer(c)}<div class="in">${avatar(c, id, A, o.ring, col, m)}<div class="info"><div><span class="pn">${esc(name)}</span><span class="ps"><b>${stx}</b>${since ? ' · ' + since : ''}</span>${place ? `<span class="ps">${icn('map-marker', 13)} ${esc(place)}</span>` : ''}</div>${batChip || dist ? `<div class="chips">${batChip}${dist ? `<span class="pchip">${icn('map-marker-distance', 15)}${dist}</span>` : ''}</div>` : ''}</div></div></div>`; }
    if (o.layout === 'photo') { const pic = a.entity_picture; return `<div class="nc ${cls} photo" style="--rows:3;${vars};padding:0;overflow:hidden"><div class="face-bg" ${pic && o.avatar === 'photo' ? `style="background:url('${esc(c.url(pic))}') center/cover"` : ''}>${pic && o.avatar === 'photo' ? '' : (o.avatar === 'initials' ? `<span style="font:600 64px var(--n-font-display);margin-top:-18px">${esc(initials(name))}</span>` : icn(o.avatar === 'icon' ? c.icon : 'account', 120))}</div>${imgLayer(c)}<div class="in" style="padding:14px;box-sizing:border-box;justify-content:space-between"><div class="prow"><span class="pstat"><i></i>${stx}</span>${bat != null ? `<span class="pstat" style="${low ? 'color:var(--n-bad)' : ''}">${icn('battery', 14)}${Math.round(bat)}%</span>` : ''}</div><div><span class="pn">${esc(name)}</span><span class="ps">${[since ? (home ? 'Since ' + since : since) : '', place, dist].filter(Boolean).join(' · ')}</span></div></div></div>`; }
    return `<div class="nc ${cls}" style="--rows:3;${vars}">${imgLayer(c)}<div class="in"><div class="prow">${avatar(c, id, 76, o.ring, col, m)}${batChip}</div><div><span class="pn">${esc(name)}</span><span class="ps"><b>${stx}</b>${dist ? ' · ' + dist : ''}${since ? ' · ' + since : ''}</span>${place ? `<span class="ps">${esc(place)}</span>` : ''}</div></div></div>`;
  },
});

/* ============ family (everyone in one row) ============ */
kind({
  id: 'family', name: 'Family', title: 'Family', domains: ['person', 'device_tracker'], multi: true, icon: 'account-group', grid: { columns: 12, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [{ k: 'avatar', l: 'Avatar', t: 'seg', o: [['photo', 'Picture'], ['initials', 'Initials']], d: 'photo' }, { k: 'show_since', l: 'Show how long they have been home or away', t: 'sw', d: true }, { k: 'show_count', l: 'Show “2 of 4 home”', t: 'sw', d: true }],
  render(c) {
    const o = c.o, items = c.list(), n = items.filter(i => personMode(c, i.entity) === 'home').length;
    const age = s => { if (!s) return ''; const m = Math.max(0, Math.round((Date.now() - new Date(s.last_changed)) / 60000)); return m < 60 ? m + 'm' : m < 1440 ? Math.floor(m / 60) + 'h' : Math.floor(m / 1440) + 'd'; };
    const avs = items.map(it => { const m = personMode(c, it.entity), nm = it.name || c.fname(it.entity); return `<div class="av ${m === 'home' ? 'home' : 'away'}" data-act="more-info" data-e="${esc(it.entity)}" style="cursor:pointer">${avatarFace(c, it.entity, 46, m)}${o.show_since ? `<span>${age(c.S(it.entity))}</span>` : ''}</div>`; }).join('');
    return `<div class="nc wide" style="--rows:3">${imgLayer(c)}<div class="in" style="display:grid;align-content:space-between"><div class="avs"><span class="ic" style="margin-right:6px">${icn(c.icon)}</span>${avs}</div><div class="nm"><b>${esc(c.title)}</b>${o.show_count ? `<span>${n} of ${items.length} home</span>` : ''}</div></div></div>`;
  },
});
function avatarFace(c, id, A, m) { const s = c.S(id), pic = s && s.attributes.entity_picture, [p1, p2] = personColors(id); return `<i style="width:${A}px;height:${A}px;${pic && c.o.avatar === 'photo' ? `background:url('${esc(c.url(pic))}') center/cover` : `background:linear-gradient(160deg,${p1},${p2})`}">${pic && c.o.avatar === 'photo' ? '' : esc(initials(c.fname(id)))}</i>`; }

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

/* ============ dialog: the glass popup the intercom and chores tiles open ============ */
/* one at a time; closes on the backdrop, the X or Escape. body is where the caller puts its content. */
function ncDialog(c, o) {
  document.querySelectorAll('nocturne-popup').forEach(n => n.remove());
  const host = document.createElement('nocturne-popup'), sr = host.attachShadow({ mode: 'open' });
  sr.innerHTML = `<style>${CSS}
    .ov{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;background:rgba(4,6,14,.6);backdrop-filter:blur(10px)}
    .pop{width:min(${o.w || 380}px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:32px;padding:${o.flush ? 0 : 20}px;background:var(--n-card-bg),var(--card-background-color,#12162b);background-color:var(--card-background-color,#12162b);box-shadow:var(--n-card-shadow);display:grid;gap:14px;color:var(--primary-text-color);font-family:var(--ha-font-family-body,Manrope,system-ui,sans-serif);box-sizing:border-box}
    .ph{display:flex;align-items:center;justify-content:space-between;gap:10px;${o.flush ? 'padding:14px 16px 0' : ''}}.ph b{font:600 18px var(--n-font-display);display:flex;align-items:center;gap:10px}
    .x{border:0;background:none;color:inherit;cursor:pointer;padding:4px}</style>
    <div class="ov"><div class="pop" role="dialog" aria-modal="true" aria-label="${esc(o.title)}"><div class="ph"><b>${icn(o.icon || 'information-outline', 22)}${esc(o.title)}</b><button class="x" data-x aria-label="Close">${icn('close', 24)}</button></div><div class="pb"></div></div></div>`;
  document.body.appendChild(host);
  const close = () => { host.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  sr.querySelector('.ov').addEventListener('click', e => { if (e.target.classList.contains('ov') || e.target.closest('[data-x]')) close(); });
  document.addEventListener('keydown', onKey);
  return { host, sr, body: sr.querySelector('.pb'), close };
}

/* ============ intercom (Kiosk Satellite / ESPHome intercom between screens) ============
   Only works with Kiosk Satellite screens for now (esphome.<node>_intercom_call + sensor.<name>_intercom).
   Kept apart from the rest so it can be pointed at an Asterisk / IP calling setup later. */
const IC_IDLE = ['idle', 'ended', 'off', 'unavailable', 'unknown', 'none', ''];
const icBusy = s => !IC_IDLE.includes(String(s ?? '').trim().toLowerCase());
const icNorm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
/* every sensor.<name>_intercom is a screen; its esphome node is found from the esphome.<node>_intercom_call services */
function icDiscover(c) {
  const h = c._hass, svcs = h.services && h.services.esphome ? Object.keys(h.services.esphome) : [], nodes = svcs.filter(k => /_intercom_call$/.test(k)).map(k => k.replace(/_intercom_call$/, '')), ov = c.o.node_overrides || {};
  return Object.keys(h.states).filter(id => /^sensor\..*_intercom$/.test(id)).map(id => {
    const st = h.states[id], name = String((st.attributes && st.attributes.friendly_name) || id).replace(/\s*intercom$/i, '').trim(), n = icNorm(name), k = h.states[id + '_kiosk'];
    return { id, name, norm: n, node: ov[name] || nodes.find(nd => nd === n || nd.endsWith('_' + n) || nd.endsWith(n)) || '', state: st.state, who: k && !BAD_STATES.includes(k.state) ? k.state : '' };
  }).filter((d, i, a) => a.findIndex(x => x.norm === d.norm) === i).sort((a, b) => a.name.localeCompare(b.name));
}
function icModel(c) {
  const o = c.o, all = icDiscover(c), mine = icNorm(o.my_device), me = all.find(d => d.norm === mine);
  let targets = all.filter(d => d.norm !== mine);
  if (!o.show_all && Array.isArray(o.devices) && o.devices.length) { const keep = o.devices.map(icNorm); targets = targets.filter(d => keep.includes(d.norm)); }
  return { all, me, targets, busy: !!me && icBusy(me.state) };
}
/* the rows: who is in a call, and everyone you can ring */
function icRows(c, m) {
  if (!m.me) return `<div class="icmsg">${m.all.length ? 'Choose which screen this is (my_device) in the card settings.' : 'No intercom screens found yet.'}</div>`;
  const admin = !!(c._hass.user && c._hass.user.is_admin), glyph = n => /assist|tablet|kiosk|screen/i.test(n) ? 'tablet-dashboard' : 'speaker';
  let h = '';
  if (m.busy) h += `<div class="icme"><i class="live"></i><span>In a call with <b>${esc(m.me.who || '…')}</b></span><button class="ncround icend" data-act="hangup" aria-label="Hang up">${icn('phone-hangup', 20)}</button></div>`;
  h += m.targets.map(d => icBusy(d.state)
    ? `<div class="icrow busy"><span class="av">${icn(glyph(d.name), 20)}</span><span class="nm"><b>${esc(d.name)}</b><span>${d.who ? 'Talking to ' + esc(d.who) : 'In a call'}</span></span>${admin && d.node ? `<button class="ncround icend sm" data-act="end" data-e="${esc(d.node)}" aria-label="End their call">${icn('phone-hangup', 16)}</button>` : ''}</div>`
    : `<button class="icrow" data-act="call" data-e="${esc(d.name)}" ${m.busy ? 'disabled' : ''}><span class="av">${icn(glyph(d.name), 20)}</span><span class="nm"><b>${esc(d.name)}</b><span>${m.busy ? 'Hang up first' : 'Tap to call'}</span></span><span class="call">${icn('phone', 20)}</span></button>`).join('');
  if (!m.targets.length) h += '<div class="icmsg">No other screens to call.</div>';
  return h;
}
const icDraw = c => { if (c._pop && c._pop.host.isConnected && c._pop.kind === 'intercom') c._pop.body.innerHTML = `<div class="iclist">${icRows(c, icModel(c))}</div>`; };

kind({
  id: 'intercom', big: c => c.variant !== 'list', name: 'Intercom', title: 'Intercom', noEntity: true, noIcon: true, icon: 'phone', grid: { columns: 6, rows: 3 }, tap: { action: 'popup' }, hold: { action: 'none' },
  square: c => c.variant !== 'list',
  opts: [
    { k: 'my_device', l: 'Kiosk Satellite only: this screen', t: 'text', pick: (c, h) => h && h.states ? icDiscover({ _hass: h, o: c }).map(d => ({ value: d.name, label: d.name })) : [] },
    { k: 'variant', l: 'Layout', t: 'seg', o: [['tile', 'Tile (opens a list)'], ['list', 'List card']], d: 'tile' },
    { ...TILE_VIEW, when: c => c.variant !== 'list' }, ...ICON_OPTS.map(o => ({ ...o, when: c => c.variant !== 'list' && o.when(c) })),
    { k: 'show_all', l: 'Show every other screen (off: use the devices list in YAML)', t: 'sw', d: true, when: c => Array.isArray(c.devices) && c.devices.length > 0 },
  ],
  extraIds: c => Object.keys(c._hass.states).filter(id => /^sensor\..*_intercom(_kiosk)?$/.test(id)),
  gridFor: c => c.o.variant === 'list' ? { columns: 12, rows: Math.max(3, Math.ceil(((c._hass ? icModel(c).targets.length : 0) * 66 + 92) / 64)) } : { columns: 6, rows: 3 },
  after(c) { icDraw(c); },
  act(c, a, e) {
    const m = icModel(c);
    if (a === 'call' && m.me && m.me.node) c.call('esphome', m.me.node + '_intercom_call', { kiosk: e });
    else if (a === 'hangup' && m.me && m.me.node) c.call('esphome', m.me.node + '_intercom_hangup', {});
    else if (a === 'end' && e) c.call('esphome', e + '_intercom_hangup', {});
  },
  popup(c) {
    if (c.o.variant === 'list') return;
    const d = ncDialog(c, { title: c.title, icon: 'phone', w: 400 }); d.kind = 'intercom'; c._pop = d;
    d.sr.addEventListener('click', ev => { const a = ev.target.closest('[data-act]'); if (a && !a.disabled) c.k.act(c, a.dataset.act, a.dataset.e, a); });
    icDraw(c);
  },
  render(c) {
    const m = icModel(c), o = c.o, who = m.me && m.me.who;
    if (o.variant === 'list') return `<div class="nc wide tall icl ${m.busy ? 'on' : ''}" style="--rows:${c.k.gridFor(c).rows};height:auto;min-height:calc(var(--rows) * 56px)">${imgLayer(c)}<div class="in" style="display:grid;gap:12px;align-content:start;height:auto"><div class="nm" style="display:flex;align-items:center;gap:10px"><span class="ic" style="width:40px;height:40px">${icn('phone', 20)}</span><b style="font-size:16px">${esc(c.title)}</b><span style="margin-left:auto;font-size:12px;color:var(--secondary-text-color)">${esc(m.me ? m.me.name : '')}</span></div><div class="iclist">${icRows(c, m)}</div></div></div>`;
    const sub = !m.me ? 'Set up this screen' : m.busy ? `With ${esc(who || '…')}` : m.targets.length ? `Call ${m.targets.length === 1 ? esc(m.targets[0].name) : m.targets.length + ' screens'}` : 'Nobody to call';
    if (o.tile_view === 'icon') return iconTile(c, { cls: 'icm', on: m.busy, lit: m.busy, icon: m.busy ? 'phone-in-talk' : (c.cfg.icon || 'phone'), style: `--lc:${m.busy ? 'var(--n-ok)' : 'var(--accent-color)'};--lv:${m.busy ? 70 : 0}%` });
    return `<div class="nc tile ${o.tile_view === 'centre' ? 'ctr' : ''} icm ${m.busy ? 'on lit' : ''}" style="--rows:3;--lc:${m.busy ? 'var(--n-ok)' : 'var(--accent-color)'};--lv:${m.busy ? 70 : 0}%">${imgLayer(c)}<div class="in"><span class="ic ${m.busy ? 'lit' : ''}" data-act="popup" role="button" tabindex="0" aria-label="${esc(c.title)}">${icn(m.busy ? 'phone-in-talk' : (c.cfg.icon || 'phone'))}</span>${m.busy ? `<span class="tgw"><button class="ncround icend" data-act="hangup" aria-label="Hang up">${icn('phone-hangup', 20)}</button></span>` : ''}<div class="nm"><b>${esc(c.title)}</b><span>${sub}</span></div></div></div>`;
  },
});

/* ============ chores: a progress tile that opens the child's chores screen ============
   Only works with KSH Family Hub for now (ksh_chores/* and ksh_family_hub/people/list, and its ksh-family-hub-kids-card). */
/* what the tile shows for one person: chores today, how many are done, how many are late, their stars */
function chStats(c) {
  const d = c._ch; if (!d) return null; if (!d.ok) return { off: true };
  const want = String(c.o.person || '').trim().toLowerCase();
  const me = d.people.find(p => p.id === c.o.person || String(p.name || '').toLowerCase() === want || String(p.full_name || '').toLowerCase() === want);
  if (!me) return { missing: true };
  const s = d.state, chore = id => s.chores.find(x => x.id === id);
  const keep = i => { const ch = chore(i.chore_id); return !!ch && ((ch.assignees || []).length ? ch.assignees.includes(me.id) : true); };
  const today = (s.items || []).filter(keep), late = (s.overdue || []).filter(keep).length;
  const done = today.filter(i => ['done', 'approved'].includes(i.status)).length;
  return { me, done, total: today.length, late, stars: Math.round((s.balances && s.balances[me.id]) || 0) };
}
const chRing = (pct, col) => { const R = 25, C = 2 * Math.PI * R; return `<svg class="chr" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="4"/><circle cx="29" cy="29" r="${R}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 29 29)" style="filter:drop-shadow(0 0 4px ${col})"/></svg>`; };

kind({
  id: 'chores', big: () => true, name: 'Chores', title: 'Chores', noEntity: true, noIcon: true, icon: 'broom', square: () => true, grid: { columns: 6, rows: 3 }, tap: { action: 'popup' }, hold: { action: 'none' },
  opts: [
    TILE_VIEW, ...ICON_OPTS,
    { k: 'person', l: 'KSH Family Hub only: person', t: 'text', pick: (c, h, editor) => (editor._people || []).map(p => ({ value: p.name, label: p.full_name || p.name })) },
    { k: 'style', l: 'Look of the chores screen', t: 'select', o: [['', 'From their colour'], ['galaxy', 'Galaxy'], ['candy', 'Candy'], ['ocean', 'Ocean'], ['jungle', 'Jungle']], d: '' },
    { k: 'show_stars', l: 'Show their stars on the tile', t: 'sw', d: true },
  ],
  connect(c) {
    if (c._subs.length || !c._hass || !c._hass.connection || !c._hass.callWS) return;
    const load = async () => {
      try { const [pp, st] = await Promise.all([c._hass.callWS({ type: 'ksh_family_hub/people/list' }), c._hass.callWS({ type: 'ksh_chores/get_state' })]); c._ch = { ok: true, people: pp.people, state: st }; }
      catch (e) { c._ch = { ok: false, err: e && e.message }; }
      c.refresh();
    };
    load();
    let t; const p = c._hass.connection.subscribeMessage(() => { clearTimeout(t); t = setTimeout(load, 300); }, { type: 'ksh_chores/subscribe' }); p.catch(() => {}); c._subs.push(p);
    /* a new day brings new chores */
    clearInterval(c._tick); c._tick = setInterval(() => c.isConnected && load(), 10 * 60e3); c._subs.push(() => clearInterval(c._tick));
  },
  /* keeps the open chores screen in step with Home Assistant (it needs a fresh hass to talk to the hub) */
  sig(c) { if (c._pop && c._pop.el && c._pop.host.isConnected) c._pop.el.hass = c._hass; return ''; },
  popup(c) {
    const d = ncDialog(c, { title: c.cfg.name || 'Chores', icon: 'broom', w: 560, flush: true }); c._pop = d;
    if (!customElements.get('ksh-family-hub-kids-card')) { d.body.innerHTML = '<div class="icmsg" style="padding:24px">The chores screen comes from KSH Family Hub. Install it and reload this page.</div>'; return; }
    const el = document.createElement('ksh-family-hub-kids-card');
    try { el.setConfig({ person: c.o.person, ...(c.o.style ? { style: c.o.style } : {}), height: 'min(72vh, 640px)' }); } catch (e) { d.body.innerHTML = `<div class="icmsg" style="padding:24px">${esc(e.message)}</div>`; return; }
    el.hass = c._hass; d.body.appendChild(el); d.el = el;
  },
  render(c) {
    const o = c.o, s = chStats(c), name = c.title;
    if (!s) return `<div class="nc tile chm" style="--rows:3">${imgLayer(c)}<div class="in"><span class="ic" data-act="popup" role="button" tabindex="0">${icn(c.cfg.icon || 'broom')}</span><div class="nm"><b>${esc(name)}</b><span>Loading…</span></div></div></div>`;
    if (s.off || s.missing) return `<div class="nc tile chm" style="--rows:3">${imgLayer(c)}<div class="in"><span class="ic" data-act="popup" role="button" tabindex="0">${icn(c.cfg.icon || 'broom')}</span><div class="nm"><b>${esc(name)}</b><span>${s.missing ? 'Person not found' : 'KSH Family Hub is not set up'}</span></div></div></div>`;
    const all = s.total > 0 && s.done >= s.total, pct = s.total ? s.done / s.total : 1, col = all ? 'var(--n-ok)' : s.late ? 'var(--n-warn)' : 'var(--accent-color)';
    const line = !s.total ? (s.late ? `${s.late} late` : 'Nothing today') : all ? 'All done today' : `${s.done} of ${s.total} done${s.late ? ` · ${s.late} late` : ''}`;
    if (o.tile_view === 'icon') return iconTile(c, { cls: 'chm', on: all, lit: all, ring: true, level: Math.round(pct * 100), icon: all ? 'check-bold' : (c.cfg.icon || 'broom'), badge: o.show_stars ? `${icn('star', 11, 'color:#ffc15a')}${s.stars}` : '', style: `--lc:${col};--lv:${all ? 60 : 0}%` });
    return `<div class="nc tile ${o.tile_view === 'centre' ? 'ctr' : ''} chm ${all ? 'on lit' : ''}" style="--rows:3;--lc:${col};--lv:${all ? 60 : 0}%">${imgLayer(c)}<div class="in"><span class="ic ring ${all ? 'lit' : ''}" data-act="popup" role="button" tabindex="0" aria-label="${esc(name)}">${chRing(pct, col)}${icn(all ? 'check-bold' : (c.cfg.icon || 'broom'))}</span>${o.show_stars ? `<span class="tgw"><span class="pchip">${icn('star', 15, 'color:#ffc15a')}${s.stars}</span></span>` : ''}<div class="nm"><b>${esc(name)}</b><span style="${s.late && !all ? 'color:var(--n-warn)' : ''}">${esc(line)}</span></div><div class="slw"><div class="chbar"><i style="width:${Math.round(pct * 100)}%;background:${col}"></i></div></div></div></div>`;
  },
});

/* ============ shortcut: a tile that runs any action (go to a page, play a radio station, call a script) ============ */
kind({
  id: 'shortcut', noIconIf: c => isIcon(c) && !!c.image, imageIsIcon: isIcon, big: () => true, name: 'Shortcut', title: 'Shortcut', noEntity: true, icon: 'gesture-tap', square: c => c.size !== 'wide', grid: { columns: 6, rows: 3 }, tap: { action: 'none' }, hold: { action: 'none' },
  opts: [
    SIZE,
    TILE_VIEW, ...ICON_OPTS,
    { k: 'sub', l: 'Second line (optional)', t: 'text', when: c => !isIcon(c) },
    { k: 'accent', l: 'Accent colour', t: 'seg', o: [['accent', 'Accent'], ['water', 'Water'], ['air', 'Air'], ['warm', 'Warm'], ['good', 'Green']], d: 'accent', when: c => isIcon(c) ? !c.image : c.show_icon !== false },
    { k: 'show_icon', l: 'Show the icon', t: 'sw', d: true, when: c => !isIcon(c) || !c.image },
    { k: 'show_name', l: 'Show the name', t: 'sw', d: true },
  ],
  gridFor: c => ({ columns: c.o.size === 'wide' ? 12 : 6, rows: 3 }),
  render(c) {
    const o = c.o, tap = c.cfg.tap_action && c.cfg.tap_action.action !== 'none', wide = o.size === 'wide';
    if (o.tile_view === 'icon' && !wide) { const url = o.image ? c.url(o.image) : ''; return iconTile(c, { cls: `${o.accent} sc ${url ? 'art' : ''}`, lit: true, noImage: true, icStyle: url ? '' : 'background:linear-gradient(160deg,var(--lc),color-mix(in srgb,var(--lc) 60%,#ff7a2a));color:#1b1030', iconHtml: url ? `<span class="icimg" style="background-image:url('${esc(url)}')"></span>` : '' }); }
    const txt = (o.show_name ? `<b>${esc(c.title)}</b>` : '') + (o.sub ? `<span>${esc(o.sub)}</span>` : '');
    return `<div class="nc tile sc ${o.tile_view === 'centre' && !wide ? 'ctr' : ''} ${esc(o.accent)} ${wide ? 'wide' : ''} ${tap ? 'tap' : ''}" style="--rows:3">${imgLayer(c)}<div class="in">${o.show_icon ? `<span class="ic lit" role="button" tabindex="0" aria-label="${esc(c.title)}" style="background:linear-gradient(160deg,var(--lc),color-mix(in srgb,var(--lc) 60%,#ff7a2a));color:#1b1030">${icn(c.icon)}</span>` : ''}${txt ? `<div class="nm">${txt}</div>` : ''}</div></div>`;
  },
});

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

/* ============ register ============ */
if (!customElements.get('nocturne-card')) customElements.define('nocturne-card', NocturneCard);
if (!customElements.get('nocturne-card-editor')) customElements.define('nocturne-card-editor', NocturneCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some(x => x.type === 'nocturne-card')) window.customCards.push({ type: 'nocturne-card', name: 'Nocturne Tile & Pill Card', description: 'One glass card for lights, climate, media, weather, people and more. Pick a kind, pick an entity.', preview: true, documentationURL: 'https://thekiwismarthome.github.io/nocturne-card/' });
console.info(`%c NOCTURNE-CARD %c ${VERSION} `, 'background:#7c6cff;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px', 'background:#151a2c;color:#9ff4ff;border-radius:0 4px 4px 0;padding:2px 6px');

})();
