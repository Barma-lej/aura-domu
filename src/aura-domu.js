// Aura domu — karta Home Assistanta · v0.19.7
// https://github.com/krystianokris/aura-domu · licencja MIT
// Instalacja: HACS (wyszukaj „Aura domu”, kategoria Dashboard) albo ręcznie:
//   1) skopiuj dist/aura-domu.js do /config/www/aura-domu.js
//   2) Ustawienia → Pulpity → ⋮ → Zasoby → /local/aura-domu.js?v=0.19.7 (Moduł JavaScript)
//   3) pulpit z widokiem „Panel” i kartą `type: custom:aura-domu`
// Pełny przykład konfiguracji: examples/aura-domu.yaml i README.
const AURA_CSS = `


/* Ustawienia i skrót dostępny obok przełącznika motywu. */
.settings-shortcut{display:grid;place-items:center;width:42px;height:42px;padding:0;flex:none;border-radius:50%}
.settings-shortcut svg{width:18px;height:18px}
.settings-shortcut[aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);color:var(--accent)}
.settings-links{display:flex;gap:8px;flex-wrap:wrap}
.settings-links button{white-space:nowrap}
.cards.settings-layout{grid-template-columns:minmax(0,1fr);gap:16px}
.settings-top{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:16px;align-items:start}
.settings-side{display:grid;gap:16px}
.settings-top .tile{min-height:0}
.settings-layout [data-settings-section]{scroll-margin-block-start:calc(var(--header-height,0px) + 80px)}
.settings-layout [data-settings-section]:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(max-width:700px){.settings-top{grid-template-columns:minmax(0,1fr)}.settings-links{gap:6px}}
@media(max-width:600px){
  .aura[data-nav=top][data-stuck] .top>.top-right{display:flex;order:3;margin-inline-start:6px}
  .aura[data-nav=top][data-stuck] .top-right>:not(.settings-shortcut){display:none}
  .aura[data-nav=top][data-stuck] .nav{flex:1;min-width:0;margin-top:0}
  .aura[data-nav=top][data-stuck] .settings-shortcut{width:38px;height:38px}
}

:host{display:block;font:400 14px/1.45 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;padding:0;text-align:inherit}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button:disabled{opacity:.45;cursor:default}
h1,h2,h3,p{margin:0}
svg{display:block}
button svg{flex:none}
[hidden]{display:none!important}

/* ---------- zakładka Osoby: telefon z aplikacją HA (bateria, adres) i opcjonalne czujniki zdrowia ---------- */
.cards.person-cards{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.person-card .card-body{gap:12px}
.person-head{display:flex;align-items:center;gap:14px;width:100%;text-align:left;min-width:0}
.person-head .entity-icon{width:58px;height:58px;border-radius:18px;font-size:22px}
.person-head .person-txt{display:flex;flex-direction:column;min-width:0;gap:2px}
.person-head .person-name{font-size:24px;font-weight:480;letter-spacing:-.03em;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-head small{color:var(--muted);font-size:12px}
.person-card[data-away=true] .person-ava{filter:grayscale(.6);opacity:.85}
.person-lines{display:grid;gap:7px;width:100%}
.person-line{display:flex;align-items:center;gap:11px;width:100%;min-height:50px;border-radius:15px;padding:8px 12px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);text-align:left;min-width:0}
.person-line:active{box-shadow:var(--sunken-sm)}
.person-line>svg,.person-line>ha-icon{width:18px;height:18px;--mdc-icon-size:18px;color:var(--symbol);flex:none}
.person-line[data-warn=true]>svg{color:var(--bad)}
.person-line .pl-txt{display:flex;flex-direction:column;min-width:0;flex:1}
.person-line b{font-weight:550;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-line small{color:var(--muted);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-line .pl-val{font-weight:550;font-variant-numeric:tabular-nums;white-space:nowrap}
.person-bar{display:block;width:100%;height:5px;border-radius:9px;background:var(--concave);box-shadow:var(--sunken-sm);overflow:hidden;margin-top:5px}
.person-bar i{display:block;height:100%;border-radius:inherit;background:var(--good)}
.person-bar[data-level=mid] i{background:var(--warn)}.person-bar[data-level=low] i{background:var(--bad)}
.person-health{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:7px;width:100%}
.person-health .person-line{min-height:46px}
.state-chip.away{opacity:.72}.state-chip.away svg{color:var(--warn)}

/* ---------- materiał: jedna paleta, jedno światło ---------- */
.aura{
  --base:#e8ebef;--high:#f6f8fa;--low:#e2e6eb;--edge:#ffffffb2;--glint:#ffffffba;--lift:#ffffffd9;--drop:#21314935;--inset:#26384e24;--tint:#f5cdb7;
  --ink:#20252a;--muted:#59636b;--symbol:#8e989b;--accent:#9d4935;--hot:#e68768;--wash:#fbe6dc;--aqua:#4f8a78;--good:#2f7f55;--warn:#a2670f;--bad:#b33c35;
  --convex:linear-gradient(145deg,var(--high),var(--low));--concave:linear-gradient(145deg,var(--low),var(--high));
  --raised:-7px -7px 15px var(--lift),8px 10px 18px var(--drop),inset 0 1px 0 var(--edge);
  --raised-sm:-4px -4px 9px var(--lift),5px 6px 12px var(--drop),inset 0 1px 0 var(--edge);
  --raised-xs:-2px -2px 5px var(--lift),3px 3px 6px var(--drop);
  --sunken:inset 6px 7px 14px var(--inset),inset -5px -5px 12px var(--lift);
  --sunken-sm:inset 3px 4px 8px var(--inset),inset -3px -3px 7px var(--lift);
  color-scheme:light;zoom:var(--aura-zoom,1);min-height:calc(100vh / var(--aura-zoom,1));background:var(--base);color:var(--ink);padding:0 max(20px,calc((100% - 1192px)/2)) 48px;transition:background .4s,color .4s}
.aura[data-theme=dark]{color-scheme:dark;
  --base:#15181e;--high:#242932;--low:#191d24;--edge:#ffffff13;--glint:#ffffff1c;--lift:#ffffff0c;--drop:#0009;--inset:#0008;--tint:#7d4638;
  --ink:#eef0f2;--muted:#a8b1b5;--symbol:#7b878d;--accent:#f6ab8e;--hot:#f29a7c;--wash:#412e2c;--aqua:#a1c6b8;--good:#6fcf9b;--warn:#e9b45a;--bad:#ff9a90}
.tile,.entity,.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.activity button,.arrow,.label svg,.entity-icon{background:var(--convex);border:1px solid var(--edge)}
.tile{box-shadow:var(--raised)}
.entity,.activity button{box-shadow:var(--raised-sm)}
.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.arrow,.label svg,.entity-icon{box-shadow:var(--raised-xs)}
.quiet:active,.theme:active,.preset:active,.round:active,.mini:active,.toggle:active,.arrow:active,.activity button:active{box-shadow:var(--sunken-sm)}
.preset[aria-pressed=true],.toggle[aria-pressed=true]{background:var(--concave);border-color:transparent;color:var(--accent);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.search,.filter{border:1px solid transparent;background:var(--concave);box-shadow:var(--sunken-sm);border-radius:14px;min-height:44px;padding:0 14px}

/* ---------- góra ---------- */
.top{min-height:75px;display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:12px}
/* górne menu przyklejone pod nagłówkiem HA; po przewinięciu robi się niższe, z przezroczystym tłem i cieniem */
.top-sentinel{height:1px;margin-bottom:-1px}
.aura[data-nav=top] .top{position:sticky;top:var(--aura-top,var(--header-height,0px));z-index:25;transition:min-height .25s,padding .25s,background .25s,box-shadow .25s}
.aura[data-nav=top][data-stuck] .top{min-height:54px;margin-left:-14px;margin-right:-14px;padding:6px 14px;border-radius:0 0 24px 24px;background:color-mix(in srgb,var(--base) 86%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 10px 24px -18px rgba(0,0,0,.45),0 1px 0 var(--edge)}
.aura[data-nav=top][data-stuck] .nav button{min-height:34px;padding:6px 15px}
@media(max-width:600px){.aura[data-nav=top][data-stuck] .top > :not(.nav){display:none}.aura[data-nav=top][data-stuck] .top{min-height:0;padding:6px 10px}}
.brand{display:flex;align-items:center;gap:10px;white-space:nowrap;font-weight:600;letter-spacing:-.025em;font-size:18px}
.brand-mark{width:27px;height:27px;border:1px solid var(--symbol);border-radius:50%;position:relative;transform:rotate(-33deg)}
.brand-mark::before{content:'';position:absolute;inset:6px -3px;border:1px solid var(--symbol);border-radius:50%;transform:rotate(-12deg)}
.brand-mark::after{content:'';position:absolute;left:19px;top:5px;width:8px;height:8px;border-radius:50%;background:var(--hot);border:2px solid var(--base)}
.nav{display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--low);box-shadow:var(--sunken-sm)}.nav-ico{display:none}.nav-more{display:none}.aura:not([data-nav=bottom]) .nav .nav-more{display:none}.aura[data-nav=bottom]{padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))}.aura[data-nav=bottom] .nav{position:fixed;z-index:30;left:max(10px,calc(50% - 290px));right:max(10px,calc(50% - 290px));bottom:calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;padding:6px;border-radius:26px;background:color-mix(in srgb,var(--base) 90%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:var(--raised),0 0 0 1px var(--edge);overflow:visible;-webkit-mask-image:none;mask-image:none;transition:border-radius .25s}.aura[data-nav=bottom] .nav button{display:grid;justify-items:center;align-content:center;gap:3px;min-width:0;min-height:54px;padding:7px 2px 6px;border-radius:19px;font-size:10px;line-height:1.1;white-space:nowrap}.aura[data-nav=bottom] .nav-txt{max-width:100%;overflow:hidden;text-overflow:ellipsis}.aura[data-nav=bottom] .nav-ico{display:block;line-height:0}.aura[data-nav=bottom] .nav-ico svg{width:21px;height:21px}.aura[data-nav=bottom] .nav [data-slot=more]{display:none}.aura[data-nav=bottom] .nav-more{display:grid}.aura[data-nav=bottom] .nav.open{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:4px;border-radius:28px;padding:10px 6px 6px;max-height:calc((100vh - var(--header-height,0px)) / var(--aura-zoom,1) - 28px - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}.aura[data-nav=bottom] .nav.open [data-slot=more]:not([hidden]){display:grid}.aura[data-nav=bottom] .nav [aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent;color:var(--accent)}.aura[data-nav=bottom] .top{flex-wrap:nowrap;min-height:58px}.nav-scrim{position:fixed;inset:0;z-index:29;background:color-mix(in srgb,#10141a 22%,transparent);-webkit-tap-highlight-color:transparent;animation:rise .2s ease both}.nav-scrim[hidden]{display:none}
.nav button{padding:8px 17px;border-radius:999px;color:var(--muted);min-height:38px;border:1px solid transparent;transition:color .2s,background .2s,box-shadow .2s}
.nav button:hover{color:var(--ink)}
.nav [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.top-right{display:flex;align-items:center;gap:12px}
.connection{color:var(--muted);white-space:nowrap;font-size:12px}
.led{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--hot);margin-right:6px}
.connection[data-offline] .led{background:var(--symbol)}
.theme{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:var(--muted)}
.theme svg{width:17px;height:17px}
.quiet{border-radius:999px;padding:7px 13px;min-height:34px;font-size:12px;color:var(--ink);white-space:nowrap}
.quiet:hover,.theme:hover{color:var(--accent)}
.reset{color:var(--muted);padding:8px 12px;border-radius:999px}
.reset:hover{color:var(--ink)}

/* ---------- scena ---------- */
.stage{--signal:#a43e2c;--signal-glow:#f9bb952d;--orb-hue:30;--orb-tempo:6s;position:relative;isolation:isolate;display:grid;grid-template-columns:.87fr 1.13fr;min-height:379px;border-radius:33px;overflow:hidden;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift)}
.aura[data-theme=dark] .stage{--signal:#ffd0b8;--signal-glow:#f9bb9526}
.stage[data-kind=laundry]{--signal:#227a63;--signal-glow:#7acdb73d}
.stage[data-kind=energy]{--signal:#925915;--signal-glow:#e7aa5343}
.stage[data-kind=alert]{--signal:#b33c35;--signal-glow:#ee6a6040}
.aura[data-theme=dark] .stage[data-kind=laundry]{--signal:#b7efdc}
.aura[data-theme=dark] .stage[data-kind=energy]{--signal:#fadcaa}
.aura[data-theme=dark] .stage[data-kind=alert]{--signal:#ffb1a9}
.stage::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 75% 53%,var(--signal-glow),transparent 54%)}
.stage-copy{position:relative;z-index:2;padding:34px 0 68px 41px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-width:0}
.stage-copy.is-event{animation:rise .45s ease both}
.date{font-size:11px;color:var(--muted);letter-spacing:.12em;text-transform:uppercase;display:flex;align-items:center;gap:9px}
.date::before{content:'';width:21px;height:1px;background:var(--signal);box-shadow:0 0 12px var(--signal)}
.clock{font-size:clamp(65px,9.3vw,109px);font-weight:300;letter-spacing:-.09em;line-height:1.04;font-variant-numeric:tabular-nums;margin:5px 0 4px}
.stage-copy.is-event .clock{display:none}
.headline{font-size:clamp(27px,4vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.1;max-width:17ch;overflow-wrap:anywhere}
.stage-copy:not(.is-event) .headline{font-size:clamp(23px,3vw,33px);letter-spacing:-.04em}
.stage-copy.is-event .headline{margin-top:12px}
#summary{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px;color:var(--muted);min-height:1.45em}
.state-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:5px 9px;font-size:11px;color:var(--ink)}
.state-chip svg{width:13px;height:13px;color:var(--signal)}
button.state-chip{cursor:pointer;font:inherit;font-size:11px;min-height:28px}
.stage-foot{position:absolute;inset:auto 20px 0 41px;min-height:45px;display:flex;align-items:center;gap:10px;z-index:3;color:var(--muted);font-size:12px;border-top:1px solid color-mix(in srgb,var(--muted) 19%,transparent);pointer-events:none}
.stage-foot button{pointer-events:auto;margin-left:auto;min-height:31px;padding:5px 11px}
.weather{display:flex;align-items:center;gap:8px}
.weather svg{width:16px;height:16px;color:var(--signal)}
.weather:empty{display:none}
.orb-zone{position:relative;display:grid;place-items:center;min-height:377px;margin-right:10px;isolation:isolate}
.orbit{position:absolute;width:min(93%,424px);aspect-ratio:1;pointer-events:none;overflow:visible;color:var(--muted);opacity:.59;transform:rotate(-14deg);transition:transform .8s cubic-bezier(.2,.75,.2,1),opacity .55s}
.stage[data-awake=true] .orbit{transform:rotate(19deg) scale(1.07);opacity:.28}
.orbit .track{stroke-dasharray:3 5;opacity:.62}
.orbit .trace{stroke:var(--signal);stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s .15s}
.stage[data-awake=true] .trace{stroke-dashoffset:0}
.orbit .point{fill:var(--hot);stroke:none;transform-origin:180px 180px;animation:orbit 28s linear infinite;filter:drop-shadow(0 0 4px var(--hot))}
.orbit .point.secondary{animation-direction:reverse;animation-duration:45s}
.ring-calibration{transform-origin:180px 180px;animation:orbit 88s linear infinite}
.room-signal{fill:var(--muted);stroke:none;opacity:.55;transition:fill .5s,opacity .5s}
.room-signal.active{fill:var(--hot);opacity:1;filter:drop-shadow(0 0 3px var(--hot))}
.orbit-halo{position:absolute;width:min(93%,424px);aspect-ratio:1;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(ellipse,hsl(var(--orb-hue) 78% 63% / .3) 0,transparent 64%);animation:halo var(--orb-tempo) ease-in-out infinite;transition:background 1.2s}
.orb-contact{position:absolute;left:50%;top:74%;width:clamp(66px,12vw,145px);height:21px;transform:translateX(-50%);background:radial-gradient(closest-side,var(--drop),transparent);filter:blur(4px);animation:contact var(--orb-tempo) ease-in-out infinite;pointer-events:none;transition:opacity .4s}
.stage[data-awake=true] .orb-contact{opacity:0;animation:none}
.orb{--orb-x:0;--orb-y:0;--orb-size:1;position:relative;z-index:2;width:clamp(115px,18vw,207px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(ellipse at 32% 21%,#fffffff5,transparent 30%),radial-gradient(ellipse at 71% 78%,hsl(var(--orb-hue) 80% 72% / .5),transparent 40%),radial-gradient(circle at 35% 28%,hsl(var(--orb-hue) 47% 96%),hsl(var(--orb-hue) 23% 85%) 46%,hsl(var(--orb-hue) 22% 63%) 90%);
  box-shadow:inset -13px -16px 30px #4b566348,inset 8px 11px 20px #fff9,inset 0 0 0 1px #fff8,0 23px 34px -22px var(--drop);
  transform:translate(var(--orb-x),var(--orb-y)) scale(var(--orb-size));transition:transform .9s cubic-bezier(.19,1,.22,1),filter .5s,background 1.2s;animation:float var(--orb-tempo) ease-in-out infinite}
.aura[data-theme=dark] .orb{background:radial-gradient(ellipse at 34% 23%,#f7f8ffe8,transparent 28%),radial-gradient(ellipse at 73% 78%,hsl(var(--orb-hue) 75% 70% / .5),transparent 41%),radial-gradient(circle at 35% 29%,hsl(var(--orb-hue) 29% 83%),hsl(var(--orb-hue) 18% 49%) 54%,hsl(var(--orb-hue) 19% 28%) 88%);box-shadow:inset -13px -15px 30px #070c17a8,inset 9px 10px 15px #fff4,0 28px 38px -21px #000}
.orb::before,.orb::after{content:'';position:absolute;border-radius:50%;pointer-events:none;border:1px solid transparent}
.orb::before{inset:6% 10% 16% 6%;border-top-color:#fff9;border-left-color:#fff4;transform:rotate(-14deg)}
.orb::after{inset:8% 4% 2% 20%;border-bottom-color:#ffead777;border-right-color:#e8e5d850;transform:rotate(15deg)}
.orb:hover{--orb-size:1.05;filter:brightness(1.06)}
.stage[data-mood=alert] .orb{outline:1px solid var(--bad);outline-offset:12px}
.stage[data-mood=night] .orb{filter:brightness(.82) saturate(.7)}
.stage[data-awake=true] .orb{--orb-x:-83%;--orb-y:38%;--orb-size:.24;animation:glow 2s ease-in-out infinite;outline:1px solid var(--signal);outline-offset:12px}
.orb-caption{position:absolute;bottom:55px;left:0;right:0;text-align:center;color:var(--muted);font-size:11px;letter-spacing:.06em;pointer-events:none;transition:opacity .3s}
.stage[data-mood=alert] .orb-caption{color:var(--bad);font-weight:600}
.stage[data-awake=true] .orb-caption{opacity:0}
.scene{position:absolute;inset:7% 8% 12%;display:grid;place-items:center;color:var(--signal);z-index:1;pointer-events:none}
.scene svg{grid-area:1/1;width:min(100%,340px);height:auto;visibility:hidden;opacity:0;transform:scale(.78) translateX(12px);overflow:visible}
.scene :is(path,circle,rect,line,polyline){vector-effect:non-scaling-stroke}
.stage[data-kind=bell] .scene-bell,.stage[data-kind=laundry] .scene-laundry,.stage[data-kind=energy] .scene-energy,.stage[data-kind=alert] .scene-alert,.stage[data-kind=status] .scene-status{visibility:visible;animation:reveal .55s .14s cubic-bezier(.2,.7,.3,1) both}
.scene .beam{stroke-dasharray:1;stroke-dashoffset:1}
.stage[data-awake=true] .scene .beam{animation:ink .9s .32s ease-out both}
.stage[data-kind=bell] .bell-wave{transform-origin:170px 108px;animation:wave 2.4s .35s ease-out infinite}
.stage[data-kind=alert] .bell-wave{transform-origin:170px 108px;animation:wave 1.65s ease-out infinite}
.stage[data-kind=laundry] .drum{transform-origin:170px 110px;animation:orbit 6s .2s linear infinite}
.stage[data-kind=energy] .current{stroke-dasharray:5 7;animation:current 1.25s linear infinite}
.stage[data-kind=status] .status-dot{animation:glow 2.1s ease-in-out infinite}
.close-x{display:none;position:absolute;top:8px;right:8px;z-index:5;width:44px;height:44px;place-items:center;font-size:20px;line-height:1;color:var(--ink)}
.close-x::before{content:'';position:absolute;inset:6px;border-radius:50%;z-index:-1;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.close-x:active::before{box-shadow:var(--sunken-sm)}
.signal-progress{position:absolute;inset:auto 0 0;height:2px;background:var(--signal);z-index:4;transform-origin:left;opacity:.7;pointer-events:none}
.signal-progress.run{animation:shrink 12s linear both}

/* ---------- sceny HA ---------- */
.presets{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.preset{display:inline-flex;align-items:center;gap:9px;padding:11px 17px 11px 13px;border-radius:17px;font-weight:500;color:var(--ink);transition:box-shadow .25s,background .25s,color .25s}
.preset svg{width:18px;height:18px;color:var(--muted);transition:color .25s}
.preset[aria-pressed=true] svg{color:var(--accent)}

/* ---------- kafle ---------- */
.section{margin-top:26px}
#security{position:relative}
.sec-tools{position:absolute;top:13px;right:0;z-index:2}
#security .page-title{padding-right:130px}
.sec-edit{margin-bottom:16px}
.energy-key{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:start;padding:10px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}
.energy-key:first-child{border-top:0}
.energy-key > svg{width:20px;height:20px;margin-top:2px;color:var(--symbol)}
.energy-key b{display:block;font-weight:500;font-size:14px;margin-bottom:4px}
.energy-key > div > small{color:var(--muted)}
.cost-sensors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0 12px}
.energy-cost-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;align-items:end;margin:12px 0}
.energy-cost-form label{display:grid;gap:5px;min-width:0}
.energy-cost-form input{width:100%;box-sizing:border-box}
#energy-cost-settings{margin:14px 0}
#energy-cost-results .device-rows b{overflow-wrap:anywhere}
.energy-pick{display:flex;align-items:center;gap:8px;font-size:13px;padding:3px 0}
.energy-pick > span{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
.energy-pick small{display:block;color:var(--muted)}
.energy-pick .round{width:32px;height:32px;font-size:14px}
.energy-pick .round[aria-pressed=true]{color:var(--accent)}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
.section-head h2{font-weight:500;font-size:29px;letter-spacing:-.055em}
.overview,.rooms{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px;padding:3px 0 10px}
.tile{--tilt-x:0deg;--tilt-y:0deg;position:relative;isolation:isolate;overflow:hidden;text-align:left;min-width:0;border-radius:24px;padding:17px 19px 19px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:10px;color:var(--ink);transition:transform .24s ease,box-shadow .24s ease,background .3s}
.overview .tile{min-height:206px}
.card[data-card]{cursor:pointer}
.tile::after{content:'';position:absolute;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(ellipse at var(--light-x,20%) var(--light-y,8%),var(--glint),transparent 56%);opacity:0;transition:opacity .27s}
@media(hover:hover) and (pointer:fine){.tile:hover{transform:perspective(780px) translateY(-2px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))}.tile:hover::after{opacity:1}}
button.tile:active,.tile:has(> .room-hit:active){transform:scale(.982)}
.label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:550;letter-spacing:.015em;position:relative;z-index:1;pointer-events:none;max-width:calc(100% - 34px)}
.label svg{width:29px;height:29px;padding:6px;border-radius:50%;color:var(--muted);transition:color .3s,box-shadow .3s}
.tile.active .label svg{color:var(--accent)}
.arrow{position:absolute;top:13px;right:13px;z-index:2;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;color:var(--symbol);transition:transform .25s,color .25s}
.arrow svg{width:13px;height:13px}
.aura[data-anim-off] .tile:hover{transform:none}.aura[data-anim-off] .tile:hover .tile-art{transform:none}.aura[data-anim-off] .tile:hover .drawing{animation:none}
.tile:hover .arrow{transform:rotate(-25deg);color:var(--accent)}
.value{display:block;font-weight:450;font-size:clamp(24px,2.9vw,36px);letter-spacing:-.065em;line-height:1.05;font-variant-numeric:tabular-nums}
.tile small{display:block;color:var(--muted);font-size:11px;margin-top:5px}
.tile-art{position:absolute;right:0;bottom:0;width:134px;height:94px;color:var(--symbol);opacity:.48;z-index:-1;mask-image:linear-gradient(120deg,transparent 3%,#000 53%);transition:transform .45s,opacity .25s;pointer-events:none}
.tile:hover .tile-art{transform:translate(-3px,-3px) scale(1.06);opacity:.75}
.tile:hover .drawing{stroke-dasharray:1;animation:ink .7s ease both}
.tile.active .tile-art{color:var(--hot);opacity:.8}
.tile[data-card="bins"] .tile-art{width:112px;opacity:.38}
.tile[data-card="bins"].active .tile-art{opacity:.55}
.active-mark{fill:transparent;stroke:currentColor}.tile.active .active-mark{fill:var(--hot);stroke:none}
.card-body{position:relative;z-index:1;width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:9px;flex:1;justify-content:flex-end}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tag{font-size:11px;padding:3px 9px;border-radius:999px;background:var(--wash);color:var(--accent)}
.mini{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 13px;border-radius:13px;font-size:12px;font-weight:500;color:var(--ink)}
.mini svg{width:14px;height:14px}
.climate-row{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%}
.dial{position:relative;width:118px;height:100px;flex:none}
.cost-reset{margin-top:12px;padding-top:10px;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}.cost-since{color:var(--accent)!important}
.cost-stat{display:grid;gap:6px;margin:6px 0}.cost-stat > span{font-size:13px;color:var(--muted)}.cost-stat .preset{padding:6px 10px;font-size:12px;min-height:34px}
.hvac-modes{margin-top:10px;gap:6px}.hvac-modes .preset{padding:6px 10px;font-size:12px;min-height:34px}.hvac-modes .preset:disabled[aria-pressed=true]{opacity:1}
.dial svg{width:100%;height:100%;overflow:visible}
.dial .trk{stroke:color-mix(in srgb,var(--muted) 24%,transparent)}
.dial .val{transition:stroke-dashoffset .6s cubic-bezier(.3,1.2,.5,1)}
.dial .knob{fill:var(--high);stroke:var(--hot);stroke-width:2;transform-box:view-box;transform-origin:59px 59px;transition:transform .5s cubic-bezier(.3,1.3,.5,1);filter:drop-shadow(0 2px 3px var(--drop))}
.dial .mid{position:absolute;inset:31px 0 auto;text-align:center;line-height:1.15}
.dial .mid b{display:block;font-size:26px;font-weight:420;letter-spacing:-.06em;font-variant-numeric:tabular-nums}
.dial .mid span{font-size:10.5px;color:var(--muted)}
.round{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;font-size:18px;line-height:1;color:var(--ink);flex:none}
.spark{width:100%;height:56px;overflow:visible}
.price-chart{padding:20px 22px 18px;display:block}.price-chart>*{width:100%;box-sizing:border-box}
.price-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.price-top .label{margin:0}
.price-days{display:flex;gap:4px}
.price-days .preset{padding:5px 12px;min-height:30px;font-size:13px}
.price-day-name{color:var(--muted);font-size:13px}
.price-now-label{margin-top:14px;font-size:13px;color:var(--muted)}
.price-now{font-size:clamp(30px,3.6vw,40px);font-weight:450;letter-spacing:-.04em;color:var(--hot);line-height:1.1}
.price-plot{position:relative;height:190px;margin-top:26px}
.price-cols{position:absolute;inset:0;display:flex}
.price-col{position:relative;flex:1;height:100%}
.price-bar{position:absolute;left:14%;right:14%;border-radius:7px;min-height:3px}
.price-bar.cheap{background:#8aab9b}.price-bar.normal{background:#d1ad8a}.price-bar.dear{background:#c98a84}
.price-col:hover .price-bar{filter:brightness(1.06)}
.price-base{position:absolute;left:0;right:0;border-top:1.5px solid var(--edge,rgba(128,128,128,.35))}
.price-now-line{position:absolute;top:-8px;bottom:0;border-left:2px dashed var(--ink);opacity:.75}
.price-now-tag{position:absolute;top:-30px;transform:translateX(-50%);font-size:15px;color:var(--ink);white-space:nowrap}
.price-axis{position:relative;height:20px;margin-top:10px;font-size:13px;color:var(--muted)}
.price-axis span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.price-axis span:first-child{transform:none}.price-axis span:last-child{transform:translateX(-100%)}
.price-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin-top:14px;font-size:12px;color:var(--muted)}
.price-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:0}
.price-minmax{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid var(--edge,rgba(128,128,128,.25))}
.price-minmax small{display:block;color:var(--muted);font-size:12px}.price-minmax b{display:block;font-size:22px;font-weight:600;margin-top:6px}.price-minmax span{color:var(--muted);font-size:12px}
.price-note{margin-top:10px;font-size:12px;color:var(--muted)}
@media (max-width:600px){.price-plot{height:150px}.price-axis{font-size:11px}.price-now-tag{font-size:13px}}
.spark .line{fill:none;stroke:var(--hot);stroke-width:1.6;vector-effect:non-scaling-stroke}
.price{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:500}
.price i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}

/* ---------- pokoje ---------- */
.room{min-height:116px;padding:15px 16px}
.room > span:not(.arrow){position:relative;z-index:1;pointer-events:none}
.room .value{font-size:15px;letter-spacing:-.025em;font-weight:500}
.room .room-target{font-size:12px;font-weight:400;letter-spacing:0;color:var(--muted)}
@media(max-width:480px){.room .room-target{display:block;margin-top:2px}.room .room-target .sep{display:none}}
.room .tile-art{width:115px;height:85px;mask-image:linear-gradient(115deg,transparent 3%,#000 48%)}
.room .architect{opacity:.45}
.room-glow{fill:currentColor;stroke:none;opacity:0}
.room.active{background:radial-gradient(ellipse at 97% 100%,color-mix(in srgb,var(--tint) 55%,transparent),transparent 65%),var(--concave);border-color:transparent;box-shadow:var(--sunken),inset 0 0 0 1px color-mix(in srgb,var(--hot) 26%,transparent)}
.room.active .label svg{color:var(--accent)}
.room.active .room-glow{opacity:.85;animation:room-glow 5.5s ease-in-out infinite}
.room.active .value{color:var(--accent)}
.room-hit{position:absolute;inset:0;border-radius:inherit;z-index:0}
.room .label{max-width:calc(100% - 54px)}
.bulb{position:absolute;top:9px;right:9px;z-index:2;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--muted);background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);transition:color .25s,box-shadow .25s,background .25s}
.bulb svg{width:19px;height:19px}
.bulb:hover{color:var(--accent)}
.bulb:active{box-shadow:var(--sunken-sm)}
.bulb[aria-pressed=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 16px -2px color-mix(in srgb,var(--hot) 55%,transparent)}
.tile small.warn{color:var(--warn);font-weight:500}
.room-hit:focus-visible{outline-offset:-4px}
.ignite::before{content:'';position:absolute;left:var(--cx,50%);top:var(--cy,50%);width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--hot);opacity:.42;animation:ignite .8s ease-out forwards;pointer-events:none;z-index:-1}

/* ---------- podstrony ---------- */
.activity{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.activity button{display:flex;align-items:center;gap:9px;padding:9px 13px;border-radius:15px;min-height:46px}
.entry{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.activity time{color:var(--muted);font-size:11px;white-space:nowrap}
.inner{animation:rise .3s ease both}
.page-title{font-size:clamp(31px,5vw,51px);font-weight:400;letter-spacing:-.075em;line-height:1.05;margin:12px 0 10px}
.intro{color:var(--muted);margin-bottom:17px}
.room-banner{position:relative;isolation:isolate;overflow:hidden;border-radius:26px;background:var(--concave);box-shadow:var(--sunken);min-height:136px;padding:20px 200px 20px 24px;margin:12px 0 16px}
.room-banner .page-title{margin:6px 0 8px}
.room-banner p{color:var(--muted);font-size:13px}
.room-banner .tile-art{width:184px;height:136px;right:12px;opacity:.7;color:var(--aqua);mask-image:none}
.room-banner .drawing{stroke-dasharray:1;animation:ink .85s ease both}
.room-banner .room-glow,.room-banner .active-mark{display:none}
.filters{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0}
.search{flex:1 0 220px;max-width:100%}
.result-count{color:var(--muted);font-size:12px;margin:0 0 12px}
.entity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.cams{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:15px}.tile.cam{padding:0;aspect-ratio:16/9;min-height:0;justify-content:flex-end;cursor:pointer;font:inherit}.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}.cam-off{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;color:var(--muted);font-size:13px}.cam-off svg{width:26px;height:26px;opacity:.6}.cam-label{position:relative;z-index:1;width:100%;display:flex;align-items:center;gap:8px;padding:28px 16px 13px;color:#fff;font-weight:600;font-size:14px;background:linear-gradient(transparent,#000a)}.cam-label svg{width:16px;height:16px;flex:none}.cam-label small{margin-left:auto;font-weight:500;font-size:12px;color:#fff;opacity:.9}.cam[data-alert=true] .cam-label small{color:#ffb39b;opacity:1}.cam:not(:has(img)) .cam-label,.cam:not(:has(img)) .cam-label small{color:var(--ink);background:none}
.entity{min-height:72px;border-radius:18px;display:flex;align-items:center;min-width:0;overflow:hidden;transition:background .3s,box-shadow .3s}
.entity[data-on=true]{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.entity-main{display:flex;align-items:center;gap:11px;text-align:left;padding:9px 11px;flex:1;min-width:0;min-height:70px}
.entity-main:focus-visible,.toggle:focus-visible{outline-offset:-3px}
.entity-icon{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;color:var(--muted)}
.entity-icon svg{width:17px;height:17px}
.entity[data-on=true] .entity-icon{color:var(--accent)}
.entity-text{min-width:0;flex:1}
.entity-name,.entity-state{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.entity-name{font-weight:550;font-size:13px}
.entity-state{color:var(--muted);font-size:12px;margin-top:3px}
.toggle{display:grid;place-items:center;width:41px;height:41px;margin-right:12px;flex:none;border-radius:50%;color:var(--muted)}
.toggle svg{width:17px;height:17px}
.more{margin-top:16px}
.empty{border:1px dashed color-mix(in srgb,var(--muted) 35%,transparent);border-radius:16px;padding:20px;color:var(--muted)}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:20;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised);border-radius:14px;padding:11px 16px;width:max-content;max-width:90vw;animation:rise .3s ease both}
.demo-dialog{max-width:min(440px,calc(100vw - 30px));border:1px solid var(--edge);border-radius:22px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:20px}
.demo-dialog::backdrop{background:#16192470}
.flow-wrap{margin:0 0 14px;padding:10px 8px 4px;border-radius:24px;background:var(--concave);box-shadow:var(--sunken-sm)}
.flow-svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto;overflow:visible}
.flow-svg .ln{stroke:currentColor;stroke-opacity:.18;stroke-width:2.2;fill:none;stroke-linecap:round}
.flow-svg .ln.off{stroke-dasharray:2 6}
.flow-svg .nd{fill:var(--base);stroke:var(--edge);stroke-width:1.2}
.flow-svg .ic{fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
.flow-svg .lb{font-size:12.5px;font-weight:500;fill:currentColor;text-anchor:middle}
.flow-svg .sub{font-size:10.5px;font-weight:400;fill:var(--muted);text-anchor:middle}
.aura-dialog{border:1px solid var(--edge);border-radius:22px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:20px;width:min(470px,calc(100vw / var(--aura-zoom,1) - 30px));max-height:calc(100vh / var(--aura-zoom,1) - 40px);overflow:auto;box-sizing:border-box}
.aura-dialog::backdrop{background:#16192470}
.aura-dialog h2{margin:0 0 3px;font-size:19px;font-weight:500}
.aura-dialog .ed-sub{color:var(--muted);font-size:12px;margin:0 0 6px;word-break:break-all}
.aura-dialog .note-line{margin:16px 0 8px}
.ed-input{width:100%;box-sizing:border-box;padding:10px 14px;border-radius:14px;border:1px solid var(--edge);background:var(--concave);box-shadow:var(--sunken-sm);color:var(--ink);font:inherit;font-size:13.5px}
.ed-need{margin:8px 0;font-size:12.5px;line-height:1.45;color:var(--ink)}
.pick{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:46px;padding:10px 14px 10px 16px;border-radius:17px;border:1px solid var(--edge);background:var(--convex);box-shadow:var(--raised-xs);color:var(--ink);font-weight:500;text-align:left;transition:box-shadow .25s,background .25s}
.pick:active{box-shadow:var(--sunken-sm)}
.pick span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lock-btns{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.pick svg{width:16px;height:16px;flex:none;color:var(--accent)}
.pick.need{outline:2px solid var(--accent);outline-offset:1px}
.pick-dialog{border:1px solid var(--edge);border-radius:26px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:0;width:min(370px,calc(100vw / var(--aura-zoom,1) - 30px));max-height:calc(100vh / var(--aura-zoom,1) - 40px);overflow:hidden;box-sizing:border-box}
.pick-dialog[open]{display:flex;flex-direction:column;animation:rise .25s ease both}
.pick-dialog::backdrop{background:#16192470}
.pick-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 18px 12px 22px}
.pick-head h2{font-size:19px;font-weight:500;letter-spacing:-.02em;margin:0}
.pick-head .round{width:40px;height:40px}
.pick-list{display:grid;gap:9px;padding:4px 18px 20px;overflow-y:auto;overscroll-behavior:contain}
.pick-note{margin:-8px 22px 18px!important}
.pick-opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:11px 16px;border-radius:17px;border:1px solid var(--edge);background:var(--convex);box-shadow:var(--raised-xs);color:var(--ink);font-weight:500;text-align:left;overflow-wrap:anywhere;transition:box-shadow .2s,background .2s,color .2s}
.pick-opt:active{box-shadow:var(--sunken-sm)}
.pick-opt svg{width:18px;height:18px;flex:none;visibility:hidden}
.pick-opt[aria-pressed=true]{background:var(--concave);border-color:transparent;color:var(--accent);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.pick-opt[aria-pressed=true] svg{visibility:visible}
.media-chip{min-height:28px;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.media-chip-state{display:grid;place-items:center;margin-left:1px}
.media-chip-state svg{width:11px;height:11px}
.media-chip[data-playing=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 0 1px color-mix(in srgb,var(--hot) 45%,transparent)}
.media-chip[data-playing=true] svg{color:var(--accent)}
.media-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.media-card{display:grid;gap:10px;min-width:0;padding:14px 14px 12px;border-radius:22px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm)}
.media-card[data-playing=true]{background:linear-gradient(90deg,var(--wash),transparent 70%),var(--convex)}
.media-card[data-playing=true] .entity-icon{color:var(--accent)}
.media-head{display:flex;align-items:flex-start;gap:10px;min-width:0}
.media-text{flex:1;min-width:0;display:grid;justify-items:start}
.media-text .entity-state{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.media-kind{margin-top:4px;padding:3px 9px;border-radius:999px;font-size:11px;color:var(--muted);background:var(--concave);box-shadow:var(--sunken-sm)}
.media-kind b{font-weight:500;color:var(--ink)}
.media-pin{flex:none}
.media-pin[aria-pressed=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm)}
.media-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.media-ctl .round{width:38px;height:38px}
.media-ctl .round svg{width:16px;height:16px}
.media-gap{flex:1}
.media-vol{min-width:38px;text-align:center;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.media-hidden{display:grid;gap:8px}
.media-hidden-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm);color:var(--muted);font-size:13px}
.media-hidden-row svg{width:16px;height:16px;flex:none}
.media-hidden-row span{flex:1;min-width:0}
.media-hidden-row b{color:var(--ink);font-weight:500}
.ring-strip{position:relative;z-index:1;align-self:flex-end;display:flex;max-width:100%;border-radius:999px;background:var(--concave);box-shadow:var(--sunken-sm)}
.ring-strip button{flex:0 1 auto;width:44px;min-width:0;height:44px;border-radius:999px;display:grid;place-items:center;color:var(--muted)}
.room.has-ring .tile-art{bottom:62px;opacity:.28}
.ring-strip svg{width:18px;height:18px}
.ring-strip button[data-on=true]{color:var(--accent)}
[data-ring]{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
[data-ring].holding{animation:ring-hold .42s ease-in both}
@keyframes ring-hold{to{transform:scale(.86);color:var(--accent);box-shadow:var(--sunken-sm),0 0 0 4px color-mix(in srgb,var(--hot) 45%,transparent)}}
.ring-dialog{position:fixed;inset:0;box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;overflow:hidden;background:transparent;color:var(--ink);overscroll-behavior:contain;touch-action:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
.ring-dialog::backdrop{background:transparent}
.ring-dialog[open]{background:color-mix(in srgb,var(--base) 84%,transparent);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);animation:ring-veil .18s ease both}
@keyframes ring-veil{from{background:transparent}}
.ring-hub{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;padding:0 8px;border-radius:50%;display:grid;justify-items:center;align-content:center;gap:2px;text-align:center;background:var(--concave);box-shadow:var(--sunken)}
.ring-hub small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;line-height:1.2;color:var(--muted)}
.ring-hub strong{font-size:13.5px;font-weight:500;line-height:1.15;color:var(--accent);font-variant-numeric:tabular-nums}
.ring-hub svg{width:15px;height:15px;color:var(--muted)}
.ring-item{position:absolute;width:86px;height:94px;margin:-47px 0 0 -43px;display:grid;justify-items:center;align-content:start;gap:5px;border-radius:18px;text-align:center;animation:ring-out .26s cubic-bezier(.2,.8,.3,1) both;animation-delay:calc(var(--i)*18ms)}
@keyframes ring-out{from{opacity:0;transform:translate(var(--fx),var(--fy)) scale(.4)}}
.ring-face{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);font-size:15px;font-weight:500;font-variant-numeric:tabular-nums}
.ring-face svg{width:22px;height:22px}
.ring-cap{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;max-width:100%;overflow:hidden;overflow-wrap:anywhere;font-size:12px;line-height:1.25;font-weight:500}
.ring-item:active .ring-face{box-shadow:var(--sunken-sm)}
.ring-item[aria-pressed=true] .ring-face{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 16px -2px color-mix(in srgb,var(--hot) 60%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.ring-item[aria-pressed=true] .ring-cap{color:var(--accent)}
.ed-input.need{outline:2px solid var(--accent);outline-offset:1px}
.ed-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.bat-list{display:grid;gap:8px;margin:12px 0}
.ev-cards{margin-bottom:22px}.ev-card>:is(.ev-hero,.ev-rows){align-self:stretch;width:100%}.ev-card .label small{color:var(--muted);font-weight:400;margin-left:2px}
.ev-hero{position:relative;margin-top:12px;border-radius:26px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(220px,.85fr) 1.15fr;align-items:end;overflow:hidden}
.ev-copy{padding:22px 0 22px 24px;display:flex;flex-direction:column;gap:8px;align-self:center;min-width:0}
.ev-copy .kicker{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.ev-big{display:flex;align-items:baseline;gap:12px}.ev-big b{font-size:clamp(42px,6vw,60px);font-weight:300;letter-spacing:-.06em;line-height:1}.ev-big span{color:var(--muted);font-size:16px}
.ev-soc{position:relative;height:6px;border-radius:6px;background:color-mix(in srgb,var(--muted) 16%,transparent);margin:4px 0;max-width:300px}
.ev-soc i{position:absolute;inset:0 auto 0 0;border-radius:6px;background:var(--hot);transition:width .6s}.ev-soc i.low{background:var(--bad)}
.ev-limit{position:absolute;top:-4px;bottom:-4px;width:2px;border-radius:2px;background:var(--ink);opacity:.45}
.ev-status{align-self:flex-start}.ev-status i{width:7px;height:7px;border-radius:50%;background:var(--symbol)}
.ev-status[data-s=charging] i{background:var(--hot);box-shadow:0 0 7px var(--hot);animation:ev-pulse 1.6s ease-in-out infinite}.ev-status[data-s=driving] i{background:var(--good)}
.ev-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:26px;margin-top:12px}
.ev-rows div{display:flex;justify-content:space-between;gap:12px;padding:9px 2px;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent);font-size:13px}
.ev-rows span{color:var(--muted)}.ev-rows b{font-weight:550;text-align:right}.ev-rows b.warn{color:var(--warn)}.ev-rows b.bad{color:var(--bad)}
@media(max-width:760px){.ev-hero{grid-template-columns:1fr}.ev-copy{padding:18px 18px 0}.ev-rows{grid-template-columns:1fr}}
.ev-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible}
.ev-scene .glow{fill:var(--hot);opacity:.08;filter:blur(30px)}.ev-scene[data-s=charging] .glow,.ev-scene[data-s=driving] .glow{opacity:.16}
.ev-scene .far{fill:none;stroke:currentColor;stroke-width:2;opacity:.35}
.ev-scene .ev-car{mix-blend-mode:multiply}
.aura[data-theme=dark] .ev-scene .ev-car:not(.own){filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(1.05);mix-blend-mode:screen}
.ev-scene .box{fill:color-mix(in srgb,var(--high) 62%,transparent);stroke:color-mix(in srgb,currentColor 80%,var(--ink));stroke-width:2}
.ev-scene .screen{fill:color-mix(in srgb,var(--symbol) 12%,transparent);stroke:currentColor;stroke-width:2}
.ev-scene :is(.cable,.streak,.bolt,.rim){fill:none;display:none;stroke-linecap:round;stroke-linejoin:round}
.ev-scene .cable{stroke:var(--symbol);stroke-width:3}.ev-scene[data-plug=true] .cable{display:inline}
.ev-scene[data-s=charging] .cable{stroke:var(--hot);stroke-dasharray:5 6;animation:ev-flow 1s linear infinite}
.ev-scene[data-s=charging] .screen{fill:color-mix(in srgb,var(--hot) 30%,transparent);stroke:var(--hot)}
.ev-scene[data-s=charging] .bolt{display:inline;stroke:var(--hot);stroke-width:3;filter:drop-shadow(0 0 4px var(--hot));animation:ev-pulse 1.6s ease-in-out infinite}
.ev-scene .charger{transition:opacity .4s}.ev-scene[data-s=driving] .charger{opacity:0}
.ev-scene .rim{stroke:var(--hot);stroke-width:3;stroke-dasharray:10 16;opacity:.7;transform-box:fill-box;transform-origin:center}
.ev-scene[data-s=driving] :is(.rim,.streak){display:inline}.ev-scene .streak{stroke:currentColor;stroke-width:2}
.ev-scene[data-s=driving] .rim{animation:ev-spin var(--cycle,.7s) linear infinite}
.ev-scene[data-s=driving] .streak{animation:ev-streak var(--cycle,.7s) ease-out infinite}
.ev-scene[data-s=driving] .ev-car{animation:ev-bob calc(var(--cycle,.7s) * 2) ease-in-out infinite}
.ev-scene[data-dir=rev] :is(.rim,.streak){animation-direction:reverse}
@keyframes ev-flow{from{stroke-dashoffset:22}to{stroke-dashoffset:0}}@keyframes ev-pulse{50%{opacity:.35}}@keyframes ev-spin{to{transform:rotate(-360deg)}}
@keyframes ev-streak{0%{opacity:0;transform:translateX(-6px)}40%{opacity:.7}100%{opacity:0;transform:translateX(16px)}}@keyframes ev-bob{50%{transform:translateY(-1.2px)}}
.aura:is([data-still],[data-anim-off]) .ev-scene *{animation:none!important}@media(prefers-reduced-motion:reduce){.ev-scene *{animation:none!important}}
.todo-list{display:grid;gap:6px;margin:10px 0}.todo-item{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:8px 12px;border-radius:14px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);text-align:left;font:inherit;color:var(--ink)}
.todo-item:active{box-shadow:var(--sunken-sm)}.todo-box{width:20px;height:20px;flex:none;border-radius:7px;border:1.5px solid var(--muted);display:grid;place-items:center}.todo-box svg{width:14px;height:14px}
.todo-done .todo-item{opacity:.55}.todo-done .todo-item span:last-child{text-decoration:line-through}.todo-done .todo-box{border-color:var(--accent);color:var(--accent)}
.todo-form{margin:12px 0 4px}.aura-dialog .modes+.todo-form{margin-top:10px}
.bat-line{display:flex;align-items:center;gap:10px}
.bat-line>svg{width:20px;height:20px;flex:none;color:var(--bad)}
.bat-line>span{flex:1;min-width:0;display:grid}
.bat-line small{color:var(--muted)}
.bat-line[data-muted=true]>svg,.bat-line[data-muted=true]>span{opacity:.55}
.bat-line[data-muted=true]>svg{color:var(--muted)}
.aura[data-edit] #room-body .entity,.aura[data-edit] #room-body .tile{outline:1.5px dashed color-mix(in srgb,var(--accent) 70%,transparent);outline-offset:3px}
.edit-tools{margin:0 0 16px}
.edit-tools .mini span,.aura-dialog .preset span{min-width:0;text-align:left}
.edit-tools .mini small,.aura-dialog .preset small{display:block;font-size:11px;font-weight:400;color:var(--muted);overflow-wrap:anywhere}
.edit-hint{font-size:12.5px;color:var(--muted);margin:0 0 10px}
.dev-tools{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:4px 0 12px;width:100%}
.dev-list{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;width:100%}
.dev-row{display:grid;gap:2px;text-align:left;width:100%;padding:9px 13px;border-radius:14px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);color:var(--ink);cursor:pointer}
.dev-row b{font-weight:500}
.dev-row small{color:var(--muted);font-size:11px;word-break:break-all}
.badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:500;background:var(--concave);color:var(--accent);vertical-align:1px}
.demo-dialog p{color:var(--muted);margin:8px 0 17px}

/* ---------- v7: widok pokoju i zakładki ---------- */
.room .note{display:block;color:var(--muted);font-size:11px;margin-top:5px;max-width:24ch}
.room-banner .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.room-banner .back{margin-bottom:6px}
.room-banner .room-edit{position:absolute;top:16px;right:16px;z-index:2}
.room-banner:has(.room-edit) .page-title{padding-right:8px}
.block{margin-top:22px}
.block-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.block-head h2{display:flex;align-items:center;gap:9px;font-weight:500;font-size:21px;letter-spacing:-.04em}
.block-head h2 svg{width:20px;height:20px;color:var(--accent)}
.block-head .count{color:var(--muted);font-size:12px;font-weight:400;letter-spacing:0}
.entity-extra{display:flex;align-items:center;gap:6px;margin-right:12px;flex:none}
.entity-extra .round{width:34px;height:34px;font-size:13px}
.entity-extra .round svg{width:14px;height:14px}
.entity.has-dim{flex-wrap:wrap}
.dim{flex:1 0 calc(100% - 28px);min-width:0;box-sizing:border-box;margin:0 14px 12px;accent-color:var(--hot);height:22px}
.entity[data-warn=true]{background:linear-gradient(90deg,color-mix(in srgb,var(--bad) 16%,transparent),transparent 60%),var(--convex)}
.entity[data-warn=true] .entity-state{color:var(--bad);font-weight:500}
.entity[data-warn=true] .entity-icon{color:var(--bad)}
.entity[data-off=true] .entity-state{color:var(--muted);font-style:italic}
.entity[data-off=true] .entity-icon{color:var(--symbol);opacity:.7}
.note-line{color:var(--muted);font-size:11px;margin-top:8px;max-width:40ch}
.energy-hint{max-width:60ch;margin:0 0 12px;font-size:12.5px}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.cards.blind-cards{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.blind .label > span{display:flex;flex-direction:column;min-width:0}.blind .label small{font-size:11px;color:var(--muted);font-weight:400}
.cards .tile{min-height:180px;justify-content:flex-start}
.cards .card-body{justify-content:flex-start}
.device-program{display:flex;gap:8px;align-items:center;width:100%;position:relative;z-index:1;margin-top:4px}
.device-program .pick{flex:1;min-width:0}
.device-rows{display:grid;gap:5px;width:100%;position:relative;z-index:1;margin-top:4px}
.device-rows div{display:flex;justify-content:space-between;gap:10px;font-size:12px;border-bottom:1px solid color-mix(in srgb,var(--muted) 14%,transparent);padding-bottom:4px}
.device-rows span{color:var(--muted)}
.device-rows b{font-weight:500;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%}
.device-actions{display:flex;flex-wrap:wrap;gap:7px;position:relative;z-index:1}
.mini[aria-pressed=true]{background:var(--concave);color:var(--accent);box-shadow:var(--sunken-sm)}
.room-strip{position:sticky;bottom:12px;z-index:5;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:28px;padding:6px;border-radius:999px;background:color-mix(in srgb,var(--base) 86%,transparent);backdrop-filter:blur(10px);box-shadow:var(--raised-sm);border:1px solid var(--edge)}
.room-strip::-webkit-scrollbar{display:none}
.room-strip button{flex:none;display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;color:var(--muted);border:1px solid transparent;font-size:13px}
.room-strip button svg{width:15px;height:15px}
.room-strip [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.room-strip button[data-on=true] svg{color:var(--accent)}
.sec-hero{margin:12px 0 18px}
.sec-scene{--security-color:var(--good)}
.sec-scene[data-state=warn]{--security-color:var(--warn)}
.sec-scene[data-state=bad]{--security-color:var(--bad)}
.sec-scene .security-glow{stroke:none;opacity:.72}
.aura[data-theme=dark] .sec-scene .security-glow{opacity:.48}
.sec-scene .camera-mount{fill:var(--high)}
.sec-scene .entry-lamp{fill:var(--wash);stroke:var(--symbol)}
.sec-hero .sec-big{font-size:clamp(34px,4.6vw,56px);font-weight:300;letter-spacing:-.06em;line-height:1.05}
.sec-hero[data-bad=true] .sec-big{color:var(--bad)}.sec-hero[data-warn=true] .sec-big{color:var(--warn)}
.sec-hero .note-line{margin:2px 0 0;max-width:34ch}
.sec-hero .state-chip{cursor:pointer;border:0;font:inherit;font-size:12px}
.sec-hero .state-chip.hot{color:var(--warn)}
.sec-scene [data-jump]{cursor:pointer}
.sec-scene .sw .glass{fill:transparent;transition:fill .5s}
.sec-scene .sw.open .glass{fill:color-mix(in srgb,var(--warn) 55%,transparent);stroke:var(--warn)}
.sec-scene .sw.open .sash{stroke:var(--warn)}
.sec-scene .sw.off{opacity:.4}
.sec-scene .sdoor.locked .pad{stroke:var(--good)}
.sec-scene .sdoor.unlocked .leaf,.sec-scene .sdoor.unlocked .pad{stroke:var(--warn)}
.sec-scene .sdoor.open .leaf{fill:color-mix(in srgb,var(--warn) 35%,transparent);stroke:var(--warn)}.sec-scene .sdoor.open .ajar{stroke:var(--warn)}
.sec-scene .sdoor.off,.sec-scene .sgarage.off{opacity:.4}
.sec-scene .sgarage.open .gate,.sec-scene .sgarage.open .gap{stroke:var(--warn)}.sec-scene .sgarage.open .gap{fill:color-mix(in srgb,var(--warn) 18%,transparent)}
.sec-scene .sperson{stroke:var(--accent)}
.sec-scene .scam .dot{fill:var(--muted);stroke:none}.sec-scene .scam.rec .dot{fill:var(--bad);animation:twinkle 1.2s ease-in-out infinite}
.sec-scene .sshield .disc{fill:color-mix(in srgb,var(--high) 58%,transparent);stroke:var(--security-color)}
.sec-scene .sshield path{stroke:var(--security-color);stroke-width:1.4}
.sec-scene .pulse{stroke:var(--bad);transform-box:fill-box;transform-origin:center;animation:sec-pulse 2s ease-out infinite}.sec-scene .pulse.late{animation-delay:1s}
@keyframes sec-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(2.6);opacity:0}}
.sec-scene .sc-more{fill:var(--muted);stroke:none;font-size:14px}
.sec-hero[data-size=small]{min-height:0;grid-template-columns:1fr 280px}
.sec-hero[data-size=small] .wx-copy{padding:16px 0 16px 22px}
.sec-hero[data-size=small] .sec-big{font-size:28px}
.sec-hero[data-size=small] .chips{margin-top:6px}
.sec-hero[data-size=small] .sec-scene{max-height:150px}
.status-banner{display:flex;align-items:center;gap:14px;border-radius:22px;padding:18px 20px;background:var(--concave);box-shadow:var(--sunken-sm);margin:6px 0 4px}
.status-banner svg{width:30px;height:30px;color:var(--good);flex:none}
.status-banner[data-bad=true] svg{color:var(--bad)}.status-banner[data-warn=true] svg{color:var(--warn)}
.status-banner b{display:block;font-size:18px;font-weight:500;letter-spacing:-.03em}
.status-banner span{color:var(--muted);font-size:12px}
.modes{display:flex;flex-wrap:wrap;gap:10px}
.modes .preset small{display:block;color:var(--muted);font-size:11px;font-weight:400}
.big-value{font-size:clamp(28px,3.4vw,40px);font-weight:420;letter-spacing:-.06em;line-height:1.05}

/* ---------- górny pasek: przy wielu zakładkach przewija się, przycisk motywu zawsze widoczny ---------- */
.top{min-width:0}
.brand,.top-right{flex:none}
.nav{flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;scroll-behavior:smooth;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%)}
.nav::-webkit-scrollbar{display:none}
.nav button{flex:none;white-space:nowrap}
/* komputer: strzałki przy przewijanym pasku (myszka nie ma poziomego przewijania); telefon przewija palcem jak dotąd */
.nav-arrow{display:none;flex:none;width:30px;height:30px;border-radius:50%;color:var(--muted);background:var(--convex);box-shadow:var(--raised-xs);font-size:15px;line-height:1;align-self:center}
.nav-arrow:hover{color:var(--ink)}
@media (hover:hover) and (pointer:fine){.aura:not([data-nav=bottom]):not([data-nav=side]) .top[data-scroll-left] .nav-arrow.left,.aura:not([data-nav=bottom]):not([data-nav=side]) .top[data-scroll-right] .nav-arrow.right{display:grid;place-items:center}}
@media(max-width:1180px){.connection{display:none}.nav button{padding:8px 12px}.top{gap:12px}}

/* ---------- zakładka Pogoda: rysowana scena ---------- */
.weather-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(230px,.75fr) 1.7fr;align-items:center}
.weather-hero[data-night=true]{background:radial-gradient(ellipse at 70% 0%,color-mix(in srgb,#5d6ea8 34%,transparent),transparent 70%),linear-gradient(180deg,color-mix(in srgb,#3b4a7a 14%,transparent),transparent 75%),var(--concave)}
.wx-copy{position:relative;z-index:2;padding:30px 0 30px 38px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.wx-temp{font-size:clamp(64px,8.5vw,104px);font-weight:300;letter-spacing:-.08em;line-height:1;font-variant-numeric:tabular-nums}
.wx-cond{font-size:clamp(20px,2.4vw,27px);letter-spacing:-.04em}
.wx-copy .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.wx-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible;margin-right:10px}
.wx-scene .ground{stroke:currentColor;opacity:.75}
.wx-scene .far{opacity:.35}
/* Each illustrated tab places its colour and highlight around its own subject. */
:is(.illustrated-hero,.sec-hero){margin:12px 0 18px;--scene-accent:var(--accent);--scene-light:#ed986c;--scene-sky:#acb8cf;--scene-sky-opacity:38%;background:radial-gradient(ellipse at 83% 3%,color-mix(in srgb,var(--scene-sky) var(--scene-sky-opacity),transparent),transparent 73%),var(--concave)}
.illustrated-hero:is([data-scene=climate],[data-scene=covers],[data-scene=bins],[data-scene=settings]){--scene-accent:var(--aqua);--scene-light:var(--aqua)}
.illustrated-hero[data-scene=climate]{--scene-sky:#9ebec6}
:is(.illustrated-hero[data-scene=security],.sec-hero){--scene-sky:#9cb5bc}
.illustrated-hero:is([data-scene=heating],[data-scene=calendar]){--scene-sky:#d1b9b1}
.illustrated-hero[data-scene=bins]{--scene-sky:#adc8bd}
.aura[data-theme=dark] :is(.illustrated-hero,.sec-hero){--scene-sky:#597192;--scene-sky-opacity:26%}
:is(.illustrated-hero,.sec-hero) .wx-copy{min-width:0;padding-right:18px}
.page-scene .page-scene-value{font-size:clamp(34px,5.2vw,62px);font-weight:300;line-height:1.06;letter-spacing:-.065em;overflow-wrap:anywhere}
.page-scene .note-line{margin:2px 0 0;overflow-wrap:anywhere}
.page-scene .state-chip{font-size:12px}
:is(.illustrated-hero,.sec-hero) .illustration{overflow:hidden;width:100%;max-height:320px;align-self:end;margin:0}
.illustration .scene-cloud{fill:var(--high);stroke-width:1;filter:drop-shadow(1px 3px 2px #27314429)}
.aura[data-theme=dark] .illustration .scene-cloud{fill:color-mix(in srgb,var(--high) 74%,var(--symbol))}
.scene-img{display:block;width:100%;height:auto;max-height:320px;object-fit:contain;object-position:right bottom;mix-blend-mode:multiply;user-select:none;pointer-events:none}
.aura[data-theme=dark] .scene-img{filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(1.05);mix-blend-mode:screen}
.illustration .surface{fill:color-mix(in srgb,var(--high) 52%,transparent)}
.illustration .focus-line{stroke:color-mix(in srgb,currentColor 85%,var(--ink));stroke-width:1.55}
.illustration .grid-line{opacity:.55}
.illustration .plane{fill:color-mix(in srgb,var(--symbol) 10%,transparent)}
.illustration .glow{opacity:.28;stroke:none}
.illustrated-hero:has([data-active=true],[data-electric=true],[data-gas=true]) .glow{opacity:1}
.aura[data-theme=dark] .illustrated-hero:has([data-active=true],[data-electric=true],[data-gas=true]) .glow{opacity:.7}
.illustration .tint{fill:currentColor;fill-opacity:.065}
.illustrated-hero:has([data-active=true]) .tint,.illustrated-hero[data-scene=settings] .tint{color:var(--scene-accent);fill-opacity:.20}
.page-scene.compact{min-height:146px;grid-template-columns:minmax(220px,1fr) 1fr}
.page-scene.compact .illustration{max-height:176px}
.page-scene.compact .page-scene-value{font-size:clamp(32px,4.4vw,49px)}
@media(max-width:950px){:is(.illustrated-hero,.sec-hero){min-height:0}:is(.illustrated-hero,.sec-hero) .wx-copy{padding:24px 24px 0}.page-scene.compact{grid-template-columns:minmax(0,1fr) minmax(112px,40%)}.page-scene.compact .wx-copy{padding:18px 0 18px 20px}}
.energy-hero .energy-main{font-weight:300;font-size:clamp(34px,4.6vw,56px);letter-spacing:-.06em;line-height:1.08;overflow-wrap:anywhere}
.energy-hero .energy-main small{font-size:.57em;font-weight:400;letter-spacing:-.045em;white-space:nowrap}
.energy-hero .note-line{margin:2px 0 0}
.energy-hero .state-chip{font-size:12px}
.energy-scene .meter{fill:var(--high)}
.energy-scene .utility{opacity:.55}
.energy-hero:has([data-electric=true]) .electric{opacity:1;color:var(--accent)}
.energy-hero:has([data-gas=true]) .gas{opacity:1;color:var(--aqua)}
.energy-hero:not(:has([data-gas=true])) .utility.gas{display:none}
.energy-scene .caption{fill:var(--muted);stroke:none;font-size:12px;text-anchor:middle}
.energy-scene .pulse{display:none;stroke:var(--hot);stroke-width:2.2;stroke-dasharray:5 155;animation:energy-house-flow 2.9s linear infinite}
.energy-hero:has([data-flow=true]) .pulse{display:inline}
.aura[data-still] .energy-scene .pulse{display:none}
@keyframes energy-house-flow{to{stroke-dashoffset:-160}}
@media(prefers-reduced-motion:reduce){.energy-scene .pulse{display:none!important}}
.wx-scene .sun-core{fill:#f6c27a;stroke:#dc9550}
.wx-scene .rays{stroke:#dc9550;transform-box:fill-box;transform-origin:center;animation:orbit 50s linear infinite}
.wx-scene .halo{transform-box:fill-box;transform-origin:center;animation:halo 6s ease-in-out infinite}
.wx-scene .moon{fill:#ece6d3;stroke:var(--symbol)}
.wx-scene .star{fill:var(--ink);stroke:none;animation:twinkle 3.2s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .cloud{fill:var(--high);stroke:currentColor;stroke-width:1.2;animation:drift var(--dur,24s) ease-in-out infinite alternate}
.wx-scene .cloud.dark{fill:color-mix(in srgb,var(--low) 72%,var(--symbol))}
.wx-scene .drop{stroke:var(--aqua);stroke-width:1.5;stroke-linecap:round;opacity:0;animation:fall var(--t,.9s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .flake{fill:var(--high);stroke:var(--symbol);stroke-width:.7;opacity:0;animation:snowfall var(--t,6s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .fogline{stroke:currentColor;opacity:.55;animation:drift var(--dur,10s) ease-in-out infinite alternate}
.wx-scene .gust{stroke:currentColor;stroke-dasharray:1;stroke-dashoffset:1;animation:gust 3.4s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .bolt{fill:#f7d36b;stroke:#c99430;opacity:0;animation:bolt 5.5s infinite}
.wx-scene .flash{fill:#fff;stroke:none;opacity:0;animation:flash 5.5s infinite}
.wx-scene .window{fill:transparent;transition:fill .6s}
.weather-hero[data-night=true] .wx-scene .window{fill:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.wx-scene .smoke{stroke:currentColor;stroke-dasharray:1;animation:smoke 4.5s ease-in-out infinite}
.wx-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.wx-stats .tile{min-height:150px;justify-content:flex-start}
.wx-stats .card-body{justify-content:flex-start}
.wx-stats .device-rows b{white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
.compass{width:52px;height:52px;position:absolute;right:16px;top:44px;color:var(--symbol)}
.compass .needle{fill:var(--hot);stroke:none;transform-origin:26px 26px;transition:transform .8s cubic-bezier(.3,1.3,.5,1)}
.hours{overflow-x:auto;padding:2px 3px 14px;scrollbar-width:thin}
.hours-track{position:relative}
.temp-curve{display:block;height:64px;overflow:visible}
.temp-curve .line{fill:none;stroke:var(--hot);stroke-width:1.8;stroke-linecap:round}
.temp-curve circle{fill:var(--base);stroke:var(--hot);stroke-width:1.5}
.hour-row{display:flex;gap:10px}
.hour{flex:none;width:74px;border-radius:20px;padding:11px 6px 12px;display:flex;flex-direction:column;align-items:center;gap:5px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.hour time{font-size:11px;color:var(--muted)}
.hour svg{width:22px;height:22px;color:var(--accent)}
.hour b{font-weight:500;font-size:16px;letter-spacing:-.03em}
.hour small{font-size:10px;color:var(--aqua);min-height:1.2em}
.hour.now{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent}
.days{display:grid;gap:10px}
.day{display:grid;grid-template-columns:minmax(80px,1fr) 30px minmax(110px,1.4fr) 58px 40px minmax(110px,2.2fr) 40px;align-items:center;gap:12px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.day > b{font-weight:550}
.day svg{width:22px;height:22px;color:var(--accent)}
.day .muted{color:var(--muted);font-size:12px}
.day .rain{color:var(--aqua);font-size:12px}
.day .lo{color:var(--muted);text-align:right}
.range{height:6px;border-radius:6px;background:color-mix(in srgb,var(--muted) 18%,transparent);position:relative}
.range i{position:absolute;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#7aa7e0,#e9a56b,#e9643f)}
@keyframes drift{to{transform:translateX(var(--dx,40px))}}
@keyframes fall{0%{transform:translate(0,-26px);opacity:0}12%{opacity:1}100%{transform:translate(-16px,150px);opacity:0}}
@keyframes snowfall{0%{transform:translate(0,-20px);opacity:0}10%{opacity:1}50%{transform:translate(13px,68px)}100%{transform:translate(-7px,150px);opacity:0}}
@keyframes gust{0%{stroke-dashoffset:1}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes bolt{0%,86%,100%{opacity:0}88%,93%{opacity:1}90%{opacity:.25}}
@keyframes flash{0%,86%,100%{opacity:0}88%{opacity:.3}93%{opacity:.12}}
@keyframes twinkle{50%{opacity:.2}}
@keyframes smoke{0%{stroke-dashoffset:1;opacity:.65;transform:translateY(0)}100%{stroke-dashoffset:0;opacity:0;transform:translateY(-16px)}}
@media(max-width:950px){.sec-hero[data-size=small]{grid-template-columns:1fr 150px}.sec-hero[data-size=small] .sec-scene{max-height:110px}.sec-hero[data-size=small] .note-line{display:none}.weather-hero{grid-template-columns:1fr}.wx-copy{padding:24px 24px 0}.wx-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.day{grid-template-columns:minmax(70px,1fr) 26px 50px 36px minmax(80px,2fr) 36px}.day .label-col{display:none}}
/* telefon (do 480 px): węższe kolumny prognozy dni, żeby wiersz mieścił się w ekranie */
@media(max-width:480px){.day{grid-template-columns:minmax(52px,1fr) 22px 40px 30px minmax(44px,1.6fr) 30px;gap:8px;padding:10px 12px}.day .rain,.day .muted{font-size:11px}.day svg{width:19px;height:19px}}

/* ---------- zakładka Piłka nożna ---------- */
.fb-hero .f1-copy{gap:14px;padding-top:24px}
.f1-hero.fb-hero{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.fb-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.fb-grid > .wide{grid-column:1 / -1}
.fb-hero-label{font-size:14px}
.fb-hero .fb-title{display:none}
.fb-vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:start;gap:16px;width:100%;max-width:440px}
.fb-vs.one{grid-template-columns:auto;justify-items:start}
.fb-team{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:15px;text-align:center;min-width:0;overflow-wrap:break-word;hyphens:auto}
.fb-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;align-self:center}.fb-mid small{color:var(--muted);font-size:13px}
.fb-big{font-size:clamp(32px,4.6vw,48px);font-weight:500;letter-spacing:-.05em;font-variant-numeric:tabular-nums;white-space:nowrap}
.fb-cd{margin-top:0}.fb-cd b{font-weight:550}
.fb-shield{flex:none;color:var(--hot);fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--hot) 38%,transparent))}
.fb-shield .in{stroke-width:.9;opacity:.55}
.fb-shield text{font:650 10.5px 'Inter Tight',sans-serif;fill:currentColor;stroke:none;letter-spacing:.03em}
.fb-logo{object-fit:contain;flex:none}
.fb-scene{width:100%;height:auto;display:block;color:color-mix(in srgb,var(--hot) 78%,var(--symbol));overflow:visible;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--hot) 22%,transparent))}
.fb-scene .beam{stroke:none;fill:url(#fb-beam);opacity:.55}
.fb-scene .lamp{stroke:var(--hot);filter:drop-shadow(0 0 5px var(--hot))}
.fb-scene .pitch{stroke:var(--hot);opacity:.95}
.fb-scene .glow{stroke:none;opacity:1}
.fb-scene .tree{opacity:.75}
.fb-scene.live .beam,.fb-scene.live .glow{animation:fb-pulse 2.4s ease-in-out infinite}
@keyframes fb-pulse{50%{opacity:.6}}
.fb-card .label{width:100%;max-width:none}.fb-card .fb-meta{margin-left:auto;font-weight:400;color:var(--muted);font-size:13px}
.fb-card .card-body{width:100%}
.fb-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:start;gap:8px;width:100%}.fb-pair-mid{align-self:center}.fb-pair .fb-team{font-size:14px}
.fb-pair-mid{font-size:clamp(24px,3vw,32px);font-weight:500;letter-spacing:-.04em;white-space:nowrap}
.fb-form{display:flex;gap:8px;width:100%}.fb-form div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;border-radius:14px;padding:10px 0;background:var(--concave);box-shadow:var(--sunken-sm)}
.fb-form b{font-size:15px;font-weight:600}.fb-form small{font-size:12px;color:var(--muted)}
.fb-form .w{background:linear-gradient(160deg,color-mix(in srgb,var(--good) 20%,transparent),transparent 85%),var(--concave)}.fb-form .w b{color:var(--good)}
.fb-form .l{background:linear-gradient(160deg,color-mix(in srgb,var(--bad) 18%,transparent),transparent 85%),var(--concave)}.fb-form .l b{color:var(--hot)}
.fb-form .d b{color:var(--muted)}
.fb-table{display:grid;width:100%}
.fb-row{display:grid;grid-template-columns:20px 28px minmax(0,1fr) minmax(50px,1.4fr) 28px 34px;align-items:center;gap:10px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent);font-size:14px}
.fb-row.head{border-top:0;padding:0 0 4px;color:var(--muted);font-size:12px}.fb-row.head b{font-weight:400;color:var(--muted)}
.fb-row.head + .fb-row{border-top:0}.fb-row.me .nm{color:var(--ink);font-weight:600}.fb-row .n,.fb-row .pl{color:var(--muted);font-variant-numeric:tabular-nums}.fb-row b{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
.fb-row .bar{height:5px;border-radius:5px;background:color-mix(in srgb,var(--muted) 20%,transparent);overflow:hidden}.fb-row .bar i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,color-mix(in srgb,var(--hot) 70%,transparent),var(--hot))}
.fb-row .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fb-fix{display:grid;grid-template-columns:46px 28px minmax(0,1fr) 20px;gap:10px;align-items:center;width:100%;font-size:14px;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}.fb-fix:first-child{border-top:0}.fb-fix small{color:var(--muted)}
.fb-where svg{width:17px;height:17px;color:var(--muted)}
[data-hero-size="hidden"] .sizeable-hero .fb-vs,[data-hero-size="hidden"] .sizeable-hero .fb-hero-label{display:none}[data-hero-size="hidden"] .sizeable-hero .fb-title{display:block}
[data-hero-size="small"] .sizeable-hero .fb-vs{max-width:320px}[data-hero-size="small"] .sizeable-hero .fb-shield{width:44px}
 @media(max-width:950px){.f1-hero.fb-hero{grid-template-columns:minmax(0,1fr) minmax(0,.8fr)}.fb-hero .f1-art{align-self:start;padding:34px 10px 0 0}}
@media(max-width:480px){.f1-hero.fb-hero{grid-template-columns:minmax(0,1fr) 44%}.fb-hero .f1-copy{padding:18px 0 18px 16px;gap:12px}.fb-hero .f1-art{padding:38px 4px 0 0;margin-left:-14px}
  .fb-vs{gap:6px}.fb-team{font-size:13px;gap:6px}.fb-team .fb-shield{width:46px}.fb-big{font-size:30px}.fb-mid small{font-size:12px}
  .fb-cd{gap:6px}.fb-cd div{min-width:48px;padding:6px 4px}.fb-cd b{font-size:20px}
  .fb-grid{gap:10px}.fb-card{padding:13px 12px 14px}.fb-card .label{font-size:12px;gap:6px}.fb-card .label svg{width:15px;height:15px}.fb-card .fb-meta{font-size:11px}
  .fb-pair{gap:3px}.fb-pair .fb-team{font-size:11px;gap:5px}.fb-pair .fb-shield{width:32px}.fb-pair-mid{font-size:19px}
  .fb-form{gap:5px}.fb-form div{padding:8px 0;border-radius:11px}.fb-form b{font-size:13px}.fb-form small{font-size:10.5px}
  .fb-fix{grid-template-columns:36px 22px minmax(0,1fr) 16px;gap:6px;font-size:12px}.fb-fix .fb-shield{width:22px}
  .fb-hero .f1-sub{font-size:12px}}
@media(max-width:480px){.fb-hero .f1-copy{padding:20px 18px 0}.fb-row{grid-template-columns:16px 24px minmax(0,1fr) minmax(36px,1fr) 22px 28px;gap:7px;font-size:13px}.fb-fix{grid-template-columns:42px 24px minmax(0,1fr) 18px}}
/* ---------- zakładka F1 ---------- */
.f1-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(260px,.95fr) 1.3fr;align-items:center}
.f1-copy{position:relative;z-index:2;padding:28px 0 28px 36px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}
.f1-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12px;font-weight:550}
.f1-badge i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:glow 1.6s ease-in-out infinite}
.f1-eye{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;letter-spacing:.04em}
.f1-eye img{width:24px;height:auto;border-radius:3px;box-shadow:0 0 0 1px var(--edge)}
.f1-name{font-size:clamp(30px,4.2vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.02}
.f1-sub{color:var(--muted);font-size:13px}
.f1-cd{display:flex;gap:10px;margin-top:10px}
.f1-cd div{min-width:66px;padding:9px 10px;border-radius:16px;text-align:center;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.f1-cd b{display:block;font-size:26px;font-weight:450;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.f1-cd small{font-size:10.5px;color:var(--muted)}
.f1-art{position:relative;align-self:stretch;display:grid;place-items:center;padding:8px 14px 8px 0;min-width:0}
.f1-art img{display:block;width:100%;max-width:640px;height:auto;user-select:none;mix-blend-mode:multiply;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);-webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);mask-composite:intersect}
.aura[data-theme=dark] .f1-art img{filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(1.05);mix-blend-mode:screen}
.f1-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible}
.f1-scene .car-body{fill:var(--high);stroke:var(--ink);stroke-width:1.4}
.f1-scene .livery{stroke:var(--hot);stroke-width:3}
.f1-scene .helmet{fill:var(--hot);stroke:none}
.f1-scene .wheel{transform-box:fill-box;transform-origin:center;animation:orbit .45s linear infinite}
.f1-scene .tyre{fill:var(--ink);stroke:none}
.aura[data-theme=dark] .f1-scene .tyre{fill:#0b0d11;stroke:var(--symbol)}
.f1-scene .streak{stroke:var(--symbol);opacity:0;animation:streak 1.1s linear infinite;animation-delay:var(--dl,0s)}
.f1-scene .kerb{stroke:var(--bad);stroke-width:5;stroke-dasharray:14 14;animation:kerb .5s linear infinite}
.f1-scene .kerb-w{stroke:var(--high);stroke-width:5;stroke-dasharray:14 14;stroke-dashoffset:14;animation:kerb .5s linear infinite}
.f1-scene .lane{stroke:var(--symbol);stroke-dasharray:22 18;opacity:.6;animation:lane .5s linear infinite}
.f1-scene .car{animation:shake .18s ease-in-out infinite alternate}
.f1-scene .light{fill:#c0392b;fill-opacity:0;stroke:var(--symbol)}
.f1-scene .light:nth-child(1){animation:l1 6s infinite}.f1-scene .light:nth-child(2){animation:l2 6s infinite}.f1-scene .light:nth-child(3){animation:l3 6s infinite}.f1-scene .light:nth-child(4){animation:l4 6s infinite}.f1-scene .light:nth-child(5){animation:l5 6s infinite}
@keyframes l1{0%,8%{fill-opacity:0}9%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l2{0%,17%{fill-opacity:0}18%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l3{0%,26%{fill-opacity:0}27%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l4{0%,35%{fill-opacity:0}36%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l5{0%,44%{fill-opacity:0}45%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes streak{0%{transform:translateX(40px);opacity:0}20%{opacity:.8}100%{transform:translateX(-120px);opacity:0}}
@keyframes kerb{to{stroke-dashoffset:-28}}
@keyframes lane{to{stroke-dashoffset:40}}
@keyframes shake{to{transform:translateY(-1px)}}
.f1-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
.f1-grid > .wide,.cards > .wide-tile{grid-column:1 / -1}
.gen-yaml{width:100%;max-height:360px;overflow:auto;margin:6px 0 0;padding:14px 16px;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm);font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ink);white-space:pre;user-select:text}
.mini.arm{outline:2px dashed var(--accent);outline-offset:2px}
.tab-toggles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:100%}
.tab-toggles .toggle{margin-right:0;width:38px;height:38px}
.tab-toggles .f1-row.done{opacity:.6}
@media(max-width:700px){.tab-toggles{grid-template-columns:1fr}}
.f1-grid .tile{justify-content:flex-start;min-height:0}
.f1-grid .card-body{justify-content:flex-start;gap:7px}
.f1-row{display:flex;align-items:center;gap:12px;width:100%;padding:9px 12px;border-radius:15px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);position:relative}
.f1-row svg{width:18px;height:18px;color:var(--muted);flex:none}
.f1-row > div{flex:1;min-width:0}
.f1-row b{display:block;font-size:13px;font-weight:550}
.f1-row small{display:block;color:var(--muted);font-size:11.5px}
.f1-row .t{text-align:right;font-variant-numeric:tabular-nums;font-weight:550;font-size:13px}
.f1-row.done{opacity:.5}
.f1-row.next{background:linear-gradient(90deg,var(--wash),transparent 70%),var(--convex)}
.f1-row.next svg,.f1-row.now svg{color:var(--accent)}
.f1-row.now{box-shadow:var(--raised-xs),inset 0 0 0 1px var(--hot)}
.podium{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:10px;width:100%;margin-top:6px}
.podium div{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.podium b{font-size:20px;font-weight:500;letter-spacing:-.03em}
.podium small{font-size:11px;color:var(--muted)}
.podium em{font-style:normal;font-size:11px;color:var(--accent);font-variant-numeric:tabular-nums}
.podium span.step{display:grid;place-items:center;width:100%;border-radius:12px 12px 4px 4px;background:var(--concave);box-shadow:var(--sunken-sm);font-weight:600;color:var(--muted);margin-top:6px}
.podium .p1 span.step{height:74px;color:var(--accent)}.podium .p2 span.step{height:54px}.podium .p3 span.step{height:40px}
.std{display:grid;gap:7px;width:100%}
.std-row{display:grid;grid-template-columns:22px 44px 1fr 46px;align-items:center;gap:9px;font-size:13px}
.std-row .p{color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}
.std-row .cd{font-weight:650;letter-spacing:.03em;border-left:3px solid var(--tc,var(--hot));padding-left:6px}
.std-row .n small{display:block;color:var(--muted);font-size:11px}
.std-row .bar{display:block;height:4px;border-radius:4px;background:color-mix(in srgb,var(--muted) 16%,transparent);margin-top:4px}
.std-row .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--hot),var(--accent))}
.std-row .pt{text-align:right;font-weight:550;font-variant-numeric:tabular-nums}
.track-about{display:grid;grid-template-columns:minmax(140px,220px) 1fr;gap:18px;align-items:center;width:100%}
.track-about img{width:100%;height:auto;filter:brightness(0) saturate(0) opacity(.75)}.track-svg{width:100%;height:auto;overflow:visible;color:var(--ink)}.track-svg .ribbon{stroke:currentColor;stroke-opacity:.09;stroke-linejoin:round}.track-svg .line{stroke:currentColor;stroke-linejoin:round;stroke-linecap:round;fill:none}.track-svg .car{fill:var(--hot);stroke:var(--base);filter:drop-shadow(0 0 4px var(--hot))}.track-wait{aspect-ratio:3/2;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm)}.aura[data-still] *:not(.enter *),.aura[data-still] *:not(.enter *)::before,.aura[data-still] *:not(.enter *)::after{animation-play-state:paused!important}
/* bez animacji (wyłączone, spoczynek, „ogranicz ruch” w systemie): jednorazowe animacje wejścia startują od niewidocznej
   klatki, więc wstrzymane zostawiłyby zakładkę, komunikat czy rysunek niewidoczne — wyłączamy je, element jest od razu w stanie końcowym */
.aura[data-still] :is(.ring-dialog,.ring-item,.holding,.pick-dialog,.inner,.stage-copy.is-event,.toast,.nav-scrim,.room-banner .drawing,.tile .drawing){animation:none!important}
.aura[data-theme=dark] .track-about img{filter:none;opacity:.85}
.facts{display:grid;gap:9px}
.facts div small{display:block;color:var(--muted);font-size:11px}
.facts div b{font-weight:550}
.wins{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}
.wins span{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--wash);color:var(--accent)}
.flag-ring{position:relative;display:grid;place-items:center;width:min(240px,100%);aspect-ratio:1;margin:0 auto}
.flag-ring svg{position:absolute;inset:0;width:100%;height:100%}
.flag-ring .r1{fill:none;stroke:var(--fc);stroke-width:10;stroke-dasharray:30 8;transform-origin:center;animation:orbit 12s linear infinite;filter:drop-shadow(0 0 6px var(--fc))}
.flag-ring .r0{fill:none;stroke:color-mix(in srgb,var(--muted) 25%,transparent);stroke-width:1}
.flag-ring div{text-align:center;max-width:62%}
.flag-ring small{display:block;color:var(--muted);font-size:11px}
.flag-ring b{display:block;font-size:20px;font-weight:500;letter-spacing:-.03em;color:var(--fc)}
.rc{display:grid;gap:6px;width:100%}
.rc div{display:flex;gap:9px;font-size:12px}
.rc time{color:var(--muted);font-variant-numeric:tabular-nums}
@media(max-width:950px){.f1-hero{grid-template-columns:1fr}.f1-copy{padding:24px 24px 0}.f1-grid{grid-template-columns:1fr}.track-about{grid-template-columns:1fr}}

/* ---------- zakładka Kosze ---------- */
.bins-next{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center;min-height:220px}
.bins-next .card-body{justify-content:center}
.bin-art{display:flex;align-items:flex-end;gap:10px;padding:6px 6px 0 10px}
.bin-art svg{width:86px;height:auto;overflow:visible;color:var(--ink)}
.bins-next .bin-art svg{animation:bob 3.2s ease-in-out infinite}
.bins-next .bin-art svg:nth-child(2){animation-delay:-1.1s}
.bins-next .bin-art svg:nth-child(3){animation-delay:-2.2s}
.bin-art .lid{transform-box:fill-box;transform-origin:100% 100%;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.bins-next:hover .bin-art .lid{transform:rotate(-14deg)}
.bin-body{fill:var(--bin);fill-opacity:.85;stroke:currentColor}
.bin-dot{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;flex:none;background:var(--bin);box-shadow:inset 0 -3px 6px #0004,0 0 0 2px color-mix(in srgb,var(--bin) 35%,transparent)}
.bin-dot svg{width:17px;height:17px;color:#fff}
.bin-dots{display:inline-flex;gap:4px}
.overview .bin-dots{flex-wrap:wrap;max-width:100%;gap:6px}
.bin-type{color:var(--accent);font-weight:500}
.bin-tip{display:inline-flex;align-items:center;gap:7px;margin-top:10px;padding:7px 12px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12.5px;font-weight:500}
.bin-tip svg{width:15px;height:15px}
.bin-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
.bin-row{display:flex;align-items:center;gap:13px;min-height:72px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.bin-row.soon{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.bin-row > div{flex:1;min-width:0}
.bin-row b{display:block;font-weight:550;font-size:13.5px}
.bin-row small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.cal-time{display:grid;justify-items:end;min-width:52px;flex:none}.cal-time b{font-size:15px;font-weight:500;letter-spacing:-.02em}.cal-time small{margin:0}.cal-dot{width:9px;height:9px;border-radius:50%;flex:none;background:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 20%,transparent)}.bin-row .when{font-size:12.5px;font-weight:550;color:var(--accent);white-space:nowrap}
.bin-date{display:grid;place-items:center;width:46px;flex:none;line-height:1.05}
.bin-date b{font-size:21px;font-weight:450;letter-spacing:-.04em}
.bin-date small{font-size:11px;color:var(--muted);text-transform:uppercase;margin:0}
@keyframes bob{50%{transform:translateY(-4px)}}
@media(max-width:950px){.bin-rows{grid-template-columns:1fr}.bins-next{grid-template-columns:1fr}}

/* ---------- zakładka Ogrzewanie ---------- */
.heat-top{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.heat-grid{display:grid;grid-template-columns:minmax(250px,.85fr) 1.7fr;gap:17px;align-items:start}
.boiler{justify-content:flex-start}
.boiler .card-body{justify-content:flex-start}
.boiler-art{width:100%;max-width:210px;height:auto;color:var(--symbol);margin:4px auto 2px;overflow:visible}
.boiler-art .flame{fill:transparent;stroke:var(--symbol);transform-box:fill-box;transform-origin:50% 100%}
.boiler.heating .boiler-art .flame{fill:var(--hot);stroke:var(--hot);animation:flame 1.1s ease-in-out infinite alternate;filter:drop-shadow(0 0 6px var(--hot))}
.boiler-art .flow{stroke-dasharray:4 7;opacity:.4}
.boiler.heating .boiler-art .flow{stroke:var(--hot);opacity:1;animation:current 1s linear infinite}
.boiler.heating .boiler-art .pump{animation:orbit 1.4s linear infinite;transform-box:fill-box;transform-origin:center}
@keyframes flame{to{transform:scale(1.1,.86)}}
.heat-rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.heat-room{min-height:196px;justify-content:flex-start;padding-left:24px}
.heat-room .label small{font-weight:400;color:var(--muted);margin-left:4px}
.heat-room .heat-note{font-size:11.5px;color:var(--muted)}
.heat-room.flow .heat-note{color:var(--accent);font-weight:500}
.heat-room.wait .heat-note{color:var(--warn);font-weight:500}
.heat-room .floor{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}
.heat-room .floor.on{color:var(--accent)}
.heat-room .floor svg{width:14px;height:14px}
.heat-room::before{content:'';position:absolute;left:10px;top:20px;bottom:20px;width:3px;border-radius:3px;background:color-mix(in srgb,var(--muted) 22%,transparent)}
.heat-room.flow::before{background:linear-gradient(var(--hot),transparent 45%,var(--hot));background-size:100% 200%;animation:pipe 1.5s linear infinite;box-shadow:0 0 8px color-mix(in srgb,var(--hot) 60%,transparent)}
.heat-room.wait::before{background:var(--warn)}
.heat-room.has-valve::before{display:none}
/* na telefonie kafelek ma mniejszy odstęp: linia zaworu nie może dotykać tekstu */
.heat-rooms .heat-room{padding-left:26px}
.valve-bar{position:absolute;left:10px;top:20px;bottom:20px;width:4px;border-radius:4px;overflow:hidden;background:color-mix(in srgb,var(--muted) 22%,transparent)}
.valve-bar i{position:absolute;left:0;right:0;bottom:0;height:calc(var(--valve) * 100%);border-radius:4px;background:var(--muted);transition:height .6s ease}
.heat-room.wait .valve-bar i{background:var(--warn)}
.heat-room.flow .valve-bar i{background:linear-gradient(0deg,var(--warn),var(--hot));box-shadow:0 0 8px color-mix(in srgb,var(--hot) 60%,transparent)}
@keyframes pipe{to{background-position:0 -200%}}
.heat-foot{display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:17px;margin-top:17px}
.heat-foot .tile{min-height:130px;justify-content:flex-start}
.preset.arm{outline:2px dashed var(--accent);outline-offset:2px}.person-ava{overflow:hidden;font-weight:600;font-size:14px;color:var(--accent)}.person-ava img{width:100%;height:100%;object-fit:cover;border-radius:inherit}.entity[data-away=true] .person-ava{opacity:.55;filter:grayscale(1)}.rooms-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 14px}.floor-sum{font-size:12px;color:var(--muted);font-weight:450}.tile.ac-tile{grid-column:span 2}.ac-panel{display:grid;gap:12px;width:100%;margin-top:4px}.ac-modes{display:flex;flex-wrap:wrap;gap:8px}.ac-modes .preset{padding:8px 12px;font-size:12.5px}.ac-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--muted)}.ac-step{display:flex;align-items:center;gap:8px}.ac-step b{min-width:104px;text-align:center;color:var(--ink);font-weight:550}.ac-step .round{width:32px;height:32px}.ac-presets{display:flex;flex-wrap:wrap;gap:6px}.ac-head{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%}.overview[data-n='5'],.overview[data-n='6']{grid-template-columns:repeat(3,minmax(0,1fr))}.blind-art{width:100%;max-width:220px;align-self:center;color:var(--ink)}.blind-art .shade{fill:color-mix(in srgb,var(--ink) 9%,transparent)}.blind-art .slat{stroke-opacity:.45}.blind-art .glass{fill:color-mix(in srgb,#7aa7e0 14%,transparent)}.tile.blind.moving .slat{stroke-dasharray:3 3;animation:pipe 1.2s linear infinite}.blind-ctl{display:flex;align-items:center;gap:8px;width:100%}.air{display:grid;grid-template-columns:minmax(200px,1fr) 2fr;gap:15px}.air-hero{justify-content:center;gap:8px}.air-hero .label{white-space:nowrap}.air-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--aq);box-shadow:0 0 0 5px color-mix(in srgb,var(--aq) 18%,transparent);margin-right:10px;vertical-align:middle}.air-rows{display:grid;gap:10px;align-content:center}.air-row{display:grid;grid-template-columns:64px 1fr 92px;align-items:center;gap:12px;font-size:12.5px}.air-row b{font-weight:550}.air-row small{color:var(--muted);text-align:right}.air-bar{height:6px;border-radius:6px;background:var(--low);box-shadow:var(--sunken-sm);overflow:hidden}.air-bar i{display:block;height:100%;border-radius:inherit;background:var(--aq)}@media(max-width:700px){.air{grid-template-columns:1fr}}.blind-art .slat.unsure{stroke-dasharray:4 4}.tile.blind.off .blind-art{opacity:.4}.cover-pos{flex:1;min-width:0;accent-color:var(--hot)}@media(max-width:950px){.overview[data-n]{grid-template-columns:repeat(2,minmax(0,1fr))}.tile.ac-tile{grid-column:1 / -1}}@media(min-width:760px){.aura[data-nav=side]{display:grid;grid-template-columns:78px minmax(0,1fr);column-gap:26px;padding-left:14px;padding-right:26px;padding-top:14px}.aura[data-nav=side]>*{grid-column:2;min-width:0;width:100%;max-width:1192px;justify-self:center}.aura[data-nav=side]>.top{grid-column:1;grid-row:1 / span 40;position:sticky;top:calc(var(--header-height,0px) / var(--aura-zoom,1) + 14px);align-self:start;justify-self:stretch;max-width:none;box-sizing:border-box;height:calc((100vh - var(--header-height,0px)) / var(--aura-zoom,1) - 28px);min-height:0;margin:0;padding:14px 0 10px;flex-direction:column;flex-wrap:nowrap;justify-content:flex-start;gap:10px;border-radius:30px;background:var(--low);box-shadow:var(--sunken-sm)}.aura[data-nav=side] .brand{justify-content:center;flex:none}.aura[data-nav=side] #brand{display:none}.aura[data-nav=side] .nav{flex:1 1 auto;width:100%;flex-direction:column;align-items:center;gap:2px;padding:4px 0;background:none;box-shadow:none;border-radius:0;overflow-x:hidden;overflow-y:auto;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%)}.aura[data-nav=side] .nav button{display:grid;justify-items:center;gap:3px;width:62px;min-height:0;padding:7px 2px 6px;border-radius:18px;font-size:10px;line-height:1.1;white-space:normal;text-align:center}.aura[data-nav=side] .nav-ico{display:block;line-height:0}.aura[data-nav=side] .nav-ico svg{width:20px;height:20px}.aura[data-nav=side] .nav [aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent;color:var(--accent)}.aura[data-nav=side] .top-right{flex-direction:column;gap:8px;flex:none}.aura[data-nav=side] .connection{display:inline-flex;font-size:0;gap:0}}@media(min-width:760px) and (max-height:860px){.aura[data-nav=side] .nav{gap:0}.aura[data-nav=side] .nav button{padding:5px 2px 4px;gap:2px;font-size:9.5px}.aura[data-nav=side] .nav-ico svg{width:19px;height:19px}.aura[data-nav=side]>.top{gap:6px;padding:10px 0 8px}}
@media(max-width:950px){.heat-grid,.heat-foot{grid-template-columns:1fr}}
@media(max-width:600px){.heat-rooms{grid-template-columns:1fr}}

/* ---------- wejście do pokoju: kafelki wyrastają z wklęsłego kółka ---------- */
/* ten sam efekt na każdej zakładce z górnego menu (sekcje .inner) */
.inner.enter :is(.room-banner,.status-banner,.weather-hero){animation:dimple .85s cubic-bezier(.2,.8,.25,1) both}
.inner.enter :is(.block-head,.heat-top,.page-title,.intro){animation:rise .5s ease both;animation-delay:calc(var(--i,0) * 55ms)}
.entity{position:relative}
.bin-row{position:relative}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row){--d:calc(var(--i,0) * 60ms + 100ms);animation:emerge .95s cubic-bezier(.45,.05,.2,1) backwards;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row)::before{content:'';position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;z-index:4;pointer-events:none;background:var(--concave);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 18%,transparent);animation:pit .95s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row) > *{animation:emerge-in .5s ease-out backwards;animation-delay:calc(var(--d) + 520ms)}
.inner.enter .room-strip{animation:rise .5s .35s ease both}
@keyframes emerge{
  0%{clip-path:circle(0 at 50% 50%)}
  28%,46%{clip-path:circle(27px at 50% 50%)}
  100%{clip-path:circle(140% at 50% 50%)}
}
@keyframes pit{0%{transform:scale(0)}28%,46%{transform:scale(1);opacity:1}72%{transform:scale(2.6);opacity:0}100%{opacity:0}}
@keyframes emerge-in{from{opacity:0;transform:translateY(5px) scale(.96)}}
@keyframes dimple{from{clip-path:circle(0% at 50% 50%);box-shadow:var(--sunken)}to{clip-path:circle(150% at 50% 50%)}}

@keyframes float{50%{translate:0 -7px}}
@keyframes contact{50%{scale:.82;opacity:.6}}
@keyframes halo{50%{scale:1.07;opacity:.73}}
@keyframes glow{50%{filter:brightness(1.12)}}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes reveal{to{opacity:1;transform:scale(1) translateX(0)}}
@keyframes wave{0%,12%{opacity:.25;transform:scale(.8)}50%{opacity:.9}100%{opacity:.13;transform:scale(1.13)}}
@keyframes current{to{stroke-dashoffset:-24}}
@keyframes shrink{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes room-glow{50%{opacity:.45}}
@keyframes rise{from{transform:translateY(6px);opacity:0}}
@keyframes ignite{to{transform:scale(70);opacity:0}}

@media(max-width:950px){.entity-grid,.overview,.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.connection{display:none}.nav button{padding-inline:11px}}
@media(max-width:480px){.cards{grid-template-columns:1fr}.cards.blind-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.blind-cards .blind{padding:12px}.blind-cards .blind-art{max-width:112px}.blind-cards .value{font-size:17px}.blind-cards .blind-ctl{flex-wrap:wrap;justify-content:space-between;gap:6px}.blind-cards .cover-pos{flex:1 1 100%}.blind-cards .blind-ctl .round{width:36px;height:36px}.nav{overflow-x:auto;scrollbar-width:none}.nav button{flex:none!important}}
@media(max-width:730px){.rooms{grid-template-columns:repeat(2,minmax(0,1fr))}.activity{grid-template-columns:1fr}.stage{min-height:300px}.orb-zone{min-height:298px}.stage-copy{padding-left:24px}.stage-foot{left:24px}.clock{font-size:clamp(54px,12vw,78px)}}
@media(max-width:480px){
  .aura{padding-inline:13px}.top{flex-wrap:wrap;gap:0;padding:10px 0 6px;min-height:0;margin-bottom:12px}.top-right{order:1}.nav{order:2;width:100%;margin-top:8px}.nav button{flex:1;padding-inline:8px}
  .stage{border-radius:22px;grid-template-columns:1fr 112px;min-height:0}.orb-zone{min-height:132px;margin-right:4px}.stage-copy{padding:14px 0 14px 15px}.clock{font-size:44px;margin:2px 0 1px}.stage-foot{display:none!important}.orbit{opacity:.45}.date{font-size:9px;gap:5px;letter-spacing:.07em}.date::before{width:10px}
  .stage-copy:not(.is-event) .headline{font-size:20px}.headline{font-size:clamp(22px,6vw,30px)}#summary{gap:5px;margin-top:9px}.state-chip{padding:3px 7px;font-size:10px}.state-chip svg{width:11px;height:11px}
  .stage-foot{left:14px;right:11px;min-height:36px;font-size:10px}.stage-foot button{min-height:27px;font-size:10px;padding:4px 9px}.weather svg{width:12px;height:12px}
  .orb{width:64px}.orbit,.orbit-halo{width:150px}.orb-caption{display:none}.orb-contact{top:76%;width:52px;height:10px}.scene{inset:6% -6%}.stage[data-awake=true] .orb{--orb-x:-60%;--orb-y:55%;--orb-size:.4}.stage-copy.is-event .headline{font-size:22px;margin-top:6px}
  .presets{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px -13px 0;padding:6px 13px 12px;scrollbar-width:none}.presets::-webkit-scrollbar{display:none}.preset{flex:none}.preset{padding:8px 12px 8px 10px;font-size:12.5px;border-radius:14px}.preset svg{width:15px;height:15px}
  .overview,.rooms{gap:12px}.tile{border-radius:19px;padding:12px 12px 14px}.overview .tile{min-height:178px}.label{font-size:12px}.label svg{width:24px;height:24px;padding:4px}.arrow{top:9px;right:9px;width:24px;height:24px}.arrow svg{width:11px;height:11px}
  .dial{width:84px;height:72px}.dial .mid{inset:21px 0 auto}.dial .mid b{font-size:19px}.dial .mid span{font-size:9px}.round{width:30px;height:30px;font-size:15px}.climate-row{gap:0}
  .section-head h2{font-size:24px}.room{min-height:104px}.bulb{top:6px;right:6px;width:42px;height:42px}.bulb::after{content:'';position:absolute;inset:-1px;border-radius:50%}.stage[data-awake=true] .close-x{display:grid}.room .label{max-width:calc(100% - 46px)}.room .tile-art{width:88px;height:65px}.entity-grid{grid-template-columns:1fr}.room-banner{padding:14px 110px 14px 16px}.room-banner .tile-art{width:125px;height:100px;right:0}}
/* ---------- Dom na niskich, szerokich ekranach (tablet na ścianie) ---------- */
.aura[data-header=hidden] .stage:not([data-awake=true]):not([data-mood=alert]){display:none}
@media(min-width:481px){
  .aura[data-fit] .stage{min-height:var(--stage-h)}
  .aura[data-fit] .orb-zone{min-height:calc(var(--stage-h) - 2px)}
  .aura[data-fit] .orb{width:min(clamp(80px,18vw,207px),calc(var(--stage-h) * .52))}
  .aura[data-fit] :is(.orbit,.orbit-halo){width:min(93%,424px,calc(var(--stage-h) * 1.08))}
  .aura[data-fit] .clock{font-size:clamp(46px,min(9.3vw,calc(var(--stage-h) * .27)),109px)}
  .aura[data-short] .stage{grid-template-columns:1.5fr .7fr;border-radius:27px}
  .aura[data-short] .stage-copy{padding:14px 0 52px 32px}
  .aura[data-short] .clock{margin:1px 0}
  .aura[data-short] .stage-copy:not(.is-event) .headline{font-size:clamp(19px,2vw,24px)}
  .aura[data-short] .stage-copy.is-event .headline{font-size:clamp(22px,2.6vw,30px);margin-top:6px;max-width:30ch}
  .aura[data-short] #summary{margin-top:8px}
  .aura[data-short] .stage-foot{left:32px;min-height:40px}
  .aura[data-short] .orb-caption{display:none}
  .aura[data-short] .orb-contact{display:none}
  .aura[data-mini] .stage{grid-template-columns:1fr 190px;border-radius:24px}
  .aura[data-mini] .orb{width:min(84px,calc(var(--stage-h) * .46))}
  .aura[data-mini] .stage-copy{padding:12px 0 46px 26px}
  .aura[data-mini] .stage-copy:not(.is-event){display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:22px;align-content:center;align-items:center}
  .aura[data-mini] .stage-copy:not(.is-event) .clock{grid-row:1 / span 2;grid-column:1;font-size:58px;padding-right:.09em}
  .aura[data-mini] .stage-copy:not(.is-event) .date{grid-column:2;grid-row:1;align-self:end}
  .aura[data-mini] .stage-copy:not(.is-event) .headline{grid-column:2;grid-row:2;align-self:start;max-width:none}
  .aura[data-mini] .stage-copy:not(.is-event) #summary{grid-column:1 / -1;margin-top:6px}
  .aura[data-mini] .stage-foot{left:26px;min-height:38px}
}
@media(min-width:951px) and (max-height:900px) and (orientation:landscape){
  .aura:not([data-header=full]) :is(.top){margin-bottom:6px}
  .aura:not([data-header=full]) .presets{margin-top:14px}
  .aura:not([data-header=full]) #home > .section{margin-top:16px}
  .aura:not([data-header=full]) #home > .section > .section-head{margin-bottom:8px}
  .aura:not([data-header=full]) #home > .section > .section-head h2{font-size:23px}
  .aura:not([data-header=full]) .overview{gap:14px;padding-bottom:6px}
  .aura:not([data-header=full]) .overview .tile{min-height:170px;padding:13px 15px 14px}
}
.aura[data-row5] .overview[data-n='5']{grid-template-columns:repeat(5,minmax(0,1fr))}
.aura[data-row5] .overview[data-n='5'] .dial{width:94px;height:80px}
.aura[data-row5] .overview[data-n='5'] .dial .mid{inset:24px 0 auto}
.aura[data-row5] .overview[data-n='5'] .dial .mid b{font-size:21px}
.aura[data-row5] .overview[data-n='5'] .round{width:34px;height:34px}
.aura[data-row5] .overview[data-n='5'] .value{font-size:clamp(22px,2.3vw,30px)}
.card-list{display:grid;gap:9px;width:100%}
.card-list .f1-row.done b{opacity:.6}
.card-list .round{width:38px;height:38px;font-size:13px}
.card-list .round:disabled{opacity:.35}
.tab-toggles .round{width:38px;height:38px;font-size:13px;flex:none}
.tab-toggles .round:disabled{opacity:.35}
.card-list .toggle{margin-right:0;width:38px;height:38px}

/* Rozmiar ilustracji jest ustawieniem widoku na tym urządzeniu. */
.page-hero-head{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;gap:10px}
.page-hero-head .page-title{min-width:0}
.page-hero-tools{position:relative;flex:none}
.inner:not(:has(.sizeable-hero)) .page-hero-tools{display:none}
.page-hero-tools summary{display:grid;place-items:center;width:40px;height:40px;padding:0;cursor:pointer;list-style:none}
.page-hero-tools summary svg{width:17px;height:17px}
.page-hero-tools summary::-webkit-details-marker{display:none}
.page-hero-tools summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.page-hero-tools[open] summary{color:var(--accent)}
.page-hero-options{position:absolute;z-index:2;right:0;top:calc(100% + 8px);min-width:max-content;padding:8px;border-radius:19px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm)}
.page-hero-options .preset{min-height:40px}
[data-hero-size="small"] .sizeable-hero{min-height:0;grid-template-columns:minmax(0,1fr) clamp(104px,39%,365px);border-radius:26px}
[data-hero-size="small"] .sizeable-hero :is(.wx-copy,.f1-copy){padding:18px 0 18px 24px;min-width:0}
[data-hero-size="small"] .sizeable-hero :is(.page-scene-value,.energy-main,.wx-temp,.f1-name){font-size:clamp(24px,4vw,38px);overflow-wrap:anywhere}
[data-hero-size="small"] .sizeable-hero .wx-cond{font-size:clamp(14px,2.8vw,21px)}
[data-hero-size="small"] .sizeable-hero .chips{margin-top:7px}
[data-hero-size="small"] .sizeable-hero > :is(.wx-scene,.f1-art){width:100%;height:clamp(86px,17vw,156px);max-height:156px;align-self:center;margin:0;padding:4px}
[data-hero-size="small"] .sizeable-hero .f1-cd{gap:6px;margin-top:3px}
[data-hero-size="small"] .sizeable-hero .f1-cd div{min-width:0;padding:4px 9px}
[data-hero-size="small"] .sizeable-hero .f1-cd b{font-size:19px}
[data-hero-size="hidden"] .sizeable-hero{display:block;min-height:0;margin:7px 0 16px;border-radius:19px;box-shadow:var(--sunken-sm)}
[data-hero-size="hidden"] .sizeable-hero :is(.wx-copy,.f1-copy){display:flex;flex-direction:row;align-items:baseline;flex-wrap:wrap;gap:4px 12px;padding:11px 16px}
[data-hero-size="hidden"] .sizeable-hero > :is(.wx-scene,.f1-art),
[data-hero-size="hidden"] .sizeable-hero :is(.chips,.note-line,.f1-cd,.f1-badge,.f1-eye){display:none}
[data-hero-size="hidden"] .sizeable-hero :is(.page-scene-value,.energy-main,.wx-temp,.f1-name){font-size:clamp(16px,3.8vw,21px);line-height:1.2;letter-spacing:-.035em}
[data-hero-size="hidden"] .sizeable-hero .wx-cond{font-size:14px;letter-spacing:normal;color:var(--muted)}
@media(max-width:540px){
  [data-hero-size="small"] .sizeable-hero :is(.wx-copy,.f1-copy){padding:14px 0 14px 16px}
  [data-hero-size="small"] .sizeable-hero .state-chip{font-size:10.5px;white-space:normal}
  [data-hero-size="small"] .sizeable-hero .f1-cd{flex-wrap:wrap}
  .page-hero-options{min-width:0;width:max-content;max-width:calc(100vw - 32px);flex-wrap:wrap}
}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.scene svg{opacity:1;transform:none}.scene .beam,.room-banner .drawing{stroke-dashoffset:0}.signal-progress{display:none}}
`;

const glyphs = {
  bullets:'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01',
  plane:'M21 15.5 13.5 11V5.5a1.5 1.5 0 0 0-3 0V11L3 15.5v2l7.5-2.3V19L8.5 20.5V22l3.5-1 3.5 1v-1.5L13.5 19v-3.8l7.5 2.3z',
  chart:'M5 19V13 M10 19V9 M15 19v-4 M20 19V5',
  star:'m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z',
  ball:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7.6l3.6 2.6-1.4 4.2H9.8L8.4 10.2z M12 7.6V3.2 M15.6 10.2l4.2-1.4 M14.2 14.4l2.6 3.6 M9.8 14.4l-2.6 3.6 M8.4 10.2 4.2 8.8',
  plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  tv:'M3 6h18v12H3z M8 21h8 M12 18v3', speaker:'M7 3h10v18H7z M12 15.5a2.5 2.5 0 1 0 0 .1 M12 7.5h.01', soundbar:'M2 10h20v5H2z M6 12.5h.01 M10 12.5h.01 M14 12.5h.01 M18 12.5h.01 M5 17h2 M17 17h2',
  radio:'M4 9h16v11H4z M8 9l9-5 M8 14.5a2 2 0 1 0 0 .1 M14 13h3 M14 16h3', receiver:'M3 8h18v9H3z M7.5 12.5a2 2 0 1 0 0 .1 M12 11h6 M12 14h4 M5 17v2 M19 17v2', mediaOther:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M10 9v6l5-3z',
  play:'M8 5.5v13l11-6.5z', pause:'M8 5h3v14H8z M13 5h3v14h-3z', stop:'M7 7h10v10H7z', prev:'M7 5v14 M18 6l-9 6 9 6z', next:'M17 5v14 M6 6l9 6-9 6z', minus:'M6 12h12', plus:'M6 12h12 M12 6v12',
  pin:'M9 3h6l-1 6 3 3v2H7v-2l3-3z M12 14v7', eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  tune:'M4 7h9 M17 7h3 M15 5v4 M4 12h3 M11 12h9 M9 10v4 M4 17h11 M19 17h1 M17 15v4', pylon:'M12 3 7.5 21 M12 3l4.5 18 M9 8h6 M6 6h12 M8.4 13h7.2 M8.4 13l8.1 8 M15.6 13l-8.1 8',
  chevUp:'M6 14l6-6 6 6', chevDown:'M6 10l6 6 6-6', square:'M7.5 7.5h9v9h-9z', cross:'M7 7l10 10 M17 7 7 17',
  car:'M5 14.5l1.6-4.3A2 2 0 0 1 8.5 9h7a2 2 0 0 1 1.9 1.2L19 14.5 M4 14.5h16v3.5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V17H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z M7.5 15.8h.01 M16.5 15.8h.01',
  battery:'M4 8h13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z M20 10.5v3 M6.5 11v2 M9.5 11v2',
  more:'M6.6 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z M13.4 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z M20.2 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z',
  blinds:'M4 4.5h16 M5.5 4.5v15h13v-15 M5.5 8.5h13 M5.5 12.5h13 M5.5 16.5h13 M12 19.5v2',
  lock:'M7.5 11V8a4.5 4.5 0 0 1 9 0v3 M5.5 11h13v9.5h-13z M12 14.5v2.5',
  person:'M12 11.5a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6z M4.5 20.5a7.5 7.5 0 0 1 15 0',
  heart:'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z',
  steps:'M8.5 3.5c1.8 0 2.6 2 2.3 4.4-.3 2-1 3.2-2.3 3.2s-2-1.2-2.3-3.2C5.9 5.5 6.7 3.5 8.5 3.5z M6.6 13.5h3.8l-.3 2.6a1.6 1.6 0 0 1-3.2 0z M15.5 8c1.8 0 2.6 2 2.3 4.4-.3 2-1 3.2-2.3 3.2s-2-1.2-2.3-3.2c-.3-2.4.5-4.4 2.3-4.4z M13.6 18h3.8l-.3 1.6a1.6 1.6 0 0 1-3.2 0z',
  coffee:'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16 M8 3.5c-.8 1 .8 2 0 3m3-3c-.8 1 .8 2 0 3m3-3c-.8 1 .8 2 0 3 M4 21h14',
  calendar:'M4 6.5h16v13.5H4z M4 10.5h16 M8.5 4v4.5m7-4.5v4.5 M8 14h2m3 0h2m-7 3h2',
  vacuum:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M7.5 9.5h9 M12 14.5h.01 M12 4v2.5',
  home:'M3 11 12 3l9 8v9H3z M9 20v-6h6v6', rooms:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  light:'M8 16c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7 M8 17h8 M9 21h6', thermo:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z M12 10v7',
  bolt:'m13 2-9 12h7l-1 8 10-12h-8z', shield:'M12 3 20 6v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M9 12l2 2 4-4',
  sofa:'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3 M5 11a2 2 0 0 0-3 2v5h20v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-1-2 M5 18v2m14-2v2',
  kitchen:'M4 3v7a3 3 0 0 0 6 0V3 M7 3v18 M17 3c-2 2-3 6-3 10h4V3z M18 13v8', bed:'M3 6v14m18-7v7 M3 13h18v5H3 M6 13V9h5v4 M11 9h7a3 3 0 0 1 3 3v1',
  bath:'M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z M5 12V5a2 2 0 0 1 4 0 M7 19l-1 2m11-2 1 2', wash:'M4 3h16v18H4z M4 8h16 M7 5.5h1m3 0h1 M16 14.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  door:'M3 21h18 M6 21V4h12v17 M10 13h1', weather:'M5 17a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z',
  moon:'M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z', sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2 M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  power:'M12 2v9 M7 5a8 8 0 1 0 10 0', arrow:'M5 12h14m-6-6 6 6-6 6', sensor:'M3 12h4l3-7 4 14 3-7h4', device:'M4 5h16v12H4z M8 21h8m-4-4v4',
  fan:'M12 12c-6 0-8-5-4-7 3-1 5 2 4 7 4-4 9-3 8 1-1 4-5 3-8-1-1 6-5 8-7 4-1-3 2-5 7-4z', water:'M12 3c2 4 6 7 6 12a6 6 0 0 1-12 0c0-5 4-8 6-12z',
  bell:'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5z M10 21h4', spark:'M12 3v4m0 10v4M3 12h4m10 0h4 M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  tree:'M12 3 6 10h3l-5 6h16l-5-6h3z M12 16v5', sunrise:'M3 18h18 M7 18a5 5 0 0 1 10 0 M12 4v4 M5 9l2 2m12-2-2 2',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15l1.6 1.2-2 3.5-1.9-.8a7 7 0 0 1-1.6.9L15.2 22h-4l-.3-2.2a7 7 0 0 1-1.6-.9l-1.9.8-2-3.5L7 15a7 7 0 0 1 0-1.9L5.4 12l2-3.5 1.9.8a7 7 0 0 1 1.6-.9L11.2 6h4l.3 2.2a7 7 0 0 1 1.6.9l1.9-.8 2 3.5-1.6 1.2a7 7 0 0 1 0 2z',
  fire:'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z',
  flag:'M5 21V3.5 M5 4h14v9H5 M5 4h3.5v3H5zM12 4h3.5v3H12zM8.5 7H12v3H8.5zM15.5 7H19v3h-3.5zM5 10h3.5v3H5zM12 10h3.5v3H12z', trophy:'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M8 21h8 M9 17h6v4H9z',
  bin:'M6.6 8h10.8l-1 11.9a1.8 1.8 0 0 1-1.8 1.6H9.4a1.8 1.8 0 0 1-1.8-1.6z M4.6 8h14.8 M9.6 8V5.6c0-.7.5-1.2 1.2-1.2h2.4c.7 0 1.2.5 1.2 1.2V8 M10.4 11.4v6.4M13.6 11.4v6.4',
  rain:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 16l-1 4m5-4-1 4m5-4-1 4', snow:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 17.5h.01M12 19.5h.01M16 17.5h.01M10 21.5h.01M14 21.5h.01',
  storm:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M12 14l-2 4h4l-2 4', fog:'M4 8h16M3 12h18M5 16h14M7 20h10', wind:'M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8',
  partly:'M8 3v1.5M3.5 5.5l1 1M2 10h1.5 M12.5 9.5A4 4 0 0 0 5 11.5 M9 20a4 4 0 1 1 1-8 5 5 0 0 1 9 2 3 3 0 0 1 0 6z', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v5l3 2',
  check:'M5 12.5l4.5 4.5L19 7.5',
  film:'M4 5h16v14H4z M8 5v14m8-14v14 M4 9h4m8 0h4M4 15h4m8 0h4', out:'M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10',
};
const art = {
  bins:'M61 44h29l4 5H57z M68 44v-4h15v4 M61 49l3 24h23l3-24 M70 54v14m9-14v14 M65 76a3 3 0 1 0 6 0a3 3 0 1 0-6 0'
    + ' M101 31h33l4 6H97z M109 31v-5h16v5 M101 37l4 36h25l4-36 M111 43v25m12-25v25 M123 77a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M54 81h85',
  blinds:'M34 8h80v64H34z M34 16h80 M38 24h72 M38 31h72 M38 38h72 M38 45h72 M74 72v6 M20 78h108 M26 8h96',
  light:'M18 5h104 M50 5v23 M94 5v31 M38 39q12-17 24 0z M82 47q12-17 24 0z M47 39a3 3 0 0 0 6 0 M91 47a3 3 0 0 0 6 0 M42 46l-5 9 M50 48v11 M58 46l5 9 M86 54l-5 9 M94 56v11 M102 54l5 9 M133 81V38 M124 37h18l-3-10h-12z M126 81h14 M10 81h112',
  shield:'M74 5l34 11v24c0 22-13 34-34 42-21-8-34-20-34-42V16z M74 13l26 8v19c0 17-10 26-26 33-16-7-26-16-26-33V21z M63 42h22v17H63z M67 42v-5a7 7 0 0 1 14 0v5 M74 48v5 M18 81h30m52 0h30',
  rooms:'M10 82V38h33V11h49v26h48v45 M43 38h49v44 M92 60h48 M10 62h33',
  // torba z zakupami i listą (kafelek Zakupy na Domu)
  shop:'M62 36h40l6 42H56z M72 36v-5a10 10 0 0 1 20 0v5 M68 50h4m6 0h14 M68 58h4m6 0h10 M68 66h4m6 0h12 M48 81h96',
  // piłka przed bramką z siatką (kafelek Piłki na Domu)
  ball:'M66 78V24h74v54 M66 24l10 8h54l10-8 M76 32v46 M130 32v46 M89 32v46 M103 32v46 M117 32v46 M76 45h54 M76 58h54 M76 70h54'
    + ' M24 64a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M38 58l5 4-2 6h-6l-2-6z M38 58v-8 M43 62l7-3 M41 68l4 6 M35 68l-4 6 M33 62l-7-3 M8 81h136',
};
const roomArt = {
  printer3d:['M12 78h124 M34 70h82v8H34z M46 70V18h58v52 M46 24h58 M51 39h48 M70 34h14v13H70z M75 47h4l-2 5z M58 64h38v5H58z M67 64l3-9h14l4 9 M104 28h11v13h-11 M39 73h12'],
  catCorner:['M12 78h124 M49 77c-7-3-9-9-9-15 0-7 4-14 10-19 M50 43l-1-17 12 8q7-3 14 0l11-8-1 16q5 12-7 17l5 18H49 M61 75v-9 M50 75c-17 3-26-4-23-14 M58 43h3m13 0h3 M65 49l3 2 3-2 M51 49l-9-2m41 2 9-2 M96 66h29l-4 11h-21z'],
  stairs:['M12 78h124 M25 19l89 50 M34 29v9h16v9h16v9h16v9h16v13 M112 78V59h19v19 M112 68h19'],
  garage:['M12 78h125 M26 78V37l49-28 49 28v41 M41 78V45h69v33 M41 53h69m-69 8h69m-69 8h69 M71 74h9'],
  wc:['M15 78h123 M45 51h45v5H45z M47 56q6 15 22 15h17v7H63l3-7 M90 54V20h22v34z M97 19v-3h9v3'],
  yard:['M12 78h126 M105 78V54 M105 55a14 14 0 1 0 0-28 14 14 0 0 0 0 28 M24 77V57l5-5 5 5v20m8 0V57l5-5 5 5v20m8 0V57l5-5 5 5v20 M22 63h51m-51 8h51 M76 78a9 9 0 0 1 18 0'],
  dining:['M12 78h126 M43 47h65m-58 0v31m51-31v31 M28 35v43m0-23h13v23m81-43v43m0-23h-13v23 M75 6v14m-12 8q12-16 24 0z M72 46v-7q3-7 6 0v7'],
  entry:['M12 78h126 M22 18h56 M34 18v5 M52 18v5 M70 18v5 M34 24l-11 7v27h22V31z M29 27l5 7 5-7 M34 34v24 M52 24l-6 16h12z M48 33h8 M63 33h14 M65 33q5-10 10 0 M94 32a12 16 0 1 0 24 0 12 16 0 1 0-24 0 M86 56h42v5H86z M90 61v17m34-17v17 M26 78q1-7 9-7h4q3 0 3 7 M50 78q1-7 9-7h4q3 0 3 7','M97 32a9 13 0 1 0 18 0 9 13 0 1 0-18 0z'],
  office:['M12 78h126 M26 52h96 M32 52v26m84-26v26 M90 52v14h26 M90 59h26 M50 18h44v28H50z M72 46v6 M64 52h16 M56 49h18 M110 52V36l8-8 M114 24l9 4-3 6-9-4z','M53 21h38v22H53z'],
  kids:['M12 78h126 M20 78V54h54v24 M20 64h54 M20 54V42q0-6 6-6h4v18 M30 46h18v8H30z M88 78V66h13v12z M101 78V66h13v12z M94 66V54h13v12z M54 6v12 M44 18h20 M47 18v8 M61 18v6 M114 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z','M114 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],
  balcony:['M12 78h126 M16 48h116 M16 52h116 M16 78V48m116 30V48 M32 52v26m16-26v26m16-26v26m16-26v26m16-26v26m16-26v26 M38 48l2-9h14l2 9 M47 39q-8-10 0-18 8 8 0 18 M47 39q-11-3-12-12 M47 39q11-3 12-12 M118 18a7 7 0 1 0-14 0 7 7 0 0 0 14 0','M118 18a7 7 0 1 0-14 0 7 7 0 0 0 14 0z'],
  boiler:['M12 78h126 M50 10h44v54H50z M58 20h28v11H58z M62 64v14m10-14v14m10-14v14 M94 28h22v50 M94 40h12v38 M28 78V44h12v34 M28 52h12 M58 40h28','M72 58q-7-6 0-14 7 8 0 14z'],
  attic:['M10 78 74 12l64 66 M74 12v8 M44 42h60 M30 58h88 M66 34a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M34 78V64h20v14 M38 64v-8h14v8 M104 78V66h18v12','M74 26a8 8 0 1 0 0 16 8 8 0 0 0 0-16z'],
  gym:['M12 78h126 M20 38h108 M36 26v24m-7-20v16 M112 26v24m7-20v16 M60 78a12 12 0 0 1 24 0z M64 69q8-16 16 0 M92 78V74h40v4','M60 78a12 12 0 0 1 24 0z'],
  front:['M12 78h126 M45 78V28h57v50 M38 25l36-13 36 13 M54 78V35h39v43 M60 43h27v16H60z M60 64h27v10H60z M57 61h4 M111 32v6m-3 0h6v8h-6z'],
  sofa:['M8 79h132 M22 73V60h102v13 M27 58V43q0-9 9-9h74q9 0 9 9v15 M27 52h-8v20m100-20h8v20 M53 34v26m41-26v26 M87 29V9h36v20z M95 15h20 M95 21h17','M34 45h12v10H34z M55 45h15v10H55z'],
  kitchen:['M12 78h126 M19 72V37h107v35 M19 51h107 M42 52v19m32-19v19m27-19v19 M31 59h6m16 0h9m21 0h9 M20 29V12h48v17z M76 29V12h50v17z M70 38h27m-16-2v-8q0-5 6-5','M20 30h48v5H20z M77 30h49v5H77z'],
  bed:['M10 79h130 M20 72V44h15V30h75v14h15v28 M20 62h105 M20 69h105 M34 47h77l14 15H20z M40 45v-9h27v9m10 0v-9h27v9 M33 23V9h82v14 M74 10v12','M37 52h72l7 8H31z'],
  bath:['M15 78h126 M18 60h113m-106 0 4 11h91l5-11 M29 71v5m91-5v5 M30 58V31q0-8 9-8h8v7 M41 32h13 M41 37v5m5-5v8m6-8v5 M82 55V13h40v42 M82 42h40m-20-29v29','M85 16h34v23H85z'],
  wash:['M14 79h124 M27 72V19h42v53z M81 72V19h42v53z M27 31h42m12 0h42 M32 25h9m45 0h9 M63 51a15 15 0 1 1-30 0 15 15 0 0 1 30 0m54 0a15 15 0 1 1-30 0 15 15 0 0 1 30 0 M34 53q6-5 13 0t14 0m28 0q6-5 13 0t14 0','M41 50a7 7 0 1 0 14 0 7 7 0 1 0-14 0z'],
  door:['M10 79h130 M44 76V18h60v58 M55 76V24l40 6v46 M84 50h5 M31 17l42-13 43 13 M27 74h15m64 0h17 M16 64l12-12m92 0 12 12','M58 31l30 5v11l-30-2z'],
  tree:['M15 76h124 M31 74V41m-13 0 13-23 13 23z M60 74V30m-17 1 17-27 17 27z M107 74V46m-18 0 18-22 18 22z M37 61l16-7m68 8 10-4 M19 66l12 5','M69 60a6 6 0 1 0 12 0 6 6 0 1 0-12 0z'],
};
const signalScenes = `
  <svg class="scene-bell" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="92" stroke-width=".7" opacity=".33"/><circle class="bell-wave" cx="170" cy="108" r="74" stroke-width=".9" opacity=".56"/><circle cx="170" cy="108" r="58" stroke-width=".6" opacity=".65"/><path class="beam" pathLength="1" d="M138 128h64l-10-14V99a22 22 0 0 0-44 0v15z M160 139q10 13 20 0 M170 70v7" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 108h18m204 0h18M170 11v11m0 172v13" opacity=".5"/></g><circle cx="246" cy="55" r="3.3" fill="currentColor"/></svg>
  <svg class="scene-laundry" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><path class="beam" pathLength="1" d="M101 187V34q0-10 10-10h118q10 0 10 10v153q0 10-10 10H111q-10 0-10-10z M101 53h138 M115 39h27 m58 0h25" stroke-width="1"/><circle cx="170" cy="110" r="47" stroke-width="1.4"/><circle cx="170" cy="110" r="37" stroke-width=".65" opacity=".5"/><g class="drum" opacity=".63"><path d="M141 121q14-19 29-8t29-9" stroke-width="1.1"/><path d="M141 128q16-17 29-7t29-10" stroke-width=".7" opacity=".65"/></g><path class="beam" pathLength="1" d="m157 171 8 8 18-18" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 73h19m186 0h19m-224 74h19m186 0h19" opacity=".5"/></g></svg>
  <svg class="scene-energy" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle cx="170" cy="110" r="64" opacity=".55" stroke-width=".75"/><path class="beam" pathLength="1" d="m177 71-29 42h21l-6 35 32-48h-22z" stroke-width="1.5" stroke-linejoin="round"/><path class="current" d="M27 110h79m128 0h79M111 58l-20-21m138 21 20-21M111 162l-20 21m138-21 20 21" stroke-width=".8"/><circle cx="27" cy="110" r="4"/><circle cx="313" cy="110" r="4"/></g></svg>
  <svg class="scene-alert" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="94" stroke-width=".7"/><circle cx="170" cy="108" r="64" stroke-width=".7" opacity=".6"/><path class="beam" pathLength="1" d="m170 72 34 64h-68z M170 94v20" stroke-width="1.5" stroke-linejoin="round"/></g><circle cx="170" cy="125" r="1.9" fill="currentColor"/></svg>
  <svg class="scene-status" viewBox="0 0 340 220"><g fill="none" stroke="currentColor" stroke-linejoin="round"><path class="beam" pathLength="1" d="M90 98v55l80 40 80-40V98 M170 138v55 M90 98l80 40 40-66-80-40z M170 138l80-40-40-26 M130 32l40 24" stroke-width="1.1"/><path d="M198 178v-30l16-8v30 M112 126l24 12v20l-24-12z M124 132v20 M112 136l24 12" stroke-width=".9" opacity=".8"/><circle cx="210" cy="104" r="6" stroke-width=".8" opacity=".7"/><path d="M170 16v10M40 152h17m226 0h17m-130 50v10" stroke-width=".7" opacity=".65"/></g><circle class="status-dot" cx="210" cy="160" r="3.4" fill="currentColor"/><circle class="status-dot" cx="124" cy="142" r="2.6" fill="currentColor"/></svg>`;
/* ---------- język: polski (teksty w kodzie) albo angielski (słownik EN, klucz = polski tekst) ---------- */
let LANG = 'pl';
const EN = {
  'Duża liczba na kafelku Energia':'Big number on the Energy tile','Np. pobór z sieci zamiast poboru domu. Wykres pod liczbą pokazuje ten sam czujnik.':'For example grid import instead of home use. The chart under the number shows the same sensor.',
  'Piłka nożna to „Soccer”. „Football” to futbol amerykański.':'Football (soccer) is under "Soccer". "Football" is American football.',
  'Schowanych: {n}. Nie są pokazywane w Aura domu.':'Hidden: {n}. They are not shown in Aura domu.','Pokaż listę ({n})':'Show list ({n})',
  '„Szacunek” to wyliczenie ze stałej ceny; pozostałe kwoty to odczyty z Home Assistant.':'"Estimate" is calculated from the fixed price; the other amounts are readings from Home Assistant.',
  'Nazwa zakładki':'Tab name','Zmień nazwę':'Rename','Zmień nazwę: {n}':'Rename: {n}','Zapis: Twoje konto HA, wszystkie urządzenia. Puste pole przywraca nazwę domyślną.':'Saved to your HA account, all devices. An empty field restores the default name.',
  'Zakupy':'Shopping','Listy zakupów':'Shopping lists','Wszystkie listy z Home Assistant':'All lists from Home Assistant','Wybierz listy':'Choose lists','Wszystko kupione':'All bought','{n} listy':'{n} lists','Dopisz…':'Add…','Lista jest pusta.':'The list is empty.','Kupione':'Bought','Wyczyść kupione':'Clear bought','Nie udało się zmienić listy.':'Could not change the list.','rzecz':'item','rzeczy':'items',
  'Powitanie':'Greeting','pora dnia i imię':'time of day and name','Np. czujnik szablonu z HA, który wita domowników po imieniu. Przydaje się na tablecie z kontem technicznym.':'For example an HA template sensor that greets people by name. Useful on a tablet with a technical account.',
  'Ładowanie':'Charging','Jazda':'Driving','Cofanie':'Reversing','Naładowane':'Charge complete','Podłączone':'Plugged in','Zaparkowane':'Parked','uśpione':'asleep','Pełne za':'Full in','Limit ładowania':'Charge limit','Dodano':'Added','Ostatnie ładowanie':'Last charge','Zamki':'Locks','Tryb strażnika':'Sentry mode','Włączony':'On','Kabina':'Cabin','klimatyzacja włączona':'climate on','na zewnątrz':'outside','Opony':'Tyres','sprawdź':'check','Przebieg':'Odometer','Oprogramowanie':'Software','aktualizacja gotowa':'update ready','Przedni bagażnik':'Frunk','Bagażnik':'Boot',
  'Usuń':'Remove','Dodaj drużynę':'Add team','Chwilę…':'One moment…','Najpierw zainstaluj Team Tracker w Marketplace (dawniej HACS) i uruchom ponownie Home Assistant.':'Install Team Tracker from Marketplace (formerly HACS) first and restart Home Assistant.','Ta drużyna jest już dodana.':'This team is already added.','Nie udało się: {r}':'Could not do it: {r}',
  'Znajdź drużynę':'Find a team','Wybierz drużynę':'Choose a team','Drużyna':'Team','Własna liga':'Custom league','Zawodnik':'Athlete','Nazwa drużyny, np. Legia':'Team name, for example Arsenal','Skrót drużyny (np. LEG)':'Team abbreviation (for example ARS)','Nazwa (opcjonalnie)':'Name (optional)',
  'Nie znaleziono drużyny. Spróbuj innej nazwy.':'No team found. Try another name.','Nie udało się pobrać listy drużyn.':'Could not get the list of teams.','Dalej':'Next','Dodano: {n}':'Added: {n}','Drużyny dodaje administrator Home Assistant (Team Tracker).':'Teams are added by a Home Assistant administrator (Team Tracker).','Śledzone drużyny':'Followed teams','Stuknij ponownie, aby usunąć':'Tap again to remove','Usunięto':'Removed',
  'Słabe baterie':'Low batteries','Poniżej {n}%':'Below {n}%','Wycisz':'Mute','Wyciszona':'Muted','Ekran główny':'Home screen','Pokazuj chip słabych baterii':'Show the low battery chip',
  'Wyciszona bateria nie liczy się do chipa na ekranie głównym. Nadal widać ją w zakładce Ochrona.':'A muted battery is not counted in the chip on the home screen. It still shows on the Security tab.',
  'Widoczny':'Visible','Adres na zakładce Osoby':'Address on the People tab','Ulica i miasto z aplikacji HA na telefonie. Domyślnie ukryte, bo pulpit mogą widzieć goście.':'Street and town from the HA app on the phone. Hidden by default, because guests may see the dashboard.',
  'Osoby':'People','osoba':'person','osób':'people','Bateria telefonu':'Phone battery','Ładuje się':'Charging','od {t}':'since {t}','Brak czujnika lokalizacji':'No location sensor','W domu: {n}':'At home: {n}','Poza domem: {n}':'Away: {n}','Włącz w aplikacji HA: {s}':'Enable in the HA app: {s}','Brak osób w Home Assistant.':'No people in Home Assistant.',
  'Czas trwania':'Duration',
  'Program':'Programme','Wybierz program':'Choose a programme','Włącz zdalny start na urządzeniu, aby uruchomić program z Aury.':'Turn on remote start on the appliance to start a programme from Aura.',
  'Ekspres do kawy':'Coffee machine','Piekarnik':'Oven','Kawa gotowa':'Coffee is ready','Pieczenie zakończone':'Baking finished',
  'Wybierz czujnik zbiorczy albo jego składowe, żeby nie liczyć poboru dwa razy.':'Select the total sensor or its components to avoid counting power twice.',
  'Wybrane czujniki mocy':'Selected power sensors',
  'Zapisz':'Save','Miesiąc':'Month',
  'Koszt poboru z sieci. Średnia obejmuje dni od początku miesiąca, w tym dzisiejszy dzień.':'Grid import cost. The average covers the elapsed calendar days this month, including today.',
  'Koszty energii':'Energy costs',
  'Średni dzienny koszt w miesiącu':'Average daily cost this month',
  'Koszt prądu w miesiącu':'Electricity cost this month',
  'Koszt prądu dziś':'Electricity cost today',
  'Całkowite zużycie domu w miesiącu':'Total home consumption this month',
  'Całkowite zużycie domu dziś':'Total home consumption today',
  'Koszty urządzeń':'Device costs',
  'Szacunek':'Estimate',
  'Stała cena daje szacunek. Do taryf dynamicznych użyj statystyki kosztu z HA.':'A fixed rate gives an estimate. For dynamic tariffs use a Home Assistant cost statistic.',
  'Statystyka narastającego kosztu':'Cumulative cost statistic',
  'Statystyka zużycia domu':'Home consumption statistic',
  'Statystyka poboru z sieci':'Grid import statistic',
  'Kod waluty (np. EUR)':'Currency code (e.g. EUR)',
  'Stała cena za kWh':'Fixed price per kWh',
  'Ustawienia kosztów energii':'Energy cost settings',
  'Zapisano ustawienia kosztów.':'Cost settings saved.',
  'Nie udało się zapisać ustawień kosztów.':'Could not save cost settings.',
  'Sprawdź stawkę, walutę i identyfikatory statystyk.':'Check the rate, currency and statistic IDs.',
  // menu i ekran główny
  'Widoki dashboardu':'Dashboard views','Dom':'Home','Pokoje':'Rooms','Klimat':'Climate','Ogrzewanie':'Heating','Pogoda':'Weather','Energia':'Energy','Ochrona':'Security','Kosze':'Bins','Ustawienia':'Settings','Formuła 1':'Formula 1',
  'Status domu':'Home status','Aktualny czas':'Current time','Pokaż zdarzenie lub stan domu':'Show event or home status','Pobór prądu':'Power draw','Zamknij podgląd':'Close preview','Zamknij podgląd zdarzenia':'Close event preview',
  'Sceny':'Scenes','Teraz':'Now','Wszystkie pokoje':'All rooms','Ostatnie zdarzenia':'Recent events','Przełącz pokój':'Switch room','Zamknij':'Close',
  'Spokojnej nocy':'Good night','Dzień dobry':'Good morning','Miłego popołudnia':'Good afternoon','Dobry wieczór':'Good evening','Bez pokoju':'No room',
  'Wykryto alarm':'Alarm detected','wł.':'on','grzeje':'heating','Kosze dziś':'Bins today','Kosze jutro':'Bins tomorrow','Światła':'Lights','Ogrzewanie pracuje':'Heating is on','Stan urządzeń i pomieszczeń':'Devices and rooms',
  'Uwaga':'Attention','Dom odpoczywa':'Home is resting','Dom pracuje':'Home is busy','Spokojnie':'All calm',
  '{n} w pokojach':'{n} in rooms','światło':'light','światła':'lights','świateł':'lights','Zgaś wszystkie':'Turn all off','Zapal wszystkie':'Turn all on','tanio':'cheap','średnio':'average','drogo':'expensive','Brak czujnika mocy':'No power sensor',
  'czujnik':'sensor','czujniki':'sensors','czujników':'sensors','Okna zamknięte':'Windows closed','Pozostałe okna zamknięte':'Other windows closed','Brak odczytu okien':'No window readings','Brak odczytu':'No reading','i {n} więcej':'and {n} more',
  'Pokaż':'Show','Brak termostatu':'No thermostat','wyłączone':'off','cel':'target','Obniż temperaturę':'Lower temperature','Podwyższ temperaturę':'Raise temperature',
  'Zgaszone':'All off','Brak urządzeń':'No devices','encja':'entity','encje':'entities','encji':'entities','Otwórz':'Open','Zgaś światła':'Turn off lights','Zapal światła':'Turn on lights',
  'Brak pomieszczeń. Dodaj listę „rooms” w konfiguracji karty.':'No rooms. Add a “rooms” list to the card configuration.',
  'Dane demonstracyjne':'Demo data','Połączono z HA':'Connected to HA','Brak połączenia':'Offline','Włącz jasny motyw':'Switch to light theme','Włącz ciemny motyw':'Switch to dark theme',
  'pomieszczenie':'room','pomieszczenia':'rooms','pomieszczeń':'rooms','pomieszczeniu':'room','pomieszczeniach':'rooms','{n} wł. świateł':'{n} lights on','wszystkie światła zgaszone':'all lights off',
  'Brak połączenia z Home Assistantem':'No connection to Home Assistant','Zdarzenie':'Event','Energia · na żywo':'Energy · live','Stan domu':'Home status','Chwilowy pobór mocy domu':'Current power draw of the house',
  // stany encji
  'Brak encji':'No entity','Brak encji w HA':'Entity not found in HA','O':'At','Ostatnio':'Last','Wykryto':'Detected','Wykryto obecność':'Presence detected','Brak wykrycia':'Clear','Brak stanu':'No state',
  'Niedostępne':'Unavailable','Nieznany stan':'Unknown','Wł.':'On','Wył.':'Off','Grzanie':'Heat','Chłodzenie':'Cool','Grzanie i chłodzenie':'Heat/cool','Bezczynne':'Idle','Grzeje':'Heating','Chłodzi':'Cooling','Osuszanie':'Dry','Nawiew':'Fan only',
  'Otwarte':'Open','Zamknięte':'Closed','Zamknięty':'Locked','Odblokowany':'Unlocked','Rozbrojony':'Disarmed','Uzbrojony w domu':'Armed home','Uzbrojony poza domem':'Armed away','Tryb nocny':'Armed night','Odtwarzanie':'Playing','Wstrzymane':'Paused',
  'W domu':'Home','Poza domem':'Away','W stacji':'Docked','Sprząta':'Cleaning','Wraca':'Returning','Aktywne':'Active','Zakończone':'Finished','Czuwanie':'Standby','Doskonała':'Excellent','Dobra':'Good','Umiarkowana':'Moderate','Słaba':'Poor','Bardzo słaba':'Very poor',
  'Zakończony':'Finished','Błąd':'Error','Pracuje':'Running','Drukuje':'Printing','Przygotowanie':'Preparing','Pauza':'Paused','Gotowe':'Ready',
  'Noc':'Night','Urlop':'Vacation','Uzbrojony':'Armed','Uzbrajanie':'Arming','Oczekuje':'Pending',
  'Pochmurno':'Cloudy','Częściowe zachmurzenie':'Partly cloudy','Deszcz':'Rain','Ulewa':'Pouring','Słonecznie':'Sunny','Pogodna noc':'Clear night','Śnieg':'Snow','Mgła':'Fog','Wietrznie':'Windy',
  'Wyjątkowe warunki':'Exceptional','Grad':'Hail','Burza':'Thunderstorm','Burza z deszczem':'Thunderstorm with rain','Deszcz ze śniegiem':'Sleet','Wietrznie, chmury':'Windy and cloudy',
  // pokój i urządzenia
  'Zasilanie':'Power','Jasność':'Brightness','{on} z {n} wł.':'{on} of {n} on','Multimedia':'Media','Czujniki':'Sensors','Urządzenia':'Devices','Urządzenie':'Device',
  'Ten pokój nie ma jeszcze przypisanych urządzeń w konfiguracji karty.':'This room has no devices assigned in the card configuration yet.',
  'Dodaj listę „rooms” w konfiguracji karty, aby wybrać urządzenia tego pokoju.':'Add a “rooms” list to the card configuration to choose this room’s devices.',
  'Odtwórz / pauza':'Play / pause','Ciszej':'Volume down','Głośniej':'Volume up','Pełny':'Full','Tak':'Yes','Nie':'No',
  'Stan':'Status','Etap':'Stage','Pozostało':'Remaining','Postęp':'Progress','Koniec':'Ends','Warstwa':'Layer','Warstw':'Layers','Zadanie':'Job','Dysza':'Nozzle','Dysza · cel':'Nozzle · target','Stół':'Bed','Stół · cel':'Bed · target',
  'Filtr':'Filter','Porcje':'Portions','Wizyty dziś':'Visits today','Waga kota':'Cat weight','Czas wizyty':'Visit length','Użycia':'Uses','Ostatnia porcja':'Last portion','Bateria':'Battery','Pojemnik':'Bin','Zbiornik wody':'Water tank','Temperatura':'Temperature',
  'Czyszczenie':'Clean','Sprzątaj':'Clean','Do stacji':'Dock','Moc ssania':'Suction','Odkurzacz nie przyjął polecenia.':'The vacuum rejected the command.','Pralka':'Washer','Suszarka':'Dryer','Zmywarka':'Dishwasher','Zmywanie zakończone':'Dishes done','Nakarm':'Feed','Wstrzymaj':'Pause','Wznów':'Resume','Zatrzymaj':'Stop','Światło':'Light',
  // klimat i energia
  'wilgotność':'humidity','okno otwarte':'window open','Średnio {t} w {n}':'Average {t} across {n}','Brak odczytów temperatury':'No temperature readings','Na zewnątrz':'Outside','Pomieszczenia':'Rooms','Termostaty i klimatyzacja':'Thermostats and air conditioning',
  'Prąd':'Electricity','Gaz':'Gas','Moc teraz':'Power now','Prąd dziś':'Electricity today','Koszt':'Cost','Wczoraj':'Yesterday','Opłata stała':'Standing charge','Cena prądu':'Electricity price','Następna':'Next','Tanie grzanie':'Cheap heating','Gaz dziś':'Gas today','Objętość':'Volume','Stawka':'Rate',
  'Wszystkie światła zgaszone':'All lights off',
  'Średnia temperatura':'Average temperature',
  'Nic nie gra':'Nothing playing',
  'Gra: {n}':'Playing: {n}',
  'Następne wydarzenie':'Next event',
  'Brak kolejnych wydarzeń':'No upcoming events',
  'Najbliższy odbiór':'Next collection',
  'Brak nadchodzących odbiorów':'No upcoming collections',
  'Wygląd Aury':'Aura appearance',
  'Woda wczoraj':'Water yesterday','Woda':'Water','Ścieki':'Sewerage','Odczyt':'Reading','dziś':'today','Dom pobiera teraz {p}':'The house is drawing {p}','Zużycie i koszty z liczników':'Usage and costs from your meters','Liczniki':'Meters',
  'Nie znalazłem w Home Assistant encji wpisanych w „energy_page”.':'None of the entities in “energy_page” were found in Home Assistant.','Dodaj sekcję „energy_page” w konfiguracji karty.':'Add an “energy_page” section to the card configuration.',
  // ochrona
  'Brak skonfigurowanych czujników ochrony':'No security sensors configured','Nieznane odczyty: {n}':'Unknown readings: {n}','Niedostępne odczyty: {n}':'Unavailable readings: {n}',
  'Wszystko w porządku':'All good','brak odczytu':'no reading','Niepełne dane':'Incomplete data','Alarm!':'Alarm!','{n} bez odczytu':'{n} without a reading','słaba bateria':'low battery','słabe baterie':'low batteries','słabych baterii':'low batteries','Czujniki działają, nie ma alarmów':'Sensors are working, no alarms','Tryb ochrony':'Security mode','Okna':'Windows','Wycieki i czad':'Leaks and CO','Ruch i obecność':'Motion and presence',
  'Dzwonek':'Doorbell','Osoba':'Person','Ruch':'Motion','Kamera wyłączona':'Camera off','Spokój':'Quiet','Kamery':'Cameras','Grzej/chłodź':'Heat/cool','Grzej':'Heat','Chłodź':'Cool','Osusz':'Dry','Wentylator':'Fan','Niski':'Low','Średni':'Medium','Wysoki':'High','Średnio-niski':'Medium-low','Średnio-wysoki':'Medium-high','Cichy':'Quiet','Turbo':'Turbo','Mocny':'Strong','Domyślnie':'Default','Pełny ruch':'Full swing','Oba kierunki':'Both','Góra–dół':'Up–down','Lewo–prawo':'Left–right','Stały: góra':'Fixed: top','Stały: wyżej':'Fixed: upper','Stały: środek':'Fixed: middle','Stały: niżej':'Fixed: lower','Stały: dół':'Fixed: bottom','Ruch: góra':'Swing: top','Ruch: wyżej':'Swing: upper','Ruch: środek':'Swing: middle','Ruch: niżej':'Swing: lower','Ruch: dół':'Swing: bottom','Lewo':'Left','Lewo-środek':'Left-centre','Środek':'Centre','Prawo-środek':'Right-centre','Prawo':'Right','Normalny':'Normal','Sen':'Sleep','Aktywność':'Activity','Siła nawiewu':'Fan speed','Kierunek góra–dół':'Vertical swing','Kierunek lewo–prawo':'Horizontal swing','Tryb pracy':'Preset','Poprzedni':'Previous','Następny':'Next','Klimatyzacja nie przyjęła polecenia.':'The air conditioner rejected the command.','Brama nie przyjęła polecenia.':'The gate rejected the command.','Pozycja':'Position','roleta':'blind','rolety':'blinds','rolet':'blinds','Brak rolet w konfiguracji pokoi.':'No blinds in the room configuration.','{x} z {n}':'{x} of {n}','Otwórz':'Open','Rolety i bramy':'Blinds and gates','Rolety':'Blinds','zamknięte':'closed','otwarta':'open','otwarte':'open','otwartych':'open','Otwórz wszystkie':'Open all','Zamknij wszystkie':'Close all','Zamknij':'Close','Zatrzymaj':'Stop','Roleta nie przyjęła polecenia.':'The blind rejected the command.','Rolety nie przyjęły polecenia.':'The blinds rejected the command.','Zamki i bramy':'Locks and gates','Stuknij ponownie':'Tap again','Zamek nie przyjął polecenia.':'The lock rejected the command.','Odryglowane':'Unlocked','Domownicy':'Household','W domu {n}/{m}':'At home {n}/{m}','Pozostałe':'Other','Otwiera się':'Opening','Zamyka się':'Closing','Zamykanie':'Locking','Otwieranie':'Unlocking','Zacięty':'Jammed','{n} wł.':'{n} on','Brak podglądu':'No preview','Nagrywa':'Recording','Baterie czujników':'Sensor batteries','Dodaj sekcję „security_page” w konfiguracji karty.':'Add a “security_page” section to the card configuration.',
  // F1
  'stan toru':'track status','za {x}':'in {x}','dzień':'day','dni':'days','za {n} godz.':'in {n} h','za {n} min':'in {n} min','Sesja':'Session','Na żywo':'Live','{s} trwa':'{s} is on','Runda':'Round','z':'of','Tydzień wyścigowy':'Race week',
  'Pierwszy trening już blisko':'First practice is close','Pierwszy trening za {x}':'First practice in {x}','Lider {n} +{p} pkt':'Leader {n} +{p} pts','Brak danych':'No data','czekam na stan toru':'waiting for track status','lider':'leader',
  'Stan toru':'Track status','Okrążenie':'Lap','Do końca':'Remaining','Na torze':'At the track','tor':'track','Automatyzacja F1':'F1 automation','automatyzacja włączona':'automation on','automatyzacja wyłączona':'automation off','otwórz pokój z telewizorem':'open the TV room',
  'Sesja zaraz się zacznie':'Session about to start','trwa':'now','najbliżej':'next','godz.':'hrs','Do wyścigu':'Until the race','Wyścig {d} o {h}':'Race {d} at {h}','{n} okrążeń':'{n} laps','weekend ze sprintem':'sprint weekend','Następny wyścig':'Next race','zakończona':'finished',
  'runda':'round','po {x}':'after {x}','rundzie':'round','rundach':'rounds','Broni zwycięstwa':'Defending winner','start z':'started','Ostatni zwycięzcy':'Recent winners','Pole position → zwycięstwo':'Pole position → win','w ostatnich wyścigach tutaj':'in recent races here',
  'Nie dojeżdża do mety':'Did not finish','kierowców w ostatnich latach':'of drivers in recent years','Obrys toru':'Track outline','deszcz':'rain','wiatr':'wind','Kwalifikacje':'Qualifying','Wyścig':'Race','Okrążenia':'Laps','Tryb bez spoilerów':'No-spoiler mode','włączony':'on','wyłączony':'off',
  'wyścig':'race','wyścigi':'races','wyścigów':'races','Trening 1':'Practice 1','Trening 2':'Practice 2','Trening 3':'Practice 3','Kwalifikacje do sprintu':'Sprint qualifying',
  'Stan na torze':'On track','Pozycje':'Positions','Dyrekcja wyścigu':'Race control','Dom w trakcie wyścigu':'Home during the race','tylko podgląd':'view only','Plan weekendu':'Weekend schedule','Twój czas':'your time','Ostatni wyścig':'Last race','Kierowcy':'Drivers','Zespoły':'Teams',
  'O torze':'About the circuit','Pogoda na wyścig':'Race weather','Szybko':'At a glance',
  'Pozycje pojawią się, gdy sesja ruszy.':'Positions appear once the session starts.','Brak komunikatów.':'No messages.','Brak planu sesji.':'No session schedule.','Brak wyników.':'No results.','Wyniki ukryte, bo tryb bez spoilerów jest włączony.':'Results hidden: no-spoiler mode is on.',
  'Brak klasyfikacji.':'No standings.','Klasyfikacja ukryta, bo tryb bez spoilerów jest włączony.':'Standings hidden: no-spoiler mode is on.','Brak danych o torze.':'No circuit data.','Prognoza pojawi się bliżej wyścigu.':'The forecast appears closer to the race.',
  'Nie widzę integracji F1 Sensor w Home Assistant.':'The F1 Sensor integration was not found in Home Assistant.',
  'Zielona flaga':'Green flag','tor czysty, ścigamy się':'track clear, racing','Żółta flaga':'Yellow flag','uwaga, zdarzenie na torze':'caution, incident on track','Podwójna żółta':'Double yellow','niebezpieczeństwo na torze':'danger on track','Wirtualny SC':'Virtual SC',
  'neutralizacja na całym torze':'neutralised on the whole track','Koniec VSC':'VSC ending','zaraz wracamy do ścigania':'racing resumes shortly','stawka jedzie za samochodem bezpieczeństwa':'the field is behind the safety car','Czerwona flaga':'Red flag','sesja przerwana':'session stopped',
  'bezchmurnie':'clear','małe zachmurzenie':'mostly clear','pochmurno':'cloudy','mgła':'fog','mżawka':'drizzle','śnieg':'snow','przelotny deszcz':'showers','burza':'thunderstorm',
  // kosze
  'czarny':'black','brązowy':'brown','żółty':'yellow','metale i tworzywa':'metals and plastics','Własny harmonogram':'Your own schedule','zielony':'green','niebieski':'blue','szary':'grey','fioletowy':'purple','czerwony':'red','{c} kosz':'{c} bin',
  'recykling':'recycling','odpady ogrodowe':'garden waste','odpady spożywcze':'food waste','szkło':'glass','papier':'paper','odpady zmieszane':'general waste',
  'jutro':'tomorrow','za {n} dni':'in {n} days','Najbliższy odbiór {r}':'Next collection {r}','Wczytuję harmonogram odbiorów…':'Loading the collection schedule…','Kalendarz nie ma żadnych przyszłych odbiorów.':'The calendar has no upcoming collections.',
  'Odbiór jest dziś. Kosze powinny już stać przy drodze.':'Collection is today. The bins should already be out.','Wystaw dziś wieczorem.':'Put them out this evening.','Co wystawić jako następne':'What goes out next',
  'Kolejne terminy pojawią się, gdy rada je opublikuje.':'More dates will appear once the council publishes them.','Najbliższe terminy dla każdego kosza':'Next date for each bin','Nadchodzące odbiory':'Upcoming collections','Źródło':'Source',
  // pogoda
  'z kierunku {d}':'from {d}','wg prognozy na tę godzinę':'from the forecast for this hour','Wiatr':'Wind','Kierunek':'Direction','Wilgotność':'Humidity','Punkt rosy':'Dew point','Ciśnienie':'Pressure','Zachmurzenie':'Cloud cover','Indeks UV':'UV index','Widoczność':'Visibility',
  'Słońce':'Sun','wschód':'sunrise','zachód':'sunset','Wschód':'Sunrise','Zachód':'Sunset','Dziś':'Today','Jutro':'Tomorrow','Kalendarz':'Calendar','cały dzień':'all day','teraz':'now','wydarzenie':'event','wydarzenia':'events','wydarzeń':'events','{x} w najbliższych {d} dniach':'{x} in the next {d} days','Brak wydarzeń w najbliższych {d} dniach.':'No events in the next {d} days.','Ukryj szczegóły wydarzeń':'Hide event details','Wczytuję kalendarz…':'Loading the calendar…','Brak odczytu: {n} z {m} kalendarzy':'No reading: {n} of {m} calendars','Brak odczytu kalendarza z Home Assistant.':'Could not read the calendar from Home Assistant.','Czekam na prognozę z Home Assistant…':'Waiting for the forecast from Home Assistant…','Prognoza niedostępna w Home Assistant.':'Forecast unavailable in Home Assistant.','Najbliższe godziny':'Next hours','Kolejne dni':'Next days',
  'Brak encji pogody w Home Assistant.':'No weather entity in Home Assistant.',
  // ogrzewanie
  'brak połączenia':'offline','grzeje – kocioł pracuje':'heating – boiler on','temperatura osiągnięta':'temperature reached','zawór {v}otwarty – grzeje':'valve {v}open – heating','zawór {v}otwarty – czeka na kocioł':'valve {v}open – waiting for the boiler','zawór zamknięty':'valve closed',
  'Komfort':'Comfort','termostat główny':'main thermostat','Auto: {s} wraca do swojego harmonogramu. Pokoje bez zmian.':'Auto: {s} returns to its own schedule. Rooms unchanged.','Komfort: {s} {a}°, pozostałe pokoje {b}°.':'Comfort: {s} {a}°, other rooms {b}°.',
  'Eco: {s} oszczędnie, pozostałe pokoje {b}°.':'Eco: {s} economy, other rooms {b}°.','Boost: wszystkie pokoje +{b}° od obecnej zadanej, bez automatycznego powrotu.':'Boost: all rooms +{b}° above their current target, no automatic return.',
  '{m} ustawiony':'{m} set','Termostat nie przyjął zmiany.':'The thermostat rejected the change.','Termostat':'Thermostat','Wyłączone':'Off','instalacja na żywo':'live system','Kocioł':'Boiler','Czuwa':'Standby','Żądanie ciepła':'Heat demand','TAK – grzeje':'YES – heating','Nie – czuwa':'No – standby',
  'Aktywne obiegi':'Active circuits','Pompa obiegowa':'Circulation pump','pracuje':'running','stop':'stopped','grzejnik':'radiator','Podłogówka':'Floor heating','włączona':'on','wył.':'off','Dodaj pokoje w „heating_page → rooms”.':'Add rooms under “heating_page → rooms”.',
  'Stuknij ponownie, aby ustawić.':'Tap again to apply.','Tryb zmienia termostaty dopiero po drugim stuknięciu.':'A mode changes the thermostats only on the second tap.','koszt':'cost','Tryb ogrzewania':'Heating mode','Praca kotła dziś':'Boiler runtime today','według kotła':'from the boiler',
  'według żądań termostatu':'from thermostat demand','pokoje proszą o ciepło':'rooms calling for heat','Pokoje proszą o ciepło':'Rooms calling for heat','stan wg: {s}':'status from: {s}','Tryb systemu':'System mode','czuwa':'standby',
  // ustawienia
  'Jasny':'Light','Ciemny':'Dark','Jak w systemie':'System','Ten ekran':'This screen','Te ustawienia zapamiętuje to urządzenie. Inne ekrany mają własny wybór.':'These settings are remembered on this device. Other screens keep their own choice.','Język':'Language','Jakość powietrza':'Air quality','jakość powietrza':'air quality','Bardzo dobra':'Very good','Dobra':'Good','Umiarkowana':'Moderate','Dostateczna':'Sufficient','Zła':'Poor','Bardzo zła':'Very poor','Indeks':'Index','Menu':'Menu','Górne':'Top','Boczne':'Side','Dolne':'Bottom','Więcej':'More','Zwiń':'Close','Animacje':'Animations','Zawsze':'Always','Stop po {n} min bez dotyku':'Stop after {n} min without touch','Stop po {n} s bez dotyku':'Stop after {n} s without touch','Wyłączone':'Off','Jak w Home Assistant':'Same as Home Assistant','Pulpit':'Dashboard',
  'Pokoje i urządzenia zmieniasz w konfiguracji karty (lista „rooms”).':'Rooms and devices are set in the card configuration (the “rooms” list).','Pulpit może zmieniać tylko administrator.':'Only an administrator can change the dashboard.','Edytuj pulpit':'Edit dashboard','Pokaż menu HA':'Show HA menu',
  'Konto':'Account','administrator':'administrator','użytkownik':'user','Połączenie':'Connection','Połączono':'Connected','Wersja HA':'HA version','Urządzenia, integracje, użytkownicy i pozostałe pulpity ustawia się w Home Assistant.':'Devices, integrations, users and other dashboards are managed in Home Assistant.',
  'Otwórz ustawienia Home Assistant':'Open Home Assistant settings','widoczna w menu':'shown in the menu','ukryta':'hidden','brak danych w Home Assistant':'no data in Home Assistant','Ukryj zakładkę {n}':'Hide the {n} tab','Pokaż zakładkę {n}':'Show the {n} tab','Zakładki w menu':'Menu tabs',
  'Wybierz, które zakładki mają być widoczne na tym urządzeniu. Wybór zapamiętuje przeglądarka, jak motyw. Dla wszystkich urządzeń ustawisz to w konfiguracji karty (<code>hidden_tabs</code>). Dom i Ustawienia są zawsze widoczne.':'Choose which tabs are shown on this device. The browser remembers the choice, like the theme. To set it for every device, use <code>hidden_tabs</code> in the card configuration. Home and Settings are always shown.',
  'pokoje':'rooms','ochrona':'security','ogrzewanie':'heating','pokój':'room','pokoi':'rooms','Gotowa konfiguracja':'Ready-made configuration',
  'Karta sama dobrała z obszarów Home Assistanta: {parts} ({rooms}, {ents}). Skopiuj YAML, wklej go w edytorze pulpitu (⋮ → Edytuj pulpit → ⋮ → Edytor kodu) w miejsce tej karty, popraw nazwy i dopisz urządzenia.':'The card picked these from your Home Assistant areas: {parts} ({rooms}, {ents}). Copy the YAML and paste it in the dashboard editor (⋮ → Edit dashboard → ⋮ → Raw configuration editor) in place of this card, then rename things and add devices.',
  'Pulpit używa Twojej konfiguracji. Poniżej to, co karta z niej odczytała.':'The dashboard uses your configuration. Below is what the card read from it.','Ukryj YAML':'Hide YAML','Pokaż YAML':'Show YAML','Kopiuj':'Copy','Skopiowano YAML do schowka':'YAML copied to the clipboard',
  'Ustawienia Aura domu':'Aura domu settings',
  'Górna część Domu (zegar i kula)':'Top of the Home screen (clock and orb)','Dopasuj do ekranu':'Fit to screen','Duża':'Large','Mała':'Compact','Ukryta':'Hidden',
  'Po ukryciu pokazuje się tylko przy zdarzeniu lub alarmie.':'When hidden, it only appears for an event or an alarm.','Wielkość wszystkiego na ekranie':'Size of everything on the screen',
  'Karty na Domu':'Home screen cards','Wybierz karty w części „Teraz” i ich kolejność. Wybór zapamiętuje to urządzenie.':'Choose the cards under Now and their order. Your choice is remembered on this device.',
  'Brak danych, karta się nie pokaże':'No data, so this card will not appear','Przesuń wyżej: {n}':'Move up: {n}','Przesuń niżej: {n}':'Move down: {n}','Ukryj kartę: {n}':'Hide card: {n}','Pokaż kartę: {n}':'Show card: {n}',
  'Dla bezpieczeństwa Aura nadal chroni to urządzenie jak bramę lub drzwi. Wskazuje na to Home Assistant albo konfiguracja karty. Jeśli to na pewno roleta, popraw klasę w Home Assistant, listę „locks” albo „type”.':'For safety, Aura still protects this device like a gate or door because Home Assistant or the card configuration says it is one. If you are sure it is a blind, correct its class in Home Assistant, the “locks” list or its “type”.',
  'Części samochodu są zawsze chronione. Jeśli to nie jest część samochodu, wybierz „To nie jest samochód”.':'Car parts are always protected. If this is not part of a car, choose “Not a car”.',
  'Wybierz pokój…':'Choose a room…','Wybierz pokój. Bez niego to urządzenie nie pojawi się na pulpicie.':'Choose a room. Without one, this device will not appear on the dashboard.',
  'Aura nie wie, czym jest to urządzenie. Wybierz kategorię „Światło” albo „Wentylator”, żeby pokazać je w pokoju.':'Aura cannot tell what this device is. Choose the Light or Fan category to show it in the room.',
  'Przepływ energii':'Energy flow','Wystaw {d} wieczorem.':'Put them out on {d} evening.','Przywróć domyślne':'Restore defaults','Gdy ekran wygląda źle, a Ustawień nie widać: dopisz #reset na końcu adresu pulpitu.':'If the screen looks wrong and Settings can’t be reached, add #reset to the end of the dashboard address.',
  'Stuknij ponownie, aby przywrócić domyślne ustawienia tego ekranu.':'Tap again to restore the default settings of this screen.','Przywrócono domyślne ustawienia tego ekranu.':'This screen’s settings are back to defaults.','ładuje':'charging','Kopia nie zawiera poprawnych ustawień.':'The backup has no valid settings.','Kopia jest pusta. Stuknij „Wczytaj” ponownie, aby usunąć {n}.':'The backup is empty. Tap “Restore” again to remove {n}.',
  'Wczytano {n}, pominięto błędne: {m}.':'Restored {n}, skipped invalid: {m}.','Cofnij wczytanie':'Undo restore','Przywrócono ustawienia sprzed wczytania kopii.':'Settings from before the restore are back.',
  'ustawienie':'setting','ustawienia':'settings','ustawień':'settings','Kopia ustawień jest za duża.':'The settings backup is too large.','podłączony':'plugged in','podłączony, nie ładuje':'plugged in, not charging','nie ładuje':'not charging','Ładowarka':'Charger','Zasięg':'Range','auto':'car','Sieć':'Grid','Fotowoltaika':'Solar','Magazyn energii':'Home battery','Magazyn {n}':'Battery {n}',
  'pobór z sieci':'importing','oddawanie do sieci':'exporting','Pobrano dziś':'Imported today','Oddano dziś':'Exported today','Instalacje':'Arrays','Moc':'Power',
  'rozładowanie':'discharging','ładowanie':'charging','Naładowano dziś':'Charged today','Oddano z magazynu dziś':'Discharged today','PV':'Solar','magazyn':'battery','Pobór domu':'Home use',
  'Dostosuj':'Customise','Zakończ':'Done','Stuknij urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. Zmiany działają tylko w Aura domu.':'Tap a device to hide it or change its name, category or room. Changes only apply in Aura domu.',
  'Czujnik temperatury':'Temperature sensor','Czujnik wilgotności':'Humidity sensor','Automatycznie':'Automatic','Ukryte w tym pokoju':'Hidden in this room',
  'Ukryj w Aura domu':'Hide in Aura domu','Pokaż w Aura domu':'Show in Aura domu','Nazwa w Aura domu':'Name in Aura domu','Kategoria':'Category','Pokój':'Room',
  'Roleta / zasłona':'Blind / curtain','Markiza':'Awning','Okno':'Window','Brama':'Gate','Drzwi':'Door','Przepustnica':'Damper','Inne':'Other','Samochód':'Car',
  'To nie jest samochód':'Not a car','To jest samochód':'This is a car','Strumień kamery':'Camera stream','Przywróć automat':'Reset to automatic','Szczegóły w Home Assistant':'Details in Home Assistant',
  'Rozpoznane: {k}':'Detected: {k}','Przywrócono ustawienia automatyczne.':'Automatic settings restored.',
  'Urządzenia w Aura':'Devices in Aura','Wyszukaj urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. W pokoju to samo zrobisz przyciskiem „Dostosuj”.':'Search for a device to hide it or change its name, category or room. In a room, use the Customise button.',
  'Szukaj urządzenia…':'Search devices…','Zmienione':'Changed','Ukryte':'Hidden','Do sprawdzenia':'To check',
  'ukryte':'hidden','nazwa':'name','kategoria':'category','samochód':'car',
  'Nic tu jeszcze nie zmieniono.':'Nothing changed yet.','Brak ukrytych urządzeń.':'No hidden devices.','Nic do sprawdzenia.':'Nothing to check.','{n} więcej — zawęź wyszukiwanie':'{n} more — refine the search','Zapis':'Saved in','Twoje konto HA · wszystkie Twoje urządzenia':'Your HA account · all your devices','Tylko ta przeglądarka':'This browser only','Twoje zmiany':'Your changes','Domyślne dla domu':'Home defaults',
  'Ukryte, przemianowane i ręcznie wybrane urządzenia zapisują się na Twoim koncie Home Assistanta i działają na każdym Twoim urządzeniu. Kopia przenosi je na inne konto, np. tabletu na ścianie. Karta nie zmienia niczego w Home Assistant.':'Hidden, renamed and manually chosen devices are saved on your Home Assistant account and apply on all your devices. A backup copy moves them to another account, such as a wall tablet. The card never changes anything in Home Assistant.',
  'Kopia ustawień':'Back up settings','Wczytaj kopię':'Restore backup','Wklej kopię ustawień':'Paste the settings backup','Wczytaj':'Restore','Skopiowano kopię ustawień do schowka':'Settings backup copied to the clipboard',
  'To nie jest kopia ustawień Aura domu.':'This is not an Aura domu settings backup.','Ustawienia wczytane.':'Settings restored.','Nie udało się zapisać ustawień w Home Assistant. Zostały w tej przeglądarce.':'Could not save settings to Home Assistant. They are kept in this browser.',
  'Przeglądarka nie pozwala na schowek. Zaznacz tekst poniżej i skopiuj ręcznie.':'The browser blocks the clipboard. Select the text below and copy it manually.',
  'Przeglądarka nie pozwala na schowek. Zaznacz YAML poniżej i skopiuj ręcznie.':'The browser blocks the clipboard. Select the YAML below and copy it manually.',
  // komunikaty i zdarzenia
  'Urządzenie nie przyjęło polecenia.':'The device rejected the command.','Odtwarzacz nie przyjął polecenia.':'The player rejected the command.','Nie udało się zmienić trybu.':'Could not change the mode.','Home Assistant nie przyjął polecenia.':'Home Assistant rejected the command.',
  'Nie udało się zmienić jasności.':'Could not change the brightness.','Nie udało się zapalić świateł':'Could not turn on the lights','Nie udało się zgasić świateł':'Could not turn off the lights','Nie udało się zgasić świateł.':'Could not turn off the lights.','Zgaszono {n}':'Turned off {n}',
  'Termostat nie przyjął temperatury.':'The thermostat rejected the temperature.','Nie udało się włączyć sceny.':'Could not activate the scene.','Suszenie zakończone':'Drying finished','Pranie zakończone':'Washing finished','Dzwonek do drzwi':'Doorbell',
  'Czujnik wykrył zdarzenie alarmowe':'A sensor detected an alarm event','Zarejestrowano naciśnięcie dzwonka':'The doorbell was pressed','Program dobiegł końca':'The program has finished',
  'Szybkie menu w pokojach':'Quick menu in rooms','Szybkie menu':'Quick menu','Włączone':'On','Dodaje ikony na kafelkach pokoi. Stuknij ikonę albo przytrzymaj żarówkę, aby otworzyć menu.':'Adds icons to room tiles. Tap an icon or hold the bulb to open the menu.','Słabo':'Dim','Średnio':'Medium','Jasno':'Bright','Do połowy':'Halfway','Cieplej':'Warmer','Chłodniej':'Cooler',
  'Odblokuj':'Unlock','Zablokuj':'Lock','Dodaj czujnik mocy sieci w panelu Energia w Home Assistant, aby zobaczyć bieżące zużycie domu.':'Add a grid power sensor in the Home Assistant Energy dashboard to see your home\'s current consumption.',
  'Telewizor':'TV','Soundbar':'Soundbar','Głośnik':'Speaker','Radio':'Radio','Amplituner':'Receiver','Wybrano':'Chosen','Schowane':'Hidden','Rodzaj urządzenia':'Device type','Schowaj w Aura domu':'Hide in Aura domu','Przypnij do Domu':'Pin to Home','Przypięte':'Pinned','Przypięte do Domu: {n} z {m}':'Pinned to Home: {n} of {m}','Nie są pokazywane w Aura domu.':'They aren\'t shown in Aura domu.','schowane ręcznie':'hidden by you','aplikacja w telefonie, nie urządzenie':'a phone app, not a device','integracja, nie urządzenie':'an integration, not a device','niedostępne od ponad doby':'unavailable for more than a day','Nie znalazłem odtwarzaczy w Home Assistant.':'No media players found in Home Assistant.','Graj':'Play','Stop':'Stop','Włącz':'Turn on','Wyłącz':'Turn off','Stuknij':'Tap','Przytrzymaj: menu':'Hold: menu',
  'Otwarcie zaworu {v}%':'Valve {v}% open',
  'Zaryglowane':'Locked',
  'Alarm':'Alarm',
  'Pokaż wszystkie ({n})':'Show all ({n})',
  'Pokaż tylko słabe':'Show only low',
  'Wszystkie baterie są naładowane.':'All batteries are fine.',
  'Sekcje ochrony':'Security sections',
  'Wybierz sekcje i ich kolejność. Wybór zapamiętuje to urządzenie.':'Choose the sections and their order. This device remembers your choice.',
  'Kamery na żywo':'Live cameras',
  'Obraz na żywo zużywa więcej danych. Działa tylko, gdy ta zakładka jest otwarta.':'Live video uses more data. It only runs while this tab is open.',
  'Ukryj sekcję: {n}':'Hide section: {n}',
  'Pokaż sekcję: {n}':'Show section: {n}',
  'Czujniki energii':'Energy sensors',
  'Sieć – moc':'Grid power',
  'Panele – moc':'Solar power',
  'Magazyn – moc':'Battery power',
  'Magazyn – naładowanie':'Battery charge',
  'Dodaj':'Add',
  'Usuń: {n}':'Remove: {n}',
  'Odwróć kierunek: {n}':'Flip direction: {n}',
  'z panelu Energia HA':'from the HA Energy dashboard',
  'Wybierz czujnik':'Choose a sensor',
  'Brak pasujących czujników':'No matching sensors',
  'Wybierz czujniki mocy, gdy panel Energia w HA ich nie ma. Możesz dodać kilka instalacji PV i magazynów. Zapis: Twoje konto HA.':'Choose power sensors when the HA Energy dashboard doesn’t have them. You can add several solar systems and batteries. Saved to your HA account.',
  'Magazyn: plus to rozładowanie. Sieć: plus to pobór. Gdy czujnik liczy odwrotnie, stuknij ⇅.':'Battery: plus means discharging. Grid: plus means power from the grid. If a sensor counts the other way, tap ⇅.',
  'Kolejność pokoi':'Room order',
  'Ustaw kolejność pokoi na każdym piętrze. Zapis: Twoje konto HA.':'Set the order of rooms on each floor. Saved to your HA account.',
  'Otwórz drzwi':'Open door',
  'Obrazek na górze':'Picture at the top',
  'Duży':'Large',
  'Mały':'Small',
  'Ukryty':'Hidden',
  'kamera':'camera',
  'kamery':'cameras',
  'kamer':'cameras',
  'Ta sekcja jest ukryta. Pokażesz ją w „Dostosuj”.':'This section is hidden. You can show it in “Customise”.',
  'Pokaż: {n}':'Show: {n}',
  'Ukryj: {n}':'Hide: {n}',
  'Piętro':'Floor',
  'Pokoje i piętra':'Rooms and floors',
  'Ustaw kolejność pokoi i ukryj pokoje albo całe piętra, których nie potrzebujesz. Zapis: Twoje konto HA.':'Set the room order and hide rooms or whole floors you don’t need. Saved to your HA account.',
  'Ukryj żarówki z grup świateł':'Hide bulbs that belong to light groups',
  'Grupa zostaje, znikają jej pojedyncze żarówki.':'The group stays, its single bulbs are hidden.',
  'Z panelu Energia HA':'From the HA Energy dashboard',
  'Brak':'None',
  'Aktualizacja Aura domu zachowuje ustawienia z tej karty i konfigurację YAML pulpitu. Nadpisuje tylko plik aura-domu.js, więc nie zmieniaj go ręcznie.':'Updating Aura domu keeps the settings from this card and your dashboard YAML. It only replaces the aura-domu.js file, so don’t edit that file by hand.',
  'Piłka nożna':'Football',
  'Piłka':'Football',
  'Do meczu':'Until the match',
  'min':'min',
  'Mecz zakończony':'Full time',
  'Brak zaplanowanego meczu':'No match scheduled',
  'Nie widzę integracji Team Tracker z drużyną piłkarską w Home Assistant.':'I can’t find the Team Tracker integration with a football team in Home Assistant.',
  '{n}. miejsce':'{n}th place',
  'Ulubiona: {n}':'Favourite: {n}',
  'wynik ukryty':'score hidden',
  'Najbliższy mecz':'Next match',
  'u siebie':'home',
  'na wyjeździe':'away',
  'W':'W',
  'R':'D',
  'P':'L',
  'Ostatni wynik':'Last result',
  'Wynik ukryty, bo tryb bez spoilerów jest włączony.':'Score hidden because spoiler-free mode is on.',
  'Forma – {n}':'Form – {n}',
  'Tabela – {n}':'Table – {n}',
  'liga':'league',
  'Tabela ukryta, bo tryb bez spoilerów jest włączony.':'Table hidden because spoiler-free mode is on.',
  'Pokaż mniej':'Show less',
  'Cała tabela':'Full table',
  'Terminarz':'Fixtures',
  'następne {n}':'next {n}',
  'dom':'home',
  'wyjazd':'away',
  'Tabela i terminarz pojawią się, gdy w Home Assistant jest integracja, która je podaje (np. Soccer Live), albo po wskazaniu encji w „football”.':'The table and fixtures appear when a Home Assistant integration provides them (for example Soccer Live), or when you set the entities in “football”.',
  'Sport':'Sport',
  'Co śledzić':'What to follow',
  'F1 i piłka nożna':'F1 and football',
  'Ukryj sport':'Hide sport',
  'F1 wymaga integracji F1 Sensor.':'F1 needs the F1 Sensor integration.',
  'Piłka nożna wymaga integracji Team Tracker (HACS, za darmo) z drużyną piłkarską.':'Football needs the Team Tracker integration (HACS, free) with a football team.',
  'Ulubiona drużyna':'Favourite team',
  'Wyniki piłkarskie':'Football scores',
  'Pokazuj wyniki':'Show scores',
  'Bez spoilerów':'No spoilers',
  'Herby drużyn':'Team badges',
  'Tarcze Aury':'Aura shields',
  'Logo z integracji':'Logos from the integration',
  'Wybór zapamiętuje to urządzenie.':'This device remembers your choice.',
  'Temperatura domu':'House temperature',
  'Co pokazuje kafelek Klimat na Domu, pigułka pod powitaniem i nagłówek zakładki Klimat.':'What the Climate tile on Home, the pill under the greeting and the Climate tab header show.',
  'Jedno pomieszczenie':'One room',
  'Średnia wszystkich':'Average of all rooms',
  'Średnia wybranych':'Average of selected rooms',
  'Nie ma termostatu, więc Aura pokazuje średnią temperaturę pomieszczeń.':'There is no thermostat, so Aura shows the average room temperature.',
  'Wybierz pomieszczenie.':'Choose a room.',
  'Pomieszczenie pominięte w średniej zostaje widoczne w Pokojach i w Klimacie.':'A room left out of the average still shows in Rooms and Climate.',
  'Pomiń w średniej: {n}':'Leave out of the average: {n}',
  'Licz w średniej: {n}':'Count in the average: {n}',
  'Zapis: Twoje konto HA.':'Saved to your HA account.',
  'średnia':'average',
  'Temperatura: {n}':'Temperature: {n}',
  'Edytuj':'Edit',
  'Wczytuję kalendarz.':'Loading the calendar.',
  'Dzisiaj':'Today',
  'sek.':'s',
  'Kolejka {n}':'Matchday {n}',
  'Ulubione: {n}':'Favourite: {n}',
  'Mecz trwa':'Match in progress',
  'Kolejny mecz':'Next match',
  'M':'P',
  'Pkt':'Pts',
  'Ostatnie mecze – {n}':'Recent matches – {n}',
  'Liga':'League',
  'Ligi i drużyny dodajesz w integracji Team Tracker, np. Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Liga Portugal.':'Add leagues and teams in the Team Tracker integration, for example Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1 or Liga Portugal.',
  'Najwyżej {n} czujników.':'At most {n} sensors.',
  'Zakończ wybór':'Done',
  'Koszty liczone od teraz.':'Costs are counted from now.',
  'Przywrócono pełne okresy kosztów.':'Full cost periods are back.',
  'Liczone od: {d}':'Counted from: {d}',
  'Liczone od początku dnia i miesiąca.':'Counted from the start of the day and month.',
  'Reset zaczyna liczenie kosztów i zużycia od teraz. Ceny, czujniki i historia w Home Assistant zostają.':'A reset starts counting costs and usage from now. Prices, sensors and the history in Home Assistant stay.',
  'Stuknij ponownie, aby wyzerować':'Tap again to reset',
  'Zeruj naliczanie':'Reset counting',
  'Przywróć pełne okresy':'Restore full periods',
  'Zużycie na karcie Energia':'Usage on the Energy card','w tym tygodniu':'this week','w tym miesiącu':'this month','w tym okresie':'this period','w tym kwartale':'this quarter','w tym roku':'this year','od {d}':'since {d}','automatycznie':'automatic','Razem':'Total','pominięte (inny okres albo podwójne liczenie): {n}':'left out (other period or counted twice): {n}','Bez wyboru Aura szuka liczników miesięcznych (np. z taryfami) i je sumuje.':'With nothing chosen, Aura looks for monthly meters (for example with tariffs) and adds them up.','Gniazdka':'Sockets','Gniazdko':'Socket','Ceny prądu':'Electricity prices','Wykres cen prądu':'Electricity price chart','nie znaleziono':'not found','Ukryj wykres':'Hide the chart','Min.':'Min','Maks.':'Max','normalnie':'normal','Ceny na jutro jeszcze niedostępne.':'Prices for tomorrow are not available yet.','Ceny na dziś i jutro z Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber i podobnych integracji. Wykres pojawia się na zakładce Energia.':'Prices for today and tomorrow from Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber and similar integrations. The chart shows on the Energy tab.',
  'Przewiń zakładki w lewo':'Scroll tabs left','Przewiń zakładki w prawo':'Scroll tabs right',
  'Kalendarz koszy':'Bin calendar','Temperatura na zewnątrz':'Outdoor temperature','z prognozy pogody':'from the weather forecast','Dom i domownicy':'Home and household','Zamiast YAML. Zapis: Twoje konto HA, wszystkie urządzenia.':'Instead of YAML. Saved to your HA account, all devices.','Przyciski pod kulą na Domu: sceny, skrypty, światła, przełączniki. Nazwę zmienisz w oknie urządzenia.':'Buttons under the orb on Home: scenes, scripts, lights, switches. Change the name in the device window.','Teraz: wszystkie pokoje. Zakładka Pokoje zawsze pokazuje wszystkie.':'Now: all rooms. The Rooms tab always shows all of them.','Wybierz pokoje':'Choose rooms','Wybierz osoby':'Choose people','Wybierz kalendarze':'Choose calendars','To urządzenie jest w Aurze tylko do podglądu.':'This device is view-only in Aura.','Kalendarze':'Calendars','Szybkie akcje':'Quick actions','Pokoje na Domu':'Rooms on Home','Najwyżej {n} pozycji.':'At most {n} items.','Pozwól sterować':'Allow control','Tylko podgląd':'View only','Licz w ocenie Ochrony':'Count in Security status','Nie licz w ocenie Ochrony':'Don’t count in Security status','Wszystkie osoby z Home Assistant':'All people from Home Assistant','Wszystkie kalendarze':'All calendars',
  'Ikona':'Icon','Np. urodziny, spotkanie. Oddziel przecinkami. Wydarzenie z którymkolwiek słowem w nazwie nie pokaże się w Aurze.':'For example birthday, meeting. Separate with commas. An event with any of these words in its name won’t show in Aura.','Ukryj wydarzenia ze słowami':'Hide events with these words','Zapisano':'Saved','Scena':'Scene','Relaks':'Relax','Film':'Movie','Dzień':'Day','Wyjście':'Leaving','Ciepło':'Warmth','Ogród':'Garden','Start':'Start',
  'Najprościej: wskaż czujniki kosztu z Home Assistant, np. koszt miesiąca z opustem albo prognozę rachunku. Zapis: Twoje konto HA.':'Easiest: choose cost sensors from Home Assistant, for example the month’s cost with a discount or a bill forecast. Saved to your HA account.','Bez czujników Aura liczy koszt sama: z ceny za kWh albo ze statystyk Home Assistant.':'Without sensors, Aura works out the cost itself: from the price per kWh or from Home Assistant statistics.','Prognoza rachunku':'Bill forecast','Liczone przez Aurę':'Worked out by Aura','Waluta (puste = z Home Assistant)':'Currency (empty = from Home Assistant)',
  'Aktualna cena':'Current price','Najniższa cena':'Lowest price','Najwyższa cena':'Highest price',
  'Czujnik mocy':'Power sensor',
  'Zegar':'Clock','24 h':'24 h','12 h (AM/PM)':'12 h (AM/PM)',
  'Czujnik':'Sensor','Zamek':'Lock','Ogień':'Fire','Gotowanie':'Cooking','Kąpiel':'Bath','Pranie':'Laundry',
};
// języki spoza kodu (i18n/<kod>.json): przy budowaniu w to miejsce trafiają słowniki {nazwa, locale, and, wind, plural,
// countries, strings}; w src zostaje pusty obiekt. Tekst bez tłumaczenia w danym języku pokazuje się po angielsku.
const I18N = {/*I18N*/};
const LANG_LOCALE = {pl:'pl-PL',en:'en-GB'};
const langCodes = () => ['pl','en',...Object.keys(I18N)];
const langName = code => ({pl:'Polski',en:'English'})[code] || I18N[code]?.name || code;
const T = (text, vars) => {
  const own = LANG !== 'pl' && LANG !== 'en' ? I18N[LANG]?.strings : null;
  let out = LANG === 'pl' ? text : own && Object.prototype.hasOwnProperty.call(own,text) && own[text] ? own[text] : Object.prototype.hasOwnProperty.call(EN,text) ? EN[text] : text;
  if (vars) out = String(out).replace(/\{(\w+)\}/g,(m,k)=>k in vars ? String(vars[k]) : m);
  return out;
};
const loc = () => I18N[LANG]?.locale || LANG_LOCALE[LANG] || 'en-GB';
const setLang = lang => { if (lang === LANG) return; LANG = lang; number = new Intl.NumberFormat(loc(),{maximumFractionDigits:1}); rateNumber = new Intl.NumberFormat(loc(),{maximumFractionDigits:4}); };
const labels = {light:'Światła',switch:'Przełączniki',climate:'Termostaty i klima',sensor:'Czujniki',binary_sensor:'Czujniki dwustanowe',weather:'Pogoda',media_player:'Multimedia',cover:'Rolety i bramy',fan:'Wentylatory',vacuum:'Odkurzacze',camera:'Kamery',lock:'Zamki',alarm_control_panel:'Alarmy',automation:'Automatyzacje',script:'Skrypty',scene:'Sceny',person:'Osoby',device_tracker:'Lokalizacja',update:'Aktualizacje',button:'Przyciski',event:'Zdarzenia',input_boolean:'Przełączniki pomocnicze',number:'Pola liczbowe',select:'Listy wyboru',humidifier:'Nawilżacze',water_heater:'Podgrzewacze wody',calendar:'Kalendarze',timer:'Minutniki',sun:'Słońce',counter:'Liczniki'};
const glyphFor = {light:'light',switch:'power',climate:'thermo',sensor:'sensor',binary_sensor:'sensor',weather:'weather',fan:'fan',lock:'door',cover:'door',camera:'shield',alarm_control_panel:'shield',automation:'bolt',event:'bell',input_boolean:'power',humidifier:'water',water_heater:'water',update:'arrow',button:'power',sun:'sun',scene:'spark'};
const stateLabels = {unavailable:'Niedostępne',unknown:'Nieznany stan',on:'Wł.',off:'Wył.',heat:'Grzanie',cool:'Chłodzenie',heat_cool:'Grzanie i chłodzenie',auto:'Auto',idle:'Bezczynne',heating:'Grzeje',cooling:'Chłodzi',dry:'Osuszanie',fan_only:'Nawiew',open:'Otwarte',closed:'Zamknięte',locked:'Zamknięty',unlocked:'Odblokowany',disarmed:'Rozbrojony',armed_home:'Uzbrojony w domu',armed_away:'Uzbrojony poza domem',armed_night:'Tryb nocny',triggered:'Alarm',playing:'Odtwarzanie',paused:'Wstrzymane',home:'W domu',not_home:'Poza domem',cloudy:'Pochmurno',partlycloudy:'Częściowe zachmurzenie',rainy:'Deszcz',pouring:'Ulewa',sunny:'Słonecznie','clear-night':'Pogodna noc',snowy:'Śnieg',fog:'Mgła',windy:'Wietrznie',docked:'W stacji',cleaning:'Sprząta',returning:'Wraca',active:'Aktywne',finished:'Zakończone',standby:'Czuwanie',online:'Online',offline:'Offline',excellent:'Doskonała',good:'Dobra',moderate:'Umiarkowana',fair:'Umiarkowana',poor:'Słaba',very_poor:'Bardzo słaba',finish:'Zakończony',failed:'Błąd',running:'Pracuje',printing:'Drukuje',prepare:'Przygotowanie',pause:'Pauza',ready:'Gotowe',error:'Błąd',opening:'Otwiera się',closing:'Zamyka się',locking:'Zamykanie',unlocking:'Otwieranie',jammed:'Zacięty',recording:'Nagrywa',streaming:'Na żywo'};
const alarmShort = {disarmed:'Rozbrojony',armed_home:'W domu',armed_away:'Poza domem',armed_night:'Noc',armed_vacation:'Urlop',armed_custom_bypass:'Uzbrojony',arming:'Uzbrajanie',pending:'Oczekuje',triggered:'Alarm!'};
// jakość powietrza na zewnątrz: integracje stacji i czujników (nie oczyszczacze w domu)
const AQ_PLATFORMS = /^(gios|airly|nam|sensor_community|luftdaten|waqi|airvisual|airvisual_pro|openweathermap|accuweather|syngeos|looko2|google_air_quality|airnow|purpleair|iqair|smogtok)$/;
const AQ_KEYS = [['aqi','Indeks'],['pm25','PM2.5'],['pm10','PM10'],['pm1','PM1'],['nitrogen_dioxide','NO₂'],['ozone','O₃'],['sulphur_dioxide','SO₂'],['carbon_monoxide','CO']];
// progi indeksu jakości powietrza GIOŚ (µg/m³): bardzo dobry | dobry | umiarkowany | dostateczny | zły | bardzo zły
const AQ_SCALE = {pm25:[13,35,55,75,110],pm10:[20,50,80,110,150],nitrogen_dioxide:[40,100,150,230,400],ozone:[70,120,150,180,240],sulphur_dioxide:[50,100,200,350,500]};
const AQ_LEVELS = ['Bardzo dobra','Dobra','Umiarkowana','Dostateczna','Zła','Bardzo zła'];
const AQ_COLORS = ['#3fae7a','#86b84a','#d4a72c','#e0883a','#cf4a3c','#8d2c4f'];
const AQ_ENUM = {very_good:0,good:1,moderate:2,sufficient:3,bad:4,very_bad:5};
const acModeLabels = {auto:'Auto',heat_cool:'Grzej/chłodź',heat:'Grzej',cool:'Chłodź',dry:'Osusz',fan_only:'Wentylator'};
const acModeGlyph = {auto:'spark',heat_cool:'thermo',heat:'fire',cool:'snow',dry:'water',fan_only:'fan'};
const acValueLabels = {auto:'Auto',low:'Niski',medium:'Średni',high:'Wysoki','medium low':'Średnio-niski','medium high':'Średnio-wysoki',middle:'Średni',quiet:'Cichy',turbo:'Turbo',strong:'Mocny',
  on:'Wł.',off:'Wył.',default:'Domyślnie',full_swing:'Pełny ruch',both:'Oba kierunki',vertical:'Góra–dół',horizontal:'Lewo–prawo',
  fixed_upper:'Stały: góra',fixed_upper_middle:'Stały: wyżej',fixed_middle:'Stały: środek',fixed_lower_middle:'Stały: niżej',fixed_lower:'Stały: dół',
  swing_upper:'Ruch: góra',swing_upper_middle:'Ruch: wyżej',swing_middle:'Ruch: środek',swing_lower_middle:'Ruch: niżej',swing_lower:'Ruch: dół',
  left:'Lewo',left_center:'Lewo-środek',center:'Środek',right_center:'Prawo-środek',right:'Prawo',
  boost:'Turbo',eco:'Eco',comfort:'Komfort',away:'Poza domem',none:'Normalny',sleep:'Sen',home:'W domu',activity:'Aktywność'};
const groups = {lights:{label:'Światła',glyph:'light'},covers:{label:'Rolety',glyph:'blinds'}, climate:{label:'Klimat',glyph:'thermo'}, energy:{label:'Energia',glyph:'bolt'}, security:{label:'Ochrona',glyph:'shield'}, bins:{label:'Kosze',glyph:'bin'}, football:{label:'Piłka nożna',glyph:'ball'}, shopping:{label:'Zakupy',glyph:'bullets'}};
const securityClasses = new Set(['door','window','opening','garage_door','lock','moisture','smoke','gas','carbon_monoxide','safety','tamper','motion','occupancy']);
// słowa wykryć kamery (UniFi Protect, Reolink, Nest, Frigate, Dahua): takie encje nie są naciśnięciem dzwonka
const DOORBELL_NOT = ['motion','person','people','human','vehicle','car','animal','pet','dog','cat','package','parcel','face','license','licence','plate','smart','sound','audio','noise','speaking','speech','baby','cry','crossline','intrusion','linger','loitering','fence','object','occupancy','presence','detection','detected','detect','glass','ruch','osoba','osoby','pojazd','samochod','zwierze','paczka','dzwiek'];
const criticalClasses = new Set(['moisture','smoke','gas','carbon_monoxide','safety','tamper']);
const openingClasses = new Set(['door','window','opening','garage_door']);
// drzwi AGD (pralka, ekspres) nie są drzwiami domu. Pewność daje integracja wyłącznie do AGD albo nazwa AGD razem z danymi
// programu lub cyklu z tego samego urządzenia. W razie wątpliwości czujnik zostaje w Ochronie.
const APPLIANCE_PLATFORMS = /^(miele|home_connect|home_connect_alt|whirlpool|hon|smartthinq_sensors|lg_thinq)$/;
const APPLIANCE_NAME = /washing machine|(^|[\s_.-])(dish)?washer([\s_.-]|$)|(^|[\s_.-])(tumble )?dryer([\s_.-]|$)|coffee (maker|machine)|espresso|(^|[\s_.-])oven([\s_.-]|$)|microwave|fridge|refrigerator|freezer|pralka|suszarka|zmywarka|ekspres do kawy|piekarnik|mikrofal|lodowka|zamrazarka|waschmaschine|trockner|geschirrspuler|backofen|kuhlschrank/;
const APPLIANCE_PLACE = /room|pokoj|pomieszczen|laundry|pralnia|utility|garage|garaz|gate|brama|entry|entrance|front|wejsci|cellar|piwnic|basement|keller|raum/;
const APPLIANCE_DATA = /(^|_)(operation_state|machine_state|job_state|program|cycle|remaining_time|time_remaining|completion_time|spin_speed)(_|$)/;
// AGD: rodzaj z nazwy urządzenia (PL, EN, DE); kolejność ma znaczenie (zmywarka przed pralką, suszarka przed pralką)
const APPLIANCE_KINDS = [[/zmywar|dishwash|geschirr|spulmaschine|spuler/,'dishwasher'],[/susz|dryer|tumble|trockn/,'dryer'],[/pralk|washer|washing|laundry|wasch/,'washer'],[/ekspres|kaw[ay]|coffee|espresso|kaffee|barista/,'coffee'],[/piekarn|(^|[\s_.-])oven([\s_.-]|$)|backofen|dampfgar|steam oven/,'oven']];
// Home Connect (Bosch, Siemens): bez nazwy rodzaj z kodu modelu, np. SN63… zmywarka, WT… suszarka, TI… ekspres, HB… piekarnik
const HC_MODELS = [[/^s[a-z]\d/,'dishwasher'],[/^w[tq][a-z0-9]/,'dryer'],[/^w[a-z]\d/,'washer'],[/^(t[iqe]|ctl?)\d/,'coffee'],[/^(h[bmnrsg]|c[bmns])\d/,'oven']];
// stan programu niezależnie od języka: klucz tłumaczenia z rejestru albo czujnik enum z typowymi stanami cyklu
const APPLIANCE_STATUS_KEYS = /^(operation_state|machine_state|machine_status|job_state|run_state|current_status|program_phase|status|state|appliance_state)$/;
const APPLIANCE_END_KEYS = /^(program_finish_time|finish_time|end_time|program_end_time|estimated_end_time|completion_time)$/;
const APPLIANCE_LEFT_KEYS = /^(remaining_program_time|remaining_time|time_remaining|program_remaining_time)$/;
const APPLIANCE_START_KEYS = /^(start_time|program_start_time|delayed_start_time|reserve_time)$/;
const APPLIANCE_TOTAL_KEYS = /^(program_duration|duration|total_time|estimated_program_time|elapsed_time|elapsed_program_time)$/;
const toggleDomains = new Set(['light','switch','fan','input_boolean']);
const oid = row => row.id.split('.').slice(1).join('.');
const isLightName = row => { const t = fold(`${row.name} ${oid(row)}`); return /light|swiatl|oswietl|lamp|(^|[\s_.\-])led([\s_.\-]|$)|sufit|kinkiet|zarowk|bulb|ceiling|zyrandol/.test(t) && !/standby|status|indicator|wskaznik|kontrolk|do not disturb|child lock/.test(t) && !notLight(row); };
// gniazdko: klasa „outlet” w HA albo nazwa (plug, socket, gniazdko…), ale nie przełącznik ustawień urządzenia
// (wskaźnik, LED, blokada, ochrona, sieć) – inne przełączniki nie są gniazdkami
const SOCKET_WORD = /plug|socket|outlet|gniazd|wtyczk|steckdose|stopcontact|prise|zasuvk|presa|uttag|ts011f|ts0121/;
const SOCKET_NOT = /indicator|wskaznik|kontrolk|(^|[\s_.\-])led([\s_.\-]|$)|status|lock|blokad|protect|ochron|network|siec|child|mute|power[\s_.\-]?on[\s_.\-]?(behavio|state)|restore|overload|przeciaz/;
// `device`: urządzenie HA tej encji – gniazdko nazwane od sprzętu („Lodówka”) rozpoznajemy po modelu („Zigbee smart plug”)
const isSocketName = (row,device) => { const t = fold(`${row.name} ${oid(row)}`), d = fold(`${device?.model || ''} ${device?.name || ''} ${device?.name_by_user || ''}`); return (row.attrs?.device_class === 'outlet' || SOCKET_WORD.test(t) || SOCKET_WORD.test(d)) && !SOCKET_NOT.test(t); };
// włącznik światła nazwany od pomieszczenia („Kuchnia”): rozpoznany po modelu / nazwie urządzenia w HA
const LIGHT_DEVICE = /light[\s_-]?switch|wall[\s_-]?switch|lichtschalter|wandschalter|wlacznik[\s_-]?swiatla|lacznik[\s_-]?swiatla|lichtschakelaar|dimmer|sciemniacz|dimmschalter/;
const isLightDevice = (row,device) => Boolean(device) && LIGHT_DEVICE.test(fold(`${device.model || ''} ${device.name || ''} ${device.name_by_user || ''}`)) && !notLight(row) && !SOCKET_NOT.test(fold(`${row.name} ${oid(row)}`));
const isFanName = row => /(^|[\s_.])fan|wentyl/.test(fold(`${row.name} ${oid(row)}`));
// ustawienia Aura w Home Assistant (dane użytkownika HA, wspólne dla jego urządzeń):
// {v:1, entities:{<entity_id>:{…}}, rooms:{<id>:{…}}, cameras:{…}, energy:{…}}; nieznane pola zostają nietknięte
const PREF_SECTIONS = ['entities','rooms','cameras','energy','ui'];
const isObj = v => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
// sprawdzanie zawartości: znane pola muszą mieć właściwy typ (złe są odrzucane), nieznane pola zostają tylko jako proste
// wartości (zgodność z przyszłymi wersjami), identyfikatory encji w formacie HA, limity długości i liczby pozycji
const ENTITY_REF = /^[a-z0-9_]+\.[a-z0-9_]+(#[a-z0-9_]+)?$/;
const prim = v => typeof v === 'boolean' || typeof v === 'number' && Number.isFinite(v) || typeof v === 'string' && v.length <= 200;
const PREF_FIELD = {
  hidden:v=>typeof v === 'boolean',vehicle:v=>typeof v === 'boolean',readonly:v=>typeof v === 'boolean',nosec:v=>typeof v === 'boolean',batmute:v=>typeof v === 'boolean',power:v=>typeof v === 'string' && ENTITY_REF.test(v),icon:v=>typeof v === 'string' && DEVICE_ICONS.some(([g])=>g === v),name:v=>typeof v === 'string' && v.trim().length > 0 && v.length <= 60,
  kind:v=>['shade','awning','window','gate','door','damper','other','light','fan','socket','tv','soundbar','speaker','radio','receiver'].includes(v),room:v=>typeof v === 'string' && v.length > 0 && v.length <= 64,
  temperature:v=>typeof v === 'string' && ENTITY_REF.test(v),humidity:v=>typeof v === 'string' && ENTITY_REF.test(v),
  pos:v=>Number.isInteger(v) && v >= 0 && v < 1000,
};
const cleanFields = (o,keys) => {
  if (!isObj(o)) return undefined;
  const out = {};
  for (const [k,v] of Object.entries(o)) if (keys.includes(k) ? PREF_FIELD[k](v) : prim(v)) out[k] = v;
  return Object.keys(out).length ? out : undefined;
};
const refList = v => (Array.isArray(v) ? v : [v]).every(x=>typeof x === 'string' && ENTITY_REF.test(x)) && (!Array.isArray(v) || v.length <= 10);
const PREF_CLEAN = {
  entities:(id,v)=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) ? cleanFields(v,['hidden','vehicle','name','kind','room','readonly','nosec','power','icon','batmute']) : undefined,
  rooms:(id,v)=>id.length <= 64 ? cleanFields(v,['temperature','humidity','pos','hidden']) : undefined,
  cameras:(id,v)=>id.length <= 300 && typeof v === 'string' && /^camera\.[a-z0-9_]+$/.test(v) ? v : undefined,
  energy:(id,v)=>['grid_power','solar_power','battery_power','battery_soc','home_power','usage_energy','invert'].includes(id) ? (refList(v) ? v : undefined)
    : id === 'ev' ? (v === false ? v : Array.isArray(v) && v.length <= 10 && v.every(x=>isObj(x) && ['soc','power','range','charging'].every(k=>x[k] == null || typeof x[k] === 'string' && ENTITY_REF.test(x[k])) && (x.name == null || typeof x.name === 'string' && x.name.length <= 60)) ? v : undefined)
    : prim(v) ? v : undefined,
  // ustawienia z menu zamiast YAML: domownicy, kalendarze, kosze, czujnik na zewnątrz, pokoje na Domu, szybkie akcje
  ui:(id,v)=>['people','calendars','quick','todo_lists'].includes(id) ? (Array.isArray(v) && v.length <= 30 && v.every(x=>typeof x === 'string' && ENTITY_REF.test(x)) ? v : undefined)
    : id === 'home_rooms' ? (Array.isArray(v) && v.length <= 60 && v.every(x=>typeof x === 'string' && x.length <= 64) ? v : undefined)
    : ['bins_calendar','outdoor_temp','energy_tile','greeting_entity'].includes(id) ? (typeof v === 'string' && ENTITY_REF.test(v) ? v : undefined)
    : id === 'quick_icons' ? (isObj(v) && Object.keys(v).length <= 30 && Object.entries(v).every(([k,g])=>ENTITY_REF.test(k) && QUICK_ICONS.some(([x])=>x === g)) ? v : undefined)
    : id === 'cal_hide' ? (typeof v === 'string' && v.length <= 200 ? v : undefined)
    : id === 'tab_names' ? (isObj(v) && Object.entries(v).every(([k,n])=>Object.hasOwn(tabNames,k) && typeof n === 'string' && n.trim() && n.length <= 24) ? v : undefined)
    : prim(v) ? v : undefined,
};
const normPrefs = value => {
  const out = isObj(value) ? {...value} : {};
  out.v = Number(out.v) > 1 ? Number(out.v) : 1;
  for (const k of PREF_SECTIONS) {
    const src = isObj(out[k]) ? out[k] : {}, sec = {};
    for (const [id,v] of Object.entries(src).slice(0,5000)) { const c = PREF_CLEAN[k](id,v); if (c !== undefined) sec[id] = c; }
    out[k] = sec;
  }
  return out;
};
// domyślne dla domu (dane systemowe, zapis tylko admin) + własne użytkownika; przy tym samym kluczu wygrywa użytkownik
const mergePrefs = (base,own) => {
  const a = normPrefs(base), b = normPrefs(own), out = normPrefs({...a,...b});
  for (const s of PREF_SECTIONS) {
    out[s] = {...a[s]};
    for (const [id,v] of Object.entries(b[s])) out[s][id] = isObj(v) && isObj(a[s][id]) ? {...a[s][id],...v} : v;
  }
  return out;
};
const ROOM_LISTS = ['lights','sockets','climate','media','sensors','cameras','covers'];
// lista pokoju dla encji przeniesionej albo dodanej ręcznie (Entity Manager)
const ROOM_KEY = {light:'lights',switch:'lights',fan:'lights',input_boolean:'lights',climate:'climate',media_player:'media',camera:'cameras',cover:'covers'};
const KIND_LABEL = {shade:'Roleta / zasłona',awning:'Markiza',window:'Okno',gate:'Brama',door:'Drzwi',damper:'Przepustnica',other:'Inne',vehicle:'Samochód',light:'Światło',fan:'Wentylator',socket:'Gniazdko'};
// moc w W (W, kW, MW), energia w kWh (Wh, kWh, MWh); null, gdy jednostka nie pasuje albo brak wartości
const POWER_UNIT = {w:1,kw:1e3,mw:1e6}, ENERGY_UNIT = {wh:1e-3,kwh:1,mwh:1e3};
const fmtW = w => w == null ? '—' : Math.abs(w) >= 1000 ? format(w / 1000,'kW') : format(Math.round(w),'W');
// wartość czujnika w zakresie pokoju (temperatura −30…45 °C, wilgotność 0…100 %); brak liczby = bez oceny (stabilnie)
const roomRange = (state,attrs) => {
  const raw = Number(state);
  if (state === '' || state == null || !Number.isFinite(raw)) return 'none';
  const v = attrs?.device_class === 'temperature' && /F/.test(String(attrs?.unit_of_measurement || '')) ? (raw - 32) * 5 / 9 : raw;
  return (attrs?.device_class === 'temperature' ? v > -30 && v < 45 : v >= 0 && v <= 100) ? 'ok' : 'out';
};
// adres obrazka z HA (entity_picture): tylko ścieżka względna HA albo http(s); inne schematy (javascript:, data:…) — bez obrazka
const safePic = url => { const u = String(url || '').trim(); return /^\/(?!\/)/.test(u) || /^https?:\/\//i.test(u) ? u : ''; };
// sekcje, których wpisy są obiektami: zmiany śledzone pole po polu (nazwa i ukrycie z dwóch urządzeń nie kolidują)
const FIELD_SECTIONS = ['entities','rooms'];
const prefsCount = p => PREF_SECTIONS.reduce((n,k)=>n + Object.keys(p?.[k] || {}).length,0);
// pojazdy: integracje samochodowe i producenci aut; encje auta nie trafiają do pokoi, rolet, ochrony ani temperatury domu
const VEHICLE_PLATFORMS = /^(tesla_fleet|teslemetry|tessie|tesla_custom|bmw_connected_drive|mercedes_me|mbapi2020|volvo|volvooncall|kia_uvo|hyundai_kia_connect|renault|myskoda|skodaconnect|volkswagencarnet|volkswagen_we_connect_id|audiconnect|polestar_api|fordpass|toyota|nissan_leaf|psa_car_controller|stellantis_vehicles|mg_saic|byd|rivian|smartcar|porscheconnect|jlrincontrol|subaru|mazda)$/;
const CAR_MAKERS = /^(tesla|bmw|mini|mercedes|volvo|kia|hyundai|renault|dacia|skoda|volkswagen|vw|audi|seat|cupra|porsche|polestar|ford|toyota|lexus|nissan|peugeot|citroen|opel|fiat|jeep|mg|byd|rivian|lucid|subaru|mazda|honda|jaguar|land rover|genesis|zeekr|xpeng|nio)\b/;
// temperatura i wilgotność pokoju: integracje systemowe i słowa w nazwie encji lub urządzenia (nie pokoju!), które oznaczają
// elektronikę, wodę, podłogę, zewnątrz albo wartość zadaną
const SYSTEM_PLATFORMS = /^(systemmonitor|synology_dsm|unifi|unifiprotect|glances|nut|apcupsd|proxmoxve|hassio|unraid|opnsense|pfsense|fritz|fritzbox_callmonitor|asuswrt|netgear|tplink_omada|qnap|ipmi|snmp|octoprint|prusalink|bambu_lab|roborock|ecovacs|androidtv|androidtv_remote|webostv|samsungtv|braviatv|denonavr|sonos|plex|nvidia|hddtemp|rpi_power|raspberry_pi|cpuspeed|mobile_app)$/;
const NOT_ROOM = /battery|bateri|cpu|mcu|gpu|(^|[\s_.])soc([\s_.]|$)|process|nozzle|dysz|bed temp|chamber|komor|fridge|lodow|freezer|zamraz|oven|piekarn|water|(^|[\s_.])wod[ay]|boiler|bojler|kociol|outdoor|outside|zewn|exterior|external|floor|podlog|radiator|grzejnik|pipe|(^|[\s_.])rur|(^|[\s_.])flow|return|powrot|zasilani|inlet|outlet|_in_|_out_|setpoint|target|zadan|forecast|prognoz|(^|[\s_.])ema([\s_.]|$)|slope|offset|calibrat|kalibr|correction|korekt|internal|device temp|(^|[\s_.])chip|board|(^|[\s_.])nas([\s_.]|$)|router|(^|[\s_.])ups([\s_.]|$)|inverter|falownik|charger|ladowar|wall_connector|wall connector|(^|[\s_.])handle|pcba?([\s_.]|$)|printer|drukar|(^|[\s_.])ams([\s_.]|$)|(^|[\s_.])plug|socket|gniazd|relay|przekaz|(^|[\s_.])fan([\s_.]|$)|wentyl|(^|[\s_.])tv([\s_.]|$)|telewiz|konsol|console|amplitun|amplifier|receiver/;
// rodzaje coverów: tylko „shade” (roleta, zasłona, żaluzja, okiennica) trafia do zakładki Rolety i „otwórz wszystkie”
// pola pełnej karty auta (#30) poza podstawowymi soc/power/range/charging
const EV_EXTRA = ['charge_limit','time_to_full','energy_added','plugged_in','state','shift_state','speed','location','locked','sentry','inside_temp','outside_temp','climate_on','odometer','software','update','charger_status'];
const CHARGER_PLATFORMS = /^(easee|wallbox|myenergi|ohme|goecharger|go_e|tesla_wall_connector|openevse|ocpp|zaptec|pod_point|alfen_wallbox|keba|evse_wifi|peblar|blue_current|nrgkick|smappee|chargepoint|webasto)$/;
const COVER_KINDS = ['shade','awning','window','gate','door','damper','other'];
let number = new Intl.NumberFormat('pl-PL',{maximumFractionDigits:1});
let rateNumber = new Intl.NumberFormat('pl-PL',{maximumFractionDigits:4});
const collator = new Intl.Collator('pl',{numeric:true,sensitivity:'base'});
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key] || glyphs.device}"/></svg>`;
function drawing(key,room=false) {
  const design = room && roomArt[key];
  const accent = room ? design?.[1] && `<path class="room-glow" d="${design[1]}"/>` : '<circle class="active-mark" cx="116" cy="28" r="2.7"/>';
  return `<svg class="tile-art" viewBox="0 0 148 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${room ? '<path class="architect" d="M8 78h132m-6-57h6m-3-3v6M13 27h7m-3.5-3.5v7"/>' : ''}${accent || ''}<path pathLength="1" class="drawing" d="${design?.[0] || art[key] || art.rooms}"/></svg>`;
}
// nazwy encji, które same nic nie mówią (pomiar albo rodzaj czujnika, bez urządzenia)
const GENERIC_NAME = /^(energy|energia|power|moc|consumption|zuzycie|motion|ruch|occupancy|obecnosc|presence|temperature|temperatura|humidity|wilgotnosc|battery|bateria|illuminance|voltage|napiecie|current|natezenie|signal|sygnal|contact|kontakt|door|drzwi|window|okno|switch|przelacznik|light|swiatlo|status|state|stan|sensor|czujnik)( d+)?$/;
const fold = value => String(value ?? '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');
const available = row => row && !['unknown','unavailable'].includes(row.state);
const securityReading = (row, closed, opened) => !row || row.state === 'unavailable' ? 'unavailable'
  : row.state === closed ? 'closed' : opened.includes(row.state) ? 'open' : 'unknown';
const openingReading = row => securityReading(row,'off',['on']);
const entranceReading = row => row?.domain === 'lock' ? securityReading(row,'locked',['unlocked','open','opening','jammed'])
  : row?.domain === 'binary_sensor' ? openingReading(row) : securityReading(row,'closed',['open','opening']);
// liczba z jednostką (zero bez minusa: „-0 kWh” przy zerowym poborze wygląda jak błąd); jednostka pochodzi z atrybutów HA, więc usuwamy z niej znaki HTML
// (wynik i tak trafia do HTML przez escapeHTML — to dodatkowe zabezpieczenie)
const format = (value, unit = '') => { const u = String(unit ?? '').replace(/[<>&"'`]/g,''); return value == null || value === '' || !Number.isFinite(Number(value)) ? '—' : `${number.format(Number(value)).replace(/^[-−‑](?=0(?:D0+)?$)/,'')}${u ? (u === '°' ? '' : ' ') + u : ''}`; };
const roomTileArtStyles = [
  [/drukark.*3d|3d[ _-]+print|bambu/,'printer3d'],
  [/koci|kocia|kuwet|cat[ _-]+(?:corner|zone|room)|litter/,'catCorner'],
  [/garaz|garage/,'garage'],
  [/toalet|toilet|\bwc\b/,'wc'],
  [/jadal|dining/,'dining'],
  [/front[ _-]+door|drzwi wejsci|wejscie/,'front'],
  [/biur|gabinet|office|study|arbeitszimmer|kantoor|ufficio|bureau/,'office'],
  [/dziec|kid|child|nursery|kinder|bawialn|playroom/,'kids'],
  [/balkon|balcon|taras|terrace|patio|loggia/,'balcony'],
  [/kotlown|boiler|heizungsraum|techniczn|maszynown/,'boiler'],
  [/strych|poddasz|attic|loft|dachboden|zolder/,'attic'],
  [/silown|gym|fitness/,'gym'],
  [/przedpok|korytarz|\b(?:entry|hall|hallway)\b/,'entry'],
  [/piwnic|basement|cellar/,'stairs'],
  [/ogrod|garden|backyard|outside/,'yard'],
];
function roomTileArt(name,glyph) {
  const plain = fold(name);
  return roomTileArtStyles.find(([match]) => match.test(plain))?.[1] || glyph;
}
function roomIcon(name) {
  const plain = fold(name);
  const styles = [[/salon|living|lounge|family/,'sofa'],[/kuch|kitchen|dining|jadal/,'kitchen'],[/sypial|bed|dziec|kid|child/,'bed'],[/lazien|bath|toilet|(^| )wc( |$)/,'bath'],[/pral|laundry|utility/,'wash'],[/hall|korytar|przedpok/,'door'],[/ogrod|garden|outside/,'tree'],[/garaz|garage/,'home']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'rooms';
}
function presetIcon(name) {
  const plain = fold(name);
  const styles = [[/rano|poran|morning|wake/,'sunrise'],[/wiecz|evening|relax/,'sofa'],[/film|movie|kino|tv/,'film'],[/noc|night|sleep|spa/,'moon'],[/wyj|away|leave|poza/,'out']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'spark';
}

// Przełącznik, którego sama nazwa („LED”, „lampa”, „sufit”) nie wystarcza, żeby sterować nim razem ze światłami:
// HA oznacza go jako gniazdko albo nazwa wskazuje inne urządzenie (czajnik, gniazdko, wentylator, grzejnik…).
// Wpis w `light_switches`, `lights` w pokoju i encje `light.*` nie przechodzą przez ten filtr.
// Rolety i bramy. Każdy wiarygodny znak bramy ma pierwszeństwo, a przy braku pewności urządzenie jest traktowane jak brama:
// otwarcie po drugim stuknięciu i nigdy razem z roletami.
const GATE_CLASSES = new Set(['garage','gate','door']);
// mocne słowa chronią nawet wtedy, gdy integracja podaje klasę rolety; „drzwi” przy klasie rolety to zwykle roleta na drzwiach
const GATE_STRONG = /garag|garaj|(?:^|[^a-z])gates?(?![a-z])|gateway|brama|bramy|bramk|furtk|wjazd|szlaban|barrier|barier|driveway|einfahrt|oprit|(?:roll|sektional|schiebe|hof|garagen|schwing|flugel|dreh|einfahrts)tor|poort|(?:schuif|draai|tuin|inrij)hek|poarta|portail|(?:^|[^a-z])(?:tor|hek)(?![a-z])/;
const GATE_NAME = new RegExp(`${GATE_STRONG.source}|door|drzwi|(?:^|[^a-z])(?:tur|deur|usa)(?![a-z])`);
const SHADE_NAME = /rolet|roll?laden|blind|shade|shutter|curtain|zaslon|zaluz|jalousie|rollo|plise|okiennic|gordijn|rolluik|perdea|jaluzel|draperi/;
const coverText = t => fold(t).replace(/(?:in|out)doors?/g,' ');
// „Roller shutter” bywa bramą garażową i domyślną nazwą sterownika, więc samo nie oznacza rolety
const shadeNamed = name => SHADE_NAME.test(coverText(name).replace(/roll(?:er|ing)?[\s_.-]*shutters?/g,' '));
// modele, które są tylko roletami; zwykły sterownik („Roller Shutter”) napędza też bramy, więc jego model roletą nie czyni
const SHADE_MODEL = /fyrtur|kadrilj|praktlysing|tredansen/;
// Włączniki funkcji urządzenia (mikrofon, dźwięk, wyświetlacz…) to nie światła, nawet gdy mają w nazwie „LED” albo „light”
const FUNCTION_SWITCH = /standby|indicator|wskaznik|kontrolk|do not disturb|child lock|pir[\s_.-]+led|led[\s_.-]+pir|mikrofon|microphone|microfoon|microfon|glosnik|speaker|dzwiek|muzyk|musik|muziek|muzic|geluid|sunet|wyswietlacz|dzwonek|doorbell|klingel|deurbel|sonerie|wykryw|detekc|detect|bewegung|beweging|miscare|synchroniz|reactive|buzzer|harmonogram|display(?![\s_.-]*(?:cabinet|case))|auto[\s_.-]?(?:on|off)(?![a-z])|(?:^|[^a-z])(?:ac|a\/c|rhythm|automation|mics?|sounds?|audio|music|sync|beep|motion|enabled?|mode|tryb|timer|schedule)(?![a-z])/;
// Przełącznik na tym samym urządzeniu co klimatyzacja, kamera itp. to jego funkcja (np. podświetlenie panelu)
const HOST_DOMAINS = new Set(['climate','camera','media_player','vacuum','lawn_mower','water_heater','humidifier','lock','alarm_control_panel','siren']);
// Dym, czad, gaz i zalanie to zawsze alarm, także gdy czujnika nie ma w sekcji Ochrona
const LIFE_CLASSES = new Set(['smoke','carbon_monoxide','gas','moisture']);
const NOT_LIGHT = new RegExp([
  // polski
  'czajnik|gniazd|wentyl|wiatrak|grzejn|grzalk|grzewcz|ogrzew|podgrzew|kaloryfer|bojler|kociol|pomp|lodowk|zamrazar|pralk|suszark|zmywark|piekarnik|kuchenk|mikrofal|ekspres|zelazk|toster|frytkownic|odkurzacz|klimatyz|nawilzacz|osuszacz|oczyszczacz|zawor|syren|ladowark',
  // angielski
  'kettle|socket|outlet|plug|radiator|boiler|pump|fridge|freezer|refrigerat|washer|washing|dryer|dishwash|microwave|toaster|fryer|coffee(?![\\s_.-]*table)|vacuum|humidifier|purifier|air[\\s_.-]?con|immersion|siren|valve|sprinkler|irrigation|router|modem|server|charger|cpap|alarm|sauna|blanket',
  // niemiecki, niderlandzki, rumuński
  'steckdose|wasserkocher|heizung|heizluft|heizkorper|lufter|ventil|kuhlschrank|waschmaschin|trockner|stopcontact|waterkoker|verwarming|koelkast|vriezer|wasmachine|droger|vaatwasser|priza|fierbator|incalzi|calorifer|frigider|congelator|uscator|cuptor',
  // krótkie słowa tylko jako całe wyrazy (nie „fantasy”, „Slovenia”, „environment”)
  '(?:^|[^a-z])(?:fans?|heat|heat(?:er|ers|ing)|ovens?|stove|cooker|iron|grill|piec|piecyk)(?![a-z])',
].join('|'));
const notLight = row => {
  if (row.attrs?.device_class === 'outlet' || row.hosted) return true;
  // nazwa pomieszczenia to nie urządzenie („Boiler room light”)
  // a lampa z czujnikiem ruchu to nadal lampa; samo „Panel light” to podświetlenie urządzenia
  const t = fold(`${row.name} ${row.id.split('.').slice(1).join('.')}`).replace(/(?:boiler|server|pump|washing|music)[\s_.-]+(?:room|studio)/g,' ').replace(/motion[\s_.-]+sensor[\s_.-]+(?=light|lamp)/g,' ');
  if (/^(?:[0-9a-f]{8,}[\s_.-]+)?panel[\s_.-]?light$/.test(fold(row.name))) return true;
  return NOT_LIGHT.test(t) || FUNCTION_SWITCH.test(t);
};
// lista samych identyfikatorów encji (bez zamiany na obiekty)
const strList = v => (Array.isArray(v) ? v : v ? [v] : []).filter(x=>typeof x === 'string');
const listOf = value => (Array.isArray(value) ? value : value ? [value] : []).map(item=>typeof item === 'string' ? {entity:item} : item).filter(item=>item && typeof item.entity === 'string');
const pages = {home:'', rooms:'pokoje', climate:'klimat', heating:'ogrzewanie', covers:'rolety', media:'multimedia', weather:'pogoda', calendar:'kalendarz', energy:'energia', security:'ochrona', persons:'osoby', bins:'kosze', f1:'f1', football:'pilka', settings:'ustawienia'};
const resizableHeroTabs = ['rooms','climate','covers','heating','media','weather','calendar','energy','persons','bins','f1','football','settings'];
const heroSizes = {large:['Duży','sun'], small:['Mały','more'], hidden:['Ukryty','power']};

const tabNames = {rooms:'Pokoje',climate:'Klimat',heating:'Ogrzewanie',covers:'Rolety',media:'Multimedia',weather:'Pogoda',calendar:'Kalendarz',energy:'Energia',security:'Ochrona',persons:'Osoby',bins:'Kosze',f1:'F1',football:'Piłka nożna'};
/* F1: encje integracji F1 Sensor (jak w Home Pulse); nadpisywane przez `f1: {...}` w konfiguracji karty */
const F1_DEF = {next:'sensor.f1_next_race',drivers:'sensor.f1_driver_standings',teams:'sensor.f1_constructor_standings',last:'sensor.f1_last_race_results',
  weather:'sensor.f1_weather',season:'sensor.f1_current_season',week:'binary_sensor.f1_race_week',nospoil:'switch.f1_no_spoiler_mode',
  track:'sensor.f1_track_status',status:'sensor.f1_session_status',session:'sensor.f1_current_session',laps:'sensor.f1_race_lap_count',
  remain:'sensor.f1_session_session_time_remaining',positions:'sensor.f1_drivers_driver_positions',list:'sensor.f1_drivers_driver_list',
  rc:'sensor.f1_officials_race_control',tw:'sensor.f1_track_weather',led:''};
const F1_SES = [['first_practice_start','Trening 1','clock',60],['second_practice_start','Trening 2','clock',60],['third_practice_start','Trening 3','clock',60],
  ['sprint_qualifying_start','Kwalifikacje do sprintu','bolt',45],['sprint_start','Sprint','flag',60],['qualifying_start','Kwalifikacje','bolt',60],['race_start','Wyścig','flag',120]];
const F1_SNAME = {race:'Wyścig',qualifying:'Kwalifikacje',sprint:'Sprint','sprint qualifying':'Kwalifikacje do sprintu','sprint shootout':'Kwalifikacje do sprintu','practice 1':'Trening 1','practice 2':'Trening 2','practice 3':'Trening 3'};
const F1_TRACK = {CLEAR:['ok','Zielona flaga','tor czysty, ścigamy się'],GREEN:['ok','Zielona flaga','tor czysty, ścigamy się'],YELLOW:['warn','Żółta flaga','uwaga, zdarzenie na torze'],DOUBLE_YELLOW:['warn','Podwójna żółta','niebezpieczeństwo na torze'],
  VSC:['warn','Wirtualny SC','neutralizacja na całym torze'],VSC_ENDING:['warn','Koniec VSC','zaraz wracamy do ścigania'],SC:['warn','Safety car','stawka jedzie za samochodem bezpieczeństwa'],RED:['bad','Czerwona flaga','sesja przerwana']};
const F1_COUNTRY = {Australia:'Australia',China:'Chiny',Japan:'Japonia',Bahrain:'Bahrajn','Saudi Arabia':'Arabia Saudyjska',USA:'USA','United States':'USA',Italy:'Włochy',Monaco:'Monako',Spain:'Hiszpania',Canada:'Kanada',Austria:'Austria',UK:'Wielka Brytania','United Kingdom':'Wielka Brytania',Belgium:'Belgia',Hungary:'Węgry',Netherlands:'Holandia',Azerbaijan:'Azerbejdżan',Singapore:'Singapur',Mexico:'Meksyk',Brazil:'Brazylia',Qatar:'Katar',UAE:'ZEA','Abu Dhabi':'Abu Zabi'};
const F1_TEAM = {mercedes:'MER',ferrari:'FER',red_bull:'RBR',mclaren:'MCL',rb:'RB',aston_martin:'AMR',alpine:'ALP',williams:'WIL',haas:'HAA',sauber:'SAU',audi:'AUD',cadillac:'CAD'};
const F1_TEAM_COL = {mercedes:'#27f4d2',ferrari:'#e8002d',red_bull:'#3671c6',mclaren:'#ff8000',rb:'#6692ff',aston_martin:'#229971',alpine:'#ff87bc',williams:'#64c4ff',haas:'#b6babd',sauber:'#52e252',audi:'#c0c0c0',cadillac:'#d4af37'};
const plN = (n,a,b,c) => LANG === 'pl' ? `${n} ${n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c}`
  : I18N[LANG]?.plural === 'ro' ? `${n} ${n >= 20 && (n % 100 === 0 || n % 100 >= 20) && ownText(I18N[LANG].strings,c) ? 'de ' : ''}${T(n === 1 ? a : c)}` : `${n} ${T(n === 1 ? a : c)}`;
// bolid na stronie F1: statyczny szkic (obrazek od użytkownika), w ciemnym motywie odwracany przez CSS
// stadion w stylu linii: misa z trybunami i dachem, cztery maszty, światło na boisku; w trakcie meczu światła pulsują
// skrót z nazwy, gdy integracja go nie podaje (np. „Man City” → MCI, „Leeds” → LEE)
// data z integracji: ISO albo „DD-MM-YYYY HH:MM” (Soccer Live, czas lokalny)
const fbTime = v => { const m = /^(\d{2})-(\d{2})-(\d{4})[ T](\d{2}):(\d{2})$/.exec(String(v || '').trim()); return m ? new Date(+m[3],+m[2] - 1,+m[1],+m[4],+m[5]).getTime() : Date.parse(v); };
const fbAbbr = name => { const w = String(name || '').replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/).filter(Boolean); return (w.length > 1 ? `${w[0].slice(0,1)}${w[1].slice(0,2)}` : (w[0] || '').slice(0,3)).toUpperCase(); };
// stadion w stylu linii (jak na zaakceptowanym projekcie): owalna misa w perspektywie z trybunami, sektorami i dachem,
// łuki fasady, maszty z reflektorami, podświetlona murawa, drzewa i chmury; w trakcie meczu światła pulsują
const footballScene = live => `<div class="f1-art fb-art"><svg class="fb-scene${live ? ' live' : ''}" viewBox="0 0 520 300" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <defs><radialGradient id="fb-glow" cx="50%" cy="50%" r="50%"><stop offset="0" style="stop-color:var(--hot);stop-opacity:.55"/><stop offset=".6" style="stop-color:var(--hot);stop-opacity:.18"/><stop offset="1" style="stop-color:var(--hot);stop-opacity:0"/></radialGradient>
  <linearGradient id="fb-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hot);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--hot);stop-opacity:0"/></linearGradient></defs>
  <path d="M8 246c60-22 120-30 190-26M330 222c70-8 130 0 184 22" opacity=".35"/>
  <path d="M352 40c4-12 26-12 30 0 12 0 14 14 2 15h-34c-10-1-8-14 2-15z M420 22c3-9 20-9 24 0 9 0 11 11 1 11h-26c-8 0-7-10 1-11z" opacity=".5"/>
  <path class="beam" d="M98 40 200 132h46z M426 40 324 132h-46z"/>
  <path d="M98 150 92 36M86 36h24M88 36l-6 -2v-10h32v10l-6 2 M432 150l6-114M420 36h24M416 34v-10h32v10l-6 2"/>
  <path class="lamp" d="M86 26h24M86 30h24M93 23v10M101 23v10M420 26h24M420 30h24M427 23v10M435 23v10"/>
  <path d="M94 92 102 88M95 116l7-3M430 92l-8-4M429 116l-7-3" opacity=".5"/>
  <ellipse class="glow" cx="262" cy="152" rx="150" ry="50" fill="url(#fb-glow)"/>
  <ellipse cx="262" cy="150" rx="196" ry="66"/><ellipse cx="262" cy="150" rx="150" ry="48"/><ellipse cx="262" cy="150" rx="159" ry="51.6" opacity="0.44"/><ellipse cx="262" cy="150" rx="168" ry="55.2" opacity="0.38"/><ellipse cx="262" cy="150" rx="177" ry="58.8" opacity="0.32"/><ellipse cx="262" cy="150" rx="186" ry="62.4" opacity="0.26"/>
  <path d="M412.0 150.0L458.0 150.0 M409.7 158.3L455.0 161.5 M403.0 166.4L446.2 172.6 M391.9 174.0L431.7 183.0 M376.9 180.9L412.1 192.4 M358.4 186.8L388.0 200.6 M337.0 191.6L360.0 207.2 M313.3 195.1L329.0 212.0 M288.0 197.3L296.0 215.0 M262.0 198.0L262.0 216.0 M236.0 197.3L228.0 215.0 M210.7 195.1L195.0 212.0 M187.0 191.6L164.0 207.2 M165.6 186.8L136.0 200.6 M147.1 180.9L111.9 192.4 M132.1 174.0L92.3 183.0 M121.0 166.4L77.8 172.6 M114.3 158.3L69.0 161.5 M112.0 150.0L66.0 150.0 M114.3 141.7L69.0 138.5 M121.0 133.6L77.8 127.4 M132.1 126.0L92.3 117.0 M147.1 119.1L111.9 107.6 M165.6 113.2L136.0 99.4 M187.0 108.4L164.0 92.8 M210.7 104.9L195.0 88.0 M236.0 102.7L228.0 85.0 M262.0 102.0L262.0 84.0 M288.0 102.7L296.0 85.0 M313.3 104.9L329.0 88.0 M337.0 108.4L360.0 92.8 M358.4 113.2L388.0 99.4 M376.9 119.1L412.1 107.6 M391.9 126.0L431.7 117.0 M403.0 133.6L446.2 127.4 M409.7 141.7L455.0 138.5" opacity=".45"/>
  <path class="pitch" d="M214 132H310L330 168H194Z"/>
  <path class="pitch" d="M262 132V168 M202 141h18l-2 18h-22z M322 141h-18l2 18h22z M196 146h7l-1 8h-8z M328 146h-7l1 8h8z" opacity=".75"/>
  <ellipse class="pitch" cx="262" cy="150" rx="14" ry="5" opacity=".85"/>
  <path d="M66 150v24c0 40 88 70 196 70s196-30 196-70v-24"/>
  <path d="M458.0 162.0v14 M455.0 173.5v14 M446.2 184.6v14 M431.7 195.0v14 M412.1 204.4v14 M388.0 212.6v14 M360.0 219.2v14 M329.0 224.0v14 M296.0 227.0v14 M262.0 228.0v14 M228.0 227.0v14 M195.0 224.0v14 M164.0 219.2v14 M136.0 212.6v14 M111.9 204.4v14 M92.3 195.0v14 M77.8 184.6v14 M69.0 173.5v14 M66.0 162.0v14" opacity=".4"/>
  <path d="M450.0 187.5v-8q5-7 10 0v8 M441.2 198.6v-8q5-7 10 0v8 M426.7 209.0v-8q5-7 10 0v8 M407.1 218.4v-8q5-7 10 0v8 M383.0 226.6v-8q5-7 10 0v8 M355.0 233.2v-8q5-7 10 0v8 M324.0 238.0v-8q5-7 10 0v8 M291.0 241.0v-8q5-7 10 0v8 M257.0 242.0v-8q5-7 10 0v8 M223.0 241.0v-8q5-7 10 0v8 M190.0 238.0v-8q5-7 10 0v8 M159.0 233.2v-8q5-7 10 0v8 M131.0 226.6v-8q5-7 10 0v8 M106.9 218.4v-8q5-7 10 0v8 M87.3 209.0v-8q5-7 10 0v8 M72.8 198.6v-8q5-7 10 0v8 M64.0 187.5v-8q5-7 10 0v8" opacity=".7"/>
  <path d="M30 262c40-6 80-4 116 2M376 264c40-6 84-6 120 0" opacity=".45"/>
  <g class="tree"><circle cx="46" cy="222" r="16"/><path d="M46 238v24 M46 248l-6-5M46 244l5-4"/><circle cx="84" cy="238" r="11"/><path d="M84 249v14"/>
  <circle cx="476" cy="224" r="15"/><path d="M476 239v23 M476 249l6-5"/><circle cx="440" cy="240" r="10"/><path d="M440 250v13"/>
  <path d="M18 262v-22M10 240l8-22 8 22zM504 262v-20M497 242l7-20 7 20z"/></g>
</svg></div>`;
const F1_CAR = 'data:image/webp;base64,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';
// auto elektryczne bez marki (rysunek, przód w lewo) do karty auta na zakładce Energia; w ciemnym motywie odwracany przez CSS
const EV_CAR = 'data:image/webp;base64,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';
const f1Scene = () => `<div class="f1-art"><img src="${F1_CAR}" alt="" draggable="false"></div>`;
/* kosze: kolory z nazw wydarzeń kalendarza (Waste Collection Schedule), tak jak w Home Pulse */
const BIN_KIND = [[/black|czarn/i,'czarny','#26272b'],[/brown|brąz|braz/i,'brązowy','#9a5a28'],[/green|zielon/i,'zielony','#2f8a45'],[/blue|niebiesk/i,'niebieski','#2f6fd0'],[/yellow|żółt|zolt/i,'żółty','#e0b21b'],[/gr[ae]y|szar/i,'szary','#8a8a8a'],[/purple|fiolet/i,'fioletowy','#7a4fb0'],[/red|czerwon/i,'czerwony','#c0392b']];
const BIN_BY_NAME = [[/recycl|recykl/i,'recykling','#2f8a45'],[/garden|green waste|ogrod/i,'odpady ogrodowe','#9a5a28'],[/food|bio|kitchen|spożyw/i,'odpady spożywcze','#6d7d2a'],[/metal|plasti|tworzyw/i,'metale i tworzywa','#e0b21b'],[/glass|szkł/i,'szkło','#2a8a86'],[/paper|card|papier/i,'papier','#2f6fd0'],[/general|refuse|rubbish|residual|landfill|household|zmiesz/i,'odpady zmieszane','#26272b']];
const BIN_PRESETS = [[/peterborough/i,{czarny:'odpady zmieszane','brązowy':'odpady ogrodowe',zielony:'recykling'}]];
const W_ACC = {'poniedziałek':'w poniedziałek','wtorek':'we wtorek','środa':'w środę','czwartek':'w czwartek','piątek':'w piątek','sobota':'w sobotę','niedziela':'w niedzielę'};
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* prosty zapis do YAML (obiekty, listy, teksty, liczby) dla generatora konfiguracji */
const yamlStr = v => /^[\w.\-\/]+$/.test(v) && !/^(true|false|null|yes|no|on|off|~|-?\d[\d.e+\-]*)$/i.test(v) ? v : JSON.stringify(v);
const flowOk = o => o && typeof o === 'object' && !Array.isArray(o) && Object.values(o).every(v=>typeof v !== 'object' || v === null) && JSON.stringify(o).length < 110;
function toYaml(v,ind = '') {
  if (Array.isArray(v)) return v.map(x=>flowOk(x) ? `${ind}- {${Object.entries(x).map(([k,y])=>`${k}: ${typeof y === 'string' ? yamlStr(y) : y}`).join(', ')}}` : x && typeof x === 'object' ? `${ind}- ${toYaml(x,ind + '  ').trimStart()}` : `${ind}- ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
  return Object.entries(v).filter(([,x])=>x !== undefined && x !== null).map(([k,x])=>Array.isArray(x) ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : x && typeof x === 'object' ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : `${ind}${k}: ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
}
const andList = a => a.length <= 1 ? a.join('') : `${a.slice(0,-1).join(', ')} ${LANG === 'pl' ? 'i' : I18N[LANG]?.and || 'and'} ${a.at(-1)}`;
const binArt = (k,i = 0) => `<svg viewBox="0 0 64 86" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--bin:${k.col}" aria-hidden="true">
  <path class="lid" d="M7 15h50l-3-7H10z" fill="var(--bin)" fill-opacity=".95"/><path d="M27 8V5h10v3"/>
  <path class="bin-body" d="M10 17h44l-4.5 56a4 4 0 0 1-4 3.7H18.5a4 4 0 0 1-4-3.7z"/><path d="M22 28v38M32 28v38M42 28v38" stroke-opacity=".35"/>
  <circle cx="20" cy="79" r="5" fill="var(--base)"/><circle cx="20" cy="79" r="1.4" fill="currentColor"/></svg>`;
const weatherLabels = {'clear-night':'Pogodna noc',cloudy:'Pochmurno',exceptional:'Wyjątkowe warunki',fog:'Mgła',hail:'Grad',lightning:'Burza','lightning-rainy':'Burza z deszczem',partlycloudy:'Częściowe zachmurzenie',pouring:'Ulewa',rainy:'Deszcz',snowy:'Śnieg','snowy-rainy':'Deszcz ze śniegiem',sunny:'Słonecznie',windy:'Wietrznie','windy-variant':'Wietrznie, chmury'};
const weatherGlyph = {'clear-night':'moon',cloudy:'weather',exceptional:'spark',fog:'fog',hail:'snow',lightning:'storm','lightning-rainy':'storm',partlycloudy:'partly',pouring:'rain',rainy:'rain',snowy:'snow','snowy-rainy':'snow',sunny:'sun',windy:'wind','windy-variant':'wind'};
const windDirs = ['Pn','Pn-Wsch','Wsch','Pd-Wsch','Pd','Pd-Zach','Zach','Pn-Zach'], windDirsEn = ['N','NE','E','SE','S','SW','W','NW'];
const stl = state => stateLabels[state] ? T(stateLabels[state]) : state;
const ownText = (map,key) => map && Object.prototype.hasOwnProperty.call(map,key) && typeof map[key] === 'string' ? map[key] : '';
const country = c => (LANG === 'pl' ? ownText(F1_COUNTRY,c) : ownText(I18N[LANG]?.countries,c)) || c;
const windNames = () => LANG === 'pl' ? windDirs : Array.isArray(I18N[LANG]?.wind) && I18N[LANG].wind.length === 8 ? I18N[LANG].wind : windDirsEn;
const decSep = () => new Intl.NumberFormat(loc()).format(1.5).charAt(1);
const rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const cloudPath = 'M-58 24c-14 0-23-10-21-21s13-18 25-16c4-16 20-26 38-24s30 14 32 30c12-4 26 2 30 14s-2 23-17 23z';
function weatherScene(cond,night,temp) {
  const c = cond || 'cloudy', is = (...k) => k.includes(c);
  const rain = is('rainy','pouring','lightning-rainy','snowy-rainy'), snow = is('snowy','snowy-rainy'), hail = is('hail'), storm = is('lightning','lightning-rainy');
  const fog = is('fog'), wind = is('windy','windy-variant'), clear = is('sunny','clear-night'), partly = is('partlycloudy','windy-variant');
  const sky = clear || partly || wind || is('exceptional');
  const dark = rain || snow || storm || hail;
  const clouds = clear ? 0 : partly ? 2 : wind ? 1 : fog ? 1 : 3;
  let s = '';
  if (sky && !night) s += `<circle class="halo" cx="250" cy="96" r="120" fill="url(#wx-glow)" stroke="none"/><g class="rays">${Array.from({length:12},(_,i)=>{ const a = i / 12 * Math.PI * 2; return `<path d="M${(250 + Math.cos(a) * 48).toFixed(1)} ${(96 + Math.sin(a) * 48).toFixed(1)}L${(250 + Math.cos(a) * 62).toFixed(1)} ${(96 + Math.sin(a) * 62).toFixed(1)}"/>`; }).join('')}</g><circle class="sun-core" cx="250" cy="96" r="36"/>`;
  if (sky && night) s += Array.from({length:16},(_,i)=>`<circle class="star" cx="${(70 + rnd(i) * 660).toFixed(0)}" cy="${(18 + rnd(i + 40) * 120).toFixed(0)}" r="${(1 + rnd(i + 80) * 1.4).toFixed(1)}" style="--dl:${(-rnd(i + 9) * 3).toFixed(2)}s"/>`).join('') + '<path class="moon" d="M262 58a40 40 0 1 0 34 60 33 33 0 1 1-34-60z"/>';
  const spots = [[340,96,1.25,26,34],[560,70,1,34,-44],[170,128,.9,30,38]];
  s += spots.slice(0,clouds).map(([x,y,k,d,dx])=>`<g transform="translate(${x} ${y}) scale(${k})"><path class="cloud${dark ? ' dark' : ''}" style="--dur:${d}s;--dx:${dx}px" d="${cloudPath}"/></g>`).join('');
  if (rain) { const n = is('pouring') ? 72 : 44, t = is('pouring') ? .55 : .95; s += Array.from({length:n},(_,i)=>{ const x = 120 + rnd(i) * 560, y = 118 + rnd(i + 99) * 40; return `<path class="drop" style="--t:${t}s;--dl:${(-rnd(i + 7) * t).toFixed(2)}s" d="M${x.toFixed(0)} ${y.toFixed(0)}l-4 13"/>`; }).join(''); }
  if (snow || hail) { const n = hail ? 50 : 46; s += Array.from({length:n},(_,i)=>{ const t = hail ? 1.3 + rnd(i) * .5 : 5 + rnd(i) * 4; return `<circle class="flake" style="--t:${t.toFixed(2)}s;--dl:${(-rnd(i + 3) * t).toFixed(2)}s" cx="${(110 + rnd(i + 21) * 580).toFixed(0)}" cy="${(110 + rnd(i + 61) * 40).toFixed(0)}" r="${(hail ? 1.6 : 2 + rnd(i + 5) * 2).toFixed(1)}"/>`; }).join(''); }
  if (storm) s += '<rect class="flash" x="-40" y="-40" width="880" height="380"/><path class="bolt" d="M372 132l-20 44h17l-11 38 36-52h-18l14-30z"/>';
  if (fog) s += [150,172,194,216,238].map((y,i)=>`<path class="fogline" style="--dur:${8 + i * 2}s;--dx:${i % 2 ? -36 : 36}px" d="M${60 + i * 18} ${y}q40-9 80 0t80 0t80 0t80 0t80 0t80 0t80 0"/>`).join('');
  if (wind) s += [[110,128],[150,162],[96,196]].map(([x,y],i)=>`<path class="gust" pathLength="1" style="--dl:${i * .55}s" d="M${x} ${y}h${260 - i * 40}c26 0 34-30 12-34s-26 18-10 22"/>`).join('');
  const smoke = temp != null && temp < 12 ? '<path class="smoke" pathLength="1" d="M587 150c-7-8 6-13 0-21s6-13 0-21"/>' : '';
  s += `<path class="far" d="M0 232c120-22 240-12 330-18s250-24 470-6"/>
    <path class="ground" d="M0 254c110-10 210-4 300-6s300-12 500 2"/>
    <g class="tree"><path d="M120 252v-34M104 218l16-34 16 34zM160 252v-24M148 228l12-26 12 26z"/><path d="M712 252v-30M698 222l14-30 14 30z"/></g>
    <path d="M488 198l62-46 62 46M500 189v63h100v-63M579 160v-14h14v25"/><rect class="window" x="515" y="205" width="24" height="20" rx="2"/><path d="M527 205v20M515 215h24" opacity=".6"/><rect x="560" y="216" width="20" height="36" rx="2"/>${smoke}`;
  return `<svg class="wx-scene" viewBox="0 0 800 270" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><radialGradient id="wx-glow"><stop offset="0" stop-color="#f6b36b" stop-opacity=".38"/><stop offset="1" stop-color="#f6b36b" stop-opacity="0"/></radialGradient></defs>${s}</svg>`;
}
// The elements at the entrance reflect their live states and jump to the corresponding sections.
function securityScene(v) {
  const slots = [[303,120],[379,120],[489,120],[303,184],[489,184]];
  const windows = slots.map(([x,y],i)=>{
    const w = v.windows[i];
    if (!w) return `<rect x="${x}" y="${y}" width="36" height="30" rx="2" opacity=".28"/>`;
    return `<g class="sw${w.open ? ' open' : ''}${w.off ? ' off' : ''}">
      <rect class="glass" x="${x}" y="${y}" width="36" height="30" rx="2"/><path d="M${x + 18} ${y}v30M${x} ${y + 15}h36" opacity=".55"/>
      ${w.open ? `<path class="sash" d="M${x + 2} ${y + 2}l-9 5v22l9-3"/>` : ''}
    </g>`;
  }).join('');
  const more = v.windows.length > slots.length ? `<text class="sc-more" x="532" y="140">+${v.windows.length - slots.length}</text>` : '';
  const d = v.door;
  const pad = d === 'locked' ? '<path class="pad" d="M424 207v-5a5 5 0 0 1 10 0v5m-13 0h16v11h-16z"/>'
    : d === 'unlocked' ? '<path class="pad" d="M424 207v-5a5 5 0 0 1 10 0m-13 5h16v11h-16z"/>' : '';
  const leaf = '<rect class="leaf surface" x="401" y="175" width="54" height="78" rx="3"/>';
  const door = d ? `<g class="sdoor ${d}" data-jump="locks">${leaf}
    ${d === 'open' ? '<path class="ajar" d="M401 175l-15 7v67l15 4"/>' : '<path d="M446 219h.01"/>'}${pad}</g>` : leaf;

  const g = v.garage;
  const garage = !g ? '' : `<g class="sgarage ${g}" data-jump="locks">
    <path class="surface" d="M570 169h151v84H570Z"/><path class="plane" d="m560 169 24-20h125l24 20Z"/>
    <rect class="gate" x="594" y="182" width="104" height="${g === 'open' ? 13 : 71}" rx="3"/>
    ${g === 'open' ? '<path class="gap" d="M594 195h104v58H594Z"/>' : '<path d="M599 194h94m-94 12h94m-94 12h94m-94 12h94m-94 12h94" opacity=".62"/>'}
  </g>`;
  const people = Array.from({length:Math.min(4,v.home)},(_,i)=>{
    const x = 319 + i * 19;
    return `<g class="sperson"><circle cx="${x}" cy="235" r="4.2"/><path d="M${x - 7} 253c0-9 3.5-13 7-13s7 4 7 13"/></g>`;
  }).join('');
  const cameras = Array.from({length:Math.min(2,v.cams)},(_,i)=>{
    const [x,y,direction] = i ? (g ? [712,165,-1] : [590,114,-1]) : [288,107,1];
    return `<g class="scam${v.rec ? ' rec' : ''}" data-jump="cameras" transform="translate(${x} ${y}) scale(${direction} 1)">
      <path class="camera-mount" d="M0 0h19v9H0z M19 3l7-3v9l-7-3"/><path d="M4 9v5h-7"/><circle class="dot" cx="4" cy="4.5" r="1.7"/>
    </g>`;
  }).join('');
  const pulse = v.state === 'bad' ? '<circle class="pulse" cx="651" cy="103" r="26"/><circle class="pulse late" cx="651" cy="103" r="26"/>' : '';
  const shieldMark = v.state === 'good' ? ' M9 12l2 2 4-4' : ' M12 8v5 M12 16v.5';
  return `<svg class="wx-scene illustration sec-scene" data-state="${v.state}" viewBox="${v.compact ? '222 25 510 260' : '0 0 800 304'}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <defs><radialGradient id="sec-entry-glow"><stop stop-color="var(--security-color)" stop-opacity=".60"/><stop offset=".55" stop-color="var(--security-color)" stop-opacity=".14"/><stop offset="1" stop-color="var(--security-color)" stop-opacity="0"/></radialGradient></defs>
    <path class="far" d="M64 254h714m-546 0-20 32m487-32 44 31M101 245l151-13"/>
    <path class="plane" d="m395 253 60 0 68 29H341Z"/><path class="far" d="M378 260h93m-108 8h124m-137 8h153"/>
    <path class="surface" d="M276 93h279v160H276Z"/><path class="plane" d="m555 93 48-36v161l-48 35Z"/>
    <path class="surface" d="m265 93 55-44h294l-48 44Z"/><path class="far" d="M276 99h278m-12 0v151"/>
    <path class="plane" d="m387 175 18-15h57l-8 15Z"/>
    <path class="entry-lamp" d="M470 184h12v19h-12z"/><path class="far" d="M474 207h4"/>
    <g data-jump="windows">${windows}${more}</g>${door}${garage}<g data-jump="people">${people}</g>${cameras}
    <path class="far" d="M197 251v-33m-12 0 12-29 12 29zm-30 33v-18m-9 0 9-21 9 21Z"/>
    <circle class="security-glow" cx="651" cy="103" r="73" fill="url(#sec-entry-glow)"/>
    ${pulse}<g class="sshield" data-jump="guard"><circle class="disc" cx="651" cy="103" r="27"/>
      <path transform="translate(634 86) scale(1.42)" d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z${shieldMark}"/>
    </g>
  </svg>`;
}

// Illustrations share the weather palette and fine outlines, with geometry specific to each view.
const tabIllustrations = {
  rooms: {light:[462,122,142],art:`
    <path class="far" d="M88 246h691m-614-20 120 63m336-85 121 65"/>
    <path class="plane" d="m152 211 336 66 226-100-334-64Z"/>
    <path class="surface" d="m152 211 336 66v10l-336-66Zm336 66 226-100v10l-226 100Z"/>
    <path class="surface" d="M152 211v-72l228-100 334 65v73L380 113Z"/>
    <path class="far" d="M380 39v74m-228 50 228-100 334 65"/>
    <path d="m316 137 159 31m28 6 103 20m-118 83v-31m0-24v-55"/>
    <path class="tint" d="m211 181 89-38 62 12v12l-89 39-62-12Z"/>
    <path d="m211 181 62 12 89-38m-89 38v13m-52-30v-14l65-29 48 10v11m-42 22 57 11"/>
    <path class="surface" d="m548 142 66-29 61 12v17l-66 29-61-12Z"/>
    <path d="m548 142 61 12 66-29m-66 29v17m24-52v13l-39 18m-22-14 47 10"/>
    <ellipse class="surface" cx="407" cy="217" rx="55" ry="18"/>
    <path d="M352 217v6c0 10 24 18 55 18s55-8 55-18v-6m-90 19v11m70-11v11"/>
    <path class="tint" d="M461 53v49m-20 13h40l-9-15h-22Z"/>
    <path class="far" d="M449 119h24m-29 5h34m-39 5h44"/>`},

  climate: {light:[550,129,149],art:`
    <path class="far" d="M35 248h733m-644-22 27 43m593-43-34 44"/>
    <path class="surface" d="M221 226V53a8 8 0 0 1 8-8h270a8 8 0 0 1 8 8v173Z"/>
    <path d="M221 73h286m-143 0v153m-150 0h300v8H214Z"/>
    <g class="far"><path d="M230 200q61-38 133-15t133 1"/><path d="M233 192l43-37 34 29m-7-6 34-27 22 20"/>
    <path class="scene-cloud" transform="translate(308 124) scale(.40)" d="${cloudPath}"/></g>
    <rect class="tint" x="366" y="74" width="108" height="151" rx="2"/>
    <path d="M462 142v12m60-57c43-25 78-10 101-23m-100 58c48-28 105-8 135-22m-127 57c39-20 59-14 85-17"/>
    <rect class="surface" x="652" y="94" width="55" height="94" rx="14"/>
    <path class="tint" d="M676 118a4 4 0 0 1 8 0v35a9 9 0 1 1-8 0Z"/>
    <path d="M680 133v24m10-28h6m-6 11h4"/>
    <path class="far" d="M170 225v-29q-29-4-31-30 28 0 31 30 0-30 23-37 4 25-23 37m-19 29h38l-5 23h-28Z"/>`},

  heating: {light:[351,136,108],art:`
    <path class="far" d="M76 229h714m-625 0-28 37m545-37 42 37M212 229V55h463v174"/>
    <rect class="surface" x="271" y="51" width="155" height="139" rx="13"/>
    <rect class="plane" x="298" y="68" width="100" height="25" rx="5"/>
    <path d="M314 80h28m34 0h7m-74-29V38h25v13m58 0V34h12v17"/>
    <path class="tint" d="M351 153c-17-1-23-15-12-27 1 7 7 7 9 1 1-4 3-12 2-17 14 14 23 33 1 43Z"/>
    <path d="M303 190v54h216v-53m-188-1v40h172v-43m-144 3v19h116v-22"/>
    <rect class="surface" x="493" y="119" width="185" height="75" rx="9"/>
    <path d="M514 133v46m21-46v46m21-46v46m21-46v46m21-46v46m21-46v46m21-46v46m19-46v46m-145 15v17m144-17v17"/>
    <path class="far" d="M522 105q-8-10 0-21m24 21q-8-10 0-21m24 21q-8-10 0-21m24 21q-8-10 0-21"/>
    <path class="tint" d="M256 263h339l49 20H205Z"/>
    <path d="M267 271h312m-326 6h346"/>`},
  covers: {light:[452,157,143],art:`
    <path class="far" d="M80 237h705m-624-18-25 44m557-44 29 44"/>
    <path class="plane" d="m212 76 27-25h456l-29 25Z"/>
    <path class="surface" d="M212 76h454v149H212Z"/>
    <path class="plane" d="m666 76 29-25v150l-29 24Z"/>
    <path d="M225 92h428v120H225zM368 92v120m143-120v120M205 225h468v10H205Z"/>
    <path class="tint" d="M226 94h141v98H226zm143 0h141v65H369zm143 0h140v29H512Z"/>
    <path d="M227 108h139m-139 15h139m-139 15h139m-139 15h139m-139 15h139m-139 15h139m4-75h139m-139 15h139m-139 15h139m-139 15h139m4-45h138"/>
    <path class="far" d="m240 205 97-12m46 10 113-19m26 20 116-18"/>
    <path d="M644 122v54a4 4 0 0 1-8 0v-48"/>
    <path class="far" d="M120 237h60m521 0h45m-568-25h26m472 0h33"/>`},

  media: {light:[492,123,151],art:`
    <path class="far" d="M66 244h731m-650-14-27 40m606-40 43 40M191 225V81q0-11 11-11h102m315 0h62q10 0 10 10v146"/>
    <rect class="surface focus-line" x="335" y="54" width="292" height="146" rx="11"/>
    <rect class="tint" x="349" y="67" width="264" height="119" rx="5"/>
    <path class="focus-line" d="m466 104 42 23-42 23Z"/>
    <path class="far" d="M372 170h216m-209-5h95m19 0h84"/>
    <path d="M481 200v17m-29 0h58"/>
    <path class="surface" d="M282 223h378v17H282Z"/>
    <path d="M296 240v21m350-21v21m-169-38v17"/>
    <rect class="surface focus-line" x="213" y="124" width="43" height="109" rx="6"/>
    <circle cx="234.5" cy="158" r="9"/><circle cx="234.5" cy="198" r="13"/>
    <rect class="surface focus-line" x="678" y="125" width="44" height="108" rx="6"/>
    <circle cx="700" cy="158" r="9"/><circle cx="700" cy="198" r="13"/>
    <path class="far" d="M252 108q16-17 32 0m-40-8q24-26 48 0m368 8q16-17 32 0m-40-8q24-26 48 0"/>`},

  calendar: {light:[438,158,141],art:`
    <path class="far" d="M109 245h660m-552-18-33 46m510-46 36 46"/>
    <path class="plane" d="m276 222 44-43h208l34 43Z"/>
    <rect class="surface focus-line" x="276" y="52" width="286" height="171" rx="13"/>
    <path class="plane" d="M276 91V65q0-13 13-13h260q13 0 13 13v26Z"/>
    <path d="M320 40v25m62-25v25m73-25v25m62-25v25"/>
    <path class="grid-line" d="M306 116h225m-225 23h225m-225 23h225m-225 23h225m-225 23h225m-193-103v103m32-103v103m32-103v103m32-103v103m32-103v103m32-103v103"/>
    <rect class="tint" x="402" y="139" width="32" height="23" rx="4"/>
    <path d="m411 151 5 5 9-11"/>
    <path class="far" d="M319 127h7m56 0h7m57 0h7m56 0h7m-197 23h7m25 0h7m25 0h7m25 24h7m25 0h7m25 0h7m25 0h7"/>
    <circle class="surface focus-line" cx="637" cy="174" r="48"/>
    <path d="M637 145v29l17 11m-17-49v4m0 68v4m-38-38h4m68 0h4"/>
    <path d="m609 213-8 12m67-12 7 12m-46-102h16"/>`},

  bins: {light:[487,185,150],art:`
    <path class="far" d="M0 232c117-19 211-23 329-24s234-17 471-22"/>
    <path class="ground" d="M25 248c239-9 467-4 765-12"/>
    <path class="far" d="M38 257c239-9 467-4 752-12m-659 27 25-14m152 14 24-15m300 9 23-17"/>
    <path class="far" d="M198 239v-43m-13 0 13-33 13 33zM221 238v-27m-10 0 10-24 11 24zM671 238v-64m-79 64v-64m158 63v-64m-158 16h158m-158 26h158"/>
    <path class="scene-cloud" transform="translate(629 98) scale(.56)" d="${cloudPath}"/>
    <g transform="translate(338 128)"><path class="surface" d="M7 20h63l-6 90H13Z"/><path class="plane" d="M2 20h74l-4-11H6Z"/><path d="M23 9V3h30v6m-29 25v59m26-59v59"/><circle class="surface" cx="18" cy="111" r="7"/><circle class="surface" cx="60" cy="111" r="7"/></g>
    <g transform="translate(432 110)"><path class="tint" d="M8 22h76l-7 104H15Z"/><path class="plane" d="M1 22h89l-5-13H7Z"/><path d="M26 9V2h37v7m-34 31v68m33-68v68"/><circle class="surface" cx="20" cy="127" r="8"/><circle class="surface" cx="72" cy="127" r="8"/></g>
    <g transform="translate(538 146)"><path class="surface" d="M5 17h56l-5 73H11Z"/><path class="plane" d="M1 17h64l-4-9H5Z"/><path d="M20 8V2h26v6m-25 21v48m23-48v48"/><circle class="surface" cx="15" cy="92" r="6"/><circle class="surface" cx="52" cy="92" r="6"/></g>`},
  persons: {light:[430,140,150],art:`
    <path class="far" d="M40 248h720m-622-20 26 40m540-40-30 42"/>
    <path class="ground" d="M90 238c190-8 420-10 640-4"/>
    <path class="far" d="M470 236c40-30 90-40 150-36m-430 36c-30-22-70-30-120-28"/>
    <g transform="translate(300 92)"><circle class="surface" cx="40" cy="30" r="26"/><path class="plane" d="M0 146v-34a40 40 0 0 1 80 0v34Z"/><path d="M22 146v-30m36 30v-30"/></g>
    <g transform="translate(398 112)"><circle class="tint" cx="34" cy="26" r="22"/><path class="surface" d="M0 126v-28a34 34 0 0 1 68 0v28Z"/><path d="M18 126v-24m32 24v-24"/></g>
    <g transform="translate(540 70)"><path class="tint" d="M36 0a36 36 0 0 1 36 36c0 28-36 70-36 70S0 64 0 36A36 36 0 0 1 36 0Z"/><circle class="surface" cx="36" cy="36" r="13"/><path class="far" d="M8 132c18-10 38-10 56 0"/></g>
    <g transform="translate(196 118)"><rect class="surface" x="0" y="0" width="54" height="96" rx="10"/><path d="M19 10h16m-16 76h16"/><rect class="tint" x="12" y="30" width="30" height="40" rx="4"/><path d="M27 38v24"/></g>
    <path class="far" d="M250 160c30-24 50-28 60-26m278 36c-30 14-56 18-80 14"/>`},
  settings: {light:[517,135,112],art:`
    <path class="far" d="M222 246h493m-447-22-21 38m413-37 24 34"/>
    <rect class="surface" x="341" y="96" width="280" height="138" rx="16"/>
    <path d="M369 128h224m-224 37h224m-224 37h224"/>
    <circle class="tint" cx="440" cy="128" r="12"/><circle class="surface" cx="528" cy="165" r="12"/><circle class="surface" cx="474" cy="202" r="12"/>
    <rect class="surface" x="263" y="116" width="62" height="118" rx="10"/>
    <path class="far" d="M278 135h19m-19 18h32m-32 17h32m-32 17h32m-21 31h10"/>
    <path d="M662 151h29m-14-14v28m-21 23h40"/>`},
};

function powerIllustration() {
  return `<path class="far" d="M117 253h665m-570-17-25 41m521-42 36 42"/>
    <path class="plane" d="m334 61 26-16h189l-26 16Zm189 0 26-16v163l-26 17Z"/>
    <rect class="surface" x="334" y="61" width="189" height="164" rx="12"/>
    <rect class="plane" x="357" y="82" width="143" height="89" rx="6"/>
    <path class="far" d="M368 142h120m-120-17h120m-120-17h120m-100-14v60m24-60v60m24-60v60m24-60v60"/>
    <path d="m370 142 28-6 16 4 19-32 19 16 31-22"/>
    <path d="M363 193h26m7 0h26m7 0h26m7 0h26m-113 20h105"/>
    <g class="utility electric">
      <rect class="meter" x="187" y="108" width="73" height="95" rx="10"/>
      <path d="M197 179h53m-42 11h31m-4-65-18 24h12l-2 15 20-24h-13z"/>
      <path d="M222 203v32q0 8 8 8h134q12 0 12-10v-8"/>
      <text class="caption" x="223" y="97">${T('Prąd')}</text>
    </g>
    <path class="pulse" d="M222 203v32q0 8 8 8h134q12 0 12-10v-8"/>
    <g class="utility gas">
      <path d="M485 225v12q0 8 8 8h141q8 0 8-8v-34"/>
      <rect class="meter" x="606" y="108" width="72" height="95" rx="10"/>
      <circle cx="642" cy="148" r="26"/>
      <path d="M642 148l12-12m-27 13h3m12-18v3m12 14h4m-22 34h13"/>
      <text class="caption" x="642" y="97">${T('Gaz')}</text>
    </g>`;
}

// rysunki nagłówków zakładek (ilustracje od autora, styl Aury); pogoda, rolety, multimedia, F1 i ustawienia zostają jako SVG
const SCENE_IMG = {
  rooms:'data:image/webp;base64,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',
  climate:'data:image/webp;base64,UklGRjxAAABXRUJQVlA4IDBAAACwPwGdASqgAsABPqFKoE0mI6MiIvHK4MAUCWlu8U37nw9Vofx+ZTm/nn0dTs3mtvpX6+/8P/D+uf6h/B/87xf9C313cw/acd/yH+D5pfbNGd/3f8z4u/Hn6Q9gXGDsB9g/337MewR7DfW/+Z/mvyh+Y36L/v/4b1X/vv9D/wf8B8AP66f7/2w76D8n/1fYE/nf9m/6H9494P/D//P+v9LX6X/r//p/tfgZ/n/+P9ND/////4ZfuN///ds/dAldX9LY2Dyrk37GNbLmev6WxsHlXJv2Ma2XM9f0tjYPKuTfsY1rFzq28/QR97YC575lSrQnwia1He0zFY2DyPy6evvVERGwiM5nzX83y1IOy2Ng8q5N3ePITo8lFGfp7+88/j2FuUknx9NNxMIYR0l+3aapOeT3gaDII+F84E6FNG5qhZNJHWycpVSEvKHXXKqSKAWMaD97hdPX9LXdpGP+jtgceYQsLppkef/ZfdJx6jC/wtMlnItw2WzFLXLwC+lsmiURHTODAw5/EBQ51bDHzJonaRRnmb3tnB7VHd/uemev1+964WrV6QBje52VOMJVKYvD71/S6zLLfdmdgm061flsbdKgHkYU167ifkHYC64Y8VUQv6IeHtCoRBgjB54B+jyX9/dyCq+6KVPSwustjYPPKZDWwjENs8+CoFknJmO2ZFmmCNH8NUWoRIncoXJkFNz17iV9SJTkHggQPT69wuzN/7SYvKD28Uo60t0gTPcfj3tqI3M23hJayd572Yy1G8oZ5XK1AMlxQvnlVhntoKxe9VcabFmi7QQEB9GzxsAvm4zH0/yl8NY2djCuXnVGSJknxN+ezX/LjbBm71N6Zk2/jXuv8R/1q4ppqvRUbincxoORAP1t5162Bmd8Dlnmrr2+dPWqkebA5wY1QyD6nxSJh9kEZ5l1GisfzFuChkArKBhpdFmfYHLmeeD86m4ucvdU3MCXEddRYFF6lKRaQA6DcIF2jZrSMovWr8Fllf5305y8bFeoa4OguE69WhcIkZ9Yn/qnzwXycAliApxhEP5sEX0DfbnvX9LVOdbFNFYOAZRC02cHJmdVl/6KUEmcx1OQXIZ4emOJ3RGYAvgU2phy+wigdrF8WJ/A5ZoTLZ/Lr8+O9Ah7MpgYYHCOyX5QXwa6BeOPc320S0h58OWu0Oa+mn+L5Sjklo1so26q8vsm70MVf09us2fZXVebEY1rOEiU+SJcMAjcTLrs4uhGUBIcJPhWKvskRr4GU6q8+Hrt99PfZv4qMcnr+lsbeQC2R0/j+fLhGtGXQffT9iWQ2sgJpNC0qNCltNtzoIpw9vFgduB+kR2QDmnRsb6+MQbteSExa89unNLyLmNzdxMdnC2znG3rnej1Pmc+g9bBHcMTOryIaFnF6WJlVgx1v/gsRdTZuDqBp6JT7T29PLrCyIiUAEmD9dm+eVcluM2WljNa+Go3VSkK+Rsp6TrQ6ZjFhm0Jmopghnd9STrGfevjoaRSK/0mpKYXVGN38Z87dRYE485VbR8Cui4OYvLpMOIsjwJsTlrSPlQeV/RP52fC8jfn7Js5jSj/EwtF774mPtsGJHYOZKHlwq7V0U6GJlzWztaOQt+dZMSb9ix/1daxFvx2IBigKpDfcTlhUAIYRNmpf152xZ4p2gKNjBeCDxPhpsQaEqSfMQwC+yTlcDsBNnGHYle7XjFusaQ9p4ec0VHmttRCEdrAhXwR4+GHS71B47luGb0unVilEBAsCYMSwr4tknnfJIUvFzSpskNn+JINgUWeVcnZGD4Asx5/ooYPDtC6n76hrM3MXMbf8hA37rMG+uoDznxH8BN07pDdos+ffg/rsZxu2fqepyGSwBhgG6oXHn/0bKa9b52O0CmZ+tbbhUo/vWJoep4TcM6oiH9rikkhb3n5Txn0SIfYMiOQ4Al0AvU8fgS5nvF36bmHqKbXl1VzSwu2Nj8ZsNau/SfL4wGp/PrVAk74qwnbOuL4aWPCLyQnlBDGtjACkALeWulfPBnagT7gV1umfGvxgOsLhUPmlhuLMi1XuayyqLn1bSnX5mSs3r8KsRTFShQXV3PBQ0EEZtXUu23OygI9K8I+iEiHhIGDy23Nn0nzb8DQrjSok4VHEj25xyLBlv/QNAtQ/SslblDtFBlKA8PWjd7969pOJvyZwKVOJvWd4yz/6xa+DArTs/x9PMMq8Wb2XSgULugN+9hMl6xq30vNOVie+KgWcB0Zax7rGxuKzUrAatNlM+/Wr/fwxU+sKtjvTjF5TXsMIliBtIOPfjd7I8PPkDthV6U6aPDBZc6Q7qIKKi08CvFH2zuChAOES3+UfnrBZxYrH+hadoqGInwm1QFU+T35e0x6NC2k+cncBlA1nNB4bhXbXKrFnbnoJo7pDGr7pTbZLhixIlEOXwWKtSHdsAoluNHRIVEmmgR5TS3pyhXCJbtqo7LPq7VK9qn3gXfu0e7PSIR1sol/9sk8JCJh35Scw67D7HMsWDcOpoq6j6+xLvgDUQD1/krE41YQOK6VRoQs/zlN9dAZ5zy3Fu0PBK1D57D0ZBQU0xsDU5VXOQsNr07ScU8xrQZVjWirY3r1HVbwXeHmvHjca2XM7rDYMetyhB/ZDwQHEMgoDpeCvrAcJIX4tEefuAxAHFF8NAZvE/+HdY3qqxzP5XIFTlTQiM4YYGQA+4+cOU/cHuN+GihtoPvKLrHZEH71/S1yPVHlap1nYBKE1vfFHXvCUIzLYiAk2WxsIjmApr3+8UQg/Dd8rEunHG1LFqLkdb0DC1PPazXpCA6RLv8X6+A7/Dwx+/e4uMT6g+k1R1PiMxNhp8VoQI9q8ARq3ExGJIgo/CrSxZJOjJ96/pSb34YgSjIovFoiCkS+viMCH5INIoAbmbm7+scO9uy8YA2ClkxMI4UY7HEDH/o6CVsvxYnHWqFtj//GTQcDPSZrV4AlUen7DxWL9RpeWzEf2ggG8aw7bfKmQ39lrz2LdtcZvfV0Sw3QDNlGN9Jsh6UqUKq299WS/Eu/Qz+rreOezXKvMk366UKPiwoj1pyi26NoR8gj+ByMvhcV/0r+flwyI3rjIS+rHgiQ3V/ROsUTNyWYcoPUcVpyhCWE53WA6ixmDYcIC5U3yuM4mI9yYlgpDxXsQRRiO3S2ixsHex5SRrD7t+dr7Y9WCDbbfeaWA1PkUB+7+AZ3KTUrAavpC5+B4QkEHRkbs6G8s0nJV+BA8ZwUOdblUL+hqWTex5+3mi4laql+jdxptxevCjktbtNkGPpZLZ6J/wukDY8+FSMob2pq9R4tqIwlWZ6/GkVqRNs+SxUhpaqcaoH9oZTAyeiTuMuEwHD/68NAlCTWXq1WdxwtZ5NJ9gmgh08Zg/f3TF1dO3blDivK6TSmcZ/9CrwT8IT1/S2Ng8raNOXZKy2Ng9E8nJW1byg9f0tjYOkAAP73r0AAAAAAAAAAA3vakuZGyBLc5YdMklSyxS1u0hA6k1zQzhQ7rPO9NFrADBbajBjayXyhlNb1sIWPzfuo5Mk0gRs+or6G4YL+AUFc2Muymg6vjUJVaXL7ih1ub73cOPdAWJU9QheI3urzAEmrfvppRkyiKLQ2Y2Q1llKRAK9SzhhAFU8/7g4Sfu1Jp1Ci4mKCjoHdzoCtlR3gC/+Y1qgDJs9AHHvvS3xBhhTGQJvQSAZXRNttIK9Hhq69/+yUpvNWuBln5DOF5oVxXqW2k2lIS2lo+0ABrLBNB9av4n/msdyhzlEGPrWpfvEQo5688K/4usYbyqFPSrtc2jfblOqmX57EkIP34ptNqfLbzdYgSIOtZRe8v1VjhLuVaD9wlb9y2aM5VGIRCp8ftAAM838BYdJXYmdTLJCfURVMVeEbsNlYWCLW1aPErFY+nU4z2mCffqjLPXfEocOGr6vKGFVEzS1+9jZ2fsczwJAODwl+tiVbAKDUYALNuScHrKhZM+WPc7qAgAtqUpb+ufbm/gMoUBkgYhJpkh/cUzw439giAa3yWBnuNXnHxCDybxqUfGd3mag+e0+jwmVsdsTd/Si1Mwmn64beY54+Tk6/FQgUKtvg4gBXjp+qfBwleTrLlO+5ieeY4B5A4uldr53agWkqKx5RobGLgaIVeEQNLJ1K/bNbdOe9H/XbZjZYy00G5dBELmNx4JXgfSvAJwZyCMvImaMrP6vDXZOri/9p1DrND366wKQpTN6HyoRy3msOhyKygKSapFP5iVlbd6fQPQIdnzIxXCsfx+tS2xwcc05TNgBmQ5AZTlui7eBpkI1Dt9kvYp8YtKgOSOEXEc3fH3uturyRaCaL7+GBf98kntR8cq+1lrSWRJO10JYK2u2X982wTCwgvh+DIdk46H8l8eip6anP2lZ8v91XP9z8YStwE3Z/AgABLQ2Z4m5UCsFua+oKMoHSBhREsKiyh4EjJpgRO7ueFt3vzEX4s4oLbeoU1aZxSdnT7Ma7WPZK3fw0HkBwdVjN2bCKDhQg8gODcyawaUN6Uv4dCgt4g7AKhUpXKEvvKZjTcb9pEcc1O9FLVcMgKn8hqQPJVnLz/+0EFMbiIgO7G01E6Ry2UfI6v/ECDaOac81wcmtlCxW7vvuCjzAoGiP01eATYihku2vHISE3Pvwe4U6ykpW4QjOZlTOnqxRrla/spD9UDeCwrgi50YH5DIMfM3FkcZ6q6CIUVHzuDRdVfC5GcrxAnbTOjZ8fPROHP/h9jPccvZ0SqgXXnaUm353rjLd4DanIdewhd3zlG4gVU5k0eOVC/r4wSNG0CNhzQAhROZXYw0Ve8mL5vhl/QuuX9YEkqMKtm6ywnGvAypsLZM0OzdP4ChIKRplIrkgKZ6DyDFiCF0BRw8vDZzMmoT40wnC0+ulIDixmG0Ckubo0Ze2Jhd+5MQXTnwIrmRb1rX31Jwuxl1OX9+ouzhBywuvfK4/XiD+jXaSWmjylxszOVTPA23vLrm6k0JABbbfub6B/Lf3l9p9YQAXOUwPFKMHlyrW8Wghxfv7lfOUA4xBp1IIayHB+Vc8FhLfEavS8AjTXrCeU0lpXcMzSqM7JUoXQgYP/4c5Z5QwsnIWeyH8YF051fhpmb88CS1NF0dhUPSJvqYQ3fxi3zGqrLway330wEn1o7ddg18g8xV+lgCMiUkgX4THlDtISfH72djWC0Hw9JfJ8CgUoN+tYq13YTx0CGJLvV47HoxbwudDQ/u+FKLmWtCG8IqM4+Wr/XtXXGXj9L9EYUGEdg0ftcbCHQAYIvrrARtRYO/2Jvmf91WlG4bdKnVNQ3xz7LW9MsOERQcl57Iz/4fHpoHqqpsVSbNEOhtJRXqPwzcv437UftNkDaUkyC28SUewVNcjQ0KAtFljXACis1I+RX/oAOCwCfN+wdGUoamYRSJrZkKMrRjKNI31nOVuPwuwtJU+Zj1VOEwwp0hVlB2JvovIvRVdG1tXLBj7753he2zPAqRzcwgWQCUugjtJ1VKbZ+H/+ZxZa1zZ2hPUtSA+znJf/X2/OMxj8MN718RGNAA6kear39leVqmuIxZCQlbT7OTudr/dof977ClZkhKrnRuCRCnUO6mLvH0lPreM16JeLswXbqUSR3Oyc5L7nM3DSSgPFdZKlekPv/sfIbCVUT2QDs6vTedhuMltj6ROOvEUUbab0L1voFtxiopPRwHPCCDWg1oAt4lxPqXmKxldAsvIhUfC027gLHnHVzHfxqXDTDLzFWvulW72fKDifEZrrPK6Fs9txriER/uHP0izdiPd2uEB4KYGXG0G9dg+UOtqqPPH17KTWqKWEjjCn9drSoHzHT0drxfiVDUrmd5Q6HDBPOMGJ/31ESYsBvjcvgX6HSSd9m9ohxUnhb1lh/UmG8buO+h8wSTc5xrChZMKGOrPHPxKkZYC+txz8JPp1PyHUSxSvvJzXJm2zFBcRlQ5pY1oke91UL9roOXRr3fKm+Dl2ZhxTEFNs6/8/KmnmfXQNXOFrDlbAPXltoCfnCo6aoE+8kFhQPFZHJtoJ1s+7nnDV1OiG6widL7btE2z95xMtH2mQA0LdzSj/S5RUoHg15XbuXFTaggvWyMRct1asKiUOnxZUY7KeQOVEXtRZ6OKnaB1hptVSF7fw2DLnjuwUks+/vIFNIePBAPFqaQP+J9HsX9+r2z97K0rz6preGMb9ckvGoqiXa2a2szmkDJNAIUtt1wpjnxnS+T/7iZxzz7cVViyypAnHURwhQr5XVAOaxGMj1aD5pavJfROzZihYPkE4cABfHQgDxFO/XLcZWtpcVBxlZSpO4i+yqhXeHCcW2J/k52gjcgUD4jGt23IzxzVw7fKeIqkn6bm/UoGEZtpWiB5J0OoteEkhwUdRg7NYxJPPlyLHZ7FLnyFM5BxgcM8IVK14hoFYFOtxeJo1LJz9FI8Seik3SCv0R2HC8b81ztqoCqohLJWqhurs275qO9D6k3hPJBIZLaAXj4P/QtOW3AIHMu8W1A34rY4xY3udaoEt3XyBP/JdK4333gAQodEdO0p+Qj+KZJ4bIsCVqonAIo2qJjEJ8N+Yg+W0FUUX2ADaO0xnUgqeELI0GBXaQUsllT7LVQhkFLp8ZCIV5SEcicBWbd8ILS0cxJAv+g4T6eX7uZrkAva5xsCxG4I7sOtOjceX2UainsXQQ9YURkk0mbXRRgjywCnBaZ0QGW0kM0P0mczSexcVXzOZPx26YhvCrkuQmm/439V5+BSjX7UQ39q4/QXmeeEZk1O1d2c2X4GWyHQrr6Nc6a6sUYhE3oG6mlE+rPOZEv8adwZ2CsXTNNfK5v6Bsi9PLurrSaZsZ6PypOm7dQEnGTtsEhoQVJhW0NHUGDGw7zbrGhR1buS1YSfrLxy+zrB3P3olM6MUiOdLLACFK4dq9+KMC6jFP8CI1tQA/b73Si8CYDGxumq4PBzUuu78eIJJwdcWb7hqU7FXaQJORnviQLLf1IgsiF6aYbanv9aG8t2DF3uTsRGl+wy5+IZJGXJnWdxaSARy7K141RCdIJ09yKaffQ6afoRCmMIjc5TjpLtWeBk5DAMUWEzbwgPCojMQQCIUmeM/kephZtWtl8VzYiu2TwIN4wAHN7jM7FNxaufbHaQ1pbpXjLvIoLUkFK8EmvtqcpVTyGAIGJhIgzHssWi5l1AdiJ8wwT98cN8VlkEFTN7Y2vmoqcNE11zBK4Lpd41WLHg8WUZihcjkflF5hQ4zhARsDnzFDQF16/UPcHZDn++spxtL2NfG/0fTI8vHbPZLvoD+HzQDoeagDbwbvOEYeHRmxdARoQm1rrDeiqKzS0frUA5zP5iARokcf5BejGfcr3CJIG1gxvuubvIBEYWVdO2LjNdMnoJInQgbrkCewWFpq5JOykxlRJMCKij14c/ESEGqv4IHh0p45/Fx2eOKrDRyYJ74WT18/FD9RFdz5uTUZDnT6udp93LdAccWh+I9/dV4T7s3YG/JYGVjJ0CiWff/u7yYHu+8mzXwQDn8wTBL3B2hcb0LUQ2HDFDnAPdECt4HyN7a6Zvq4o+nDWgftsdcnyws7Lt2QamqLq71eCE8QPjnlejkWcker4k6iwwEd8RhGn703NgsAivm+jCijBTZHqMwrWHCdfpxTCq/TG/airPofvC2eUM6T9+TtR7SHUHKfdQnrLq70hw4M4WOgJI7zaOerLXekEr0yZTSw7iKyV+xOX7IfZ+hrkQijfYmmOf40vJVEGneHs7C0o/fbBrOvf9K1agT0lGDe4UlbTdhinAQaX0DrNpBT/6rbEhykz168fVR8kb7nf+ikfOicd5yGlPvVWVqGo/xrwF/JarR5etIOmQY3ABulnUSYAUi9HesHWnxp/DBuiEnjNBcncHLmRp/DAqafyrUWFGGj9opFmMt9Cil9aTMon60pjJ5P4Rd1OoTYn6VpvZG4nQqrW1GBCMXGVQlbjj16x0UbDs0XG+LAfELoEKKyT4YcGtn1HfzRGZqisIsFMXObDPjxwLvyzrHwQvlxhyO9vUL3nGGbPPCIOC1utRWObIc1JWzlPQ+z5339t9pcL7EEXa3o9NnWRVvn79Q+r3EW0lHMOmqoc4fBbHblu4WekXBLJQspLPvsRHrOxf32Xqm8qe14LnCi5Ko2xQmBJudyK/GdECwoPM8bZN5ToqTOOm6uvRVEIOsCD0jOU/3cpLHMYAK7rHpsPKusIMhWaBaIw0ujt8YP2MfEb+RT/f5LTH/dsiTg/R4RKqIfl9Jr5/Vv822yLMxPOtXwBFPLiPKhNil9UKFBX4R4w50WJ2sOiYc+17QwmQ0bWqpAPBrR6vcED8ooqGOuprwrGb7ErAyaRGcqPI02XUPO/w9QkXsNmoGzH7EVUTv43wMfhSRgtBeNbzUVrsO7qS70jZVdS1I82Wtu+jnfHXd62Z/PCugX/Lsl+rGf3swjxLCt4Lb2O3w/ToKki/8gTh+j/Fji2/MAg7b+URZ/BS/X4UNPDJCjQuqXm7gHT+pasLB7JJmrgFaSxdaVBsARwBy0LhLNx74/YvQhtCt5eBefymZWaex+LozKF/ycQskpnALVhKmJIdnoAOCnr3MXQC8IOihu2wjyA3cjkd84Nn+3YWPAPSJf47J3CTjhq+9VVpI//bcklrpzP5WoWZkRueTFW3UZxL4bEfQJWmVOK3a8BvMShe01+E7Ej7uE14lIK7JDN6n9xxy8yCCGeh84enJpcrROclLY0P5NEwQIDZb20igstyxyn3K0d6iWTfu0WFoUbq1pH7s7ICywkEupTgREeVZr9ECBOgM4ovZg87WDnAGmUeQOLWd9HN4DNF4f78Aa8d6fASVnY3rn0+4L/rqbmSlKfaGuuALhvJfCLgBv9TYtmdIkft+vP009ingwKnOlp8E11ENEmp8YRo12Zo1DlrcBCKHHWDOkQG/LRRH1MU3vLJB1unfOd2QTQgaVcBjcdmGP0fYpiGJTVVIIhMauFEaAeE7sTpeiIRfnfW0HVwjdy+l2XILtQ3mlnu+0BpLfMV9eonOx0qc1D0bwAqRdb1zMT1sgHK4lccHwUq8TcBJwarUEpVmP3MVzCWfL70SRIJHeTE+BkY8ccsTHj2HdjxIQcPzOKsXdwk7Hbw5eeCsfUCEnKtKrUzfeHEd/kW8FJ2SGqJ4O7h6krBxTlOEBel5xClt9FL9wT0vGuJ957Tx7npPEyrw4OV5pjK2G42++0DvrYFnfCkfGY4i8ZwpXSUt0cvNvg/NRzUoOXbVlcHrlAtP61n6wogLn+zceW5IKkmZ3bQ/cVFh7lFarzyZNeP86KHD71PvCCjuXGJqwie7mzOF+9CWAcZoV40LyugclU5Yq+7n6oTJPhscuFdRsvwQdMlLru+kUED9DbTQBJgwiEteXxvSDZJv5mNFxgNKIqz3u8ZvblMa2WLIvoTGI0k4Ma2fFY7Sxy0Y93iXohJv4gy4ZFtsOppxxS4JKHY/6DhDK1fbRYyC5hfei9hFH4BFBt/8U0oFZkYFGbl2LHV7WL06LTImUFPdZokOUf8I5zuXBV2Au2uBnzX/tcMt6kE17d08tC2kGsfNT+6FPBuwH4ZTaGU/Tyx5RS/nVmBrx4Lz2tKS8TUmawbMPiC/M79RCIjbiFsGeMNLcQClNQ+WuQqx3HP4Dz5UOL5/XIaptNyZRc/zVV4XUzHXojiTrG02xk76ZsA7mFt1cT/BKYp6PjCXBgJ3PSnwm7z8qlKZ2FOF1Q1KSNwrABJfS/a/BaoiqlKA412PaqvnS6PipSNC59WnPzEeYj5Sww0uLF7NNYqngR6hYayHAqXGa4jorNiWA1koLCZfHJ1Js4XoPaLSuuZG8jnjiNRZagJ3yYyywz8v/KUbrFKr0WGMLQMZDSldRC+5aWx+TFP+MXnr5d3f5HOU9/9/7y6ODfC4kYlGf+7B+c4is4pixYuZQ5ZJ06B3dcM67F1CywPU8952MIMS9fI32WD52hZJ32jt/PwFGuEwls7CJyZSjSB0B0A2/DIJqpowmuXYcJVHCgtEgCReBPfN00lEnSXqbYu6ZaIkGHr9k/TPrYJDJUB/BGJ2JEAueeevHp40Y1L9hQLAJ3FnYZA5wcOiAC+5MonJpbaryDRY+rNe2RKvTtK+R1FaXpWB4lSRi23o2K/l6hkcNZmo+I3MLyLRc+WuBWVNkSjxZGgqP+rEQAgvAvUYYMjcKgrfmJcgAAAKYxuT85LQVfILVinonfs/AAjUzF6KXcoh/wItpYxjg5jALT6viHFGEYovm+/Lcg4Bo5y/TtS0jBQJ7X84wCkx8REw0Me8ImPiDdgHVN75u+o6h+0kzHUNmIgISdHpH2GNXlsCcrOnq2AI524z17iqXU/LQUw+SMhlXq1mD9lW/sgmB689cWm+nQPsF7N+Yy0YpPX/09AGr43wwxrya/XEOCoUmTsKm5u9HmunA8S43zAVUuKffOFOkoSF2KUqiohd6IbIE03VGIZe8XUcd0113oRRNurWLFSDTcE3Mk07jwc/sRmtLC3BLSe4cw0tLzj6PhA5YbrvOiFbcE2DhmWgkEMSV8yEF2xsqMK7vbyfWfbyHPqpSIbpZ4GqBvM0m9/fW0iOEz2XsfZPzqafREDd7yZL86M13U1xH6BwDlpoPobbwjhInzB7IgHPxIRfp2mjSTo/IuIaRW3NxazfwgGeJC69Ho1iP6YXg8TV4ABEWnn1joeAlXuyi4sWlAjy/vjRrkLYw/dAUrdmguj5Sccdqrm/+b3bE2hDD9vvVtwitcMJM32Y0rTwsx/Ck6eARAZhSfRB5Et/nZGxNT/7DA4cuoctb6kwPEoB14k4OzC8m7B2EKj7bo/zssy1tMXVqV5b4QYl4VYNKxVOKIXHr+tjXk5D2CTHvPGmVTrE29zhd3T4aC8qix/4rtua8WRvdk8siP8iWXCPK27zepb3lRSDqgri9B4N0uL3CexM5kR5QhVwJAmtVCczDnPlCdoG1L1p0/PH81/RhqaoeE/fN+23KE6Qarl6Lac7JOQdoklAP9xGS4KmZVWWCRa/N2Fs8xb3hjxPbNlLTECcB4HyM3GOW/zjJOzHkMgxvQublNFm15YnxVOcmARQ3/c71dfK9TqzKL+pB/folIq9zfxwpP9i9PQr645SBTh9Y+wGKRA3Y/qK49Z8oBspggBmIn7NnDBclMwBLrbXp2K/BBowx7tKScYvRk0p2YejFvXDrvRTcPTaV2/vFuQrroyw6KBbBwxszEgcvKJ0NCrfh/Y/FOIGnz7crB90XO7pueT45cuddT38r7jT6KAZuDqEJPq1Rj8qgYK4dpC0CuHppx6BlNZu3v8HDD+kEM97abckIvsZNrZBVjXxkBX0XBlWApjGyd0StsBBEHjqEKsU/xOtIvIvCwK5cup+4Udf3w3RIXZdaBRFcop/9eG9TBeliSn0E3DtGq4V5k69ObKsdSmrZoDKxXDNb7HT6vVMhn4qTylyAmF6vyZqU0H17rOQPS4PW+j1ClADSV6PZWDHzQVbnBb/Xe52RGyo5Kkhs2FgEeqggeJBaxvW6EzOQSgMpnWcij7ZDivkYtNgNol1DPgdnYJGRptfnExtOhIkNNDmk/Pg/WAnzXB+YMyQZdjswfeLjaaDqbFMpQy3UxNFDtPbENKy7baotxZ/ZQYXxUs29s2jVLaYWskRAwWznNYmspXSrE8KwfibNckb4ZtqODSRwEbvPjIWfI94zI8bJJb+6D4vSaIujv7F60eEO62qIbS2Qg6wSn0wj+TPXN6l6WPuMFPK2glSEYfMTQ2QvK8ovMtKEBIB8L/AAK7z9IuPHoye4b/W6JJUQhmRwFIjSPVhhwKNM5GgB/19cp2EoI7GTDiMgXkiVm4dylEl1H2yk8kqDAm2MgeQBwAKRIVNrFa4iWe3apZeSHBpDD/j3lPM2h84/6dxasnA0tlkWRHaGVSRiWYNi/RD3sQPLmyKOCye8UHIVOfb8uR8lWcR3pQPp+Hg/npYQrQrSyK7FXl1k5pZd2LSsmaIHmb7hoSHC4tc/XPXJPnOT0cHl9DMrZEd7e9WPlOjHW7tv7d69i+eNcIkitsZygi5opkRUuRBhjy9zdutY5IRzGKip4aD4pqNLdFKryjuIVAdRRhxfo60rvg7/MSGLbs1aYzfLBNkOsAzkvl+UP0yjq32LtIlhltszWSHjc+CS3mJvL0fcruGWDN2o188UX3sQVnQftnM1I27f3sIQ2UNY3jFIBpe+7rTZQ/mulX5lAou5g/GfEw83uf9VJeG2157NFUQWLFH2NZ0IIKSgYRIwksjg1prgFP2njzbmtWTuUuqYMUsV4apCoH+sCBh0E+iZFs71DoJ4rpXTOLf2FipvJjyTr2AahVj4SmIIwnftjYxYZvZ7BMqQT6h9F5HpISSQJTArFOSiVLmHQW4ljIGVgbQUrHu6ziBlrFyb67/btPmc/TGe8+cuR9TYbbkK772aUN8MxAfUqLPYgFsIYZcn1eLdDzEqtj0yCVNWThMMx57YV4cJPE92Q/uEID9C108ByGCzHJ4W3XBXwykBbzKDawgyM7sN5VWcEamqb11S6SQeGnd2Hvg2LSo53hU4ru/zDy3JP6EzTiI0GIwrpTjqjWFMzWumN2IIcSgHEwhPQ/4788WsbCo7AH5HjpB4hPgkqYKkbnf9vTtRoJp4j19KbQ2H974AvXtGYX8xWtTrtPO0Y6XjF2L5kphh9bf21hTSlGI1ElZqNso5W1a7Cu+NkK6Sj8P3jEDNdfVgruAdKEhupX8WOV60AjLCFnB4VtLMSd9QIqaSX0C64r75MlkcZbYDm0UwimcRyrA7VjHUezLxjeGmCH9segTOORuzHRXwnBtEqTQ8ovVsqqB3tFRtzIbuscjzr+dIO056rwT7QRJ3TTSE9R60lNimb/WEvWaA+/RL8nprsaqi4biD219ziQYP4jNCpJ6lVnDlfDRkA17sX2MOKHMfgK2U+7coDzQGDe8U3y6AiT7IHmgVjf0OnqbFhfQx+t58ldzWPuELSjeWpXeLjrG+V15WhBrmZWxdDJAR0/+UgX/B+kyQvKxQ4R3cMgZ4AsfEJIN2k2pktWU7YYMt4/idcw6cfwhV6SNJm3JiDVHekd4+Il31klhONoJUVR+bb4CXlpPyEHVS8TVP0t6qeXwWg/MDTkMAwML0ReylWCbJEptZsqyKfOAAkTsKJhLR1VyYHA/kRNQ0i5O1SySMkYuZpx2Q38rzO+N3cbRQaaS45g24hraOH3JqS6mKvDLacynU7jxnxjHEREcuPQMS5O0izNRRtTdymVXJ13VhN64KWilbg4I1IeLJhL8hHgPj6tIQNecmD4OuzkD/vXSsOxXNEe1FfpvDiSXDviPjK0PGNLTpGw2X7EKUUivwinFDykVh0i3f5cMssfo/7RQQbt9CMKKpSjH88mGXdSB+gFAEtnQPJ+bz7wxz7zIPJheXi5TwZI3lAhqJev+o5DtjKfxu1ELyrH388dzQWVoXOwcwzRImGlULDCO3xviQ5FzRHnz2UkgGaw/xg/L0KXlNkOTLsiMO6hNgxk/QfKX72wxNtqw9l3K9IAkpsdf9ANSMovbFikwPW6bxxj9pHIvyG71O3Fwb/wg0iyP87/dk/+zaH7Vk4d9gXiyt4bapMhBeQPmTX3o6zfWnFRb7qyYkwn4ibdNYRV5gZY2ewcykvZZ3PyUXEPdyNKxUbVYYk6JxtAymdIutIYfG7BQg2eAQyOcRaR3tIwfTLzihbg+SBM8T3dkMYcUNwFbkJhfAaROx7MEIWTlvbCTP1mGQMSC8SOR6l1CIvq9BH/9wIhDNCG9to2DkdnDSoHxfEFa2uQ73HVzXFTsjKgcsoINIdp6I5Wtiy8ZObwYRP4D2LySlFyPyJgLMQN9wIu2Ch3qRpKrGvas58gCelz9RBltpwipmmcHsEjtiBxMKG1mI4ZYa3hhZUr/Q0hydQX8VZSaIB5xmOQnd1cwxwF6kcd9njHRnONOr8Jsu59CofLsDkLj7EFdP08mDP8bgssMoetdAZKicBCXpOpduFozKiglDp/HrJCSsZJVDR5Ysp6EMoXWYQxMGsP9Wd1merZeTUpQvWjKkepdcLdAqwrqSasC/MILoxQqVaePiGoSHv4fAT1HEDxIEUmNCY0wFNGlBDQyRe4wZu9l2iyX5VgDOMhCOo5vLaeZG1B0aSQUUT1S1ikGqTTVw20H1CyqXTajojLdKkR9n7ZfLCu5Rn8jIdbrD9AoNCH6Ct+ZuTp6Shx1dGOv/yyBYZUPz+3Wy5vGtu7nENLHYY0soaoRQLUdQNmxyiiOHAKoKIZQrbIhRtEsI+ZCj4lgcL+0WLNLQgAK0EpDUPmBdtZx/laz11byg92+HUvOtdXlApErOewuoeJyykdl9N7VQ40P9cWFBwWQ4itjvlueYe82KbEMK9ZFV58iP+JSVd4fW25K0dMr0AXRRSpAJPEx64YpK85oniRncY8nGnkX44L40+AcVwv4VpgaXVrBoJfSXhovcF5r9EVPd5aQtVO1m1hpwYC2Rkm2LVbQPuYuQ3Gc7ievS+3biktPGSq+blbyeoST16GQvKsplNkKSDnR2Rre9ugkKKng6IXtcHUEqxcIqveMemeVV2zMjKUALGcpCyndSelrLPsN8vOkGNzf001MacPP5hqFxWGEXtUIHoHiQooD3bkLJ4jpOq/jokh8aezwfuaBHK2R1x+vKxhHrOLAGL6g3N7ey8Ft6TDbJszr/7fnSwhbEQnVmKBqc4A1/NrfrgAqzI5qLOIZXXDnsOXIkPQ0y2QZRqtmxkYFpnEBmVWivzi5DeuWonLa71zFido/iZ5oH3/E/t9uudWNkXsevj2k2b45qFlwiqgspqBILbdkcZSjKtXUW81JQlTNloOUUt+mqI9Ji0dYAmJw7+0Uo74YPm3hqsqA9CETOy96c5V/lt2CNxqYJtYy1Getf2m6qlwMoh0PuuJXpQ9ZhZw9qk+GcllxUy8hJD0/erdsUEwWRUZsjRHu2/IHb0NevwPwRjj4AQKKhGV1Qkxx80wACrCUJnMtQHK2vOUzqB/JDJRSFZSwIe3IGvBVnFCAhUCzxn/PZk0uFT037uuFUBcZGj2XXQAQXkcsWogKYeLroJHmeP8STgn3kg32ZSgWfq7/uSobBw+e1DBF9+tclgKpKwEVf/F3/9B3/lyP+tG26qLeoA82+fnYG13ENWnAfXdMha3MPtdqy2TXVqRY/VKsO7HcwnPQAtMe3SKlDK0MEFIGEFUeECxXPRBMB0pp2PYAdu3YuZHhp9oTOWtynw+NvdWwhsWFib3Ick8KzfjhrJGz4HfNUc6p3ro4xysm+bAhi/BptSMvKVJn0yHyP77otonFDmHNWtpAJ5iBb+Yy8aAy/nxnzV9tD0tJp9N4l0vQSdCT8GDMcRXB0yIRGE2O9N8pg0e6MwUdqd9/+KdtuXnRdNxk+zaBzBdaH6Wzie7vWQRVfuO94CO/8X6zjW2sMIu7gkR6BwcfXJKtkJ+ayNqQUUShUitgMwttDsM5VqOHTE7tr4nbvMZWwbxGjm9/SMawFLZeioEgwiWzpWLM8lfDZaKUzyQpS3pbxBaezNtyfBf7gEWAiyh2JfQoLX5EeF4NcnpM00D4se3/cDrNk33cmPd3EjsKxR+0mHEXxCTK27yA2IPTdQVUJzPkfTcQ43vgfq2KSpojydIo87bhwGC2JlNX0clf6rYpc6iKR8n2j6geivWMs0L9hO6XJdIJODBLVDPVTO/uM/+wHHsnNi+PJBCnDIxUzi4IoziW07YMYVr1V//riBcd9P4DcfAKaiq0cI4D8lMtrQhZBSoT+3rRJKyZhi5Z8BN3FRLYQhApQd7Vb8HXc6tgGHAdh9z90oWSZ7FMU85VDGWJ/mggFWW+ASMBBPB4LnhN9kZ7Osl4dAHni7tDGkIkZsGL8k5zlJNb43kYjHWvy56JkvVTbI+SIpH+4Mnb4AE4kGZ+rf9jdX2A8mI149C/oMGhEUa7RuAOAdyAJC/+RAcsZsOIb6tq68tiPG+IHHCYMcESnmTc5SUQqbszVBYsdrsGOv8N/owRTf3hpfN5xNJcaMcwyAOoktPTr+VlbO2oFusZhYg5oKSlWanbxiI5vkGCuBZCf91f2GHehj+Frk2z4fcCwcXjLxBwoUmyEG3n+eiZ94v8VhdfWzDOc3P9NyttsqFbSiQnmfbtr7pQ5kG5pOofcyFH/c2MzuZQP5FKfZhD26+fr2tMQv7smgYjz/Je2M2bzjrjTG/Bqj5z4RYYWM/ijWz4OuhHns/6n/stHkTzAUMM1fW1Fuz24Yduf2aZbSWRggQj78Pw3nF+eyG8ENqoPbhQeuDukfASoo1DRpsIzg4fMF7WEGMb2T/ttoRb+rvGafxIB7d1B6TydBYE7FvqN9XH+hmyoRBpc7DOpbiOsxAVlXLXpVy/DiC/g6Zmd5/yA4SSH/E5xvyrCxNPSagPYYLO/0VlAXXAqF9K4lc1how20NYHDmc5RFJQdPJ5Bo4T39gi6ROeOAgH981uPG4bLxf9JQjJ9i9Q99UGhdGtoUxb9+/Sk02YWy4XjyDQp4FlDRNRJKOl1LwIICVHzjzg6RO98Hs20Eb84YZs2DtRe4EA7tsv0G3p/+tyxQoihFnYH7rQPeMEjUigtfWoMixTy4bKpvul+VV3Fd9zBpAu7aqYwAOHP6YJcIPR2Waz89Und2NxNmI7maoCpq1o77W1xeM/Vx01PryJQI8nC/KHR+IUU9NnmCNXcFPStvBpOmOtMEyVINOjSg0NvV/SxYcjG0T2BV13lJ2SSr1Lo1s5OvMBTD+RYHvrsQQ4uVaBt+M3X6aKpYfun28Nnb2+IFhIIufWN2eYhg9mnW1MM+q6smELqoSGLcCc38mWADg+ZErqvp6mOhhkv7dLst2NOc7YhGNPv9glVOQ0NaNY0jC6NoGY/xErl013LpEpH/cmfZKhTfiVXyUPKoWWJuNLtkp0bpPRYKGZMn4jEuq2CrBY8r0J8r/s5mhRM4TfHcuDvQ3ydbMdgWB8hhjMce+ItOF4oKtfGw82yuOPFxVcqF5EIr4+AUnF/odoz4Wq4AfXAmZzRmo0apa+5sfxYfKfUrfDH4zMpMPiecVcOT4rCtyDtC1IcOn6Ar+mRTj1bYdRs7AlBWJ7cf9ZxrCFPSUSsbTLwZcvJj3ANXvXnab6vfh/akzYG41mgOq8A9lSo0zc5fhDKoP5kQ6HbhORh5v5PiL6UA7mRn+S/ZcxxpvIrqPbW9trg6lGvN7+bMI1Fd/rJVo03Nu0QIg6/EUqhz+G8OnGZbZaiqe1OJImwehmmzUC/VgbTnnQ8GELH/kec1VDbRaTZsFc5lWI1ttQj8Po62+ODRnIyKPc+6Y41F1iHPvLH/RwBJaxkPjSIg5mUua5mZgM8N6QAAPnOwNiEhZDwfvmeSt4/bGXydlhhSz+IGxEW8Ll+eRLy4ugm2wGF42zpE5wjCmJ20C/285RlGiEZ+MnQCRZBJ+FGy9JdYkkAtWkZoOS6LnM76D4TsQDNE98IK7/KfvcjiZpiQpa/lOOXmgM/+xNyUlK4qjO2UXnuglEtytJfRryHzsdAUVlIW2zxuQ0lmhOIA4j5yhJ+UBnAdHcFFs7FksNnSQKswqARV0zDq+eD6SWRHb9Ixl5ee/5j0xgqsulW91tbi7xVQhZjXertO/iemjlNy32jKr8QlTFoV8wfrspMeEGFBbPqq/Wexr4rKbY46REoUZBdbl6rzuekbvlGkOtZLQ5iIP8oXa5ddhk7hjbGgxLAYNJ7N3mbE7s+85Y7LgHhzOcxGM+Ulk2wC6KrltzTjwNJ1UbKycCrzezx08Wp7FL3sBVzQxlSLt1Bso99MRp5NDUupfar9mgb49S8VXcu5JxIu8BnUe4WbF0CORJPFFFRmQH6DHEe9iYZkuFXOg10/+NTgL9rh0Jj0qGQfHTk/zz3+iFbZWwiAeFBQ6y8JQeKp+OZPBPuR2r/m56tViZgfdGy0Mt4TFT7cPQlLVyCstxNEb9cs15MqGEDvcctgrpO69FbyRqMmgnjKSTrHK3JQMlH6y3ejcPC77abMWMYjOPZsSJDJDo3qA3qhlv0LXQDBxJhsxn4hz3xMDChw/+WIFouhyyrJQJDIh0cTcMXpQqQErPWPCQmtj5eR/JKpyaS/HfySoN8ZGG8E45GyZjb2dv8URwwjZeuqOGm06BJ6XOskx5rbr0hGDu2LKta33pUIdf0SQFXU54mLCFGQQJJh3QTtMr+vdQ+Aa3iSOdv4IGaQdQY4wQJgz4MBigUhku2h5GW9fs8KCS5SShUyDAL7hXgfFgIEPm5C4zYOA43EmD2x0XzREgmi8HKvr//bslAvSFFpBAy/0ZzGvDKTUieBy2ja0exjAHlK7v+Ma/fCnAPHIf5kwM+DqrST5feqD2nxnmd+jDGlJyNY1JW1gJX0rPrOWVqf3EFc8Hox0nv4MsSqRuXOb3/bctGmySObQm31KNEfVSOgawzcvCDq0HT3K+QP2MjfjLto4JrRNj3ZABk3AGKAS0s0G2IKeHPH5rzdfGYBzqZvKlHZA9VzSBK60Nme0PHkTW/MOEBon6eJttH4nE0TvAVdIgUW6XuRRNSSIzbdcDdVq8Zd6VrcOoRdtzr1v6gBL/FjxEwwkS7dVNsZ64aXh+PzcPzf4ZoFRq7zlGVxoy82JkDii9vAICnbQ9PSSYxF6guj/tecwEn532ENlbii+G4ZuHBq6ixz/bVToQQEe6pyPyIEG1Wk+6W22AKMLhAyCau8/E1JSmTNVd1ojY+fZp+f1OqcFGEAO6Zcb+TSJfnWgk98nUTuh5ibohamnyJJ8FBSxlgVOFfQjVOp/P9XtpkudD1HuJprQBGx9Jxb8VMOVAa+ulPltGbjdCAZXyFjer9phe4WMYTRwKgtsQuLrFj17IfLFqQUtnd5/uD4sQiqVRVq90Js4T8KDnbv+mW/IuVc4D5Dq+W36PBY0D8V+pXrLJ6IsExjIdSgLdyfvLxZzbpxbwzlO5PfqpSxuO3fMSnXNm4qntPsPG4hzSYkANeGpWo9Y/UIQ24wtbw4L6pYmKRfsuhp8zWAqY+YOA1LKe8tZE3OU+qqTpFHo5LkMnMKfOyQ/yRA8rduY7RsniVXY3eKXBcqE2x21DpKZIfe/fMGPLAfJFrG12Fjm+DIzXms1lx2T1fUzws++rTg/vN4Dq4mv83t3juRVj+hNAOBTJGp0g8MxRfo58fIs/VYO84n+hoAta97W5IpTtETYiBe7miSEdElEX42Z5+cwAFYepIjcIo3kXZXqWgNGJu9BHQouwZ0BYp6Cw/YTdph2wNOc+y1AGGWWZJEnIseb5UdYcB393B5wH9T+Bmfn4bMPVcDI0AdbBeCAp5s1AWPZ6DQPvTWQjAxFeJacu8tOzpm7Qb61klPZ99fnDtl4PSA746vO9YOHiXo7r+2vvub8iIp1dml34Rolp8mx5ZMJyBLZQ7d6Z5A0IeRyjqjGf3nd54nmFANkaMITcjeB/e2h7NFsrJjTYHBxtv5r8wntcLZZWFcMYdBlP42/yNIGyn120vTmpoILMmyrzSjf4kH0YjIuEntBTlEJQDBOxhXdqmM+bf9bLgbPYgU+3luS/onUZVhaxUGmv2xdRxemW2Olb+7XegpYeiq89R6pSf+QG/kgmStVIM1bLtnrOqR3XHxGT5BWyzxbMQtF6sJcvPm6tZb/d6V1w5Q6Q3kzIWQ84u7ii/ZPJ1HRnvD2rYTsmKn6QNVJeKBgMg6m5p+MskjfSJDxku2lXB8RInaNXMS5hBnU7TMtl+a1MKFWblsubQAefpCT+X8ZuFVwC+FgEOgsRbhJZNcHrRUpQmtpasJjc6za/7BmaOriSyFVa5NPXGML38tFbmgDZk5LezJymZBsTgCDq5g5oS+oiWJ5lxjHOWLjQUJfxGdGudJ6t35gG+4bL03qdzQ1YTcBMGV9AXEGFXTOpa4M+LhYAApBgveRkOalFdUcnkuEHkBVp411SzMAwsuuoUqzq/qDdq07x5V0CYvibllmfD8+/edoovYalcBGDP7Wkopv/Kvtjtix7vZmk44pUoZ7F1m4NndXXiZ1HTZ50gyxkNv0EDdpX8OoXoJ5m2raH06b1uHLQXv7AdS5soZYUDU7fJ7GC0rfRh9Ta3cclB5SO4kbhGF7sEF+JKfRKGKG1GQSWZZQXvwQwKQ/4j5JQAbJwQmTUycmuUAbFzWB+MHc34l6rWih87whNy/AII1nnCom/nPrtJdb09zM9zfJp6VCxjZMA8/RoBH42+KmKp/h6L3Q1eZi+heWbOR1AfCmLVYeRWgzj/+QCrix+NSNqq0OFKe5JAUkRbaLTStRUfAAKCIZf19QXtcaKE1y2OIPIF4RZ9+uyceJq9pCrZ5FtPM+w+76vPR8ezXQnlE4q7N1pZ1ISbKmy09N257AO4q6z3fcOY2nidRmidlLQILoz1mlI2oBJQfsg+Iwp/Fito/PBHI4McMKEmmNauWpae/R1h4MuXzYb/sbexuW7cIzQo2CqONfi0c7fH3KQ7yIOqzVVzdbx8xzu/sPtq4tDryRIog52cYZjpLCY8SJXNJNM1pOyNHNrPM0JWH2+903Rd12zbm/ZFBpzcXduslypRzgOvB0XeJf6dW/6RzA/8NGiq8L7oO0YIdNF53lfklwI4uLhucBuLRXNz0CnT2GRemYeHu2DbpTTAddBV1UUlfiNE03lIR7HJy47R0SwcZi/jz0Q5On2czW5FBWhh9Ddx2tLB2AnmIzjxjbZ8kTkLyj9tygyLgCNyIqHCXSlr4cqSyHVWCZo30lmquiQjoAgYts/cOPPEUhtCHLy4FV8MnWlnY8YcRzfghkeu1F+EweM5Bv8+Ydqd0ZTov+Q11XbhIG5sNqnBORapLkflCdLrw0a8K9qo1Dy0/oe2+XunRwaVY5yGxJ697rBzt15i9JNBNI0Ae+xzE/O93TtbRWEhJpvoNCjHLqluFJ5+4LmeFexf6vZT5D5rjp2kDA4NKdj4+0jxg39fcC8jJkU+tBU+DrmdAc7h0lopMbx6yzrSJVH+NHwuXdqNv6UbK8tBBTNuX7w3DL4b5jrWqFiYZnkCtyl+8J2wQeKVLYebCKIaZGKq8QCM48c/cgWqdZMHPd+FmhNDw2GpTzczMdkBdFS8GjRNu44N/rfz9z9COpUzFd17W2FeFBUQENd3+JBvHdmBKnT7LF4Ep9eLBtWF/mCfyfPueijl3tTA/D4BUQb+p24HilkXY0IQ9LmcgboGYea3rwdmGDlZqYk+vxd6wMcusZ9tbZ47gpYjUKd6XOaxkqEG1ts/99+WiJ536D5pWLrLqA9lZ+BIRw9IOAnCFVcCX3WEVb5X8WMnnpqGMRqy8N4Q4nPxRZ/jT2sgXxxs6pWEPimJLYN6+al9pTmENa6RE75gtW+uZaU34MivZX5GmbiGo7FZ5KYBAcHgRs8LF+ervKr7OtJ+1PaoHrgdi5IgZUQ9N/nxSb0KMVhweK2+ykEkYZSxQyRJVEqY8uJznkPlsUy9se/Yen7ReVcenZHYoYMxOoyAH9hrTnNf5GseVj/lTRN8FGeA1CpcC4fSHQpOzH3SK396s7nZMr2yEUR1eRR5yDFyMZZpc8+9Avt5dZ+EKfhL+AL1FvDYzZJR+n72+wj5ZEnCJh6cSKTAYWE2C0+ofeqQo75NQfftWw++E7fqtIjW4NH/mjzFwvxbMlkYxUlVUN4Pcsn3HOb+FjxK8EmMyFH9BHqb/1GFsOeFKs3++t6/lruiqm6A2X3t66zSTG1sAr2o8GRYyBT7h2ZTX46ujBJB2oC0QXRrO1p2EMR9bX+qMGasxEK/HyG4TvXp1GsmpyYDtsbzwhiu1mRZiH+1BAHb8OHPibZPqoUZCxVrsuiaexV61AhGh8YG+/76T9TWkfh3+DL7GrZTuAL8368HD5gh+y5jtxSl3SLP6zPoOENWg5QWW78orRyFJRPzlU8GFIy4fBpBYAAAAAAAAAAAAAA',
  heating:'data:image/webp;base64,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',
  calendar:'data:image/webp;base64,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',
  energy:'data:image/webp;base64,UklGRt4lAABXRUJQVlA4INIlAADQ1ACdASqgAkEBPqFQoE0mJKorolWqQXAUCWlu+FeKX0KUG4+QO8IBtp+k7bveYDzh/TD/jN883pP/H5LZ6k85P1H+h8G+yLuc3q/lPBfspfzHez8qdQjF7/g9njpf/A/Yv2CPXf7X6e33fmT/Y+oB51d9PQG/nX9v9YP/K/bz0kfYfsN/eV7Yf//9v37if///3fB9+647g2mZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmXO3rpZ7w5EREREREREREREREREREREQ9hzq8tBI5v7moROwDWmZmZmZmZmZmZmZmZmZmV8moQ95D9TIwkKNFDppxIdqpAJYm6iMnCdRJxhayg2aPZEA9VVVVVVVVVSvAioux7rmYSMwuZkreb7ygFrEmBlF6uTVtqWLHeCDoa1XdzRZ3UDT02LM52obs9kREREREHN4YWGO3B8mufTtzluB3JwEeVhFTF+2ijs8YMRbv2tcmEm5n+O56pObfUG57l91gB1mCwl3pMXd7jSKdLREAiIU8UnEVWCrBSepCUeyIiIgACv3V/QbtVDgikNxW+643W1eFx3DF83XSrKy5cYs3gZF7axXBOlbIRLcW4o0LhfJzwFXxO4sxX0QqCYyicTULqRljtCT39OrKxUW1FYHUhZFt+Q/qoVsravbAGKpY2eHRa6FKdUItlaSMruxhx3d3dvMnpi8ATZkMMMki8kLl67m19yYvZBbsWeWILkwwC/PM6i9aod1xJBvsI0hmoEwLeBPfXO9GWbsYZbNIRG7Hg6mDuTwNw4r3rF1vrL///DV64vpIMvv59t3dy4bUHbVRbUJ5GcD1zOo1XKSVOiRjZIg3cj7l2XIRQ9tgW2fGRBzqVfqv128XhUwlMJg+Hxur3TreIfJ11Y7jqikWZl/4UGcCyclwrxd9qRnsMD3E07w3dppVZP9gM91fXZJh9BSryrv+vUV9Fx7WB+kRacFIxx6+qNAN+GQtY9q36/P+pCbtBdeIOS+AXaaBMpsIg1pVrZcxPkuSH6q3LY7rM805V5sn4BXcvmDO8lBERAQR0Mocbbyr20CqKeWo2T6M2y2HUiT7/tlK55YoQyPC0jWj712lzoyCn1cb1fB0jAkSydyrPOuZriYCSeuo9NofPw/617d7Rv0K1bxXR4ua+4kgYQyFa6tJzYlvPQWWUZwbgbA4T/1RVAid2iYOJxGheJB8C918YAfA/rtsusCol+m36fw37vwvwBRJMUXnYjqWwoyxeAPPWRIrm44DaTipQt1FgzNpUMJm7YYQBWsDJHmlpaIYJN/Q+a8SeLXYGrr86oXi58fxGGugF9CRzUO5/VFD6ZkBiRMPAIzd3ZXTIk66FnbIDEK2/0YVy1bC+tKP8keQQZkTRu/iPhjRC5FPMM9Kz0sfa91UQp534tjONA8pbLBxFiXWf9PfKpPykeb51ynrYTLbH5VjrzF6CQ5phkBE5JBjSqYoofRQBUt/IC1V47kH1IvcI+qhnJF6z+tbVPU99kRww48aCjI0gwXGfsD05U37VNJH578lPynJX3EDgRNt8SVzPeZmfjAX/UpGXut24/4W/ZmT33clzOfcIz9vfgaJzuNjwUpFsrZfTyEAwHYF7sK6q1eIqRgylKBmf488R3eNrNlQot10ZB26/cVaxps69kdvyey+L2b1mglVSw8OV1BkM+WT1ZKUGy0I3xqD4N0EdaKs8fPW1GdJ/VVVVVWajG/E6DCoYrgoZI2cBFxh0OXnNpu2PJexqf9byVjQ5f+UuxNYBJiqiVnE/S+5bNDAnpSKskDsmrspQLy0GWEx+E4HM1lkg9ph4pAhE0L4i3fLyaTBS7S19YKLB2hohCKgWMxZERERFD3u2VTmIJQkGd62MLsXnzDCJEtWaJ1VWR0Ics55pobJsOTb3gFAxYm9ibiJahELJQu610EsQJkDmB7E1QiGsOn1x7xDfoghc1P//EZB3PC/hoh5W0esfz/GADaw/vMzMzMxJWQVsZP/HCb1ZFn/5mhQiz76PbfOu+rTnVZXI+8IZ1dv0p/R4vJsYOd7SP9vu/EWR8v3hMWafJlfyz45DCNIRQLN4X4vCUWx5R7Whq/vfN/GkuTdr/yffbMVT92KIiIvWZG3vxJ3WD1/vpSEKViWH4i8+7ahIPkxs1WKpLtkprb/CH02VIzzueYnTF+ZFAwH3R2qhpK5HprGKvf9spT2XdMbkpXVVVVVVVVgLqqqqrAXgkyMdYQq6fbd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d2AAAP7+tBAAAAAABQ+dEDSlmZERi5Ne1dvJJ5Yf7K5/zvxAyzOVAZdfr+eT+LiUzJujchgzAAADYgSYWwNDFQK7MeVA3QYMudJbZ2/uXXfhdr44xQt0PwbcYglITngecFtKZF9nwgOtBIiO93qlF9VWUf4RD14EcMH60jNh7wVsv57V9Q5D6SBot1QIXAQv0awAAMnv6CBlSrsF00BS9br4yX1LjBdIiY3M1/+CAs6zOP/2dBj591N6EFB9Q07tA4n1W3/HE3FBXcqafqoDLtN03hNsodyijZ7l3s42uhx91t0zkjXYFS6FuYMgKirtpg8yfUaEEQ2eNRRI95gLFLIY268gDf3B1go+Xv40Y7u63POL0tQGHAU8CSEMXOgWcrULjmOfNL3Y3T80ojEMPcTUvBfb6f5D0H2wvL2YRZwTj0O3Vo8sPKAR+iJPlYpsI+ALjWXXoqefpwHVnkWfs7BleL5puu4wRByUtDeNbomvP2h+87WQsA/mwVhIq40W/T1ZFE0g8JiwOhROJWJEoRjnO7KR+pSBrhHkDEmZdzvFHYsubqEGc7GNjgHAiewoojPDEnlvm/GpySojqAN+2b0a90RebN1+cll7Ga50jNyDztovhGj80bNqjtjRo9YEmCm/fbx300q8YwuvP5t06QNWFVsbARu3uQ+v9OOU9GYwjI0ztBnV45485s368rHIFmBCGkQtVuekhWsDUjgT/x0omzoy7Oi+d3RaeXdBzc2AXH7VYiX4/705A4d49EABACsx16jY+cGAfgHt+O82D17Ff4LydNEpaOhUlQQDMuozhazq+d2+5dS/maOdZ+BtAAH0YnnZVEP/z7O0efglfkmvHz0a7aXw5/mwqbfcur596zGfbvC51w723MtwbtpcEI3P9Bs97Z+ExMLkkVis4XpRcX6D8GDMp8MQiBkr1f5W2pU8LvMjWU/t+Yx+HuLneiC1H/B40ic+P8Yc3H6gDb1MAn1OpUofmWKQ4bJoEbAHXisHX96wzABn8899CkvkAN7e3TAENuTLu7lC54tN8RqW1Lrb1ZwtI53ogRZjb5OY3HAsfz8EUgd2vPpKkpUcAitAECaxNASrIleTbsg7w9FNqc7M1wfzXPAKzm/stvjtzvIBrq1sU+OiEXO32FbmiRWEKrhPmF79Tovaebmrg94aWmfzTPYlsCzCOaSXT0nSu7e7EOMWZHGiHWnTJI0hgSFXx/q6NTTZ5/bTzd9ycaBJcdytzTa9Wz9iNXFcDa6kHsbCIepnGYz3QlxfKWc7trn6yrcj0y53zUjmjU/+YxiWsykvVGPwFT31Il+zzbi9Y7eIFBAPbno9/gUPDFD/ZkbeqJNuKN7L7Fs+r2AtUBTAiI40Bj1CV3iXXVqb7QHDzze5Q1ZwXI0K6yM+Cy5PkVLNlIhLL5cV6HOWNK1wkKPjWZVg+ASBVZBHrq85VZo38VWZ4R08wXVSOzq3lqfxpkdHAdSRz0nbGMxxYsGtTewx7oxoFVcRgM6HmgAFqBv1Kory6TQnq/e/c7BOCAh3n8g0lk3MUk8WCzGPQAvOoHGQUzBFyyDTUeBxzEoAznp9jEAWhtu8N71iR8+NwiOJljy+Qsh0ifEmsKLeQg+zVYqfA58aAoi4XCMlvHkGeeLQcP/ORLdCSVmvfk+z6wbAZiRnO2Lg+YIIS4oaNHviJ7O43XpyikBcT27W/MBe9gkR+hm0FFcnyGfA3ce0IRlxLOrq5uyOqMudbA2Ns3PZXTPIwOk1ygOP+hptRCcAWMlzoZ6iXQ9USFcXaqwJtjS+dSpu5Suq82eC/tW8Hhsi/apmzgNEmbXbKoIDjUYTqAu2DUbqkXvjGm7t4W25Bl7wkEBwcgIIz9AEHyQK4IS/O7rvo/8v79/adpGOXNA0ZEpqnxn49jvy4m0LzPPSajZi5pb4Yah7Ww35oGg+E5Zen+Zt4N0n7SH2RDIgKzjqekwFtKValegOY5OqHZc6liJrg7ixzIELueNviZbj1TNuBH61THFe4NN1GDyiXUeGVQZ5EvpjZMjkVsiZ+f4cV1u3iLUHAvryeIv1adgei1ZvX03PKsBOhOmTAFnoEktnja1CngDMeGjXKlXa+0MhgRqPyK4ZW4q3jQyTg3PdJwax9SK2xr/VWfQAuvpxpKaqMobH6PmYslJhk27Cti5DDdz6xIby+Vq93ya9v5MP7O2D89XcdZirB7S52jlg4HMFUt9mVoPKu+2y+7Jz0ed/2xTyiRgX7rx8Re2+TCDT9hunX+AFAMz88VIDc745uGYE6ov/f00koz+MOoEJcyuicbBZC8+LUOTl7U34BTd/wABWkxx1u96ivOdKQCuJyyn5xddlf5qoASYELAljffJ3luteSav3YiDYJJKV8oRgFqS8ks71+bTAzWjrpGzFasFwdANQoBiDV/Stzw4joRwsTJSvaVSfbwjUmxXcZ46VzMKfxD1SXKImbFVA6rrAI6R7/k94fUJaxaFOy4g8Q++be3i9yGKHBM/1uLoR6t/D9yxcJRZ/ZO3GoVexaGnIsx8Jc4lM45k7vkJKThON+vucvkOKgmj+euMZRb91l8TzdPwoywdkhdmnrwrlxJIshzrK8nb8Z229W+IrsRfIYnslvPtqojMpuAWvvrE7w70BTmnGIO5iYCfg6em5Aq98d85xWKvR4x0bK/0HgVjikNijmw87DP5LZU3LqYk5tjT95pNZyVnUgk9b+l1xdgALU5AuVrN/84bxTFtVC9Um9dHx3AM/fTzl4WOfUSre03LJ1owrViO1809ZaashBPl8/gEO0dugws6fwYDhAUN/mjHEuaFDVmhhze4QiADGUPomDHB1LDZQeldUGByynOT/5RTCh1rBMgB23cVNY8cSVm2rkqFiPUn40YXVXJKnwzHc0s/15Ucb4Uv3vHcI4qMTurBixxxRRGQrN0Jw0xAFPGBrJitBBNcLXL/ZfhgW1gPZM+C0g8jFQDj9kHl20ML9RFSVx/krf0+NH0v9MuL2j5VsvG5r3Ncn61wrDpsFuWVCATk75+d9GUuh8PuJPf/UusZVcYl13fxo9c74N37kmyqxOEQy3SWrdFu9oq3PY+01cem8TeJrruGSEm1J4Wy7JfUHiYyxHNzqh6PXobMGNvEN+UMpWhX/REjymdWtYJUG7wM4tlZfUBF8Jtkcc6l5vPyWPhSWMVGNGOL2zEb9OtCHoRj7a2RTJdK98skvXOH9PnCB20Lw+j/bf+moFz80m/0iUUpBIB0Amdf9r+fzCbjfTCQ3QjgOiLtAnjrxWKv/e4RMa/KQuLa2V3qn6wnGtDZTw7h0+WwQKrv4vncURpSq1LYam814C/mhKzNFcPsOVEEItWS7xIxtMp6Kp0CPNa7ACNKimKcciHWfPABHbV7wnZ7ZN/K1nu3nG3mJuNWyiJABGjy9jMlkYzGdzsTg4/GGb+5KSS/FauPF83LyINzD7i8dK+sBdS0y9vNNECX+bmQyLYAWYBGw5kY22Kph1VbaDQZdSk0/Kc8kWZPkbTYzMmcr5I3P2UIPBjLot0Y1i93u81MJNB3Kt2cNO/WxraCbvwnAdM9o2kjEENqplWNnvb0qso3rFhszVeKnJAHzMpy3HDPSlccyHnU7Ex3xnX2jLcjlcupzrq9vWrrOwU8/Otyq+atgxBRzI17cR0TXLMpnrutCkxJSi30FMAh1hRM+mbA6G6SN35VXCBi6gecP/y132mi8bsAoz6MKI77nLbVFJl5xjMW2cWGElSNqIZNF9/8Gu9qH8G/5BWXgvj2mFmNPLY3TYJskXkXntq8nWeGptaKlrOYiBLUg04KfYmCtNM1aE4xHOJWnApt/c6uz1gFcOsMut0NqLNO0+wiNX6gSYw++Jh6D9tMVH59X9mFn8gVnna6XAxtEqunD2gw8IGZLg1CR7gtRSKSdP/I8Hm4ldZCGc6Hux0jHwCCoGrEa0B7/ei3HfVLQa9N72yFX3Ax7MPnFEv6ak68fXbZd9xRov769y+QzK8j32xrbr/7oHRUfgam/DRZrN/n37EYTMGv/HWT735W5Wefghpjr6cTyZocIVGXlJAw3xD3PYh5OwBbOz+Kcf/aLy1QHJpVdhwtndXN+Yb42EGJyCSl3PTrCjyE1MxfLGyBuVCaAAlmCpH6J3WSkRLUdJJScAgdX2eWn+7hFCDmp8NT7ZhYNTa9yOkqpIlgbR8rftvK1n0pPIrQvjUqCDL9z2W3lxHgXpXIPNe1zXYozK3ea8EZqvDwWPwHezp7iV7gP7C7INehsLQ0reyhL5bGuwpuCBlBWJjY4ve2RbUY4BW2oK9lgijRxOy6Bj4ljc1kYZ72hHX/caTvV5DlnWIUs1OumGU6qP/BQa6D1xaIuTn5Q9hahfPryx0zDruu2zMgzNUPJmpjnSAr8QWx9wQrog9104q/uKvZccXoMpFttBJFo7K9r/V5rI2M37KghyZl1TrPaSl4jgnTfMMj5CSx9CpNxg0VKMgFFuoGOWHWGsaZ7wqs4DWflPab93dRA/mbCe6PcAX0CPc2IJ7H2CsXFSr2nubS+GslxJgeQbcUeQNpjdV/CcwQpIsT+ZR0AgXUCW4Sel1uIyknhrzIqaaI+DLGbHySvBUwFTVOboKE7rMY5cjpKPQZyiqsVVwqiuL4MTzS9sDinW97SWNeNh8ed+WME0pPbYDVvjUta/rEisyYqS3taiInaMFCxnROPYjAdxcxhyeOsbWj+4qfUzCTzoNP+sMwHZ43JDc8HsBfkAqOuO7WSNhTKUXt9deSNANTMtVUrDiDGZ94uG5zidStBG68FANEb/tKNoNI9MFqdldEoRIuy4+WaOAerkDhWgDqDdmY6GU1uKEAWHXUKNxbECEwi49/iNPFnptn2uXRsZvRNvlOwp9AfH2QgJNXX0Z1vjUpbHOPg1cQpVKVCesHJNDqc03DWcTwfU9EHspOsObvH3trnRx1D8FK6lNkGM8HBjTI9oyyYPFNR/pakSlLvkSEVjTgGLGN6LKtKPU1st1YyB0+h5/CdPiyWU9tOmLJPtbZyEvpJUOfxjll3qnB6MqbszrdI5hGulvPIVsjCcMFDWr057OV0DHW4o1uBgdg4IK1XBfO6MneeB1wh0N/7CTddsuRw9ke7PI0AqrL2kULjTRUMQYRlVCB/9/VV1CjNoU/Ovh9ra7SJRohn/2Op4o5iv3dYGJGcw/iBVuJ5Y6Qc7KbwdoEM5Rv2hJrojew4sJt2nwnLWp7AgVYm41UEIGF4edFV9SrpWXFGovR6Ay/GRO5pxdBkacyyMQKbkF1l6NWYzAvJoubFISKJVh/ZVfk1oF1V/RB0fQv/CWVHMCa6ju/wdnCxtZCDpgyNyKZZvktcFwWEvDF1sqnRif+y2DbL6s7amurmg8K8uH3HNp29jTvepsTE480vtyWfNc9WSd2gY+XrFZiBBMvTptJAj/tGPvBwyaChBLeudFo33AJEGT+lmAIyRS+wO4afvNm9nikSF5jyTpqEtrTwaDY3vMBaVGAIxnOMSpiv0hRzZ3U3lRVQbfpJulAYk4iSKGA8WYWDEl0Jw8GCOWLdSPcAlSpAKPoZAAx3dExi7oYor3IH8e+y6Bv4hA0Zy4xzO9LUys5fo28HkJH5voGOgqei8VBsvM5fQ2QMuXqGyZ0usLIMjtP2y0V6q+vodqEcLgYdFZ5iHlo63M0LNfN5Q5BhNVUw7EuSGyLtsJavO09Cnr5TbGcOqb4t7+oylZwr+e2GYPB9hmdgI6O8YxRaeLfaq5A7EQJTQV5maTWBEKRF7aeEf6qNReRqmOESnRR7Z+VR4839JNJ4H2xNKN27vOgtG5wFh/ny04qTQ0AKUQULAZP2rW0zAqD1TZHa0eiorSZQ4DyPOgDlemEL1cK25hOcig057/P3Ir6VsXS01Hom5ir3RQjnVI66UO2YVzMWGUMJL1F6xWSa8n0m6rOwnsnjPdwniDEhjDpZjZVtSRghAoQlR4QOIdxE8JbKqyjaJQJ03bbuuRXQpYHVCktUoWHUtHTJKTIZViWPgqhshZG30Ghgdtg3D5sEs34jGiC5ZG6jil7hWdg8sqy3hNQx/T9lEv+QnXbp0JLbKziVDAFT/PtlV5XrCM2dcJ91rILINL0co+5siZhh47gF/ec/TLLCq9+LhMDGIEH20e9EH2XDcUAAJ1veQdCMxxSCOVZMMIVdHqNFfX8YKsMzvO9orbzOzVeGeYkmPJ5BBimOaznMjK2rFY1Qhym22MB2EB4dsJel6s3S/WqvRk7nknoHgNlZBGjL2zzYydSQCMVXLQhOjon1GrgTE+KFET1B6CP678w6uq6XcKaU1nZs9FYhL6+yfPCiq/rW9WwJbqRDNNnNdbzu8kgs58OzsVTb5e1imqBjMwnOsIU27fwujJNPVu3ko/e6W/D/YLobfdgWhuQqxplEcrNRuuMfqg96RPPs/qIqZ90dRGabzwCAqEcS70ZJmDg6/g8e6rgJrnByNUECBP3FzJxQDych0s1xXF7zz8IwOFOMZMnLOVlnn4ZTo5sxF7YEvOR6vCxEGztcekYV4dpGbsGQa6eWf/i2/AAAC0YztQ2kDA78MN85Des3pAsv3h9Tk2/Y3Rj5pVmN/RsHDSFW4OiSx9he6UG2r4NYu2rEls8JAX9Ft1bppiQi6/BOZBeQooYhNSmeSLMcOctiFM1dEPJC2ARMiHCNcETnaZ+A0ZiPlhwxwbJHOzev/yAZ0CB3wya1ImvdlpBJ9xUnd+BwNpED6KntG+sLCtAMt5gcmr+zRKiVS8IQEVc5x6TSz1SkInOrJ/ggw6wBFTqyGcfB1c5ciApYgL0g9eeQMSGTv6bQwaiYFFhkkkMISmmipFRNKaSU51lBpBrTQjgX81QS2diUrIc6hY7cFTOHbmxywShQkolDo3Q2/0p18h8vm0HRQWK2j/K0YzEcpPdoBBxbzAMwUcomNqit5GEQGgOjhEPk6FocgctmXkV40IQgmqnOTXn+wR8GmQq0m+4g+1qD2rk3LOBb44Ua9WBCg2+L+LnwuY76ugcL6vFWZGehl6z9Y0qihBUNRlvZ/UaYuNBVqqJuv0E0nnV67wijnqMcAfuW8fq9ys7P6QQui3jxXAFUGV3QHgn9m6jDQzFAtGsAD6LT/3YA3ffc2H6L7oJtLmnVNiRTurmtI82QB9I47fnI5k5fPC0xnt1P01CkT1Fa3ooTAexTG/mN8joNareIPqAOeXoA36y5BmRvQN++iLTu3xT6NNjBNFxTtofnbvFioj7/PtsGGHanoYtbnRs0+qdDCeflqO87aLmUwZkB8U0Gi14wIp/fLsgSr7PY1DNOSTP1qC10k5CNq1dxJws2SQ7UdeAzhMc5X0TT11ZuqiH7+Bb+GFI96RInWA57KRbLKdqGtgaeZWviMmPurIr8qggeKSpKjCwpuH79PMq3tbrh/90rAtGnZuE3s2/VlWxLd3+qBJwLIMF6Et/tMUWWRmtQcdsRq+bb01HbmyZRy3zYc7TtAjP5fRPWMG40kRu3Ls4d6gaVq7Uh+unky0jCktp7EAG4Ozv0OPnMwrLV6zhSssK+83ODBmjhCeefihwPnvI6ugv3m0ywOT0Gc4iDaHagXZHkvjinvbzbf3JtkYmTvVb6eAQp7DNMGSNwT3yRT7Zs6gLUBoZUJcaEqqqXR9liuCdpBsLtBpdsYaPby1ByFjpLwhOiqKLd8sHV97HYzRRFpsBub/1vEZ5f0YSO9yB596B1CXptLMDsa75ePCsJwTBmXZTIaWlsOVjSUxEywJwfaDK3+V3k4UmDqYNOfGjooU4bQQI4K/5xpge810TECwiyha8Wm/1ALf7HNko6z3pRwSeoqhr3fJ6cYLLt9GEIu+R2rklhvA6oiFYsbt0Zn5blOOjJ8uCgKLE18kcpdl0jv4JG8Tq9O65vLEj8CfeI5EysIkIAAnj2hIx8tOLOxp4o1NdBfbsp5hfqPu5JYvVFI+xU5a0+QyYZNF/PU4HJHQWfQTWhXrLeY6oKVRqizrv5CqJiATRi6fGKAvEOcV8wTQbwLOcHV+3Q5KggNV+DK0xHm2DD3q9Ua2aTAhNMnxKDsllWoyiAMzTAvBMpO73F9ZRR0OqMdEyEFDu72Zfp28GC7226YHKcxqBQtV+VYt4HB1KbpCE8QKXbeNkiX82hA4kRZBrhbNx1gwzTnXsIjYX2B09fK11wOE12LyQ+QwXjhVsBFgnB8tZ9CyskbtFflm1nTo+ZLsJcxXW2naYcIdKiPJpaYQevu792ETF6q+Isy8VUV9spF49J3Uy8d1zdl8MWvW6728GQbbgqdZHo8VexrlI9SzXlzvDoAqKJBZBYqXtPcXfGve3Pm1E1VHI81wv5LtbMuNvUaLm6SAoIhNO55rFXoML0AuTsPSyxvESV7slkV9e7UPc3phAZyodCspSHz1X6jFnPmTT8Ii50ARYeTK/Lujmz3+/z5rqFhON5aD4DkPsTWXEzPvJ94diKMiSe+twr5gR01vmrvY+Emc284PtlfG75gsWzBqzE0UkJqWswPoTQtKSD3vVrgs+/2xDjqYUMH9swVpDZYn2UBQiEZfFcHW71m/Z7KULmEkQ8cOe63451bAme1WkHGPAjAqFqIlXOn3TTNHEE9P2/MMRGGOZMxEMXX1wJWWfc/1cnrMtkFRRkVggGoe9Ml8s80tNN9UbH8ST3ixBI6nBVA32zVexKZq4UdRcMQAP5nkdRGsaramebaFsTI2XuUobhPiHyz6qAIZ4JprVigWndSjAo8RHwJyf/AhpxxG244U37oqttGgjaj2ke8QVXCqLftj4DlI/Cjn8ihdKViBO6iFtfYABSmqtR6XIGyuJugx+ccyDKWkcP4eOt8MPSlrs/nVU3p/kMJ4Z+YGnjgszGJC+913R7y5OmLQf8UPtda9vljAkTC/E7lWOj7EXR6RkL4gaj9NWhKmXbuyBHLq1X7MK2vfjKBym179YYSRLUTq8/vbeCOAwCg/dSpv5sUX5rTc5nvt0AwRqXWA0gD9OxNK8CDFfvWQ7HtBx4iN0dcB1pDZva/Cdf9rbtM2xvMhjC0Yn2a20tkx341Z/6QDSqIn05r+7nC76MIS2I4YO3cegTzrQ8cKz6g9uEa9uktODFi+7l0yGZsKijAA1mGACBMnocsiFr1lkA/n38rHozatVlqG6iCd5cXPBFfOD7AejQUwU7li4a15Ilo9rM+in7NW6BjB03uF3LAdT3DtaM+9PcJvY0Zt5/Bbo9OSHRBx7QZ4YjxfMYB22zfBdyiwC6xILF6boECbImOwFSXvJcH9pqWmPH5xkkFdsJ8RIZimJT+e8YwpMx2WiptbFEqGAhhACsIqajDO9VXkdgpOq3oTltyTVPl6DAcBRcMCefX25YdKIQWx8uU0kXIF1jAIlvP194c9xpRSpHFBXaPlB4bk8YHfh3yfZnaqUIbyLZFk8EWHRZov6/TtPnEGONNwarzuEfTY/3VIi4JK4mlOqNtrwRmvpe/UdG1TaxpLoYwH/FrIdjUPsu/PubAynaJFX2cbUSaH4zQ4DUdx9FbxdV/zRMOxqR6tfC5dtz7LTV3R5XMFmDNP/is3S8rTygGaKJwSHYNqzMWcx0HQa3O18mUu1AYZ0DVn6lMgVVRvLay4H48EmE3rSWz7gWQJb7LTPS1ETN3vSZDJs6oe+0nYpxmAJaPYTRlOPUIY1gV7PDtagJAizyBoZaH192nN6ixSfuoUaUysNG+tvW0vb1x5Q++SKONJL61VkIRkUhZML5/Q9lBn6SqjGaDtAlfWy7AvovkGXiG/oNE8YAzaFRprp4TYPD6JLynRaTWEFpfcECNSJwxCCBgPvwxy9PwNXsivXx0SB3rCLVb1P7WWXMo5NAf08/b5w5Oo1K0loAA+/g7fqkuYM7abkMkSflZCAx0n8bnYy2UNruE4/D0w2oIJ7sT/IsKdRw1QcLzH7mykt++CB83T6ZXyPprVDOyXw4FCvSBbGPa0VAnERjFcoe8c7WjMksHPIrEGDN1JkDHaI4MOVwAJyNm2iDqh0s+5i9zvWIW0ymrg2VY4lltaJCsdv+7yLRr3cITtFWkVZ+/ECfcugWyi6MO2/ax63Ix+K+JIbfryXj5D/W42tDbn5WszQcOkvYqzkx5hjtMUPBMNU+fDOhKPz6//0C9RlyaTnaMG9yf9QYShX0lL9UVg22Zp6PeVrjwgLgtvDljsUD5D4UgyaKlfmVBlbJq3sGKpmRIIdzCstBAiEABRNp4lAABVT0O2TuGwvsRjg6OIjNcfRLP/nFnFpmrgBIGcosjIuYz83N27rHTYG9IasAGksS1H2+jtnWjZaXFvE5OAYXMKB7hhojWWEzGfoGhVOOjZ8dL/orq9AMAAbuAUK5VLsGxuPEabkRbrfUke1DftmmMIejzali/09PvIbeq/rdoRvVIM5mewIxjVRbigDPmTXJ9T//Rk8+DJ0A2KbXVF6GpUKhUB7Jo3s/TGb8TZAkMVoqIIDzreGMU3lzhley1QWCIaLmPwlDMEjsUWFqWj2a0sn3XJF8fCUG2VL3znd8ANq8RiLs9rys6dWIhZGGdxvIGNsccisT69NsQVTqcf2GopFyrAQmkTpQDucfSpYWCE4VByJrQ2w3gAAAJsDpGwDUKwqrfGL5CAAAAAAAAAAA',
  security:'data:image/webp;base64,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',
  persons:'data:image/webp;base64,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',
  bins:'data:image/webp;base64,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',
  football:'data:image/webp;base64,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',
};
const sceneImg = key => `<img class="wx-scene illustration scene-img" data-scene-img="${key}" src="${SCENE_IMG[key]}" alt="" draggable="false">`;
function illustrateTab(key) {
  if (SCENE_IMG[key]) return sceneImg(key);
  const energy = key === 'energy';
  const {light:[x,y,r],art} = energy ? {light:[429,123,135],art:powerIllustration()} : tabIllustrations[key];
  const glow = `tab-light-${key}`;
  return `<svg class="wx-scene illustration${energy ? ' energy-scene' : ''}" viewBox="${key === 'settings' ? '235 55 472 212' : '0 0 800 304'}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <defs><radialGradient id="${glow}"><stop stop-color="var(--scene-light)" stop-opacity=".49"/><stop offset=".55" stop-color="var(--scene-light)" stop-opacity=".14"/><stop offset="1" stop-color="var(--scene-light)" stop-opacity="0"/></radialGradient></defs>
    <circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="url(#${glow})"/>
    ${art}
  </svg>`;
}

function pageScene(key) {
  return `<div class="weather-hero illustrated-hero page-scene sizeable-hero${key === 'settings' ? ' compact' : ''}" data-scene="${key}">
    <div class="wx-copy" id="${key}-scene-copy"></div>
    ${illustrateTab(key)}
  </div>`;
}


const boilerArt = `<svg class="boiler-art" viewBox="0 0 200 210" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="45" y="8" width="110" height="138" rx="12"/><rect x="72" y="24" width="56" height="20" rx="4"/><path d="M80 34h22" opacity=".6"/>
  <circle cx="80" cy="60" r="5"/><circle cx="120" cy="60" r="5"/><rect x="74" y="76" width="52" height="52" rx="9" opacity=".8"/>
  <path class="flame" d="M100 122c-12-5-12-18-1-31 1 8 7 9 6 17 3-2 5-5 5-9 7 9 3 21-10 23z"/>
  <path d="M65 146v26M88 146v26M112 146v26M135 146v26" opacity=".7"/>
  <path class="flow" d="M65 172v20h135M88 172v12h112M112 172v6h88"/>
  <circle class="pump" cx="150" cy="192" r="7"/><path class="pump" d="M150 186v12M144 192h12" opacity=".7"/>
</svg>`;
const pageOfHash = Object.fromEntries(Object.entries(pages).map(([k,v])=>[v,k]));
const sensorGlyph = {window:'door',door:'door',leak:'water',motion:'sensor',co:'shield',battery:'bolt',pm:'fan',aq:'fan',temperature:'thermo',humidity:'water'};
const deviceGlyph = {washer:'wash',dryer:'wash',dishwasher:'wash',coffee:'coffee',oven:'fire',vacuum:'vacuum',purifier:'fan',printer:'device',pet_feeder:'device',litter_box:'device'};
const deviceLabels = {door:'Drzwi',start_time:'Start',duration:'Czas trwania',status:'Stan',stage:'Etap',remaining:'Pozostało',progress:'Postęp',end_time:'Koniec',layer:'Warstwa',total_layers:'Warstw',task:'Zadanie',nozzle:'Dysza',nozzle_target:'Dysza · cel',bed:'Stół',bed_target:'Stół · cel',pm25:'PM2.5',filter:'Filtr',portions:'Porcje',visits:'Wizyty dziś',weight:'Waga kota',duration:'Czas wizyty',uses:'Użycia',last:'Ostatnia porcja',battery:'Bateria',bin_full:'Pojemnik',water_full:'Zbiornik wody',program:'Program',temperature:'Temperatura',entity:'Urządzenie'};
const deviceActions = {clean:'Czyszczenie',feed:'Nakarm',pause:'Wstrzymaj',resume:'Wznów',stop:'Zatrzymaj',power:'Zasilanie',light:'Światło'};
const HEADER_MODES = ['auto','full','compact','hidden'];
const SCALES = [80,90,100,110,120];
// multimedia: rodzaje odtwarzaczy (wykrywane albo wybrane ręcznie), funkcje z HA (supported_features) i limit przycisków na Domu
const MEDIA_KINDS = ['tv','soundbar','speaker','radio','receiver','other'];
const MEDIA_LABEL = {tv:'Telewizor',soundbar:'Soundbar',speaker:'Głośnik',radio:'Radio',receiver:'Amplituner',other:'Inne'};
const MEDIA_GLYPH = {tv:'tv',soundbar:'soundbar',speaker:'speaker',radio:'radio',receiver:'receiver',other:'mediaOther'};
const MF = {pause:1,volume:4,prev:16,next:32,on:128,off:256,vstep:1024,stop:4096,play:16384};
const MEDIA_PINS = 3;
// typ z HA bywa błędny (np. telewizor Fire TV jako głośnik), więc najpierw model i nazwa
const MEDIA_RULES = [
  ['soundbar',/soundbar|sound bar|(^|[^a-z])(beam|arc|ray|playbar|playbase)([^a-z]|$)|(^|[^a-z])hw-[a-z0-9]/],
  ['receiver',/receiver|amplituner|wzmacniacz|(^|[^a-z])avr([^a-z]|$)|denon|marantz|onkyo|yamaha|musiccast/],
  ['radio',/(^|[^a-z])radio([^a-z]|$)|tuner|frontier/],
  ['tv',/(^|[^a-z])tv([^a-z]|$)|television|telewizor|oled|qled|fire tv|google tv|apple tv|android tv|chromecast(?! audio)|shield|roku|webos|bravia|(^|[^a-z])aft[a-z0-9]{3,}/],
  ['speaker',/speaker|glosnik|echo|nest mini|nest audio|home mini|homepod|sonos|(^|[^a-z])(era|move|roam|one)([^a-z]|$)|chromecast audio|soundtouch|jbl|bose/],
];
// szybkie menu pokoju: rodzaje, ich ikony i nazwy
const RING = {light:{glyph:'tune',label:'Światła'},climate:{glyph:'thermo',label:'Temperatura'},blinds:{glyph:'blinds',label:'Rolety'},media:{glyph:'film',label:'Multimedia'}};
const ROOM_RINGS = ['light','climate','blinds'];
const STAGE_MAX = 379, STAGE_SHORT = 345, STAGE_MINI = 250, STAGE_MIN = 164, FIT_GAP = 8;
// czujniki mocy wybierane w Ustawieniach (Twoje konto HA); kilka paneli i magazynów, jeden dom
// do 10 czujników na listę: tyle przyjmuje zapis ustawień na koncie HA (`refList`)
// własne czujniki kosztu z HA (np. koszt miesiąca z opustem, prognoza rachunku): pokazywane zamiast wyliczenia Aury
const COST_SENSORS = {cost_today:'Koszt prądu dziś',cost_month:'Koszt prądu w miesiącu',cost_forecast:'Prognoza rachunku'};
const ENERGY_KEYS = {grid_power:{label:'Sieć – moc',glyph:'pylon',max:10},solar_power:{label:'Panele – moc',glyph:'sun',max:10},battery_power:{label:'Magazyn – moc',glyph:'bolt',max:10},
  battery_soc:{label:'Magazyn – naładowanie',glyph:'bolt',max:10,soc:true},home_power:{label:'Pobór domu',glyph:'home',max:10,multi:true},
  usage_energy:{label:'Zużycie na karcie Energia',glyph:'bolt',max:10,multi:true,kwh:true}};
// okres licznika z utility_meter (atrybut meter_period) → podpis pod zużyciem
const METER_PERIOD = {daily:'dziś',weekly:'w tym tygodniu',monthly:'w tym miesiącu',bimonthly:'w tym okresie',quarterly:'w tym kwartale',yearly:'w tym roku'};
// sekcje zakładki Ochrona: kolejność i ukrycie zapamiętuje urządzenie (jak karty na Domu)
// szybkie akcje na Domu: sceny i skrypty uruchamiane, światła i przełączniki przełączane, przyciski naciskane
const QUICK_DOMAINS = ['scene','script','light','switch','input_boolean','fan','button','input_button'];
// ikony do wyboru dla szybkich akcji (nazwa ikony, podpis w okienku wyboru)
const QUICK_ICONS = [['spark','Scena'],['light','Światło'],['sofa','Relaks'],['film','Film'],['moon','Noc'],['sun','Dzień'],['bed','Sen'],['out','Wyjście'],['home','Dom'],['power','Zasilanie'],['fan','Wentylator'],['blinds','Rolety'],['thermo','Ciepło'],['tree','Ogród'],['bell','Dzwonek'],['play','Start']];
// ikony do wyboru w oknie urządzenia (zamiast ikony z rodzaju urządzenia); ikony z HA (mdi) nie są używane – Aura ma jeden styl
const DEVICE_ICONS = [...QUICK_ICONS,['sensor','Czujnik'],['water','Woda'],['door','Drzwi'],['lock','Zamek'],['plug','Gniazdko'],['bolt','Energia'],['tv','Telewizor'],['speaker','Głośnik'],['car','Samochód'],['battery','Bateria'],['wind','Wiatr'],['fire','Ogień'],['kitchen','Gotowanie'],['bath','Kąpiel'],['wash','Pranie'],['clock','Zegar'],['calendar','Kalendarz'],['shield','Ochrona'],['person','Osoba'],['rain','Deszcz']];
const QUICK_GLYPH = {light:'light',switch:'power',input_boolean:'power',fan:'fan',button:'spark',input_button:'spark',script:'play',scene:'spark'};
const SEC_LISTS = ['windows','motion','leaks','co','batteries','locks','cameras'];
const SEC_SECTIONS = {guard:['shield','Tryb ochrony'],cameras:['shield','Kamery'],locks:['lock','Zamki i bramy'],windows:['door','Okna'],leaks:['water','Wycieki i czad'],motion:['sensor','Ruch i obecność'],people:['person','Domownicy'],batteries:['bolt','Baterie czujników']};
const HOME_CARDS = {lights:['light','Światła'],climate:['thermo','Klimat'],energy:['bolt','Energia'],security:['shield','Ochrona'],covers:['blinds','Rolety'],football:['ball','Piłka nożna'],bins:['bin','Kosze'],shopping:['bullets','Zakupy']};
const deviceSkip = new Set(['type','name','switches','problems','camera','image','style','program','start','remote_start']);
const costNumber = value => (typeof value === 'number' || typeof value === 'string' && value.trim()) && Number.isFinite(Number(value)) ? Number(value) : null;
const costCurrency = value => {
  const unit = String(value ?? '').trim();
  return unit === '£' ? 'GBP' : unit === '€' ? 'EUR' : /^zł$/i.test(unit) ? 'PLN' : /^(?!XXX$)[A-Z]{3}$/.test(unit) ? unit : null;
};
const costStat = value => typeof value === 'string' && /^[a-z0-9_]+[.:][a-z0-9_.:-]+$/i.test(value.trim()) ? value.trim() : null;
const costJoin = entries => {
  if (!entries.length || entries.some(x=>!x) || new Set(entries.map(x=>x.currency)).size !== 1) return null;
  const value = entries.reduce((sum,x)=>sum + x.value,0);
  return Number.isFinite(value) ? {value,currency:entries[0].currency,estimate:entries.some(x=>x.estimate)} : null;
};
const money = (row) => {
  const v = Number(row?.state);
  if (!available(row) || !Number.isFinite(v)) return '—';
  const unit = row.attrs.unit_of_measurement || '';
  return /gbp|£/i.test(unit) ? `£${v.toFixed(2)}` : /eur|€/i.test(unit) ? `${v.toFixed(2)} €` : format(v,unit);
};

class AuraDomu extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.ui = {page:'home', area:'', event:null};
    this.events = [];
    this.pending = new Set();
    this.targets = new Map();
    this.powerLog = [];
    this.signatures = {};
    this.onPop = () => this.fromHash();
    this.darkQuery = matchMedia('(prefers-color-scheme: dark)');
    this.themeMode = 'auto';
    try { const t = localStorage.getItem('aura-domu:theme'); this.themeMode = ['light','dark','auto'].includes(t) ? t : 'auto'; } catch {}
    this.onScheme = () => { if (this.themeMode === 'auto') this.queue(); };
  }

  setConfig(config) {
    this.config = config || {};
    this.applyLang();
    this.invalidate();
    this.queue();
  }

  set hass(hass) {
    if (!hass) return;
    const old = this._hass;
    this._hass = hass;
    if (hass.connection !== old?.connection || hass.user?.id !== old?.user?.id) { this.startPrefs(); void this.loadEnergyPrefs(true); }
    this.applyLang();
    if (old?.states && old.states !== hass.states && old.connected !== false && hass.connected !== false && this.isConnected) this.observeEvents(old.states, hass.states || {});
    // rejestry, obszary, użytkownik: pełna przebudowa; same stany: aktualizacja wierszy w miejscu (bez przeliczania pokoi)
    if (old?.areas !== hass.areas || old?.devices !== hass.devices || old?.entities !== hass.entities || old?.floors !== hass.floors || old?.user?.id !== hass.user?.id) this.invalidate();
    else if (old?.states !== hass.states && !this.refreshStates(old?.states || {},hass.states || {})) this.invalidate();
    this.queue();
  }

  // zmiana samych stanów: podmieniamy stan i atrybuty w istniejących wierszach. Pełna przebudowa, gdy encja doszła
  // albo zniknęła, zmieniła nazwę (kolejność) albo dostępność (od niej zależą wybory automatu, np. termostat pokoju).
  refreshStates(prev,next) {
    const m = this.model;
    if (!m) return false;
    let n = 0;
    for (const id in next) {
      n++;
      const s = next[id];
      if (s === prev[id]) continue;
      const row = m.byId.get(id);
      if (!row || !s) return false;
      const attrs = s.attributes || {};
      if (attrs.friendly_name && attrs.friendly_name !== row.name) return false;
      if (available(row) !== available(s)) return false;
      const a = row.attrs || {};
      for (const k of ['device_class','supported_features','unit_of_measurement','state_class']) if (a[k] !== attrs[k]) return false;
      if (String(a.hvac_modes || '') !== String(attrs.hvac_modes || '')) return false;
      if ((a.device_class === 'temperature' || a.device_class === 'humidity') && row.domain === 'sensor' && roomRange(row.state,a) !== roomRange(s.state,attrs)) return false;
      row.state = s.state;
      row.attrs = attrs;
    }
    return n === m.byId.size;
  }

  getCardSize() { return 8; }

  // język: wybór tego urządzenia (Ustawienia, localStorage), potem `language: en|pl` z konfiguracji,
  // a domyślnie język profilu użytkownika HA (polski → pl, każdy inny → en)
  langPref() { try { const v = localStorage.getItem('aura-domu:lang'); return langCodes().includes(v) ? v : 'auto'; } catch { return 'auto'; } }
  setLangPref(mode) {
    try { if (mode === 'auto' || !langCodes().includes(mode)) localStorage.removeItem('aura-domu:lang'); else localStorage.setItem('aura-domu:lang',mode); } catch {}
    this.applyLang();
    this.queue();
  }
  applyLang() {
    const pref = this.langPref();
    const want = pref !== 'auto' ? pref : String(this.config?.language || 'auto').toLowerCase();
    const src = want !== 'auto' ? want : this._hass?.locale?.language || this._hass?.language || navigator.language || 'en';
    // kod języka HA/przeglądarki (np. nl, nl-BE, ro_RO) → dostępny język karty, inaczej angielski
    const code = String(src).toLowerCase().replace('_','-');
    const lang = langCodes().find(k=>code === k || code.startsWith(`${k}-`)) || 'en';
    if (lang === this.lang) return;
    this.lang = lang;
    setLang(lang);
    if (this.root) {
      this.stopSectionEnter();
      this.mount();
      this.signatures = {};
      this.visibleEvent = undefined;
      this.invalidate();
      this.queue();
    }
  }

  connectedCallback() {
    if (this.config?.load_font !== false && !document.querySelector('link[data-aura-font]')) {
      const link = Object.assign(document.createElement('link'),{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;450;500;600&display=swap'});
      link.dataset.auraFont = '';
      document.head.append(link);
    }
    if (!this.root) this.mount(); else this.observeTop();
    this.startPrefs();
    window.addEventListener('popstate',this.onPop);
    window.addEventListener('hashchange',this.onPop);
    this.onResize ||= () => {
      const nav = this.$('.nav');
      if (nav.clientWidth !== this.navWidth) this.revealTab();
      clearTimeout(this.topTimer); this.topTimer = setTimeout(()=>{ this.observeTop(); this.fitHome(true); this.placeRing(); },250);
    };
    window.addEventListener('resize',this.onResize);
    this.darkQuery.addEventListener?.('change',this.onScheme);
    this.onPointerEnd ||= () => { this.dragging = false; };
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type,this.onPointerEnd);
    this.onRingMove ||= ev => this.ringMove(ev);
    this.onRingEnd ||= ev => this.ringEnd(ev);
    this.onRingBlur ||= () => this.cancelHold();
    window.addEventListener('pointermove',this.onRingMove,{passive:true});
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type,this.onRingEnd);
    window.addEventListener('blur',this.onRingBlur);
    // spoczynek animacji: po chwili bez dotyku pętle animacji stają (tablet na ścianie nie liczy klatek całą dobę)
    this.onActivity ||= () => { if (!this.idle && Date.now() - (this.lastActivity || 0) < 1500) return; this.lastActivity = Date.now(); this.wake(); };
    this.onVisibility ||= () => document.hidden ? this.setIdle(true) : this.wake();
    for (const type of ['pointerdown','pointermove','keydown','wheel']) window.addEventListener(type,this.onActivity,{passive:true});
    document.addEventListener('visibilitychange',this.onVisibility);
    this.wake();
    this.fromHash(true);
    this.tick();
    this.clockTimer = setInterval(() => { this.tick(); if (this.ui.page === 'f1' || this.ui.page === 'football') this.queue(); }, 10000);
    this.queue();
  }

  disconnectedCallback() {
    this.stopPrefs();
    this.topObserver?.disconnect();
    (this.topRecheck || []).forEach(clearTimeout); this.topRecheck = null;
    this.unsubscribeForecast();
    for (const type of ['pointerdown','pointermove','keydown','wheel']) window.removeEventListener(type,this.onActivity);
    document.removeEventListener('visibilitychange',this.onVisibility);
    clearTimeout(this.idleTimer);
    this.stopSectionEnter();
    window.removeEventListener('resize',this.onResize);
    this.darkQuery.removeEventListener?.('change',this.onScheme);
    for (const type of ['pointerup','pointercancel']) window.removeEventListener(type,this.onPointerEnd);
    window.removeEventListener('pointermove',this.onRingMove);
    for (const type of ['pointerup','pointercancel']) window.removeEventListener(type,this.onRingEnd);
    window.removeEventListener('blur',this.onRingBlur);
    clearTimeout(this.ringEndTimer);
    this.cancelHold();
    this.ringPointer = null; this.ringSkip = false;
    this.closeRing();
    clearInterval(this.clockTimer);
    clearInterval(this.fbTimer); this.fbTimer = null;
    clearTimeout(this.eventTimer);
    clearTimeout(this.toastTimer);
    window.removeEventListener('popstate',this.onPop);
    window.removeEventListener('hashchange',this.onPop);
    this.resetTileLight();
    this.ui.event = null;
  }

  invalidate() { this.model = null; }
  // wynik zależny od listy encji i konfiguracji: liczony raz na model (model przebudowuje się przy zmianie encji, rejestru,
  // konfiguracji albo dostępności), a nie przy każdym odświeżeniu
  memo(key,fn) { const c = this.getModel().cache; if (!c.has(key)) c.set(key,fn()); return c.get(key); }

  // animacje: `idle_animations` (sekundy bez dotyku, domyślnie 120; 0 = zawsze; false = bez pętli) albo wybór urządzenia w Ustawieniach
  navMode() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:nav'); } catch {}
    return ['top','side','bottom'].includes(v) ? v : ['side','bottom'].includes(this.config?.nav) ? this.config.nav : 'top';
  }
  // wielkość górnej części Domu: auto = zmniejsza się, żeby karty „Teraz” zmieściły się na niskim, szerokim ekranie
  headerMode() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:header'); } catch {}
    return HEADER_MODES.includes(v) ? v : HEADER_MODES.includes(this.config?.home_header) ? this.config.home_header : 'auto';
  }
  // skala całej karty na tym ekranie w procentach (80–120)
  screenScale() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:scale'); } catch {}
    const ok = x => SCALES.includes(Number(x)) && x !== null && x !== '' && typeof x !== 'boolean';
    return (ok(v) ? Number(v) : ok(this.config?.scale) ? Number(this.config.scale) : 100) / 100;
  }
  // karty „Teraz”: `overview` z konfiguracji to ustawienie domyślne, kolejność i widoczność zapamiętuje to urządzenie
  cardPrefs() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:cards') || 'null'); } catch {}
    return {order:isObj(v) && Array.isArray(v.order) ? v.order : [],on:isObj(v) && isObj(v.on) ? v.on : {}};
  }
  homeCards() {
    const known = Object.keys(HOME_CARDS), prefs = this.cardPrefs();
    const base = Array.isArray(this.config?.overview) ? this.config.overview.filter(k=>known.includes(k)) : known.filter(k=>!['bins','football'].includes(k));
    const order = [...new Set([...prefs.order.filter(k=>known.includes(k)),...base,...known])];
    return order.map(key=>({key,on:Object.prototype.hasOwnProperty.call(prefs.on,key) && typeof prefs.on[key] === 'boolean' ? prefs.on[key] : base.includes(key)}));
  }
  editCards(act,key) {
    const list = this.homeCards(), i = list.findIndex(c=>c.key === key), j = act === 'card-up' ? i - 1 : i + 1;
    if (i < 0) return;
    if (act === 'card-toggle') list[i].on = !list[i].on;
    else if (j < 0 || j >= list.length) return;
    else [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:cards',JSON.stringify({order:list.map(c=>c.key),on:Object.fromEntries(list.map(c=>[c.key,c.on]))})); } catch {}
    this.queue();
  }
  applyScreen() {
    const z = this.screenScale();
    this.root.dataset.header = this.headerMode();
    if (z === this.zoomNow) return;
    this.zoomNow = z;
    if (z === 1) this.root.style.removeProperty('--aura-zoom'); else this.root.style.setProperty('--aura-zoom',String(z));
    this.revealedTab = null;
    this.observeTop();
  }
  // Wysokość górnej części Domu. Liczona z wysokości pozostałych elementów (nie z niej samej), więc układ nie skacze.
  // Najpierw próbujemy zmieścić wszystkie karty „Teraz”, potem chociaż pierwszy rząd. `force` = zmierz mimo braku zmian.
  fitHome(force = false) {
    if (!this.root || !this.isConnected || this.ui.page !== 'home') return;
    const mode = this.headerMode(), root = this.root;
    // pięć kart w jednym rzędzie tylko, gdy po przeskalowaniu naprawdę się mieszczą (media queries nie widzą skali)
    root.toggleAttribute('data-row5',mode !== 'full' && innerHeight <= 900 && innerWidth > innerHeight && innerWidth / this.zoomNow - (this.navMode() === 'side' ? 118 : 40) >= 1080);
    const set = (h,level = 0) => {
      const on = h != null && (level > 0 || h < STAGE_MAX);
      root.toggleAttribute('data-fit',on);
      root.toggleAttribute('data-short',on && (level > 0 || h < STAGE_SHORT));
      root.toggleAttribute('data-mini',on && (level > 1 || h < STAGE_MINI));
      if (on) root.style.setProperty('--stage-h',`${Math.min(h,STAGE_MAX)}px`); else root.style.removeProperty('--stage-h');
    };
    if (mode === 'compact' || mode === 'hidden') { this.fitKey = ''; set(STAGE_MIN); return; }
    if (mode === 'full' || innerWidth <= 950 || innerWidth <= innerHeight) { this.fitKey = ''; set(null); return; }
    // przyklejone menu jest niższe i zmienia wysokość strony: mierzymy dopiero po powrocie na górę
    if (root.hasAttribute('data-stuck')) return;
    const key = [innerWidth,innerHeight,this.zoomNow,this.navMode(),this.lang,this.$('#presets').hidden,this.signatures['#presets'],this.signatures['.overview'],this.signatures['#summary']].join('\u0000');
    if (!force && key === this.fitKey) return;
    this.fitKey = key;
    const stage = this.$('.stage'), tiles = [...this.$('.overview').children];
    const box = stage.getBoundingClientRect(), local = parseFloat(getComputedStyle(stage).height);
    if (!tiles.length || !box.height || !local) { set(null); return; }
    // starsze przeglądarki podają wymiary sprzed skalowania, nowsze po: przeliczamy z rzeczywistego stosunku
    const k = box.height / local, top = root.getBoundingClientRect().top, rows = tiles.map(t=>t.getBoundingClientRect());
    const below = this.navMode() === 'bottom' ? innerHeight - this.$('.nav').getBoundingClientRect().top * (this.zoomNow / k) : 0;
    const room = (innerHeight - this.headerOffset() - Math.max(0,below)) / this.zoomNow - FIT_GAP;
    const height = bottom => Math.floor(room - ((bottom - top) / k - local));
    const all = height(Math.max(...rows.map(r=>r.bottom)));
    const first = height(Math.max(...rows.filter(r=>Math.abs(r.top - rows[0].top) < 4).map(r=>r.bottom)));
    const want = all >= STAGE_MIN ? all : Math.max(STAGE_MIN,first);
    let level = want < STAGE_MINI ? 2 : want < STAGE_SHORT ? 1 : 0;
    set(want);
    // długie powitanie albo dużo znaczników: treść nie mieści się w wyliczonej wysokości, więc bierzemy ciaśniejszy układ
    while (level < 2 && parseFloat(getComputedStyle(stage).height) > want + 1) set(want,++level);
  }
  animPref() { try { const v = localStorage.getItem('aura-domu:anim'); return ['on','idle','off'].includes(v) ? v : null; } catch { return null; } }
  animMode() { const c = this.config?.idle_animations; return this.animPref() || (c === false ? 'off' : c === 0 ? 'on' : 'idle'); }
  idleDelay() { const c = Number(this.config?.idle_animations); return Number.isFinite(c) && c > 0 ? c * 1000 : 120000; }
  setIdle(still) {
    this.idle = still;
    this.root?.toggleAttribute('data-still',still);
    this.shadowRoot?.querySelectorAll('svg').forEach(svg=>{ try { still ? svg.pauseAnimations?.() : svg.unpauseAnimations?.(); } catch {} });
  }
  wake() {
    clearTimeout(this.idleTimer);
    const mode = this.animMode();
    // „Animacje: wyłączone” wyłącza też pochylanie kafelków pod myszką (#15), bo przeszkadza w Ustawieniach
    this.root?.toggleAttribute('data-anim-off',mode === 'off');
    if (mode === 'off' || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setIdle(true); return; }
    if (this.idle !== false) this.setIdle(false);
    if (mode === 'idle') this.idleTimer = setTimeout(()=>this.setIdle(true),this.idleDelay());
  }

  queue() {
    if (!this.isConnected || !this.root || this.frame) return;
    this.frame = requestAnimationFrame(() => { this.frame = null; if (this.isConnected) this.render(); });
  }

  mount() {
    this.shadowRoot.innerHTML = `<style>${AURA_CSS}</style><main class="aura">
      <div class="top-sentinel" aria-hidden="true"></div><header class="top"><button class="brand" data-go="home" aria-label="${T('Dom')}"><span class="brand-mark" aria-hidden="true"></span><span id="brand">Aura domu</span></button>
        <button class="nav-arrow left" data-act="nav-scroll" data-dir="-1" aria-label="${T('Przewiń zakładki w lewo')}">‹</button><nav class="nav" aria-label="${T('Widoki dashboardu')}"><button data-go="home" title="${T('Dom')}"><span class="nav-ico">${icon('home')}</span><span class="nav-txt">${T('Dom')}</span></button><button data-go="rooms" title="${T('Pokoje')}"><span class="nav-ico">${icon('rooms')}</span><span class="nav-txt">${T('Pokoje')}</span></button><button data-go="climate" title="${T('Klimat')}"><span class="nav-ico">${icon('thermo')}</span><span class="nav-txt">${T('Klimat')}</span></button><button data-go="heating" hidden title="${T('Ogrzewanie')}"><span class="nav-ico">${icon('fire')}</span><span class="nav-txt">${T('Ogrzewanie')}</span></button><button data-go="covers" hidden title="${T('Rolety')}"><span class="nav-ico">${icon('blinds')}</span><span class="nav-txt">${T('Rolety')}</span></button><button data-go="media" hidden title="${T('Multimedia')}"><span class="nav-ico">${icon('film')}</span><span class="nav-txt">${T('Multimedia')}</span></button><button data-go="weather" hidden title="${T('Pogoda')}"><span class="nav-ico">${icon('weather')}</span><span class="nav-txt">${T('Pogoda')}</span></button><button data-go="calendar" hidden title="${T('Kalendarz')}"><span class="nav-ico">${icon('calendar')}</span><span class="nav-txt">${T('Kalendarz')}</span></button><button data-go="energy" title="${T('Energia')}"><span class="nav-ico">${icon('bolt')}</span><span class="nav-txt">${T('Energia')}</span></button><button data-go="security" title="${T('Ochrona')}"><span class="nav-ico">${icon('shield')}</span><span class="nav-txt">${T('Ochrona')}</span></button><button data-go="persons" hidden title="${T('Osoby')}"><span class="nav-ico">${icon('person')}</span><span class="nav-txt">${T('Osoby')}</span></button><button data-go="bins" hidden title="${T('Kosze')}"><span class="nav-ico">${icon('bin')}</span><span class="nav-txt">${T('Kosze')}</span></button><button data-go="f1" hidden title="F1"><span class="nav-ico">${icon('flag')}</span><span class="nav-txt">F1</span></button><button data-go="football" hidden title="${T('Piłka nożna')}"><span class="nav-ico">${icon('ball')}</span><span class="nav-txt">${T('Piłka')}</span></button><button data-go="settings" title="${T('Ustawienia')}"><span class="nav-ico">${icon('settings')}</span><span class="nav-txt">${T('Ustawienia')}</span></button><button class="nav-more" data-act="nav-more" title="${T('Więcej')}"><span class="nav-ico">${icon('more')}</span><span class="nav-txt">${T('Więcej')}</span></button></nav><button class="nav-arrow right" data-act="nav-scroll" data-dir="1" aria-label="${T('Przewiń zakładki w prawo')}">›</button>
        <div class="top-right"><span class="connection" id="connection"></span><button class="mini settings-shortcut" data-go="settings" aria-label="${escapeHTML(T('Ustawienia'))}" title="${escapeHTML(T('Ustawienia'))}">${icon('settings')}</button><button class="theme" data-act="theme"></button></div>
      </header>
      <section id="home"><div class="stage" aria-label="${T('Status domu')}"><div class="stage-copy"><span class="date"></span><time class="clock" aria-label="${T('Aktualny czas')}"></time><h1 class="headline">${T('Dom')}</h1><p id="summary" aria-live="polite"></p></div>
        <div class="orb-zone"><div class="orbit-halo" aria-hidden="true"></div><svg class="orbit" viewBox="0 0 360 360" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".65">
          <circle cx="180" cy="180" r="97" opacity=".43"/><circle cx="180" cy="180" r="119" opacity=".86"/><circle cx="180" cy="180" r="139" class="track"/><circle cx="180" cy="180" r="153" opacity=".37"/>
          <ellipse cx="180" cy="180" rx="158" ry="75" transform="rotate(-32 180 180)" opacity=".66"/><ellipse cx="180" cy="180" rx="157" ry="86" transform="rotate(33 180 180)" opacity=".32"/>
          <g class="ring-calibration"><circle cx="180" cy="180" r="165" stroke-dasharray="1 10" opacity=".78"/><path d="M180 13v16m0 302v17M13 180h16m302 0h17M62 62l13 13m210 210 13 13M298 62l-13 13M75 285l-13 13" opacity=".55"/></g>
          <path class="trace" pathLength="1" d="M180 61a119 119 0 1 1-119 119"/><circle cx="180" cy="61" r="3.5" class="point"/><circle cx="180" cy="319" r="2.1" class="point secondary"/><g id="room-signals"></g>
        </svg><div class="orb-contact" aria-hidden="true"></div><div class="scene" aria-hidden="true">${signalScenes}</div><button class="orb" data-act="orb" aria-label="${T('Pokaż zdarzenie lub stan domu')}" aria-pressed="false"></button><span class="orb-caption"></span></div>
        <div class="stage-foot"><span id="stage-weather" class="weather"></span><button data-act="power" class="quiet" hidden>${T('Pobór prądu')}</button><button data-act="close-event" class="quiet" hidden>${T('Zamknij podgląd')}</button></div><button class="close-x" data-act="close-event" aria-label="${T('Zamknij podgląd zdarzenia')}">×</button><span class="signal-progress" aria-hidden="true" hidden></span></div>
        <div class="presets" id="presets" role="group" aria-label="${T('Sceny')}" hidden></div>
        <section class="section" aria-labelledby="now-heading"><div class="section-head"><h2 id="now-heading">${T('Teraz')}</h2></div><div class="overview"></div></section>
        <section class="section"><div class="section-head"><h2>${T('Pokoje')}</h2><button class="quiet" data-go="rooms">${T('Wszystkie pokoje')}</button></div><div class="rooms" id="home-rooms"></div></section>
        <section class="section" id="activity" hidden><div class="section-head"><h2>${T('Ostatnie zdarzenia')}</h2></div><div class="activity"></div></section>
      </section>
      <section id="rooms" class="inner" hidden data-hero-size="${this.pageHeroSize('rooms')}">${this.pageHeroHeading('rooms','Pokoje')}${pageScene('rooms')}<div id="rooms-head"></div><div id="all-rooms"></div></section>
      <section id="room" class="inner" hidden><div class="room-banner"></div><div id="room-body"></div><nav class="room-strip" aria-label="${T('Przełącz pokój')}"></nav></section>
      <section id="climate" class="inner" hidden data-hero-size="${this.pageHeroSize('climate')}">${this.pageHeroHeading('climate','Klimat')}${pageScene('climate')}<div id="climate-body"></div></section>
      <section id="covers" class="inner" hidden data-hero-size="${this.pageHeroSize('covers')}">${this.pageHeroHeading('covers','Rolety')}${pageScene('covers')}<div id="covers-body"></div></section>
      <section id="heating" class="inner" hidden data-hero-size="${this.pageHeroSize('heating')}">${this.pageHeroHeading('heating','Ogrzewanie')}${pageScene('heating')}<div id="heating-body"></div></section>
      <section id="media" class="inner" hidden data-hero-size="${this.pageHeroSize('media')}">${this.pageHeroHeading('media','Multimedia')}${pageScene('media')}<div id="media-body"></div></section>
      <section id="weather" class="inner" hidden data-hero-size="${this.pageHeroSize('weather')}">${this.pageHeroHeading('weather','Pogoda')}<p class="intro" id="weather-intro"></p><div id="weather-body"></div></section>
      <section id="calendar" class="inner" hidden data-hero-size="${this.pageHeroSize('calendar')}">${this.pageHeroHeading('calendar','Kalendarz')}${pageScene('calendar')}<div id="calendar-body"></div></section>
      <section id="energy" class="inner" hidden data-hero-size="${this.pageHeroSize('energy')}">${this.pageHeroHeading('energy','Energia')}<div class="weather-hero illustrated-hero energy-hero sizeable-hero" data-scene="energy"><div class="wx-copy" id="energy-hero-copy"></div>${illustrateTab('energy')}</div><div id="energy-flow" class="flow-wrap" hidden></div><div id="energy-body"></div><div id="energy-cost-settings"></div><div id="energy-cost-results" aria-live="polite"></div></section>
      <section id="security" class="inner" hidden><h1 class="page-title">${T('Ochrona')}</h1><div id="security-body"></div><div id="security-cams"></div><div id="security-rest"></div></section>
      <section id="persons" class="inner" hidden data-hero-size="${this.pageHeroSize('persons')}">${this.pageHeroHeading('persons','Osoby')}${pageScene('persons')}<div id="persons-body"></div></section>
      <section id="bins" class="inner" hidden data-hero-size="${this.pageHeroSize('bins')}">${this.pageHeroHeading('bins','Kosze')}${pageScene('bins')}<div id="bins-body"></div></section>
      <section id="f1" class="inner" hidden data-hero-size="${this.pageHeroSize('f1')}">${this.pageHeroHeading('f1','Formuła 1')}<div class="heat-top" id="f1-pills"></div><div id="f1-body"></div></section>
      <section id="football" class="inner" hidden data-hero-size="${this.pageHeroSize('football')}">${this.pageHeroHeading('football','Piłka nożna')}<div class="heat-top" id="football-pills"></div><div id="football-body"></div></section>
      <section id="settings" class="inner" hidden data-hero-size="${this.pageHeroSize('settings')}">${this.pageHeroHeading('settings','Ustawienia')}${pageScene('settings')}<div id="settings-body"></div></section>
      <div class="nav-scrim" hidden></div><div class="toast" role="status" hidden></div><dialog class="aura-dialog" aria-label="Aura"></dialog><dialog class="pick-dialog" aria-labelledby="pick-title"></dialog><dialog class="ring-dialog"></dialog><dialog class="demo-dialog"><h2></h2><p></p><form method="dialog"><button class="quiet">${T('Zamknij')}</button></form></dialog>
    </main>`;
    this.root = this.shadowRoot.querySelector('main');
    this.root.addEventListener('click', ev => this.click(ev));
    // Enter w polu kreatora drużyn: jak „Dalej”, bez wysyłania formularza (to przeładowałoby stronę)
    this.root.addEventListener('submit', ev => { if (ev.target.closest?.('.todo-form')) { ev.preventDefault(); const inp = this.$('.todo-new'), v = String(inp?.value || '').trim().slice(0,200); if (v) { inp.value = ''; void this.todoDo('add_item',{item:v}); } return; } if (ev.target.closest?.('.tab-name-form')) { ev.preventDefault(); this.$('[data-act=ed-tabname]')?.click(); return; } if (!ev.target.closest?.('.tt-form')) return; ev.preventDefault(); this.$('[data-act=tt-next]')?.click(); });
    // górny pasek na komputerze: kółko myszy przewija zakładki w poziomie, strzałki pokazują się, gdy coś jest schowane
    // nasłuch na całej karcie (pasek bywa budowany od nowa po zmianie zakładek)
    this.root.addEventListener('wheel', ev => {
      const navEl = ev.target.closest?.('.nav');
      if (!navEl || getComputedStyle(navEl).flexDirection === 'column' || navEl.scrollWidth <= navEl.clientWidth || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
      ev.preventDefault();
      navEl.scrollLeft += ev.deltaY;
    },{passive:false});
    this.root.addEventListener('scroll', ev => { if (ev.target?.classList?.contains('nav')) this.navEdges(); }, {capture:true,passive:true});
    this.root.addEventListener('focusout', ev => {
      if (!this.navOpen) return;
      const nav = this.$('.nav');
      if (nav?.contains(ev.target) && !nav.contains(ev.relatedTarget)) { this.navOpen = false; this.queue(); }
    });
    this.root.addEventListener('keydown', ev => { if (ev.key === 'Escape' && this.navOpen) { this.navOpen = false; this.queue(); requestAnimationFrame(()=>this.$('.nav-more')?.focus({preventScroll:true})); } });
    this.root.addEventListener('input', ev => { if (ev.target.matches('.dev-search')) { this.devQuery = ev.target.value; this.renderDevList(); } });
    this.$('.aura-dialog').addEventListener('close', () => { if (this.editing?.type === 'teamtracker') this.ttAbort(); this.editing = null; delete this.signatures['.aura-dialog']; this.closePicker(); });
    this.picking = null;
    const pick = this.$('.pick-dialog');
    // po zamknięciu fokus wraca na przycisk, który otworzył okienko (nie każda przeglądarka robi to po dotknięciu)
    pick.addEventListener('close', () => { this.picking = null; this.$(pick.dataset.back)?.focus({preventScroll:true}); });
    // stuknięcie obok okienka zamyka je (samo okienko też jest celem stuknięcia w tło, więc sprawdzamy miejsce)
    pick.addEventListener('click', ev => {
      if (ev.target !== pick) return;
      const r = pick.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) this.closePicker();
    });
    pick.addEventListener('keydown', ev => this.pickerKey(ev));
    this.ring = null; this.ringSig = null;
    const ring = this.$('.ring-dialog');
    ring.addEventListener('close', () => {
      if (ring.open) return;
      const from = this.ring && this.ringAnchor();
      this.ring = null; this.ringSig = null; ring.innerHTML = '';
      from?.focus({preventScroll:true});
    });
    ring.addEventListener('click', ev => { if (ev.target === ring && this.ring?.ready) this.closeRing(); });
    // nowe dotknięcie menu oznacza, że poprzednie już się skończyło
    ring.addEventListener('pointerdown', ev => { if (this.ring && ev.isPrimary) this.ring.ready = true; });
    ring.addEventListener('keydown', ev => this.ringKey(ev));
    this.root.addEventListener('pointerdown', ev => this.ringDown(ev));
    this.root.addEventListener('contextmenu', ev => {
      const btn = ev.target.closest?.('[data-ring]');
      if (!btn && !ev.target.closest?.('.ring-dialog')) return;
      ev.preventDefault();
      // prawy przycisk myszy; przy dotyku menu otwiera samo przytrzymanie
      if (btn && !this.press && (!ev.pointerType || ev.pointerType === 'mouse')) this.openRing(btn.dataset.ring,btn.dataset.id,btn.dataset.act === 'room');
    });
    this.root.addEventListener('submit', ev => {
      if (!ev.target.matches('.energy-cost-form')) return;
      ev.preventDefault();
      this.saveEnergyCostConfig(new FormData(ev.target));
    });
    this.root.addEventListener('change', ev => {
      if (ev.target.matches('.ed-name')) { const v = ev.target.value.trim(); this.editEntity(ev.target.dataset.id,o=>{ if (v) o.name = v; else delete o.name; }); return; }
      if (this.editMode && this.ui.page === 'room') return;
      if (ev.target.matches('.dim')) void this.dim(ev.target.dataset.id,Number(ev.target.value));
      if (ev.target.matches('.cover-pos')) this.coverPos(ev.target.dataset.id,Number(ev.target.value));
    });
    this.root.addEventListener('pointerdown',ev => { if (ev.target.matches?.('.dim, .cover-pos')) this.dragging = true; });
    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});
    this.root.addEventListener('pointerout',ev => {
      if (this.litTile && (!ev.relatedTarget || !this.litTile.contains(ev.relatedTarget))) this.resetTileLight();
    });
    this.observeTop();
  }
  // „przyklejone” górne menu: znacznik nad nagłówkiem znika z widoku = menu jest przyklejone (działa bez względu na to,
  // który element HA przewija stronę, bo IntersectionObserver patrzy na widoczny obszar)
  // rzeczywista wysokość paska HA nad kartą: --header-height mówi, ile pasek MA, ale kiosk-mode go ukrywa, nie zmieniając
  // zmiennej. Sprawdzamy, co faktycznie jest w połowie tej wysokości: pasek HA czy już nasza karta (albo tło widoku).
  headerOffset() {
    // 1) pasek pulpitu HA (hui-root → .header): widoczny = jego dolna krawędź, ukryty (kiosk-mode: display:none) = 0
    let host = this;
    for (let i = 0; i < 12 && host && host.tagName !== 'HUI-ROOT'; i++) host = host.parentElement || host.getRootNode?.().host;
    const bar = host?.tagName === 'HUI-ROOT' ? host.shadowRoot?.querySelector('.header') : null;
    if (bar) { const r = bar.getBoundingClientRect(); return getComputedStyle(bar).display === 'none' || r.height < 1 ? 0 : Math.max(0,Math.round(r.bottom)); }
    // 2) poza zwykłym pulpitem: co faktycznie leży w połowie wysokości z --header-height
    const head = Math.round(parseFloat(getComputedStyle(this).getPropertyValue('--header-height')) || 0);
    if (!head) return 0;
    let el = document.elementFromPoint(Math.round(innerWidth / 2),Math.round(head / 2));
    for (let i = 0; el?.shadowRoot && i < 30; i++) { const inner = el.shadowRoot.elementFromPoint(Math.round(innerWidth / 2),Math.round(head / 2)); if (!inner || inner === el) break; el = inner; }
    // pasek HA to element poza naszą kartą i poza obszarem widoku (hui-view); jeśli trafiamy w kartę albo w widok — paska nie ma
    const inCard = el === this || this.shadowRoot.contains(el);
    const tag = String(el?.tagName || '').toLowerCase();
    const isView = /^(hui-(masonry|sections|panel|sidebar)-view|hui-view|hui-view-container|hui-card|aura-domu)$/.test(tag);
    return inCard || isView ? 0 : head;
  }
  observeTop() {
    this.topObserver?.disconnect();
    const mark = this.$('.top-sentinel');
    if (!mark || typeof IntersectionObserver !== 'function') return;
    const head = this.headerOffset();
    this.root.style.setProperty('--aura-top',`${head / (this.zoomNow || 1)}px`);
    // kiosk-mode i podobne dodatki chowają pasek HA chwilę po wczytaniu — mierzymy jeszcze raz po 1,5 i 5 s
    if (!this.topRecheck) { this.topRecheck = [1500,5000].map(ms=>setTimeout(()=>{ if (this.isConnected) { this.observeTop(); this.fitHome(true); } },ms)); }
    this.topObserver = new IntersectionObserver(([e])=>{ this.root?.toggleAttribute('data-stuck',!e.isIntersecting && e.boundingClientRect.top < head + 1); },{rootMargin:`-${head}px 0px 0px 0px`,threshold:0});
    this.topObserver.observe(mark);
  }

  $(selector) { return this.shadowRoot.querySelector(selector); }

  lightTile(event) {
    if (event.pointerType !== 'mouse' || this.animMode() === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tile = event.target.closest('.tile');
    if (!tile) return;
    if (this.litTile !== tile) { this.resetTileLight(); this.litTile = tile; this.litBounds = tile.getBoundingClientRect(); }
    const {left,top,width,height} = this.litBounds;
    if (!width || !height) return;
    const clamp = v => Math.max(0,Math.min(1,v));
    const x = clamp((event.clientX-left)/width), y = clamp((event.clientY-top)/height);
    tile.style.setProperty('--light-x',`${Math.round(x*100)}%`);
    tile.style.setProperty('--light-y',`${Math.round(y*100)}%`);
    tile.style.setProperty('--tilt-x',`${(2-y*4).toFixed(1)}deg`);
    tile.style.setProperty('--tilt-y',`${(x*4-2).toFixed(1)}deg`);
  }

  resetTileLight() {
    if (!this.litTile) return;
    for (const name of ['--light-x','--light-y','--tilt-x','--tilt-y']) this.litTile.style.removeProperty(name);
    this.litTile = null;
    this.litBounds = null;
  }

  setHTML(selector, value) {
    if (this.signatures[selector] === value) return;
    const container = this.$(selector);
    const focus = this.shadowRoot.activeElement;
    // nie przerywaj przeciągania suwaka jasności
    if (focus?.matches?.('.dim, .cover-pos') && container.contains(focus) && this.dragging) return;
    const inside = focus && container.contains(focus), key = inside && focus.dataset.id;
    const act = inside && !key && focus.dataset.act, val = act && focus.dataset.val;
    if (this.litTile && container.contains(this.litTile)) this.resetTileLight();
    this.signatures[selector] = value;
    container.innerHTML = value;
    if (key) [...container.querySelectorAll('[data-id]')].find(el => el.dataset.id === key && el.dataset.act === focus.dataset.act && el.dataset.step === focus.dataset.step && el.dataset.ring === focus.dataset.ring)?.focus({preventScroll:true});
    else if (act) [...container.querySelectorAll('[data-act]')].find(el => el.dataset.act === act && el.dataset.val === val && el.dataset.mode === focus.dataset.mode && el.dataset.tab === focus.dataset.tab)?.focus({preventScroll:true});
  }

  tick() {
    const now = new Date();
    const timeZone = this._hass?.config?.time_zone;
    this.$('.clock').textContent = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12() ?? false,timeZone}).format(now);
    if (!this.ui.event) this.$('.date').textContent = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone}).format(now);
  }

  hour() { return Number(new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:this._hass?.config?.time_zone}).format(new Date())); }

  greeting() {
    // własne powitanie z czujnika HA (#28), np. szablon „Dzień dobry, Ewa i Jan” dla tabletu na koncie technicznym
    const own = this.row(this.uiPrefs().greeting_entity || this.config?.greeting_entity);
    if (own && available(own) && String(own.state).trim()) return String(this.displayText(String(own.state).trim())).slice(0,120);
    const h = this.hour();
    const word = T(h < 5 || h >= 23 ? 'Spokojnej nocy' : h < 12 ? 'Dzień dobry' : h < 18 ? 'Miłego popołudnia' : 'Dobry wieczór');
    const name = String(this.config?.name ?? this._hass?.user?.name ?? '').trim();
    return name ? `${word}, ${name}` : word;
  }

  /* ---------- model: pokoje z konfiguracji (jak Home Pulse) albo z obszarów HA ---------- */
  getModel() {
    if (this.model) return this.model;
    const hass = this._hass || {};
    const registry = hass.entities || {};
    const devices = hass.devices || {};
    const areas = new Map(Object.values(hass.areas || {}).filter(a=>a.area_id).map(a=>[a.area_id,{id:a.area_id,name:a.name || a.area_id,floor:a.floor_id || null,tempRef:a.temperature_entity_id || null,humRef:a.humidity_entity_id || null,rows:[]}]));
    const unassigned = {id:'__unassigned',name:T('Bez pokoju'),rows:[]};
    const byId = new Map();
    const vehicles = this.vehicleDevices(registry,devices);
    this.vehicleDevs = vehicles;
    const E = this.prefs().entities;
    this.camGroups = new Map();
    // żarówki należące do grupy świateł: ukryte, gdy włączono to w Ustawieniach (grupa zostaje)
    const groupHide = this.roomPrefs('@options').group_members === true ? new Set(Object.values(hass.states || {})
      .filter(st=>st.entity_id?.startsWith('light.') && Array.isArray(st.attributes?.entity_id) && !(isObj(E[st.entity_id]) && E[st.entity_id].hidden))
      .flatMap(st=>st.attributes.entity_id).filter(id=>typeof id === 'string' && id.startsWith('light.') && !(isObj(E[id]) && E[id].hidden === false))) : new Set();
    this.groupHidden = groupHide;
    const rows = Object.values(hass.states || {}).map(entity => {
      const id = entity.entity_id;
      const domain = id.split('.')[0];
      const entry = registry[id];
      const own = isObj(E[id]) ? E[id] : null;
      const room = (own?.room != null && areas.get(String(own.room))) || areas.get(entry?.area_id || devices[entry?.device_id]?.area_id) || unassigned;
      const attrs = entity.attributes || {};
      // sama nazwa typu („Energy”, „Ruch”) nie mówi, które to urządzenie: wtedy pełna nazwa z HA (z nazwą urządzenia)
      const ownName = entry?.name?.trim() || entry?.original_name?.trim();
      const entityName = ownName && !GENERIC_NAME.test(fold(ownName)) ? ownName : undefined;
      const name = attrs.friendly_name || entityName || id;
      const row = {id,domain,state:entity.state,attrs,room:room.id,roomName:room.name,name,entityName,search:fold(`${entityName || ''} ${name} ${id} ${room.name} ${labels[domain] || domain}`)};
      if (own?.vehicle === true || own?.vehicle !== false && entry?.device_id && vehicles.has(entry.device_id)) row.vehicle = true;
      if (own?.hidden || groupHide.has(id)) row.hidden = true;
      if (typeof own?.name === 'string' && own.name) row.alias = own.name;
      if (typeof own?.kind === 'string') row.kind = own.kind;
      room.rows.push(row);
      byId.set(id,row);
      return row;
    }).sort((a,b)=>collator.compare(a.name,b.name));

    const hosts = new Set(rows.filter(r=>HOST_DOMAINS.has(r.domain)).map(r=>registry[r.id]?.device_id).filter(Boolean));
    for (const r of rows) if (r.domain === 'switch' && hosts.has(registry[r.id]?.device_id)) r.hosted = true;
    const cycles = new Set(rows.filter(r=>['sensor','select','button'].includes(r.domain) && APPLIANCE_DATA.test(r.id.split('.')[1])).map(r=>registry[r.id]?.device_id).filter(Boolean));
    for (const r of rows) if (r.domain === 'binary_sensor' && ['door','window','opening'].includes(r.attrs.device_class)) {
      const e = registry[r.id], d = devices[e?.device_id], label = fold(`${r.name} ${d?.name_by_user || ''} ${d?.name || ''}`);
      if (APPLIANCE_PLATFORMS.test(e?.platform || '') || cycles.has(e?.device_id) && APPLIANCE_NAME.test(label) && !APPLIANCE_PLACE.test(label)) r.appliance = true;
    }
    // własny czujnik na zewnątrz (stacja pogodowa, pompa ciepła) zamiast temperatury z prognozy
    const outdoor = byId.get(this.uiPrefs().outdoor_temp);
    if (outdoor && available(outdoor) && Number.isFinite(Number(outdoor.state))) for (const r of rows) if (r.domain === 'weather') r.attrs = {...r.attrs,temperature:Number(outdoor.state),temperature_unit:outdoor.attrs.unit_of_measurement || r.attrs.temperature_unit};
    // bez własnej konfiguracji karta sama dobiera pokoje, ochronę i ogrzewanie z obszarów HA
    this.auto = this.buildAuto(areas,registry,byId);
    const own = Array.isArray(this.config?.rooms);
    // puste obszary HA wchodzą jako pokoje dopiero wtedy, gdy ktoś przeniósł do nich urządzenie
    const target = new Set(Object.values(this.prefs().entities).filter(o=>isObj(o) && o.room != null && !o.hidden).map(o=>String(o.room)));
    const roomsCfg = own ? this.withAutoSockets(this.config.rooms,areas) : [...this.auto.rooms,...this.auto.spare.filter(r=>target.has(String(r.id)))];
    const allRooms = roomsCfg.length ? this.sortRooms(this.applyRoomPrefs(roomsCfg.filter(r=>r && r.id && !r.link && !r.hidden),byId)) : null;
    this.allRooms = allRooms || [];
    const configured = allRooms ? allRooms.filter(r=>!this.roomOff(r)) : null;
    let rooms;
    if (configured) {
      this.lightIds = new Set();
      rooms = configured.map(cfg => {
        const room = {id:String(cfg.id),name:cfg.name || cfg.id,cfg,rows:[]};
        const ids = new Set();
        const add = id => { if (typeof id === 'string' && /^[a-z_]+\.[^#\s]+$/.test(id)) ids.add(id); };
        room.lightIds = new Set(listOf(cfg.lights).filter(i=>i.type !== 'fan').map(i=>i.entity));
        for (const item of listOf(cfg.lights)) add(item.entity);
        for (const id of room.lightIds) this.lightIds.add(id);
        for (const key of ['sockets','climate','media','sensors','cameras','covers']) for (const item of listOf(cfg[key])) add(item.entity);
        for (const device of cfg.devices || []) for (const [key,value] of Object.entries(device)) {
          if (key === 'switches') listOf(value).forEach(item=>add(item.entity));
          else if (key === 'problems') listOf(value).forEach(item=>add(item.entity));
          else if (!deviceSkip.has(key)) add(value);
        }
        for (const id of ids) {
          const row = byId.get(id);
          if (!row) continue;
          room.rows.push(row);
          if (room.lightIds.has(id) || row.room === '__unassigned') { row.room = room.id; row.roomName = room.name; }
        }
        return room;
      });
    } else {
      this.lightIds = null;
      rooms = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
      if (unassigned.rows.length) rooms.push(unassigned);
    }
    this.model = {rows,rooms,byId,configured:Boolean(configured),roomsCfg:configured || [],autoRooms:!own,cache:new Map()};
    return this.model;
  }

  // urządzenia HA, które są samochodami: licznik przebiegu, albo lokalizacja (device_tracker) razem z integracją
  // samochodową, producentem aut lub zasięgiem. Sam producent nie wystarczy (Tesla Powerwall to nie auto).
  vehicleDevices(registry,devices) {
    const flags = new Map();
    for (const e of Object.values(registry)) {
      if (!e?.device_id || !e.entity_id) continue;
      const f = flags.get(e.device_id) || {};
      const [domain,oid] = e.entity_id.split('.');
      const key = fold(`${oid} ${e.translation_key || ''}`);
      if (domain === 'device_tracker') f.tracker = true;
      if (VEHICLE_PLATFORMS.test(e.platform || '')) f.platform = true;
      if (domain === 'sensor' && /odometer|mileage|przebieg|kilometerstand/.test(key)) f.odometer = true;
      if (domain === 'sensor' && /(^|_)(est_|estimated_|battery_|electric_)?range(_|$)|zasieg/.test(key)) f.range = true;
      flags.set(e.device_id,f);
    }
    const out = new Set();
    for (const [id,f] of flags) {
      const maker = CAR_MAKERS.test(fold(devices[id]?.manufacturer || ''));
      if (f.odometer || f.tracker && (f.platform || maker || f.range)) out.add(id);
    }
    return out;
  }

  // kamery jednego urządzenia, które różnią się tylko słowem strumienia (UniFi „High / Medium / Low resolution channel”,
  // Reolink „Clear / Fluent”, „main / sub”, „(insecure)”, „Snapshots”), to jedna kamera: zostaje najlepszy strumień.
  // Inne kamery tego samego urządzenia (np. kamera paczkowa dzwonka, drugi obiektyw) zostają osobno.
  // `camera_streams: all` wyłącza łączenie. Zwraca [{row, name}] — nazwa bez słów strumienia, gdy coś połączono.
  pickCameras(rows) {
    if (this.config?.camera_streams === 'all') return rows.map(row=>({row,name:row.name}));
    const reg = this._hass?.entities || {};
    const SEP = '[\\s_.()\\-]';
    const STREAM = new RegExp(`(^|${SEP})(high|medium|low|main|mainstream|sub|substream|ext|clear|fluent|balanced|hd|sd|insecure|snapshots?|resolution|channel|stream)(?=$|${SEP})`,'g');
    const has = (n,words) => new RegExp(`(^|${SEP})(${words})($|${SEP})`).test(n);
    const rank = n => (has(n,'insecure') ? .5 : 0) + (has(n,'snapshots?') ? 4 : 0)
      + (has(n,'high|main|mainstream|clear|hd') ? 0 : has(n,'medium|balanced|ext') ? 2 : has(n,'low|sub|substream|fluent|sd') ? 3 : 1);
    const groups = new Map();
    for (const row of rows) {
      const n = fold(row.name), dev = reg[row.id]?.device_id;
      const base = n.replace(STREAM,' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim();
      const key = dev && base ? `${dev}|${base}` : row.id;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(row);
    }
    const pref = this.prefs().cameras;
    return [...groups.entries()].map(([key,list])=>{
      const best = list.find(r=>r.id === pref[key]) || [...list].sort((a,b)=>rank(fold(a.name)) - rank(fold(b.name)) || (a.id < b.id ? -1 : 1))[0];
      if (list.length === 1) return {row:best,name:best.name,key,options:[best.id]};
      const clean = String(best.name).replace(new RegExp(STREAM.source,'gi'),' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim();
      (this.camGroups ||= new Map()).set(best.id,{key,options:list.map(r=>r.id)});
      return {row:best,name:clean || best.name,key,options:list.map(r=>r.id)};
    });
  }

  /* ---------- Entity Manager: ustawienia jednej encji i czujników pokoju (tylko w Aura domu, nie w HA) ---------- */
  editEntity(id,change) {
    if (!id) return;
    this.setPrefs(p=>{
      const o = isObj(p.entities[id]) ? {...p.entities[id]} : {};
      change(o);
      if (Object.keys(o).length) p.entities[id] = o; else delete p.entities[id];
    });
  }
  /* ---------- okienko wyboru z listy (język, pokój) zamiast listy przeglądarki ---------- */
  pickButton(kind,cls,id = '') {
    const p = this.pickOptions(kind,id);
    if (!p) return '';
    const now = p.options.find(([v])=>v === p.value) || p.options[0];
    return `<button class="pick ${cls}" data-act="pick" data-pick="${kind}"${id ? ` data-id="${escapeHTML(id)}"` : ''} aria-haspopup="dialog" aria-label="${escapeHTML(`${p.title}: ${now[1]}`)}"><span>${escapeHTML(now[1])}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`;
  }
  // {title, value, options:[[wartość, nazwa]]}; nazwy kodujemy dopiero przy wyświetlaniu
  pickOptions(kind,id) {
    // program AGD: lista z encji select (np. Home Connect), nazwy przetłumaczone przez Home Assistant
    if (kind === 'program') {
      const sel = this.row(id), list = sel && available(sel) && Array.isArray(sel.attrs.options) ? sel.attrs.options.map(String) : [];
      if (!list.length) return null;
      return {title:T('Program'),value:list.includes(sel.state) ? sel.state : '',options:[...(list.includes(sel.state) ? [] : [['',T('Wybierz program')]]),...list.map(o=>[o,this.programLabel(sel,o)])]};
    }
    if (kind === 'lang') return {title:T('Język'),value:this.langPref(),options:[['auto',T('Jak w Home Assistant')],...langCodes().map(k=>[k,langName(k)])]};
    if (kind === 'media') {
      const row = this.row(id);
      if (row?.domain !== 'media_player') return null;
      const m = this.mediaInfo(row), own = this.prefs().entities[id];
      return {title:T('Rodzaj urządzenia'),value:isObj(own) && own.hidden === true ? 'hide' : m.manual ? m.type : '',
        options:[['',`${T('Automatycznie')} (${T(MEDIA_LABEL[m.auto])})`],...MEDIA_KINDS.map(k=>[k,T(MEDIA_LABEL[k])]),['hide',T('Schowaj w Aura domu')]]};
    }
    if (kind === 'devicon') {
      const own = this.prefs().entities[id]?.icon;
      return {title:T('Ikona'),value:typeof own === 'string' ? own : '',options:[['',T('Automatycznie')],...DEVICE_ICONS.map(([g,l])=>[g,T(l)])]};
    }
    if (kind === 'sockpow') {
      const list = this.socketPowerOptions(id), own = this.prefs().entities[id]?.power;
      return {title:T('Czujnik mocy'),value:typeof own === 'string' && list.some(r=>r.id === own) ? own : '',options:[['',T('Automatycznie')],...list.map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? fmtW(this.watts(r.id)) : T('Brak odczytu')}`])]};
    }
    if (kind === 'ui') {
      const U = this.uiPrefs(), rows = this.getModel().rows.filter(r=>!r.hidden), byName = (a,b)=>collator.compare(this.labelFor(a),this.labelFor(b));
      const save = list => this.setPrefs(q=>{ if (list.length) q.ui[id] = list; else delete q.ui[id]; });
      const multi = (title,options,max = 30) => ({title:T(title),multi:true,selected:strList(U[id]).filter(v=>options.some(([o])=>o === v)),options,max,save});
      const ents = test => rows.filter(test).sort(byName).slice(0,300);
      const entLabelOf = e => { const r = this.row(e); return r ? this.labelFor(r) : e; };
      if (id.startsWith('icon:')) {
        const ent = id.slice(5);
        return {title:`${T('Ikona')}: ${entLabelOf(ent)}`,value:U.quick_icons?.[ent] || '',options:[['',T('Automatycznie')],...QUICK_ICONS.map(([g,l])=>[g,T(l)])]};
      }
      if (id === 'people') return multi('Domownicy',ents(r=>r.domain === 'person').map(r=>[r.id,this.labelFor(r)]));
      if (id === 'calendars') return multi('Kalendarze',ents(r=>r.domain === 'calendar').map(r=>[r.id,this.labelFor(r)]));
      if (id === 'todo_lists') return multi('Listy zakupów',ents(r=>r.domain === 'todo').map(r=>[r.id,this.labelFor(r)]),10);
      if (id === 'quick') return multi('Szybkie akcje',ents(r=>QUICK_DOMAINS.includes(r.domain) && !this.readOnly(r.id)).map(r=>[r.id,`${this.labelFor(r)} · ${this.displayText(r.roomName)}`]),12);
      if (id === 'home_rooms') return multi('Pokoje na Domu',(this.allRooms || []).map(r=>[String(r.id),String(this.displayText(r.name || r.id))]),60);
      if (id === 'bins_calendar') return {title:T('Kalendarz koszy'),value:U.bins_calendar || '',options:[['',T('Automatycznie')],...ents(r=>r.domain === 'calendar').map(r=>[r.id,this.labelFor(r)])]};
      if (id === 'outdoor_temp') return {title:T('Temperatura na zewnątrz'),value:U.outdoor_temp || '',options:[['',`${T('Automatycznie')} (${T('z prognozy pogody')})`],
        ...ents(r=>r.domain === 'sensor' && r.attrs.device_class === 'temperature').map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? format(r.state,r.attrs.unit_of_measurement || '°') : T('Brak odczytu')} · ${this.displayText(r.roomName)}`])]};
      if (id === 'greeting_entity') return {title:T('Powitanie'),value:U.greeting_entity || '',options:[['',`${T('Automatycznie')} (${T('pora dnia i imię')})`],
        ...ents(r=>['sensor','input_text'].includes(r.domain) && available(r) && !Number.isFinite(Number(r.state)) && String(r.state).length <= 120 && !r.attrs.device_class).map(r=>[r.id,`${this.labelFor(r)} · ${String(r.state).slice(0,40)}`])]};
      if (id === 'energy_tile') return {title:T('Duża liczba na kafelku Energia'),value:U.energy_tile || '',options:[['',T('Automatycznie')],
        ...ents(r=>r.domain === 'sensor' && (r.attrs.device_class === 'power' || /^k?W$/i.test(String(r.attrs.unit_of_measurement || '')))).map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? format(r.state,r.attrs.unit_of_measurement || 'W') : T('Brak odczytu')}`])]};
      return null;
    }
    if (kind === 'cost' && COST_SENSORS[id]) {
      const own = this.prefs().energy[id];
      const opts = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && (r.attrs.device_class === 'monetary' || costCurrency(r.attrs.unit_of_measurement)) && !/\/\s*[kmg]?wh/i.test(String(r.attrs.unit_of_measurement || '')))
        .sort((a,b)=>collator.compare(this.labelFor(a),this.labelFor(b))).slice(0,200).map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? money(r) : T('Brak odczytu')}`]);
      return {title:T(COST_SENSORS[id]),value:typeof own === 'string' && opts.some(([v])=>v === own) ? own : '',options:[['',T(id === 'cost_forecast' ? 'Brak' : 'Liczone przez Aurę')],...opts]};
    }
    if (kind === 'price') {
      const own = this.prefs().energy.price_chart, auto = this.priceSource({auto:true});
      const opts = this.getModel().rows.filter(r=>!r.hidden && this.priceSlots(r).length).sort((a,b)=>collator.compare(a.name,b.name)).slice(0,100).map(r=>[r.id,r.name]);
      return {title:T('Wykres cen prądu'),value:own === 'off' ? 'off' : typeof own === 'string' && opts.some(([v])=>v === own) ? own : '',
        options:[['',`${T('Automatycznie')} (${auto ? auto.name : T('nie znaleziono')})`],...opts,['off',T('Ukryj wykres')]]};
    }
    if (kind === 'energy') {
      const def = ENERGY_KEYS[id];
      if (!def) return null;
      const multi = Boolean(def.multi);
      const selected = strList(this.prefs().energy[id]);
      const taken = new Set(multi ? [] : selected);
      const fit = def.soc ? r=>{
        const name = fold(`${r.id} ${r.name}`);
        return r.attrs.unit_of_measurement === '%' && !r.vehicle &&
          this._hass?.entities?.[r.id]?.platform !== 'mobile_app' &&
          !/\b(?:phone|tablet|iphone|ipad|smartphone|telefon|soh)\b|state[ _-]+of[ _-]+health/.test(name.replaceAll('_',' ')) &&
          (r.attrs.device_class === 'battery' || /soc|batter|bater|akku|charge|naladow/.test(name));
      }
        : def.kwh ? r=>fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT
        : r=>fold(r.attrs.unit_of_measurement || '') in POWER_UNIT;
      const opts = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && !taken.has(r.id) && fit(r))
        .sort((a,b)=>collator.compare(a.name,b.name)).slice(0,300).map(r=>[r.id,`${r.name} · ${available(r) ? def.soc ? `${format(r.state)}%` : def.kwh ? this.meterText(r) : fmtW(this.watts(r.id)) : T('Brak odczytu')}`]);
      if (multi) return {title:T(def.label),multi,selected,options:opts};
      return {title:T(def.label),value:'',options:[['',T(opts.length ? 'Wybierz czujnik' : 'Brak pasujących czujników')],...opts]};
    }
    const row = kind === 'room' ? this.row(id) : null;
    if (!row) return null;
    const own = this.prefs().entities[id], m = this.getModel(), rooms = Array.isArray(this.config?.rooms) ? m.roomsCfg : [...m.roomsCfg,...(this.auto?.spare || []).filter(r=>!m.roomsCfg.some(x=>String(x.id) === String(r.id)))].sort((a,b)=>collator.compare(String(a.name),String(b.name)));
    const auto = this.placeNeeds(row) === 'room' ? T('Wybierz pokój…') : `${T('Automatycznie')} (${this.displayText(this.haAreaName(id))})`;
    const value = isObj(own) && own.room != null && rooms.some(r=>String(r.id) === String(own.room)) ? String(own.room) : '';
    return {title:T('Pokój'),value,options:[['',auto],...rooms.map(r=>[String(r.id),String(this.displayText(r.name || r.id))])]};
  }
  openPicker(kind,id = '') {
    const p = this.pickOptions(kind,id), dlg = this.$('.pick-dialog');
    if (!p || !dlg || dlg.open) return;
    this.picking = {kind,id,selected:p.multi ? new Set(p.selected) : null};
    if (dlg.dataset) dlg.dataset.back = kind === 'lang' ? '.lang-pick' : kind === 'media' ? `.media-kind[data-id="${id.replace(/["\\]/g,'')}"]` : kind === 'energy' ? `[data-act=energy-add][data-key=${id}]` : kind === 'price' ? '.price-pick' : kind === 'cost' ? `[data-pick=cost][data-id=${id}]` : kind === 'ui' ? `[data-pick=ui][data-id="${id}"]` : kind === 'sockpow' ? '.sockpow-pick' : kind === 'devicon' ? '.devicon-pick' : '.ed-room';
    dlg.innerHTML = `<div class="pick-head"><h2 id="pick-title">${escapeHTML(p.title)}</h2><button class="round" data-act="pick-close" aria-label="${escapeHTML(T('Zamknij'))}">×</button></div>
      <div class="pick-list" role="group" aria-labelledby="pick-title">${p.options.map(([v,name])=>`<button class="pick-opt" data-act="pick-set" data-val="${escapeHTML(v)}" aria-pressed="${p.multi ? p.selected.includes(v) : v === p.value}"><span>${escapeHTML(name)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`).join('')}</div>${p.multi ? `<p class="note-line pick-note">${T('Wybierz czujnik zbiorczy albo jego składowe, żeby nie liczyć poboru dwa razy.')}</p>` : ''}`;
    // wiele czujników: zaznaczenie zapisuje się od razu, „Zakończ wybór” u góry tylko zamyka okno
    if (p.multi) dlg.querySelector('.pick-head .round')?.insertAdjacentHTML('beforebegin',`<button class="mini" data-act="pick-close">${escapeHTML(T('Zakończ wybór'))}</button>`);
    dlg.showModal();
    const now = dlg.querySelector('[aria-pressed=true]');
    now?.focus({preventScroll:true});
    now?.scrollIntoView({block:'nearest'});
  }
  closePicker() { const dlg = this.$('.pick-dialog'); if (dlg?.open) dlg.close(); this.picking = null; }
  pickerKey(ev) {
    if (!['ArrowDown','ArrowUp','Home','End'].includes(ev.key)) return;
    const list = [...this.$('.pick-dialog').querySelectorAll('.pick-opt')], i = list.indexOf(this.shadowRoot.activeElement);
    if (!list.length) return;
    ev.preventDefault();
    const next = ev.key === 'Home' ? 0 : ev.key === 'End' ? list.length - 1 : i < 0 ? 0 : (i + (ev.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
    list[next].focus();
  }
  savePowerSelection() {
    const selected = this.picking?.selected;
    if (!selected) return;
    this.closePicker();
    this.setPrefs(p=>{
      if (selected.size) p.energy.home_power = [...selected];
      else delete p.energy.home_power;
    });
  }
  choosePicked(val,button) {
    const pick = this.picking, p = pick && this.pickOptions(pick.kind,pick.id);
    if (pick?.selected && p.options.some(([value])=>value === val)) {
      if (pick.selected.has(val)) pick.selected.delete(val);
      else if (pick.selected.size < (p.max ?? ENERGY_KEYS[pick.id]?.max ?? 10)) pick.selected.add(val);
      else this.toast(T(p.save ? 'Najwyżej {n} pozycji.' : 'Najwyżej {n} czujników.',{n:p.max ?? ENERGY_KEYS[pick.id]?.max ?? 10}));
      button?.setAttribute('aria-pressed',String(pick.selected.has(val)));
      // zapis od razu: zamknięcie okna niczego nie gubi, pozostałe czujniki zostają
      const chosen = [...pick.selected];
      if (p.save) p.save(chosen);
      else this.setPrefs(q=>{ if (chosen.length) q.energy[pick.id] = chosen; else delete q.energy[pick.id]; });
      return;
    }
    this.closePicker();
    // tylko wartość z aktualnej listy (pokój mógł w międzyczasie zniknąć), a ponowny wybór tego samego nic nie zapisuje
    if (!p || val === p.value || !p.options.some(([v])=>v === val)) return;
    if (pick.kind === 'lang') {
      this.setLangPref(val);
      // zmiana języka buduje kartę od nowa: fokus wraca na przycisk języka
      setTimeout(()=>{ if (this.isConnected && this.ui.page === 'settings' && !this.shadowRoot.activeElement) this.$('.lang-pick')?.focus({preventScroll:true}); },120);
    }
    if (pick.kind === 'program' && val) void this.call(pick.id,'select','select_option',{entity_id:pick.id,option:val},'Nie udało się zmienić trybu.');
    if (pick.kind === 'room') this.editEntity(pick.id,o=>{ if (val) o.room = val; else delete o.room; });
    if (pick.kind === 'media') {
      this.editEntity(pick.id,o=>{
        if (val === 'hide') { o.hidden = true; return; }
        if (o.hidden === true) delete o.hidden;
        if (val) o.kind = val; else if (MEDIA_KINDS.includes(o.kind)) delete o.kind;
      });
      if (val === 'hide' && this.mediaPins().includes(pick.id)) this.toggleMediaPin(pick.id);
    }
    if (pick.kind === 'devicon') this.editEntity(pick.id,o=>{ if (val) o.icon = val; else delete o.icon; });
    if (pick.kind === 'sockpow') this.editEntity(pick.id,o=>{ if (val) o.power = val; else delete o.power; });
    if (pick.kind === 'ui' && pick.id.startsWith('icon:')) this.setPrefs(q=>{ const m = {...(isObj(q.ui.quick_icons) ? q.ui.quick_icons : {})}, e = pick.id.slice(5); if (val) m[e] = val; else delete m[e]; if (Object.keys(m).length) q.ui.quick_icons = m; else delete q.ui.quick_icons; });
    else if (pick.kind === 'ui') this.setPrefs(q=>{ if (val) q.ui[pick.id] = val; else delete q.ui[pick.id]; });
    if (pick.kind === 'cost') this.setPrefs(p=>{ if (val) p.energy[pick.id] = val; else delete p.energy[pick.id]; });
    if (pick.kind === 'price') this.setPrefs(p=>{ if (val) p.energy.price_chart = val; else delete p.energy.price_chart; });
    if (pick.kind === 'energy' && val) this.setPrefs(p=>{ p.energy[pick.id] = [...strList(p.energy[pick.id]).filter(x=>x !== val),val].slice(0,ENERGY_KEYS[pick.id].max); });
  }
  /* ---------- multimedia: rodzaj, chowanie, przypinanie na Domu ---------- */
  // {row, type, auto, manual, hidden, autoHide}: rodzaj z modelu i nazwy, potem typ z HA; ręczny wybór (kind) i chowanie z ustawień Aura
  mediaInfo(row) {
    const reg = this._hass?.entities?.[row.id] || {}, dev = this._hass?.devices?.[reg.device_id] || {}, own = this.prefs().entities[row.id];
    const text = fold(`${row.name} ${row.id.split('.')[1]} ${dev.name_by_user || ''} ${dev.name || ''} ${dev.model || ''} ${dev.manufacturer || ''}`);
    const dc = row.attrs.device_class;
    const auto = MEDIA_RULES.find(([,re])=>re.test(text))?.[0] || (dc === 'tv' ? 'tv' : dc === 'speaker' ? 'speaker' : dc === 'receiver' ? 'receiver' : 'other');
    // odtwarzacze, które nie są urządzeniami w domu: aplikacja w telefonie, czujnik integracji, długo niedostępne
    const since = Date.parse(this._hass?.states?.[row.id]?.last_changed || '');
    const autoHide = /alexa mobile|mobile voice|this device|(^| )(app|aplikacja)( |$)/.test(text) ? 'app'
      : /f1 sensor|(^|[^a-z])f1_/.test(`${text} ${reg.platform || ''}`) ? 'system'
      : row.state === 'unavailable' && Number.isFinite(since) && Date.now() - since > 864e5 ? 'offline' : '';
    const manual = isObj(own) && MEDIA_KINDS.includes(own.kind);
    return {row,auto,manual,type:manual ? own.kind : auto,autoHide,hidden:Boolean(row.hidden) || Boolean(autoHide) && !(isObj(own) && own.hidden === false)};
  }
  // wszystkie odtwarzacze; głośnik kamery (UniFi, Reolink) i części auta nie są multimediami
  mediaRows() {
    return this.memo('mediaRows',()=>{
      const reg = this._hass?.entities || {}, cams = new Set(Object.values(reg).filter(e=>e?.entity_id?.startsWith('camera.') && e.device_id).map(e=>e.device_id));
      return this.getModel().rows.filter(r=>r.domain === 'media_player' && !r.vehicle && !cams.has(reg[r.id]?.device_id)).map(r=>this.mediaInfo(r));
    });
  }
  // przyciski na Domu: wybór tego ekranu, domyślnie `media_pins` z konfiguracji; tylko widoczne odtwarzacze, najwyżej 3
  mediaPins() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:mediapins') || 'null'); } catch {}
    const ok = new Set(this.mediaRows().filter(m=>!m.hidden).map(m=>m.row.id));
    const list = Array.isArray(v) ? v : Array.isArray(this.config?.media_pins) ? this.config.media_pins : [];
    return [...new Set(list.filter(id=>typeof id === 'string' && ok.has(id)))].slice(0,MEDIA_PINS);
  }
  toggleMediaPin(id) {
    const list = this.mediaPins(), i = list.indexOf(id);
    if (i >= 0) list.splice(i,1); else if (list.length < MEDIA_PINS && this.mediaRows().some(m=>m.row.id === id && !m.hidden)) list.push(id); else return;
    try { localStorage.setItem('aura-domu:mediapins',JSON.stringify(list)); } catch {}
    this.queue();
  }
  mediaVol(row) { const v = Number(row.attrs.volume_level); return row.attrs.volume_level != null && Number.isFinite(v) ? Math.round(v * 100) : null; }
  mediaOn(row) { return available(row) && !['off','standby'].includes(row.state); }
  mediaCmd(row,cmd) { return this.call(`${row.id}:${cmd}`,'media_player',cmd,{entity_id:row.id},'Odtwarzacz nie przyjął polecenia.'); }
  // stuknięcie przycisku na Domu: jedna akcja (gra → pauza, pauza/bezczynny → graj, wyłączony → włącz)
  mediaQuick(id) {
    const row = this.row(id), sf = Number(row?.attrs.supported_features) || 0;
    if (!available(row) || row.hidden) return;
    if (!this.mediaOn(row)) { if (sf & MF.on) void this.mediaCmd(row,'turn_on'); return; }
    if (sf & (MF.pause | MF.play)) void this.mediaCmd(row,'media_play_pause');
  }
  mediaOptions(row) {
    const sf = Number(row?.attrs.supported_features) || 0, has = bit=>(sf & bit) > 0, open = {key:'open',cap:T('Multimedia'),glyph:'arrow',run:()=>{ this.closeRing(); this.navigate('media'); }};
    if (!available(row)) return [];
    if (!this.mediaOn(row)) return [...(has(MF.on) ? [{key:'on',cap:T('Włącz'),glyph:'power',run:()=>this.mediaCmd(row,'turn_on')}] : []),open];
    const playing = row.state === 'playing', list = [];
    if (has(MF.pause) || has(MF.play)) list.push({key:'pp',cap:T(playing ? 'Wstrzymaj' : 'Graj'),glyph:playing ? 'pause' : 'play',run:()=>this.mediaCmd(row,'media_play_pause')});
    if (has(MF.volume) || has(MF.vstep)) list.push({key:'vd',cap:T('Ciszej'),glyph:'minus',run:()=>this.mediaCmd(row,'volume_down')},{key:'vu',cap:T('Głośniej'),glyph:'plus',run:()=>this.mediaCmd(row,'volume_up')});
    if (has(MF.next)) list.push({key:'nx',cap:T('Następny'),glyph:'next',run:()=>this.mediaCmd(row,'media_next_track')});
    if (has(MF.prev)) list.push({key:'pv',cap:T('Poprzedni'),glyph:'prev',run:()=>this.mediaCmd(row,'media_previous_track')});
    if (has(MF.stop) && !has(MF.next)) list.push({key:'st',cap:T('Stop'),glyph:'stop',run:()=>this.mediaCmd(row,'media_stop')});
    if (has(MF.off)) list.push({key:'off',cap:T('Wyłącz'),glyph:'power',run:()=>this.mediaCmd(row,'turn_off')});
    // „Multimedia” zawsze jest w kole: najwyżej 5 poleceń i przejście do zakładki
    return [...list.slice(0,5),open];
  }
  mediaChips() {
    return this.mediaPins().map(id=>{
      const row = this.row(id), m = this.mediaInfo(row), on = this.mediaOn(row), playing = row.state === 'playing', name = this.labelFor(row);
      const tap = !available(row) ? '' : !on ? T('Włącz') : T(playing ? 'Wstrzymaj' : 'Graj');
      return `<button class="state-chip media-chip" data-act="media-quick" data-ring="media" data-id="${escapeHTML(id)}" data-playing="${playing}" aria-haspopup="dialog" aria-label="${escapeHTML(`${name}: ${this.stateText(row)}. ${tap ? `${T('Stuknij')}: ${tap}. ` : ''}${T('Przytrzymaj: menu')}`)}" ${this.pending.has(`${id}:media_play_pause`) ? 'disabled' : ''}>${icon(MEDIA_GLYPH[m.type])}${escapeHTML(name)}<span class="media-chip-state">${icon(playing ? 'pause' : on ? 'play' : 'power')}</span></button>`;
    }).join('');
  }
  mediaCard(m,pins) {
    const row = m.row, id = escapeHTML(row.id), sf = Number(row.attrs.supported_features) || 0, has = bit=>(sf & bit) > 0, on = this.mediaOn(row), playing = row.state === 'playing', vol = this.mediaVol(row);
    const b = (cmd,label,glyph) => `<button class="round" data-act="media" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${this.pending.has(`${row.id}:${cmd}`) || !available(row) ? 'disabled' : ''}>${icon(glyph)}</button>`;
    const pinned = pins.includes(row.id), name = escapeHTML(this.labelFor(row));
    const controls = on ? `${has(MF.prev) ? b('media_previous_track','Poprzedni','prev') : ''}${has(MF.pause) || has(MF.play) ? b('media_play_pause',playing ? 'Wstrzymaj' : 'Graj',playing ? 'pause' : 'play') : ''}${has(MF.next) ? b('media_next_track','Następny','next') : ''}<span class="media-gap"></span>${has(MF.volume) || has(MF.vstep) ? `${b('volume_down','Ciszej','minus')}${vol != null ? `<span class="media-vol">${vol}%</span>` : ''}${b('volume_up','Głośniej','plus')}` : ''}` : '<span class="media-gap"></span>';
    const power = has(on ? MF.off : MF.on) ? b(on ? 'turn_off' : 'turn_on',on ? 'Wyłącz' : 'Włącz','power') : '';
    return `<article class="media-card" data-playing="${playing}" data-on="${on}"><div class="media-head"><span class="entity-icon">${icon(MEDIA_GLYPH[m.type])}</span><span class="media-text"><span class="entity-name">${name}</span><span class="entity-state">${escapeHTML(this.stateText(row))}</span>
      <button class="media-kind" data-act="media-kind" data-id="${id}" aria-haspopup="dialog">${T(m.manual ? 'Wybrano' : 'Wykryto')}: <b>${escapeHTML(T(MEDIA_LABEL[m.type]))}</b></button></span>
      <button class="mini media-pin" data-act="media-pin" data-id="${id}" aria-pressed="${pinned}" ${!pinned && pins.length >= MEDIA_PINS ? 'disabled' : ''}>${icon('pin')}${T(pinned ? 'Przypięte' : 'Przypnij do Domu')}</button></div>
      <div class="media-ctl">${controls}${power}</div></article>`;
  }
  renderMedia() {
    const list = this.mediaRows(), shown = list.filter(m=>!m.hidden), hid = list.filter(m=>m.hidden), pins = this.mediaPins();
    const order = this.getModel().rooms.map(r=>r.name), groups = new Map();
    for (const m of shown) { const k = m.row.roomName || T('Bez pokoju'); if (!groups.has(k)) groups.set(k,[]); groups.get(k).push(m); }
    const names = [...groups.keys()].sort((a,b)=>(order.indexOf(a) + 1 || 999) - (order.indexOf(b) + 1 || 999));
    const playing = shown.filter(m=>available(m.row) && m.row.state === 'playing');
    const online = shown.some(m=>available(m.row));
    this.renderPageScene('media','Odtwarzanie',playing.length ? this.labelFor(playing[0].row) : T(online ? 'Nic nie gra' : 'Brak odczytu'),'',[
      ['play',playing.length ? T('Gra: {n}',{n:playing.length}) : ''],['home',T('Przypięte do Domu: {n} z {m}',{n:pins.length,m:MEDIA_PINS})]
    ],playing.length > 0);
    const why = {app:'aplikacja w telefonie, nie urządzenie',system:'integracja, nie urządzenie',offline:'niedostępne od ponad doby'};
    const body = names.map(n=>this.block(this.displayText(n),'film',`<div class="media-grid">${groups.get(n).map(m=>this.mediaCard(m,pins)).join('')}</div>`)).join('')
      // schowane odtwarzacze bywają dziesiątkami (Chromecast, Music Assistant, Jellyfin dla tych samych głośników, #26): domyślnie zwinięte
      + this.block('Schowane','eye',hid.length ? !this.mediaHidOpen ? `<p class="note-line">${escapeHTML(T('Schowanych: {n}. Nie są pokazywane w Aura domu.',{n:hid.length}))}</p>` : `<p class="note-line">${T('Nie są pokazywane w Aura domu.')}</p><div class="media-hidden">${hid.map(m=>`<div class="media-hidden-row">${icon(MEDIA_GLYPH[m.type])}<span><b>${escapeHTML(this.labelFor(m.row))}</b> · ${escapeHTML(m.row.hidden ? T('schowane ręcznie') : T(why[m.autoHide]))}</span><button class="mini" data-act="media-show" data-id="${escapeHTML(m.row.id)}">${icon('eye')}${T('Pokaż')}</button></div>`).join('')}</div>` : '',hid.length ? `<button class="quiet" data-act="media-hid" aria-expanded="${Boolean(this.mediaHidOpen)}">${escapeHTML(this.mediaHidOpen ? T('Zwiń') : T('Pokaż listę ({n})',{n:hid.length}))}</button>` : '');
    this.setHTML('#media-body',body || `<p class="empty">${T('Nie znalazłem odtwarzaczy w Home Assistant.')}</p>`);
  }
  mediaShow(id) {
    const m = this.mediaRows().find(x=>x.row.id === id);
    if (!m) return;
    this.editEntity(id,o=>{ delete o.hidden; if (m.autoHide) o.hidden = false; });
  }

  /* ---------- szybkie menu pokoju (koło): światła, temperatura, rolety; domyślnie wyłączone ---------- */
  // Nie ma tu bram, drzwi, zamków ani nierozpoznanych napędów. Opcje powstają od nowa przy każdym stuknięciu.
  roomMenu() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:roommenu'); } catch {}
    return v === 'on' || v === 'off' ? v === 'on' : this.config?.room_menu === true;
  }
  canDim(row) {
    const modes = row.attrs.supported_color_modes;
    return row.domain === 'light' && (Array.isArray(modes) && modes.length ? modes.some(m=>m !== 'onoff' && m !== 'unknown') : row.attrs.brightness != null);
  }
  ringShades(room) {
    const seen = new Set();
    return listOf(room.cfg?.covers).map(item=>({item,row:this.row(item.entity)}))
      .filter(({item,row})=>available(row) && !row.hidden && !seen.has(row.id) && this.coverKindOf(row,item) === 'shade' && seen.add(row.id)).map(({row})=>row);
  }
  // termostaty, którym można teraz zmienić temperaturę; zwykły termostat ma pierwszeństwo przed klimatyzacją
  ringClimates(room) {
    const rows = room.cfg ? listOf(room.cfg.climate).map(i=>this.row(i.entity)) : room.rows.filter(r=>r.domain === 'climate');
    const list = rows.filter(r=>{
      const sf = Number(r?.attrs.supported_features);
      return available(r) && !r.hidden && r.domain === 'climate' && r.state !== 'off' && r.attrs.temperature != null && Number.isFinite(Number(r.attrs.temperature)) && (!sf || (sf & 1) > 0);
    });
    return [...list.filter(r=>!this.isAC(r)),...list.filter(r=>this.isAC(r))];
  }
  ringOn(kind,room) {
    if (kind === 'light') return this.roomLights(room).some(r=>r.state === 'on');
    if (kind === 'blinds') return this.ringShades(room).some(r=>r.state !== 'closed');
    return this.ringClimates(room).slice(0,1).some(r=>['heating','cooling'].includes(r.attrs.hvac_action));
  }
  // najwyżej 6 opcji: {key, cap, glyph albo text, on?, run}
  ringOptions(kind,room) {
    if (kind === 'media') return this.mediaOptions(room);
    if (kind === 'light') {
      const lights = this.roomLights(room), dims = lights.filter(r=>this.canDim(r)), lit = list=>list.filter(r=>r.state === 'on');
      if (!dims.length && lights.length < 2) return [];
      const levels = !dims.length ? [] : lights.length < 3 ? [25,50,100] : [50,100];
      const extra = levels.length ? levels.length + 1 : 2, more = lights.length > 6 - extra;
      const lamps = lights.length < 2 ? [] : lights.filter(r=>toggleDomains.has(r.domain)).slice(0,6 - extra - (more ? 1 : 0));
      const send = (service,list)=>this.call(`room:${room.id}`,'homeassistant',service,{entity_id:list.map(r=>r.id)},`${T(service === 'turn_on' ? 'Nie udało się zapalić świateł' : 'Nie udało się zgasić świateł')}: ${this.displayText(room.name)}.`);
      return [
        ...lamps.map(r=>({key:r.id,cap:this.labelFor(r),glyph:'light',on:r.state === 'on',run:()=>this.toggle(r.id)})),
        // jasność zmieniają zapalone lampy ze ściemnianiem, a gdy żadna się nie świeci, zapalają się wszystkie takie lampy
        ...levels.map(v=>({key:`level-${v}`,cap:T({25:'Słabo',50:'Średnio',100:'Jasno'}[v]),text:`${v}%`,
          on:lit(dims).length > 0 && lit(dims).every(r=>Math.abs(Number(r.attrs.brightness) / 2.55 - v) < 1.5),
          run:()=>this.call(`ring:${room.id}:level`,'light','turn_on',{entity_id:(lit(dims).length ? lit(dims) : dims).map(r=>r.id),brightness_pct:v},'Nie udało się zmienić jasności.')})),
        ...(more ? [{key:'more',cap:T('Więcej'),glyph:'more',run:()=>{ this.closeRing(); this.navigate('room',room.id); }}] : []),
        ...(levels.length ? [] : [{key:'all-on',cap:T('Zapal wszystkie'),glyph:'sun',run:()=>send('turn_on',lights)}]),
        {key:'all-off',cap:T('Zgaś wszystkie'),glyph:'power',run:()=>{ if (lit(lights).length) return send('turn_off',lit(lights)); }},
      ];
    }
    if (kind === 'blinds') {
      const all = this.ringShades(room);
      const can = bit=>all.filter(r=>{ const sf = Number(r.attrs.supported_features); return !Number.isFinite(sf) || (sf & bit) > 0; });
      const opt = (key,cap,look,bit,cmd,data = {})=>{
        const list = can(bit);
        return list.length ? [{key,cap:T(cap),...look,run:()=>this.call(`ring:${room.id}:${cmd}`,'cover',cmd,{entity_id:list.map(r=>r.id),...data},'Rolety nie przyjęły polecenia.')}] : [];
      };
      return [...opt('open','Otwórz',{glyph:'chevUp'},1,'open_cover'),...opt('half','Do połowy',{text:'50%'},4,'set_cover_position',{position:50}),
        ...opt('close','Zamknij',{glyph:'chevDown'},2,'close_cover'),...opt('stop','Zatrzymaj',{glyph:'square'},8,'stop_cover')];
    }
    const row = kind === 'climate' ? this.ringClimates(room)[0] : null;
    if (!row) return [];
    return [{key:`up:${row.id}`,cap:T('Cieplej'),glyph:'chevUp',run:()=>this.stepTemp(row.id,1)},{key:`down:${row.id}`,cap:T('Chłodniej'),glyph:'chevDown',run:()=>this.stepTemp(row.id,-1)}];
  }
  ringState(kind,room) {
    if (kind === 'media') { const vol = this.mediaVol(room); return {title:this.labelFor(room),text:`${stl(room.state)}${vol != null && this.mediaOn(room) ? ` · ${vol}%` : ''}`}; }
    const title = this.displayText(room.name);
    if (kind === 'light') {
      const lights = this.roomLights(room), on = lights.filter(r=>r.state === 'on');
      if (!on.length) return {title,text:T('Zgaszone')};
      if (on.every(r=>this.canDim(r) && r.attrs.brightness != null)) return {title,text:`${Math.round(on.reduce((sum,r)=>sum + Number(r.attrs.brightness) / 2.55,0) / on.length)}%`};
      return {title,text:lights.length > 1 ? T('{on} z {n} wł.',{on:on.length,n:lights.length}) : T('Wł.')};
    }
    if (kind === 'blinds') { const list = this.ringShades(room); return {title,text:list.length === 1 ? this.stateText(list[0]) : this.shadesText(list)}; }
    const list = this.ringClimates(room), row = list[0];
    return {title:list.length > 1 ? this.labelFor(row) : title,text:row ? format(this.targets.get(row.id)?.value ?? row.attrs.temperature,this.tempUnit()) : '—'};
  }
  ringRoom(id) { return this.getModel().rooms.find(r=>r.id === id); }
  // cel menu: pokój albo (multimedia) jedno urządzenie
  ringTarget(kind,id) { return kind === 'media' ? this.row(id) : this.ringRoom(id); }
  // przycisk, z którego otwarto menu (kafelek mógł się w międzyczasie odświeżyć, więc szukamy go od nowa)
  ringAnchor(at = this.ring) {
    return at ? [...this.shadowRoot.querySelectorAll('[data-ring]')].find(b=>b.dataset.ring === at.kind && b.dataset.id === at.id && (b.dataset.act === 'room') === at.bulb && b.getClientRects().length) : null;
  }
  openRing(kind,id,bulb = false,held = false) {
    const dlg = this.$('.ring-dialog'), room = this.ringTarget(kind,id);
    if (!dlg || dlg.open || kind !== 'media' && !this.roomMenu() || !RING[kind] || !room || !this.ringOptions(kind,room).length) return false;
    this.ring = {kind,id,bulb,page:this.ui.page,ready:!held};
    this.ringSig = null;
    dlg.showModal();
    this.renderRing();
    dlg.querySelector('.ring-item')?.focus({preventScroll:true});
    return true;
  }
  closeRing() { const dlg = this.$('.ring-dialog'); if (dlg?.open) dlg.close(); }
  renderRing() {
    const ring = this.ring, dlg = this.$('.ring-dialog');
    if (!ring || !dlg?.open) return;
    const room = this.ringTarget(ring.kind,ring.id), list = room && (ring.kind === 'media' || this.roomMenu()) && ring.page === this.ui.page ? this.ringOptions(ring.kind,room) : [];
    if (!list.length) return this.closeRing();
    const sig = JSON.stringify([this.lang,list.map(o=>[o.key,o.cap])]);
    if (sig !== this.ringSig) {
      const keep = this.shadowRoot.activeElement?.dataset?.val;
      this.ringSig = sig;
      dlg.innerHTML = `<button class="ring-hub" data-act="ring-close"><small></small><strong></strong>${icon('cross')}</button>${list.map((o,i)=>`<button class="ring-item" data-act="ring-run" data-val="${escapeHTML(o.key)}" style="--i:${i}"><span class="ring-face">${o.text ? escapeHTML(o.text) : icon(o.glyph)}</span><span class="ring-cap">${escapeHTML(o.cap)}</span></button>`).join('')}`;
      this.placeRing();
      if (keep) [...dlg.querySelectorAll('.ring-item')].find(b=>b.dataset.val === keep)?.focus({preventScroll:true});
    }
    const {title,text} = this.ringState(ring.kind,room), hub = dlg.querySelector('.ring-hub');
    dlg.setAttribute('aria-label',`${T(RING[ring.kind].label)}: ${ring.kind === 'media' ? this.labelFor(room) : this.displayText(room.name)}`);
    hub.querySelector('small').textContent = title;
    hub.querySelector('strong').textContent = text;
    hub.setAttribute('aria-label',`${title}: ${text}. ${T('Zamknij')}`);
    dlg.querySelectorAll('.ring-item').forEach((b,i)=>{ if (typeof list[i].on === 'boolean') b.setAttribute('aria-pressed',String(list[i].on)); });
  }
  // całe koło mieści się na ekranie: przy brzegu przesuwa się w stronę środka, a na bardzo małym ekranie jest mniejsze
  placeRing() {
    const dlg = this.$('.ring-dialog');
    if (!this.ring || !dlg?.open) return;
    const items = [...dlg.querySelectorAll('.ring-item')], hub = dlg.querySelector('.ring-hub'), style = getComputedStyle(dlg), box = dlg.getBoundingClientRect();
    if (!items.length || !box.width || !box.height) return;
    // przeliczenie przez proporcje działa przy każdej skali karty, także w starszych przeglądarkach
    const W = parseFloat(style.width), H = parseFloat(style.height), a = this.ringAnchor()?.getBoundingClientRect();
    const ax = a ? (a.left + a.width / 2 - box.left) / box.width * W : W / 2, ay = a ? (a.top + a.height / 2 - box.top) / box.height * H : H / 2;
    const raw = items.map((_,i)=>{ const t = -Math.PI / 2 + i * 2 * Math.PI / items.length; return [106 * Math.cos(t),106 * Math.sin(t)]; });
    const span = (k,half)=>Math.max(48,half - Math.min(...raw.map(p=>p[k]))) + Math.max(48,half + Math.max(...raw.map(p=>p[k])));
    const px0 = v=>parseFloat(v) || 0;
    const k = Math.min(1,(W - px0(style.paddingLeft) - px0(style.paddingRight) - 16) / span(0,43),(H - px0(style.paddingTop) - px0(style.paddingBottom) - 16) / span(1,47));
    const pts = raw.map(p=>p.map(v=>v * k));
    const fit = (v,size,before,after,axis,half)=>{
      const all = pts.map(p=>p[axis]), lo = px0(before) + 8 + Math.max(48 * k,half * k - Math.min(...all)), hi = size - px0(after) - 8 - Math.max(48 * k,half * k + Math.max(...all));
      return lo > hi ? (lo + hi) / 2 : Math.min(hi,Math.max(lo,v));
    };
    const x = fit(ax,W,style.paddingLeft,style.paddingRight,0,43), y = fit(ay,H,style.paddingTop,style.paddingBottom,1,47);
    hub.style.left = `${x}px`; hub.style.top = `${y}px`;
    for (const el of [hub,...items]) el.style.scale = k < 1 ? String(k) : '';
    items.forEach((el,i)=>{
      const px = x + pts[i][0], py = y + pts[i][1];
      el.style.left = `${px}px`; el.style.top = `${py}px`;
      el.style.setProperty('--fx',`${ax - px}px`); el.style.setProperty('--fy',`${ay - py}px`);
    });
  }
  ringRun(key) {
    const ring = this.ring;
    // puszczenie palca po przytrzymaniu nie może nic nacisnąć
    if (!ring?.ready) return;
    const room = this.ringTarget(ring.kind,ring.id), opt = room && this.ringOptions(ring.kind,room).find(o=>o.key === key);
    if (!opt) { this.queue(); return; }
    void opt.run();
  }
  ringKey(ev) {
    const step = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key];
    if (!step) return;
    const list = [...this.$('.ring-dialog').querySelectorAll('.ring-item')], i = list.indexOf(this.shadowRoot.activeElement);
    if (!list.length) return;
    ev.preventDefault();
    list[i < 0 ? 0 : (i + step + list.length) % list.length].focus();
  }
  // przytrzymanie: liczy się tylko palec albo kursor, który je zaczął
  ringDown(ev) {
    if (this.press && ev.pointerId !== this.ringPointer) return;
    this.ringSkip = false;
    this.cancelHold();
    const btn = ev.target.closest?.('[data-ring]');
    if (!btn || btn.disabled || ev.button !== 0 || !ev.isPrimary) return;
    const at = {kind:btn.dataset.ring,id:btn.dataset.id,bulb:btn.dataset.act === 'room'};
    this.ringPointer = ev.pointerId;
    btn.classList.add('holding');
    this.press = {btn,x:ev.clientX,y:ev.clientY,timer:setTimeout(()=>{
      this.cancelHold();
      this.ringSkip = this.openRing(at.kind,at.id,at.bulb,true);
    },420)};
  }
  ringMove(ev) { if (this.press && ev.pointerId === this.ringPointer && Math.hypot(ev.clientX - this.press.x,ev.clientY - this.press.y) > 10) this.cancelHold(); }
  ringEnd(ev) {
    if (this.ringPointer == null || ev.pointerId !== this.ringPointer) return;
    this.ringPointer = null;
    this.cancelHold();
    clearTimeout(this.ringEndTimer);
    this.ringEndTimer = setTimeout(()=>{ this.ringSkip = false; if (this.ring) this.ring.ready = true; },80);
  }
  cancelHold() {
    if (!this.press) return;
    clearTimeout(this.press.timer);
    this.press.btn.classList.remove('holding');
    this.press = null;
  }
  openEditor(what) {
    this.editing = what;
    delete this.signatures['.aura-dialog'];
    this.renderEditor();
    const dlg = this.$('.aura-dialog');
    if (!dlg.open) dlg.showModal();
  }
  editorAction(act,val) {
    const ed = this.editing, id = ed.id;
    if (ed.type === 'tabname') {
      if (act === 'ed-tabname') { const v = String(this.$('.tab-name')?.value || '').trim().slice(0,24); this.setPrefs(q=>{ const m = {...(isObj(q.ui.tab_names) ? q.ui.tab_names : {})}; if (v && v !== T(tabNames[ed.key])) m[ed.key] = v; else delete m[ed.key]; if (Object.keys(m).length) q.ui.tab_names = m; else delete q.ui.tab_names; }); this.$('.aura-dialog').close(); this.toast(T('Zapisano')); }
      return;
    }
    if (ed.type === 'batteries') {
      if (act === 'ed-batmute' && val) this.editEntity(val,o=>{ if (o.batmute) delete o.batmute; else o.batmute = true; });
      if (act === 'ed-batchip') this.setPrefs(q=>{ if (q.ui.battery_chip === 'off') delete q.ui.battery_chip; else q.ui.battery_chip = 'off'; });
      return;
    }
    if (ed.type === 'room' && act === 'ed-pick') {
      this.setPrefs(p=>{ const r = isObj(p.rooms[ed.room]) ? {...p.rooms[ed.room]} : {}; if (val) r[ed.kind] = val; else delete r[ed.kind]; if (Object.keys(r).length) p.rooms[ed.room] = r; else delete p.rooms[ed.room]; });
      this.$('.aura-dialog').close();
      return;
    }
    if (act === 'ed-hide') {
      const now = Boolean(this.prefs().entities[id]?.hidden), home = Boolean(this.ensureStore().system.entities[id]?.hidden);
      this.editEntity(id,o=>{ if (!now) o.hidden = true; else if (home) o.hidden = false; else delete o.hidden; });
    }
    if (act === 'ed-kind') this.editEntity(id,o=>{ if (val) o.kind = val; else delete o.kind; });
    if (act === 'ed-ro') this.editEntity(id,o=>{ if (o.readonly) delete o.readonly; else o.readonly = true; });
    if (act === 'ed-nosec') this.editEntity(id,o=>{ if (o.nosec) delete o.nosec; else o.nosec = true; });
    if (act === 'ed-vehicle') { const row = this.row(id); this.editEntity(id,o=>{ if (row?.vehicle) o.vehicle = false; else delete o.vehicle; }); }
    if (act === 'ed-stream') { const g = this.camGroupOf(id); if (g) this.setPrefs(p=>{ if (val) p.cameras[g.key] = val; else delete p.cameras[g.key]; }); if (val) this.editing = {...ed,id:val}; }
    if (act === 'ed-reset') {
      const g = this.camGroupOf(id);
      this.setPrefs(p=>{ delete p.entities[id]; if (g) delete p.cameras[g.key]; });
      this.toast(T('Przywrócono ustawienia automatyczne.'));
    }
  }
  camGroupOf(id) { return [...(this.camGroups || new Map()).values()].find(g=>g.options.includes(id)) || null; }
  haAreaName(id) {
    const h = this._hass || {}, e = h.entities?.[id], a = e?.area_id || h.devices?.[e?.device_id]?.area_id;
    return a && h.areas?.[a] ? h.areas[a].name : T('Bez pokoju');
  }
  renderEditor() {
    const ed = this.editing, dlg = this.$('.aura-dialog');
    if (!ed || !dlg) return;
    const btn = (act,label,val = '',pressed = null,glyph = '') => `<button class="preset" data-act="${act}" data-val="${escapeHTML(val)}"${pressed == null ? '' : ` aria-pressed="${pressed}"`}>${glyph ? icon(glyph) : ''}${escapeHTML(label)}</button>`;
    const foot = extra => `<div class="ed-actions">${extra}<button class="mini" data-act="ed-close">${T('Zamknij')}</button></div>`;
    if (ed.type === 'teamtracker') { this.setHTML('.aura-dialog',this.ttDialog()); return; }
    if (ed.type === 'todo') { this.setHTML('.aura-dialog',this.todoDialog()); return; }
    if (ed.type === 'tabname') {
      const own = this.uiPrefs().tab_names?.[ed.key] || '';
      this.setHTML('.aura-dialog',`<h2>${escapeHTML(T('Nazwa zakładki'))}</h2><p class="ed-sub">${escapeHTML(T(tabNames[ed.key]))}</p><form class="tab-name-form"><input class="ed-input tab-name" maxlength="24" value="${escapeHTML(own)}" placeholder="${escapeHTML(T(tabNames[ed.key]))}" autocomplete="off"></form>
        <p class="note-line">${T('Zapis: Twoje konto HA, wszystkie urządzenia. Puste pole przywraca nazwę domyślną.')}</p>${foot(`<button class="mini" data-act="ed-tabname">${T('Zapisz')}</button>`)}`);
      return;
    }
    if (ed.type === 'batteries') {
      const list = this.lowBatteries(this.getModel().rows);
      const line = r => { const muted = this.batteryMuted(r.id); return `<div class="bat-line" data-muted="${muted}">${icon('battery')}<span><b>${escapeHTML(this.labelFor(r))}</b><small>${escapeHTML(`${Math.round(Number(r.state))}% · ${this.displayText(r.roomName || this.haAreaName(r.id))}`)}</small></span><button class="mini" data-act="ed-batmute" data-val="${escapeHTML(r.id)}" aria-pressed="${muted}">${icon('eye')}${T(muted ? 'Wyciszona' : 'Wycisz')}</button></div>`; };
      this.setHTML('.aura-dialog',`<h2>${T('Słabe baterie')}</h2><p class="ed-sub">${escapeHTML(T('Poniżej {n}%',{n:this.batteryLow()}))}</p>
        ${list.length ? `<div class="bat-list">${list.map(line).join('')}</div><p class="note-line">${T('Wyciszona bateria nie liczy się do chipa na ekranie głównym. Nadal widać ją w zakładce Ochrona.')}</p>` : `<p class="note-line">${T('Wszystkie baterie są naładowane.')}</p>`}
        <p class="note-line">${T('Ekran główny')}</p><div class="modes">${btn('ed-batchip',T('Pokazuj chip słabych baterii'),'',this.batteryChipOn(),'battery')}</div>
        ${foot('')}`);
      return;
    }
    if (ed.type === 'room') {
      const P = this.prefs(), cur = P.rooms[ed.room]?.[ed.kind] || '';
      const room = this.getModel().roomsCfg.find(r=>String(r.id) === String(ed.room));
      const seen = new Set(), list = [];
      const push = r => { if (r && !seen.has(r.id) && !r.hidden) { seen.add(r.id); list.push(r); } };
      (this.auto?.candidates?.[ed.room]?.[ed.kind] || []).forEach(id=>push(this.row(id)));
      if (room?.[ed.kind]) push(this.row(String(room[ed.kind]).split('#')[0]));
      const others = this.getModel().rows.filter(r=>r.domain === 'sensor' && r.attrs.device_class === ed.kind && !r.vehicle);
      others.filter(r=>r.roomName === room?.name).forEach(push);
      others.forEach(r=>{ if (list.length < 30) push(r); });
      const title = T(ed.kind === 'temperature' ? 'Czujnik temperatury' : 'Czujnik wilgotności');
      const glyph = ed.kind === 'temperature' ? 'thermo' : 'water';
      const base = this.roomSensorBase(ed.room,ed.kind), baseRow = this.row(base.split('#')[0]), used = this.row(String(room?.[ed.kind] || '').split('#')[0]);
      const option = (label,sub,val,pressed,ico) => `<button class="preset" data-act="ed-pick" data-val="${escapeHTML(val)}" aria-pressed="${pressed}">${icon(ico)}<span>${escapeHTML(label)}<small>${escapeHTML(sub)}</small></span></button>`;
      this.setHTML('.aura-dialog',`<h2>${escapeHTML(title)}</h2><p class="ed-sub">${escapeHTML(this.displayText(room?.name || ed.room))}</p>
        <div class="modes">${option(T('Automatycznie'),base ? `${baseRow ? `${this.labelFor(baseRow)} · ` : ''}${base}` : '—','',!cur,'spark')}${list.map(r=>option(`${this.labelFor(r)} · ${this.stateText(r)} · ${this.displayText(r.roomName)}`,r.id,r.id,cur === r.id,glyph)).join('')}</div>${foot(used ? `<button class="mini" data-act="ed-ha" data-val="${escapeHTML(used.id)}">${icon('settings')}${T('Szczegóły w Home Assistant')}</button>` : '')}`);
      return;
    }
    const row = this.row(ed.id);
    if (!row) { dlg.close(); return; }
    const own = this.prefs().entities[row.id] || {}, cover = row.domain === 'cover', toggle = toggleDomains.has(row.domain);
    const now = cover ? this.coverKindOf(row) : toggle ? row.kind || (this.isLight(row) ? 'light' : row.domain === 'switch' && isSocketName(row,this._hass?.devices?.[this._hass?.entities?.[row.id]?.device_id]) ? 'socket' : 'other') : row.vehicle ? 'vehicle' : '';
    const kinds = cover ? ['shade','awning','window','gate','door','damper','other'] : toggle ? (row.domain === 'switch' ? ['light','fan','socket','other'] : ['light','fan','other']) : [];
    const rooms = this.getModel().roomsCfg;
    const group = row.domain === 'camera' ? this.camGroupOf(row.id) : null, stream = group ? this.prefs().cameras[group.key] || '' : '';
    const changed = isObj(this.prefs().entities[row.id]) || Boolean(stream);
    const needs = this.placeNeeds(row);
    const hint = text => `<p class="ed-need" role="status">${escapeHTML(T(text))}</p>`;
    this.setHTML('.aura-dialog',`<h2>${escapeHTML(this.labelFor(row))}</h2><p class="ed-sub">${escapeHTML(row.id)}${now ? ` · ${escapeHTML(T('Rozpoznane: {k}',{k:T(KIND_LABEL[now] || now)}))}` : ''}</p>
      <p class="note-line">${T('Nazwa w Aura domu')}</p><input class="ed-input ed-name" data-id="${escapeHTML(row.id)}" value="${escapeHTML(own.name || '')}" placeholder="${escapeHTML(row.name)}" maxlength="60" aria-label="${escapeHTML(T('Nazwa w Aura domu'))}">
      ${kinds.length ? `<p class="note-line">${T('Kategoria')}</p><div class="modes">${btn('ed-kind',T('Automatycznie'),'',!row.kind)}${kinds.map(k=>btn('ed-kind',T(KIND_LABEL[k]),k,row.kind === k)).join('')}</div>${cover && now === 'vehicle' && row.kind ? hint('Części samochodu są zawsze chronione. Jeśli to nie jest część samochodu, wybierz „To nie jest samochód”.') : ''}${cover && ['gate','door'].includes(now) && row.kind && row.kind !== now ? hint('Dla bezpieczeństwa Aura nadal chroni to urządzenie jak bramę lub drzwi. Wskazuje na to Home Assistant albo konfiguracja karty. Jeśli to na pewno roleta, popraw klasę w Home Assistant, listę „locks” albo „type”.') : ''}${needs === 'kind' ? hint('Aura nie wie, czym jest to urządzenie. Wybierz kategorię „Światło” albo „Wentylator”, żeby pokazać je w pokoju.') : ''}` : ''}
      <p class="note-line">${T('Ikona')}</p>${this.pickButton('devicon','devicon-pick',row.id)}
      ${row.domain === 'switch' && this.socketPowerOptions(row.id).length > 1 ? `<p class="note-line">${T('Czujnik mocy')}</p>${this.pickButton('sockpow','sockpow-pick',row.id)}` : ''}
      ${rooms.length ? `<p class="note-line">${T('Pokój')}</p>${needs === 'room' ? hint('Wybierz pokój. Bez niego to urządzenie nie pojawi się na pulpicie.') : ''}${this.pickButton('room',`ed-room${needs === 'room' ? ' need' : ''}`,row.id)}` : ''}
      ${group ? `<p class="note-line">${T('Strumień kamery')}</p><div class="modes">${btn('ed-stream',T('Automatycznie'),'',!stream)}${group.options.map(o=>btn('ed-stream',this.row(o)?.name || o,o,stream === o)).join('')}</div>` : ''}
      ${foot(`${this.canControl(row) ? `<button class="mini" data-act="ed-ro" aria-pressed="${own.readonly === true}">${icon('eye')}${T(own.readonly ? 'Pozwól sterować' : 'Tylko podgląd')}</button>` : ''}${this.securityKind(row) ? `<button class="mini" data-act="ed-nosec" aria-pressed="${own.nosec === true}">${icon('shield')}${T(own.nosec ? 'Licz w ocenie Ochrony' : 'Nie licz w ocenie Ochrony')}</button>` : ''}<button class="mini" data-act="ed-hide">${icon('power')}${T(own.hidden ? 'Pokaż w Aura domu' : 'Ukryj w Aura domu')}</button>${row.vehicle || own.vehicle === false ? `<button class="mini" data-act="ed-vehicle">${icon('spark')}${T(row.vehicle ? 'To nie jest samochód' : 'To jest samochód')}</button>` : ''}${changed ? `<button class="mini" data-act="ed-reset">${icon('arrow')}${T('Przywróć automat')}</button>` : ''}<button class="mini" data-act="ed-ha">${icon('settings')}${T('Szczegóły w Home Assistant')}</button>`)}`);
  }
  // własne `rooms` z YAML: pokój bez klucza `sockets` dostaje gniazdka wykryte w obszarze HA o tym samym id (albo nazwie).
  // Pomija encje użyte już gdziekolwiek w konfiguracji pokoi (np. gniazdko wpisane jako światło); `sockets: []` wyłącza.
  withAutoSockets(rooms,areas) {
    const auto = this.auto?.rooms || [];
    if (!auto.some(r=>listOf(r.sockets).length)) return rooms;
    const used = new Set(JSON.stringify(rooms).match(/[a-z_]+\.[a-z0-9_]+/g) || []);
    const areaName = id => (areas.get(String(id))?.name ?? '');
    return rooms.map(r=>{
      if (!isObj(r) || r.sockets !== undefined || r.link) return r;
      const found = auto.find(a=>String(a.id) === String(r.id)) || auto.find(a=>fold(areaName(a.id)) === fold(r.name || '') && fold(r.name || ''));
      const sockets = listOf(found?.sockets).filter(i=>!used.has(i.entity));
      return sockets.length ? {...r,sockets} : r;
    });
  }
  // czujnik pokoju przed wyborem z „Dostosuj”: z własnej listy `rooms` albo z automatu
  roomSensorBase(id,kind) {
    const list = Array.isArray(this.config?.rooms) ? this.config.rooms : this.auto?.rooms || [];
    return String(list.find(r=>r && String(r.id) === String(id))?.[kind] || '');
  }
  roomEditTools(room) {
    const cfg = room.cfg || {}, E = this.prefs().entities;
    const sensor = (kind,label,glyph) => { const ref = String(cfg[kind] || ''), r = this.row(ref.split('#')[0]); return `<button class="mini" data-act="edit-room-sensor" data-kind="${kind}">${icon(glyph)}<span>${escapeHTML(T(label))}: ${escapeHTML(r ? this.labelFor(r) : '—')}${ref ? `<small>${escapeHTML(ref)}</small>` : ''}</span></button>`; };
    const listed = new Set(this.hiddenByRoom?.get(String(room.id)) || []);
    const hidden = this.getModel().rows.filter(r=>r.hidden && (listed.has(r.id) || String(E[r.id]?.room ?? r.room) === String(room.id)));
    return `<div class="edit-tools"><p class="edit-hint">${T('Stuknij urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. Zmiany działają tylko w Aura domu.')}</p>
      <div class="device-actions">${sensor('temperature','Czujnik temperatury','thermo')}${sensor('humidity','Czujnik wilgotności','water')}</div>
      ${hidden.length ? `<p class="note-line">${T('Ukryte w tym pokoju')}</p><div class="device-actions">${hidden.map(r=>`<button class="mini" data-act="edit" data-id="${escapeHTML(r.id)}">${icon('power')}${escapeHTML(this.labelFor(r))}</button>`).join('')}</div>` : ''}</div>`;
  }
  // Ustawienia → Urządzenia w Aura: zmienione / ukryte / do sprawdzenia albo wyszukiwanie po nazwie
  renderDevList() {
    if (!this.$('#dev-list')) return;
    const m = this.getModel(), P = this.prefs(), q = fold(this.devQuery || ''), mode = this.devFilter || 'changed';
    let list;
    if (q.length >= 2) list = m.rows.filter(r=>r.search.includes(q) || fold(r.alias || '').includes(q));
    else if (mode === 'hidden') list = m.rows.filter(r=>r.hidden);
    else if (mode === 'check') list = m.rows.filter(r=>!r.hidden && (r.domain === 'cover' && this.coverKindOf(r) === 'other' || r.vehicle && ['cover','climate','lock'].includes(r.domain) || this.placeNeeds(r)));
    else list = m.rows.filter(r=>isObj(P.entities[r.id]));
    const badges = r => { const o = P.entities[r.id] || {}; return [r.hidden && 'ukryte',o.name && 'nazwa',o.kind && 'kategoria',o.room != null && 'pokój',r.vehicle && 'samochód'].filter(Boolean).map(b=>`<span class="badge">${escapeHTML(T(b))}</span>`).join(''); };
    const shown = list.slice(0,40);
    const empty = q.length >= 2 ? 'Brak wyników.' : {changed:'Nic tu jeszcze nie zmieniono.',hidden:'Brak ukrytych urządzeń.',check:'Nic do sprawdzenia.'}[mode];
    this.setHTML('#dev-list',shown.length ? shown.map(r=>`<button class="dev-row" data-act="edit" data-id="${escapeHTML(r.id)}"><b>${escapeHTML(this.labelFor(r))}${badges(r)}</b><small>${escapeHTML(r.id)} · ${escapeHTML(this.displayText(r.roomName))}</small></button>`).join('')
      + (list.length > shown.length ? `<p class="note-line">${T('{n} więcej — zawęź wyszukiwanie',{n:list.length - shown.length})}</p>` : '') : `<p class="note-line">${T(empty)}</p>`);
  }

  // ustawienia użytkownika na liście pozycji: ukryte znikają, nazwa i kategoria nadpisują konfigurację
  applyItems(list,key,E) {
    return listOf(list).filter(i=>{ const o = E[i.entity]; return !(isObj(o) && (o.hidden || (key === 'lights' || key === 'sockets') && o.kind === 'other' || o.nosec && SEC_LISTS.includes(key))); }).map(i=>{
      const o = E[i.entity];
      if (!isObj(o)) return i;
      const n = {...i};
      if (typeof o.name === 'string' && o.name) n.name = o.name;
      if ((key === 'covers' || key === 'locks') && COVER_KINDS.includes(o.kind)) n.type = o.kind;
      if (key === 'lights' && o.kind === 'fan') n.type = 'fan';
      if (key === 'lights' && o.kind === 'light') delete n.type;
      return n;
    });
  }
  // pokoje: ukrycia, nazwy, kategorie, wybrany czujnik temperatury / wilgotności, przeniesienie albo dodanie encji
  // kolejność z Ustawień („Kolejność pokoi”): pokoje bez zapisanej pozycji zostają na swoich miejscach
  // ustawienia pokoi z konta HA: `rooms[<id>]`, piętra jako `@floor:<nazwa>`, opcje jako `@options`
  roomPrefs(key) { const v = this.prefs().rooms[key]; return isObj(v) ? v : {}; }
  roomOff(r) { return this.roomPrefs(String(r.id)).hidden === true || (r.floor != null && r.floor !== '' && this.roomPrefs(`@floor:${String(r.floor).slice(0,56)}`).hidden === true); }
  toggleRoomPref(key,field = 'hidden') { this.setPrefs(p=>{ const o = {...(isObj(p.rooms[key]) ? p.rooms[key] : {})}; if (o[field] === true) delete o[field]; else o[field] = true; if (Object.keys(o).length) p.rooms[key] = o; else delete p.rooms[key]; }); }
  sortRooms(list) {
    const R = this.prefs().rooms, pos = r => isObj(R[String(r.id)]) && Number.isInteger(R[String(r.id)].pos) ? R[String(r.id)].pos : null;
    if (!list.some(r=>pos(r) != null)) return list;
    return list.map((r,i)=>({r,i,p:pos(r) ?? i})).sort((a,b)=>a.p - b.p || a.i - b.i).map(x=>x.r);
  }
  moveRoom(act,id) {
    this.getModel();
    const all = (this.allRooms || []).filter(r=>String(r.id) !== '__unassigned'), list = all.map(r=>String(r.id)), i = list.indexOf(id);
    const floorOf = k => String(all[k]?.floor ?? ''), step = act === 'room-up' ? -1 : 1;
    let j = i + step;
    while (j >= 0 && j < list.length && floorOf(j) !== floorOf(i)) j += step;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i],list[j]] = [list[j],list[i]];
    this.setPrefs(p=>{ list.forEach((rid,k)=>{ p.rooms[rid] = {...(isObj(p.rooms[rid]) ? p.rooms[rid] : {}),pos:k}; }); });
  }
  applyRoomPrefs(rooms,byId) {
    const P = this.prefs(), live = id => byId.has(String(id).split('#')[0]);
    // żarówki z grup ukryte w Ustawieniach traktujemy jak ukryte ręcznie
    const E = this.groupHidden?.size ? {...P.entities,...Object.fromEntries([...this.groupHidden].map(id=>[id,{...(isObj(P.entities[id]) ? P.entities[id] : {}),hidden:true}]))} : P.entities;
    this.hiddenByRoom = new Map();
    const out = rooms.map(r=>{
      const c = {...r};
      // ukryte z list pokoju (własne rooms): do pokazania w trybie „Dostosuj”, żeby dało się je przywrócić
      const hid = ROOM_LISTS.flatMap(key=>listOf(c[key]).map(i=>i.entity)).filter(id=>isObj(E[id]) && E[id].hidden);
      if (hid.length) this.hiddenByRoom.set(String(r.id),hid);
      for (const key of ROOM_LISTS) if (c[key]) c[key] = this.applyItems(c[key],key,E);
      // przełącznik z listy świateł z kategorią „Gniazdko” (wybór w Aurze) idzie do sekcji Gniazdka tego pokoju
      const toSocket = listOf(c.lights).filter(i=>i.entity.startsWith('switch.') && isObj(E[i.entity]) && E[i.entity].kind === 'socket');
      if (toSocket.length) { c.lights = listOf(c.lights).filter(i=>!toSocket.includes(i)); c.sockets = [...listOf(c.sockets),...toSocket.map(({type,...i})=>i)]; }
      if (Array.isArray(c.devices)) c.devices = c.devices.filter(d=>!(isObj(E[d.entity || d.status]) && E[d.entity || d.status].hidden));
      const rp = isObj(P.rooms[String(r.id)]) ? P.rooms[String(r.id)] : {};
      for (const k of ['temperature','humidity']) if (typeof rp[k] === 'string' && live(rp[k])) c[k] = rp[k];
      return c;
    });
    const moved = Object.entries(E).filter(([id,o])=>isObj(o) && o.room != null && !o.hidden && byId.has(id) && out.some(r=>String(r.id) === String(o.room)));
    if (!moved.length) return out;
    const ids = new Set(moved.map(([id])=>id)), found = new Map();
    for (const c of out) for (const key of ROOM_LISTS) if (c[key]) c[key] = listOf(c[key]).filter(i=>{
      if (!ids.has(i.entity)) return true;
      const at = found.get(i.entity) || {};
      at[key] ||= i;
      found.set(i.entity,at);
      return false;
    });
    const lightSwitches = new Set(listOf(this.config?.light_switches).map(i=>i.entity));
    const refs = ([k,v]) => k === 'switches' || k === 'problems' ? listOf(v).length : k === 'camera' || !deviceSkip.has(k) && typeof v === 'string' && /^[a-z_]+\.\S+$/.test(v);
    // karty z `devices`, których główną encją jest ta przenoszona: cała karta (np. oczyszczacz z filtrem) idzie do nowego pokoju
    const takeCards = id => out.flatMap(c=>{
      if (!Array.isArray(c.devices)) return [];
      const mine = c.devices.filter(d=>(d.entity || d.status) === id);
      if (mine.length) c.devices = c.devices.filter(d=>!mine.includes(d));
      return mine;
    });
    // encja umieszczona na liście pokoju znika z kart `devices` (bez zmiany konfiguracji); pusta karta też znika
    const dropRef = (id,main) => {
      for (const c of out) if (Array.isArray(c.devices)) c.devices = c.devices.flatMap(d=>{
        if (!main && (d.entity || d.status) === id) return [d];
        let hit = false;
        const n = {};
        for (const [k,v] of Object.entries(d)) {
          if (k === 'switches' || k === 'problems') {
            const left = listOf(v).filter(i=>i.entity !== id);
            if (left.length === listOf(v).length) n[k] = v; else { hit = true; if (left.length) n[k] = left; }
          } else if (!deviceSkip.has(k) && v === id) hit = true;
          else n[k] = v;
        }
        return !hit ? [d] : Object.entries(n).some(refs) ? [n] : [];
      });
    };
    for (const [id,o] of moved) {
      const row = byId.get(id), at = found.get(id) || {}, home = ROOM_KEY[row.domain] || 'sensors';
      const target = out.find(r=>String(r.id) === String(o.room));
      const chosen = toggleDomains.has(row.domain) && (o.kind === 'light' || o.kind === 'fan' || o.kind === 'socket' && row.domain === 'switch');
      if (!chosen) {
        const cards = takeCards(id);
        if (cards.length) {
          target.devices = [...(target.devices || []),...cards.map(d=>typeof o.name === 'string' && o.name ? {...d,name:o.name} : d)];
          if (!Object.keys(at).length) continue;
        }
      }
      let key = at[home] ? home : ROOM_LISTS.find(k=>at[k]) || home, type = '';
      if (toggleDomains.has(row.domain)) {
        // sam wybór pokoju nie robi światła z czajnika ani gniazdka: decyduje kategoria, wcześniejszy wpis albo rozpoznanie
        if (o.kind === 'light' || o.kind === 'fan') { key = 'lights'; type = o.kind === 'fan' ? 'fan' : ''; }
        else if (o.kind === 'socket' && row.domain === 'switch') key = 'sockets';
        else if (!Object.keys(at).length) {
          if (o.kind === 'other') continue;
          if (row.domain === 'fan') type = 'fan';
          else if (row.domain !== 'light' && !(row.domain === 'switch' && (lightSwitches.has(id) || isLightName(row)))) {
            if (row.domain !== 'switch' || !isFanName(row)) continue;
            type = 'fan';
          }
        }
      }
      const item = {...(at[key] || {}),entity:id,...(typeof o.name === 'string' && o.name ? {name:o.name} : {}),...(type ? {type} : {})};
      if (key === 'covers' && COVER_KINDS.includes(o.kind)) item.type = o.kind;
      dropRef(id,chosen);
      target[key] = [...listOf(target[key]),item];
    }
    for (const c of out) if (Array.isArray(c.devices) && !c.devices.length) delete c.devices;
    return out;
  }
  // czego brakuje, żeby przełącznik pojawił się w pokoju: 'room' (jest światłem / wentylatorem, ale nie wiadomo gdzie),
  // 'kind' (ma wybrany pokój, ale nie wiadomo, czym jest) albo nic
  placeNeeds(row) {
    const m = this.getModel();
    if (!row || row.hidden || !toggleDomains.has(row.domain) || !m.roomsCfg.length) return '';
    const inRoom = r => r.rows.some(x=>x.id === row.id);
    if (row.kind === 'light') return m.roomsCfg.some(r=>listOf(r.lights).some(i=>i.entity === row.id)) ? '' : 'room';
    if (row.kind === 'fan') return m.rooms.some(inRoom) ? '' : 'room';
    const own = this.prefs().entities[row.id];
    if (row.kind || !isObj(own) || own.room == null) return '';
    const target = m.rooms.find(r=>String(r.id) === String(own.room));
    return !target || inRoom(target) ? '' : 'kind';
  }

  // Rodzaj covera. Każdy wiarygodny znak bramy wygrywa: klasa w HA, lista `locks`, `type` w YAML albo kategoria w Ustawieniach.
  // Dopiero potem liczy się świadomy wybór, klasa i nazwa. „inne” (nie wiadomo, co to) jest chronione tak samo jak brama.
  coverKind(row,item = {}) {
    const dc = row.attrs.device_class, chosen = [item.type,row.kind].filter(Boolean);
    // część auta jest chroniona niezależnie od kategorii; pomyłkę poprawia „To nie jest samochód”
    if (row.vehicle) return 'vehicle';
    if (dc === 'door') return 'door';
    if (GATE_CLASSES.has(dc)) return 'gate';
    const yaml = (Array.isArray(this.config?.rooms) ? this.config.rooms : []).flatMap(r=>listOf(r?.covers)).filter(i=>i.entity === row.id).map(i=>i.type);
    const guard = [...chosen,...yaml].find(t=>GATE_CLASSES.has(t));
    if (guard) return guard === 'door' ? 'door' : 'gate';
    if ([this.config?.security_page,this.config?.security].some(c=>listOf(c?.locks).some(i=>i.entity === row.id))) return 'gate';
    const own = [row.kind,item.type,...yaml].find(t=>COVER_KINDS.includes(t));
    if (own) return own;
    const dev = this._hass?.devices?.[this._hass?.entities?.[row.id]?.device_id], shade = shadeNamed(row.name);
    const hint = coverText(`${row.name} ${row.id.split('.')[1]} ${dev?.name_by_user || ''} ${dev?.name || ''} ${dev?.model || ''}`);
    if (['awning','window','damper'].includes(dc)) return dc;
    if (dc) return GATE_STRONG.test(hint) && !shade ? 'gate' : ['blind','curtain','shade','shutter'].includes(dc) ? 'shade' : 'other';
    if (GATE_NAME.test(hint)) return 'gate';
    if (/markiz|awning/.test(fold(row.name))) return 'awning';
    // bez klasy i bez nazwy nie zgadujemy: brama też bywa sterowana pozycją, a ten sam sterownik napędza rolety i bramy.
    // Takie urządzenie zostaje w pokoju jako „inne” i jest na liście „Do sprawdzenia”
    return shade || SHADE_MODEL.test(hint) ? 'shade' : 'other';
  }
  // rodzaj, którego używają lista, kafelek, suwak i polecenia: także `type` z pokoi i Ochrony po zmianach z Ustawień
  coverKindOf(row,item) {
    if (!row || row.domain !== 'cover') return 'other';
    const types = this.memo('coverTypes',()=>{
      const m = new Map(), add = l=>listOf(l).forEach(i=>{ if (i.type) m.set(i.entity,[...(m.get(i.entity) || []),i.type]); });
      this.getModel().roomsCfg.forEach(r=>add(r.covers));
      add(this.securityConfig()?.locks);
      return m;
    }).get(row.id) || [];
    const all = [item?.type,...types].filter(Boolean), guard = all.find(t=>GATE_CLASSES.has(t));
    return this.coverKind(row,{type:guard || all.find(t=>COVER_KINDS.includes(t))});
  }
  // otwarcie jednym stuknięciem tylko wtedy, gdy na pewno nie jest to brama, drzwi, część auta ani nieznane urządzenie
  coverGuarded(row,item) { return !['shade','awning','window','damper'].includes(this.coverKindOf(row,item)); }
  // suwak pozycji tylko dla pewnej rolety (strona mogła powstać przed zmianą rozpoznania)
  coverPos(id,position) {
    if (this.coverKindOf(this.row(id)) !== 'shade') { this.queue(); return; }
    void this.call(`${id}:set_cover_position`,'cover','set_cover_position',{entity_id:id,position},'Roleta nie przyjęła polecenia.');
  }

  /* ---------- tryb automatyczny: konfiguracja zbudowana z obszarów HA ---------- */
  buildAuto(areas,registry,byId) {
    const usable = row => { const e = registry[row.id]; return e && !row.vehicle && !row.hidden && !e.entity_category && !e.hidden && !e.hidden_by && !e.disabled_by; };
    const candidates = {};
    const short = (row,area) => {
      if (row.entityName) return row.entityName;
      const name = String(row.name || row.id), a = fold(area || '');
      if (!a) return name;
      const f = fold(name);
      if (f.startsWith(a + ' ') || f.startsWith(a + ':') || f.startsWith(a + '-')) { const s = name.slice(area.length).replace(/^[\s:·\-–]+/,''); return s && !GENERIC_NAME.test(fold(s)) ? s.charAt(0).toUpperCase() + s.slice(1) : name; }
      return name;
    };
    // `light_switches`: przełączniki wskazane jako światła, niezależnie od nazwy (przy własnej liście `rooms` decyduje jej `lights`)
    const lightSwitches = new Set(listOf(this.config?.light_switches).map(i=>i.entity));
    const SEC = {window:'window',door:'window',garage_door:'window',opening:'window',moisture:'leak',carbon_monoxide:'co',smoke:'co',gas:'co',motion:'motion',occupancy:'motion',presence:'motion'};
    const sec = {windows:[],leaks:[],co:[],motion:[],batteries:[]}, secDevices = new Set();
    const heat = [];
    const rooms = [], spare = [];
    const isAC = row => (row.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m));
    const list = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
    const cams = [], locks = [];
    const floors = this._hass?.floors || {};
    const devices = this._hass?.devices || {};
    // urządzenia: liczba zwykłych (niediagnostycznych) encji i to, czy mierzą temperaturę / wilgotność
    const devCount = new Map(), measures = {temperature:new Set(),humidity:new Set()};
    // urządzenia, które nie są czujnikiem pokoju ani kamerą: odkurzacz / kosiarka (mapa jako „kamera”, czujniki stacji),
    // multimedia, ładowarki samochodów
    const machines = new Set(), cleaners = new Set(), camDevs = new Set();
    // czujniki drzwi i okien stoją w chłodnym miejscu, więc ich temperatura jest używana dopiero po czujnikach pokojowych
    const openings = new Set();
    for (const row of byId.values()) { const dev = registry[row.id]?.device_id; if (dev && row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class)) openings.add(dev); }
    for (const e of Object.values(registry)) {
      if (!e?.device_id) continue;
      if (!e.entity_category) devCount.set(e.device_id,(devCount.get(e.device_id) || 0) + 1);
      if (/^(vacuum|lawn_mower|media_player)\./.test(e.entity_id) || CHARGER_PLATFORMS.test(e.platform || '')) machines.add(e.device_id);
      // kamera z głośnikiem (UniFi Protect, Reolink) ma też odtwarzacz: pozostaje kamerą, a jej głośnik nie jest multimediami
      if (/^(vacuum|lawn_mower)\./.test(e.entity_id) || CHARGER_PLATFORMS.test(e.platform || '')) cleaners.add(e.device_id);
      if (e.entity_id.startsWith('camera.')) camDevs.add(e.device_id);
    }
    for (const row of byId.values()) { const dev = registry[row.id]?.device_id, dc = row.attrs.device_class; if (dev && row.domain === 'sensor' && measures[dc]) measures[dc].add(dev); }
    const ctx = {registry,devices,devCount,measures,machines,openings};
    const ranked = (rows,kind) => rows.map(row=>[row,this.climateSensorScore(row,kind,ctx)]).filter(([,s])=>s != null)
      .sort((a,b)=>b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1)).map(([row])=>row);
    for (const area of list) {
      const cfg = {id:area.id,name:area.name,...(area.floor && floors[area.floor]?.name ? {floor:floors[area.floor].name} : {}),lights:[],sockets:[],climate:[],media:[],sensors:[],cameras:[],covers:[]};
      const areaCams = [];
      for (const row of area.rows.filter(usable).sort((a,b)=>collator.compare(a.name,b.name))) {
        const item = {entity:row.id,name:short(row,area.name)};
        const dc = row.attrs.device_class;
        // kategoria wybrana w Ustawieniach: światło, wentylator albo „inne” (nie liczy się jako światło)
        if (toggleDomains.has(row.domain) && (['light','fan','other'].includes(row.kind) || row.kind === 'socket' && row.domain !== 'switch')) { if (row.kind !== 'other') cfg.lights.push(row.kind === 'fan' ? {...item,type:'fan'} : item); continue; }
        if (row.domain === 'light') cfg.lights.push(item);
        else if (row.domain === 'fan' && isFanName(row)) cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'fan' || row.domain === 'humidifier') (cfg.devices ||= []).push({type:/purif|oczysz|air|powietrz|core/.test(fold(`${row.name} ${row.id}`)) ? 'purifier' : 'fan',name:item.name,entity:row.id});
        else if (row.domain === 'switch' && (lightSwitches.has(row.id) || isLightName(row) || isLightDevice(row,devices[registry[row.id]?.device_id]))) cfg.lights.push(item);
        else if (row.domain === 'switch' && isFanName(row) && row.kind !== 'socket') cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'switch' && (row.kind === 'socket' || isSocketName(row,devices[registry[row.id]?.device_id]))) cfg.sockets.push(item);
        else if (row.domain === 'climate') {
          cfg.climate.push(item);
          if ((row.attrs.hvac_modes || []).includes('heat') && !isAC(row)) heat.push({row,area});
        }
        else if (row.domain === 'media_player') { if (!camDevs.has(registry[row.id]?.device_id)) cfg.media.push(item); }
        else if (row.domain === 'vacuum') (cfg.devices ||= []).push({type:'vacuum',name:item.name,entity:row.id});
        else if (row.domain === 'cover') {
          const kind = this.coverKind(row,{type:row.kind});
          if (kind === 'gate' || kind === 'door') locks.push({entity:row.id,name:`${item.name} · ${area.name}`,...(dc === 'garage' || dc === kind ? {} : {type:kind})});
          else cfg.covers.push(kind === 'shade' ? item : {...item,type:kind});
        }
        else if (row.domain === 'lock') locks.push({entity:row.id,name:`${item.name} · ${area.name}`});
        // mapa odkurzacza (Dreame / Mova / Roborock: camera.…_map) to nie kamera
        else if (row.domain === 'camera') { if (!cleaners.has(registry[row.id]?.device_id) && !/(^|_)(map|mapa|karte|lidar)(_|$)/.test(row.id.split('.')[1])) areaCams.push(row); }
        // drzwi AGD zostają w pokoju, ale nie są oknem (Ochrona, „okno otwarte” w Klimacie)
        else if (row.appliance) cfg.sensors.push({...item,type:'door'});
        else if (row.domain === 'binary_sensor' && SEC[dc]) {
          cfg.sensors.push({...item,type:SEC[dc]});
          const key = {window:'windows',leak:'leaks',co:'co',motion:'motion'}[SEC[dc]];
          sec[key].push({entity:row.id,name:`${item.name} · ${area.name}`});
          const dev = registry[row.id]?.device_id; if (dev) secDevices.add(dev);
        }
      }
      // kamery: strumienie jednej kamery (High / Medium / Low, Clear / Fluent) jako jeden kafelek
      for (const {row,name} of this.pickCameras(areaCams)) {
        const label = short({...row,name},area.name);
        cfg.cameras.push({entity:row.id,name:label});
        cams.push({entity:row.id,name:label === area.name ? area.name : `${label} · ${area.name}`});
      }
      // AGD w obszarze: pralka, suszarka, zmywarka — urządzenie HA z czujnikiem stanu (i czasem do końca, postępem)
      const devs = devices, byDev = new Map();
      for (const row of area.rows) { const e = registry[row.id], dev = e?.device_id; if (!dev || e.hidden || e.hidden_by || e.disabled_by || !['sensor','binary_sensor','select','button','switch'].includes(row.domain)) continue; if (!byDev.has(dev)) byDev.set(dev,[]); byDev.get(dev).push(row); }
      for (const [dev,list] of byDev) {
        const d = devs[dev] || {}, label = fold(`${d.name_by_user || ''} ${d.name || ''} ${d.model || ''} ${list.map(r=>r.id).join(' ')}`);
        const hc = list.some(r=>/^home_connect/.test(registry[r.id]?.platform || ''));
        const kind = APPLIANCE_KINDS.find(([re])=>re.test(label))?.[1] || (hc ? HC_MODELS.find(([re])=>re.test(fold(d.model || '').replace(/\s+/g,'')))?.[1] : '');
        if (!kind) continue;
        const tk = r => String(registry[r.id]?.translation_key || '');
        const sens = list.filter(r=>r.domain === 'sensor');
        const pick = re => sens.find(r=>re.test(fold(`${r.id.split('.')[1]} ${tk(r)} ${r.name}`)));
        const cycle = r => Array.isArray(r.attrs.options) && r.attrs.options.some(o=>/^(run|running|in_use|finished|end|program_ended|delayedstart|delayed_start)$/.test(fold(o)));
        const status = sens.find(r=>APPLIANCE_STATUS_KEYS.test(tk(r))) || sens.find(cycle)
          || pick(/operation_state|machine_state|machine_status|job_state|program_phase|betriebszustand|(^|[_. ])(status|state|stan|phase|faza|operation|zustand)([_. ]|$)/) || pick(/program_progress/);
        if (!status) continue;
        // koniec programu (godzina) i pozostały czas to dwa różne wiersze
        const isTime = r => r.attrs.device_class === 'timestamp';
        const end = sens.find(r=>r !== status && APPLIANCE_END_KEYS.test(tk(r))) || sens.find(r=>r !== status && isTime(r) && /finish|end|koniec|zakoncz|ende|fertig/.test(fold(`${r.id} ${tk(r)} ${r.name}`)));
        const left = sens.find(r=>r !== status && APPLIANCE_LEFT_KEYS.test(tk(r))) || sens.find(r=>r !== status && r !== end && !isTime(r) && /remaining|pozosta|time_left|restzeit|verbleib/.test(fold(`${r.id} ${tk(r)} ${r.name}`)));
        const used = new Set([status,end,left].filter(Boolean));
        const startAt = list.find(r=>['sensor','number'].includes(r.domain) && !used.has(r) && APPLIANCE_START_KEYS.test(tk(r))) || list.find(r=>['sensor','number'].includes(r.domain) && !used.has(r) && /start_time|startzeit|delay(ed)?_start_time|godzina_startu/.test(fold(`${r.id} ${tk(r)} ${r.name}`)));
        const total = sens.find(r=>!used.has(r) && r !== startAt && APPLIANCE_TOTAL_KEYS.test(tk(r))) || sens.find(r=>!used.has(r) && r !== startAt && /duration|dauer|laufzeit|czas_trwania|elapsed|total_time/.test(fold(`${r.id} ${tk(r)} ${r.name}`)));
        const progress = sens.find(r=>r !== status && tk(r) === 'program_progress') || sens.find(r=>r !== status && /progress|postep|fortschritt/.test(fold(`${r.id} ${tk(r)} ${r.name}`)));
        const temp = kind === 'oven' ? sens.find(r=>r.attrs.device_class === 'temperature') : null;
        // sterowanie (Home Connect i podobne): wybór programu, start przez „aktywny program”, stop, drzwi, zgoda na zdalny start
        const by = (domain,keys,re,not) => list.find(r=>r.domain === domain && r !== not && keys.includes(tk(r))) || (re ? list.find(r=>r.domain === domain && r !== not && re.test(fold(`${r.id.split('.')[1]} ${tk(r)} ${r.name}`))) : null);
        const start = by('select',['active_program'],/active_program|aktives_programm|aktywny_program/) || by('button',['start','start_program','start_stop'],/(^|_)(start|starten|uruchom)(_program|_programm)?$/);
        const program = by('select',['selected_program','program','programs','program_select','washer_program','dryer_program','dishwasher_program'],/selected_program|ausgewahltes_programm|wybrany_program|(^|_)(program|programm|programme)(_|$)/,start);
        const stop = by('button',['stop_program','stop','cancel_program'],/stop_program|programm_stoppen|zatrzymaj_program|(^|_)(stop|stopp|stoppen|cancel|abbrechen)$/);
        const pause = by('button',['pause_program'],/pause_program|programm_pausieren/), resume = by('button',['resume_program'],/resume_program|programm_fortsetzen/);
        const door = list.find(r=>r.domain === 'binary_sensor' && (tk(r) === 'door' || r.attrs.device_class === 'door'));
        const remote = by('binary_sensor',['remote_start','remote_control_start_allowed','remote_control','remote_control_enabled'],/remote_start|fernstart|zdalny_start|remote_control/);
        const fallback = {washer:'Pralka',dryer:'Suszarka',dishwasher:'Zmywarka',coffee:'Ekspres do kawy',oven:'Piekarnik'}[kind];
        const ids = {start_time:startAt,duration:total,remaining:left,end_time:end,progress,temperature:temp,door,program,start,remote_start:remote,pause,resume,stop};
        (cfg.devices ||= []).push({type:kind,name:d.name_by_user || d.name || T(fallback),status:status.id,...Object.fromEntries(Object.entries(ids).filter(([,r])=>r).map(([k,r])=>[k,r.id]))});
      }
      // temperatura pokoju: ranking czujników (czujnik pokojowy z wilgotnością > mały czujnik > elektronika), wybór nie zależy
      // od chwilowej dostępności — niedostępny czujnik daje „—”, a nie przeskok na inny; bez czujnika: termostat pokoju
      const devOf = row => registry[row.id]?.device_id;
      // najpierw czujnik, który użytkownik sam ustawił dla obszaru w Home Assistant
      const chosen = id => { const r = byId.get(id); return r?.domain === 'sensor' ? r : null; };
      const temps = ranked(area.rows,'temperature'), t = chosen(area.tempRef) || temps[0];
      if (t) cfg.temperature = t.id;
      else { const c = cfg.climate.map(x=>byId.get(x.entity)).find(row=>row?.attrs.current_temperature != null); if (c) cfg.temperature = c.id; }
      const hums = ranked(area.rows,'humidity');
      const h = chosen(area.humRef) || hums.find(row=>t && devOf(t) && devOf(row) === devOf(t)) || hums[0];
      if (h) cfg.humidity = h.id;
      const best = (first,list) => [...new Set([first,...list].filter(Boolean).map(r=>r.id))].slice(0,12);
      candidates[area.id] = {temperature:best(t,temps),humidity:best(h,hums)};
      for (const key of ['lights','sockets','climate','media','sensors','cameras','covers']) if (!cfg[key].length) delete cfg[key];
      if (cfg.lights || cfg.sockets || cfg.climate || cfg.media || cfg.sensors || cfg.cameras || cfg.covers || cfg.devices || cfg.temperature) rooms.push(cfg);
      // pusty obszar HA (np. świeżo dodany): nie pokazujemy go, ale można do niego przenieść urządzenie w oknie urządzenia
      else spare.push({id:area.id,name:area.name,...(cfg.floor ? {floor:cfg.floor} : {})});
    }
    // baterie czujników ochrony (te encje bywają diagnostyczne, więc bez filtra kategorii)
    for (const row of byId.values()) {
      const e = registry[row.id];
      if (row.domain === 'sensor' && row.attrs.device_class === 'battery' && e?.device_id && secDevices.has(e.device_id) && !e.hidden && !e.disabled_by) sec.batteries.push({entity:row.id,name:row.name});
    }
    const alarm = [...byId.values()].find(row=>row.domain === 'alarm_control_panel' && usable(row));
    const anySec = sec.windows.length || sec.leaks.length || sec.co.length || sec.motion.length || cams.length || locks.length || alarm;
    const security = anySec ? Object.fromEntries(Object.entries({...sec,cameras:cams,locks,alarm:alarm?.id}).filter(([,v])=>Array.isArray(v) ? v.length : v)) : null;
    let heating = null;
    if (heat.length) {
      const floor = h => /podlog|floor|ufh/.test(fold(`${h.row.name} ${h.row.id}`));
      const thermo = h => /termostat|thermostat/.test(fold(`${h.row.name} ${h.row.id}`));
      // główny termostat: z konfiguracji, albo taki z trybem eco (np. Nest), albo pierwszy niepodłogowy
      const boilerPlatforms = /^(nest|ecobee|honeywell|evohome|opentherm_gw|ebusd|vaillant|viessmann|bosch|nibe|plugwise|netatmo|tado|google|homematicip_cloud|sensibo)$/;
      const roomPlatforms = /^(versatile_thermostat|better_thermostat|generic_thermostat|dual_smart_thermostat)$/;
      const score = h => { const p = registry[h.row.id]?.platform || ''; return (h.row.id === this.config?.climate_entity ? 100 : 0) + (boilerPlatforms.test(p) ? 20 : 0) - (roomPlatforms.test(p) ? 10 : 0) - (floor(h) ? 30 : 0) + ((h.row.attrs.preset_modes || []).includes('eco') ? 2 : 0); };
      const pick = [...heat].sort((a,b)=>score(b) - score(a))[0];
      // jeden obieg na pokój: termostat (albo głowica), podłogówka osobno
      const byArea = new Map();
      for (const h of heat) { if (!byArea.has(h.area.id)) byArea.set(h.area.id,[]); byArea.get(h.area.id).push(h); }
      const hRooms = [...byArea.values()].map(list=>{
        const area = list[0].area, floors = list.filter(floor), others = list.filter(h=>!floor(h));
        const main = others.find(h=>h.row.id === pick.row.id) || others.find(thermo) || others[0] || floors[0];
        const fl = floors.find(h=>h !== main);
        const room = rooms.find(r=>r.id === area.id);
        return {name:area.name,climate:main.row.id,sub:short(main.row,area.name),...(fl ? {floor_climate:fl.row.id} : {}),...(room?.humidity ? {humidity:room.humidity} : {})};
      });
      heating = {source:pick.row.id,source_name:short(pick.row,pick.area.name),rooms:hRooms};
    }
    return {rooms,spare,security_page:security,heating_page:heating,candidates};
  }

  // konfiguracja, która faktycznie działa: własna albo dobrana automatycznie
  effective() {
    const m = this.getModel(), a = this.auto || {};
    const out = {rooms:m.roomsCfg};
    if (this.config?.labels) out.labels = this.config.labels;
    const sec = this.config?.security_page || this.config?.security || a.security_page;
    const heat = this.config?.heating_page || a.heating_page;
    if (sec) out.security_page = sec;
    if (heat) out.heating_page = heat;
    return out;
  }

  row(id) { return id ? this.getModel().byId.get(id) : undefined; }
  canControl(row) { return Boolean(row) && ['light','switch','fan','input_boolean','cover','climate','media_player','lock','vacuum','humidifier','water_heater','valve','siren','button','input_button','scene','script','number','select'].includes(row.domain); }
  securityKind(row) { return Boolean(row) && (['lock','alarm_control_panel','camera'].includes(row.domain) || row.domain === 'binary_sensor' && (securityClasses.has(row.attrs.device_class) || openingClasses.has(row.attrs.device_class))); }
  uiPrefs() { const u = this.prefs().ui; return isObj(u) ? u : {}; }
  readOnly(id) { const o = this.prefs().entities[id]; return isObj(o) && o.readonly === true; }

  isLight(row) {
    if (this.config?.exclude_lights?.includes(row.id) || row.hidden) return false;
    if (this.lightIds) return this.lightIds.has(row.id);
    if (row.kind === 'light' || row.kind === 'fan') return row.kind === 'light';
    if (row.kind === 'other') return false;
    if (row.domain === 'light') return true;
    if (row.domain !== 'switch') return false;
    if (Array.isArray(this.config?.light_switches)) return this.config.light_switches.includes(row.id);
    return /light|oswietl|swiatl|lampa|lampka/.test(fold(`${row.name} ${row.id}`)) && !notLight(row);
  }

  // wynik czujnika temperatury / wilgotności jako kandydata na odczyt pokoju; null = się nie nadaje
  climateSensorScore(row,kind,ctx) {
    if (row.domain !== 'sensor' || row.attrs.device_class !== kind || row.vehicle) return null;
    const e = ctx.registry[row.id];
    if (!e || e.entity_category || e.hidden || e.hidden_by || e.disabled_by || SYSTEM_PLATFORMS.test(e.platform || '') || CHARGER_PLATFORMS.test(e.platform || '') || e.device_id && ctx.machines?.has(e.device_id)) return null;
    const dev = e.device_id ? ctx.devices[e.device_id] : null;
    if (NOT_ROOM.test(fold(`${row.name} ${row.id.split('.')[1]} ${dev?.name_by_user || ''} ${dev?.name || ''}`))) return null;
    // wartość poza zakresem pokoju (sonda lodówki, piekarnik) odpada; brak wartości (niedostępny) nie zmienia wyboru
    if (roomRange(row.state,row.attrs) === 'out') return null;
    let score = 0;
    if (e.device_id && ctx.measures[kind === 'temperature' ? 'humidity' : 'temperature'].has(e.device_id)) score += 40;
    const n = e.device_id ? ctx.devCount.get(e.device_id) || 0 : 0;
    if (n && n <= 6) score += 20; else if (n > 12) score -= 30;
    if (e.area_id) score += 10;
    if (row.attrs.state_class === 'measurement') score += 5;
    // zawsze po zwykłym czujniku (0 i więcej), ale przed elektroniką (poniżej −1)
    return e.device_id && ctx.openings?.has(e.device_id) ? score / 100 - 1 : score;
  }

  // zapas dla pokoju bez konfiguracji: pierwszy działający czujnik, który nie jest elektroniką ani wartością spoza pokoju
  isRoomTemp(row) {
    if (row.domain !== 'sensor' || row.attrs.device_class !== 'temperature' || !available(row) || row.vehicle) return false;
    const e = this._hass?.entities?.[row.id];
    if (e?.entity_category || SYSTEM_PLATFORMS.test(e?.platform || '')) return false;
    if (NOT_ROOM.test(fold(`${row.name} ${row.id.split('.')[1]}`))) return false;
    const value = Number(row.state);
    return Number.isFinite(value) && value > -30 && value < 45;
  }

  // termostat na kafelku „Klimat” ekranu Dom: `climate_entity`, potem źródło ogrzewania, potem pierwszy termostat
  // grzewczy (nie klimatyzator), na końcu jakikolwiek — nigdy klimatyzacja samochodu
  mainClimate() {
    const want = this.row(this.config?.climate_entity);
    if (want?.domain === 'climate') return want;
    const src = this.row(this.heatCfg()?.source);
    if (src?.domain === 'climate' && !src.vehicle) return src;
    const list = this.getModel().rows.filter(r=>r.domain === 'climate' && !r.vehicle && !r.hidden && available(r));
    return list.find(r=>!(r.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m))) || list[0];
  }

  // wartość z encji: "sensor.x", "climate.y" (current_temperature) albo "climate.y#atrybut"
  reading(ref, attr = 'current_temperature') {
    if (!ref) return null;
    const [id,key] = String(ref).split('#');
    const row = this.row(id);
    if (!available(row)) return null;
    const value = key ? row.attrs[key] : row.domain === 'climate' ? row.attrs[attr] : row.state;
    if (value == null || typeof value === 'boolean' || String(value).trim() === '') return null;
    return Number.isFinite(Number(value)) ? Number(value) : null;
  }

  roomTemp(room) {
    if (room.cfg) {
      if (room.cfg.temperature) return this.reading(room.cfg.temperature);
      const temperatures = listOf(room.cfg.climate).map(item=>this.reading(item.entity));
      const temperature = temperatures.find(Number.isFinite);
      if (temperature != null) return temperature;
    }
    const climate = room.rows.find(row=>row.domain === 'climate' && available(row) && row.attrs.current_temperature != null);
    if (climate) return Number(climate.attrs.current_temperature);
    const temp = room.rows.find(row=>this.isRoomTemp(row));
    return temp ? Number(temp.state) : null;
  }

  // tryb temperatury domu z Ustawień (konto HA, `rooms['@climate']`): termostat (domyślnie, jak dotąd), jedno
  // pomieszczenie, średnia wszystkich albo wybranych. Wykluczenie ze średniej (`rooms[id].avg = false`) niczego nie ukrywa.
  climatePref() {
    const o = this.roomPrefs('@climate');
    return {mode:['thermostat','room','all','selected'].includes(o.mode) ? o.mode : 'thermostat',room:typeof o.room === 'string' ? o.room : ''};
  }
  roomInAvg(id) { return this.roomPrefs(String(id)).avg !== false; }
  houseTemp() {
    return this.memo('houseTemp',()=>{
      const unit = this.tempUnit(), F = unit === '°F';
      const ok = v => typeof v === 'number' && Number.isFinite(v) && (F ? v > -40 && v < 150 : v > -40 && v < 65);
      const seen = new Set();
      const rooms = this.getModel().rooms.filter(r=>r.id !== '__unassigned' && !seen.has(r.id) && seen.add(r.id))
        .map(r=>{ const t = this.roomTemp(r); return {id:r.id,name:this.displayText(r.name),t:ok(t) ? t : null}; });
      const avg = list => { const used = list.filter(x=>x.t != null); return {value:used.length ? used.reduce((a,x)=>a + x.t,0) / used.length : null,count:used.length,used}; };
      const p = this.climatePref(), thermo = this.mainClimate();
      if (p.mode === 'room') { const room = rooms.find(x=>x.id === p.room); if (room) return {mode:'room',unit,rooms,room,value:room.t,count:room.t != null ? 1 : 0,used:room.t != null ? [room] : []}; }
      if (p.mode === 'selected') return {mode:'selected',unit,rooms,...avg(rooms.filter(x=>this.roomInAvg(x.id)))};
      if (p.mode === 'all') return {mode:'all',unit,rooms,...avg(rooms)};
      if (p.mode === 'thermostat' && thermo) { const t = this.reading(thermo.id); return {mode:'thermostat',unit,rooms,thermo,value:ok(t) ? t : null,count:0,used:[]}; }
      // brak termostatu: temperatury pomieszczeń (bez tych, które użytkownik wyłączył ze średniej)
      return {mode:'auto',unit,rooms,...avg(rooms.filter(x=>this.roomInAvg(x.id)))};
    });
  }
  houseTempNote(h) {
    if (h.value == null) return T('Brak odczytów temperatury');
    if (h.mode === 'room') return h.room.name;
    return `${T('średnia')} · ${plN(h.count,'pomieszczenie','pomieszczenia','pomieszczeń')}`;
  }
  // kafelek Klimat bez termostatu albo w trybie średniej: sama temperatura, bez przycisków −/+
  houseTempBody(h) {
    return `<span class="value">${h.value != null ? escapeHTML(format(h.value,h.unit)) : '—'}</span><small>${escapeHTML(this.houseTempNote(h))}</small>`;
  }
  houseTempTile() {
    const h = this.houseTemp(), p = this.climatePref(), thermo = this.mainClimate();
    const mode = (k,label,glyph) => `<button class="preset" data-act="clim-mode" data-mode="${k}" aria-pressed="${p.mode === k}">${icon(glyph)}${T(label)}</button>`;
    const temp = x => x.t != null ? format(x.t,h.unit) : T('Brak odczytu');
    let list = '';
    if (p.mode === 'room') list = `<div class="modes">${h.rooms.map(x=>`<button class="preset" data-act="clim-room" data-val="${escapeHTML(x.id)}" aria-pressed="${p.room === x.id}">${escapeHTML(x.name)} · ${escapeHTML(temp(x))}</button>`).join('')}</div>`;
    if (p.mode === 'selected') list = `<div class="card-list">${h.rooms.map(x=>{ const on = this.roomInAvg(x.id);
      return `<div class="f1-row${on ? '' : ' done'}">${icon(roomIcon(x.name))}<div><b>${escapeHTML(x.name)}</b><small>${escapeHTML(temp(x))}</small></div><button class="toggle" data-act="clim-avg" data-val="${escapeHTML(x.id)}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Pomiń w średniej: {n}' : 'Licz w średniej: {n}',{n:x.name}))}">${icon('power')}</button></div>`; }).join('')}</div>`;
    const now = h.value != null ? `${format(h.value,h.unit)} · ${h.mode === 'thermostat' ? this.labelFor(h.thermo) : this.houseTempNote(h)}` : T('Brak odczytów temperatury');
    return `<article class="tile wide-tile" id="house-temp"><span class="label">${icon('thermo')}${T('Temperatura domu')}</span><div class="card-body">
      <p class="note-line">${T('Co pokazuje kafelek Klimat na Domu, pigułka pod powitaniem i nagłówek zakładki Klimat.')}</p>
      <div class="modes">${mode('thermostat','Termostat','thermo')}${mode('room','Jedno pomieszczenie','rooms')}${mode('all','Średnia wszystkich','spark')}${mode('selected','Średnia wybranych','tune')}</div>
      ${p.mode === 'thermostat' && !thermo ? `<p class="note-line">${T('Nie ma termostatu, więc Aura pokazuje średnią temperaturę pomieszczeń.')}</p>` : ''}
      ${p.mode === 'room' && !h.rooms.some(x=>x.id === p.room) ? `<p class="note-line">${T('Wybierz pomieszczenie.')}</p>` : ''}${list}
      ${p.mode === 'selected' ? `<p class="note-line">${T('Pomieszczenie pominięte w średniej zostaje widoczne w Pokojach i w Klimacie.')}</p>` : ''}
      <div class="device-rows"><div><span>${T('Teraz')}</span><b>${escapeHTML(now)}</b></div></div>
      <p class="note-line">${T('Zapis: Twoje konto HA.')}</p></div></article>`;
  }
  roomLights(room) { return room.rows.filter(row=>(!room.lightIds || room.lightIds.has(row.id)) && this.isLight(row) && available(row)); }

  energyRate(row) {
    if (!available(row) || row.state == null || String(row.state).trim() === '') return null;
    let value = Number(row.state), unit = String(row.attrs.unit_of_measurement ?? '').trim();
    if (!Number.isFinite(value) || !unit || /[<>&"']/.test(unit)) return null;
    // złotówki za MWh (np. RCE z PSE) przeliczone na kWh, jak taryfa; inne waluty zostają w jednostce z HA
    const perMWh = unit.match(/^(PLN|zł)\s*\/\s*MWh$/i);
    if (perMWh) { value /= 1000; unit = `${perMWh[1]}/kWh`; }
    const british = /^(GBP|£)\s*\/\s*kWh$/.test(unit);
    const pennies = /^(GBp|p|pence)\s*\/\s*kWh$/.test(unit);
    const pence = british ? value * 100 : pennies ? value : null;
    const prefs = this.prefs().energy;
    const zloty = /^(PLN|zł)\s*\/\s*kWh$/i.test(unit);
    const grosz = /^(gr\.?|grosz|grosze|groszy)\s*\/\s*kWh$/i.test(unit);
    if (pence != null && prefs.rate_gbp === 'major') return {text:`${rateNumber.format(pence / 100)} GBP/kWh`,pence};
    if ((zloty || grosz) && prefs.rate_pln === 'major') return {text:`${rateNumber.format(grosz ? value / 100 : value)} PLN/kWh`,pence};
    if ((zloty || grosz) && prefs.rate_pln === 'minor') return {text:`${rateNumber.format(zloty ? value * 100 : value)} gr/kWh`,pence};
    return {text:`${rateNumber.format(pence ?? value)} ${pence == null ? unit : 'p/kWh'}`, pence};
  }

  securityConfig() {
    return this.memo('security',()=>{
      const c = this.config?.security_page || this.config?.security || this.auto?.security_page;
      if (!c) return null;
      const E = this.prefs().entities, out = {...c};
      for (const key of ['windows','motion','leaks','co','batteries','locks','cameras']) if (c[key]) out[key] = this.applyItems(c[key],key,E);
      if (out.alarm && isObj(E[out.alarm]) && (E[out.alarm].hidden || E[out.alarm].nosec)) delete out.alarm;
      return out;
    });
  }

  // słabe baterie czujników: lista z Ochrony, a bez niej czujniki baterii w % całego domu (bez telefonów i aut)
  batteryLow() { const v = Number(this.securityConfig()?.battery_low); return Number.isFinite(v) && v > 0 ? v : 20; }
  // wyciszona bateria (okno „Słabe baterie”) nie liczy się do chipa na ekranie głównym; w Ochronie nadal jest widoczna
  batteryMuted(id) { const o = this.prefs().entities[id]; return isObj(o) && o.batmute === true; }
  batteryChipOn() { return this.uiPrefs().battery_chip !== 'off'; }
  lowBatteries(rows) {
    const cfg = this.securityConfig(), reg = this._hass?.entities || {}, low = this.batteryLow();
    const list = cfg?.batteries ? listOf(cfg.batteries).map(i=>this.row(i.entity)).filter(Boolean)
      : rows.filter(r=>r.domain === 'sensor' && r.attrs.device_class === 'battery' && /%/.test(r.attrs.unit_of_measurement || '') && !r.vehicle && !r.hidden && reg[r.id]?.platform !== 'mobile_app' && !reg[r.id]?.hidden);
    return list.filter(r=>available(r) && Number.isFinite(Number(r.state)) && Number(r.state) < low).sort((a,b)=>Number(a.state) - Number(b.state));
  }
  // dym, czad, gaz i zalanie w całym domu (bez encji ukrytych w HA albo w Aurze), także spoza sekcji Ochrona
  lifeAlarms(rows) {
    const reg = this._hass?.entities || {};
    return rows.filter(r=>!r.hidden && r.domain === 'binary_sensor' && r.state === 'on' && LIFE_CLASSES.has(r.attrs.device_class) && !reg[r.id]?.hidden && !reg[r.id]?.hidden_by);
  }
  securityRows(rows) {
    const cfg = this.securityConfig();
    if (!cfg) return rows.filter(row=>!row.vehicle && !row.hidden && !row.appliance && !this.prefs().entities[row.id]?.nosec && (['alarm_control_panel','lock','camera'].includes(row.domain) || securityClasses.has(row.attrs.device_class)));
    const ids = new Set([cfg.alarm,...['windows','motion','leaks','co'].flatMap(key=>listOf(cfg[key]).map(item=>item.entity))].filter(Boolean));
    return [...ids].map(id=>this.row(id)).filter(Boolean);
  }

  stateText(row) {
    if (row?.domain === 'cover' && available(row) && row.attrs.current_position != null && row.state !== 'closed') return `${stl(row.state)} · ${Math.round(Number(row.attrs.current_position))}%`;
    if (!row) return T('Brak encji');
    if ((row.domain === 'event' || row.domain === 'scene' || row.attrs.device_class === 'timestamp') && available(row) && !Number.isNaN(Date.parse(row.state))) return `${row.attrs.device_class === 'timestamp' && Date.parse(row.state) > Date.now() ? T('O') : T('Ostatnio')} ${this.time(Date.parse(row.state))}`;
    if (row.domain === 'binary_sensor' && row.state === 'on') {
      if (openingClasses.has(row.attrs.device_class)) return T('Otwarte');
      if (criticalClasses.has(row.attrs.device_class)) return T('Wykryto');
      if (['motion','occupancy','presence'].includes(row.attrs.device_class)) return T('Wykryto obecność');
      if (row.attrs.device_class === 'problem') return 'Problem';
    }
    if (row.domain === 'binary_sensor' && row.state === 'off') {
      if (securityClasses.has(row.attrs.device_class) || row.attrs.device_class === 'presence') return T(openingClasses.has(row.attrs.device_class) ? 'Zamknięte' : 'Brak wykrycia');
      if (row.attrs.device_class === 'problem') return 'OK';
    }
    if (row.domain === 'climate' && row.attrs.current_temperature != null) return `${format(row.attrs.current_temperature,this.tempUnit())} · ${stl(row.attrs.hvac_action || row.state)}`;
    if (row.domain === 'weather' && row.attrs.temperature != null) return `${format(row.attrs.temperature,row.attrs.temperature_unit || '°C')} · ${stl(row.state)}`;
    if (row.domain === 'media_player' && available(row) && row.attrs.media_title) return `${stl(row.state)} · ${row.attrs.media_title}`;
    if (row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null) return `${T('Wł.')} · ${Math.round(row.attrs.brightness / 2.55)}%`;
    // tekst z datą i godziną bez klasy „timestamp” (np. 2026-10-15T14:36:42.891+00:00) jako czytelna data
    if (available(row) && /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(String(row.state)) && Number.isFinite(Date.parse(row.state))) return this.when(Date.parse(row.state));
    if (row.attrs.unit_of_measurement && available(row) && Number.isFinite(Number(row.state))) return /gbp|£|eur|€/i.test(row.attrs.unit_of_measurement) ? money(row) : format(row.state,row.attrs.unit_of_measurement);
    return stateLabels[row.state] ? stl(row.state) : this.displayText(row.state) || T('Brak stanu');
  }

  tempUnit() { return this._hass?.config?.unit_system?.temperature || '°C'; }

  /* ---------- moc: historia + wykres ---------- */
  trackPower(row) {
    if (this.powerId !== row.id) { this.powerId = row.id; this.powerLog = []; void this.loadPowerHistory(row.id); }
    const v = Number(row.state);
    if (!Number.isFinite(v)) return;
    const last = this.powerLog.at(-1);
    if (last && last.v === v && Date.now() - last.t < 60000) return;
    this.powerLog.push({t:Date.now(),v});
    if (this.powerLog.length > 120) this.powerLog.shift();
  }

  async loadPowerHistory(id) {
    if (!this._hass?.callWS) return;
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now() - 3 * 3600e3).toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true,significant_changes_only:false});
      const pts = (res?.[id] || []).map(p=>({t:(p.lu ?? p.lc) * 1000,v:Number(p.s)})).filter(p=>Number.isFinite(p.v) && Number.isFinite(p.t));
      if (this.powerId !== id || !pts.length) return;
      const step = Math.ceil(pts.length / 90);
      this.powerLog = [...pts.filter((_,i)=>i % step === 0),...this.powerLog].sort((a,b)=>a.t - b.t).slice(-120);
      this.queue();
    } catch {}
  }

  spark() {
    const log = this.powerLog;
    if (log.length < 3) return '';
    const vs = log.map(p=>p.v), min = Math.min(...vs), span = Math.max(...vs) - min || 1;
    const t0 = log[0].t, tspan = log.at(-1).t - t0 || 1;
    const d = log.map((p,i)=>`${i ? 'L' : 'M'}${((p.t - t0) / tspan * 100).toFixed(2)} ${(38 - (p.v - min) / span * 34).toFixed(2)}`).join('');
    return `<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hot)" stop-opacity=".32"/><stop offset="1" stop-color="var(--hot)" stop-opacity="0"/></linearGradient></defs><path d="${d}L100 40L0 40Z" fill="url(#spark-fill)"/><path class="line" d="${d}"/></svg>`;
  }

  // stan licznika energii: wartość w kWh i okres (utility_meter), np. „2,689 kWh · w tym miesiącu”
  meterKwh(r) { const k = ENERGY_UNIT[fold(r?.attrs.unit_of_measurement || '')], v = Number(r?.state); return available(r) && k && Number.isFinite(v) ? v * k : null; }
  meterPeriod(r) {
    const p = r?.attrs.meter_period;
    if (METER_PERIOD[p]) return {key:p,label:T(METER_PERIOD[p])};
    const reset = Date.parse(r?.attrs.last_reset || '');
    if (Number.isFinite(reset)) return {key:`reset:${new Date(reset).toDateString()}`,label:T('od {d}',{d:new Date(reset).toLocaleDateString(loc(),{day:'numeric',month:'short'})})};
    return {key:'',label:''};
  }
  meterText(r) { const v = this.meterKwh(r); return [format(v == null ? null : +v.toFixed(3),'kWh'),this.meterPeriod(r).label].filter(Boolean).join(' · '); }
  // zużycie pod mocą na karcie Energia: czujniki z Ustawień, a bez nich liczniki miesięczne utility_meter jednego źródła
  // (wszystkie taryfy razem). Sumowane tylko kWh z tego samego okresu; grupa i jej składowe, a także licznik bez taryfy
  // obok taryf tego samego źródła nie są liczone dwa razy. Brak odczytu któregoś czujnika = brak sumy (bez zaniżonej liczby).
  usageEnergy({auto = false} = {}) {
    const own = auto ? [] : [...new Set(strList(this.prefs().energy.usage_energy))];
    let ids = own;
    if (!ids.length) {
      const meters = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && r.attrs.meter_period === 'monthly' && typeof r.attrs.source === 'string' && fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT);
      const sources = [...new Set(meters.map(r=>r.attrs.source))];
      const grid = new Set((this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'grid').flatMap(x=>Array.isArray(x.flow_from) ? x.flow_from.map(f=>f?.stat_energy_from) : [x.stat_energy_from]).filter(Boolean));
      const fromGrid = sources.filter(x=>grid.has(x));
      const source = fromGrid.length === 1 ? fromGrid[0] : sources.length === 1 ? sources[0] : null;
      ids = source ? meters.filter(r=>r.attrs.source === source).map(r=>r.id) : [];
    }
    if (auto) return ids.length ? {ids} : null;
    const rows = ids.map(id=>this.row(id)).filter(Boolean);
    if (!rows.length) return null;
    const children = (id,seen = new Set())=>{ if (seen.has(id)) return []; seen.add(id); const m = this.row(id)?.attrs.entity_id; return (Array.isArray(m) ? m : []).flatMap(x=>[x,...children(x,seen)]); };
    const inGroup = new Set(rows.flatMap(r=>children(r.id)));
    const tariffSources = new Set(rows.filter(r=>r.attrs.tariff && r.attrs.source).map(r=>`${r.attrs.source}|${r.attrs.meter_period}`));
    const period = this.meterPeriod(rows[0]).key;
    const used = rows.filter(r=>!inGroup.has(r.id) && !(!r.attrs.tariff && r.attrs.source && tariffSources.has(`${r.attrs.source}|${r.attrs.meter_period}`)) && this.meterPeriod(r).key === period);
    const values = used.map(r=>this.meterKwh(r));
    if (!used.length || values.some(v=>v == null)) return null;
    const kwh = +values.reduce((a,b)=>a + b,0).toFixed(3);
    return {kwh,label:this.meterPeriod(used[0]).label,ids:used.map(r=>r.id),skipped:rows.length - used.length};
  }

  powerRow(rows) {
    // czujnik wybrany w Ustawieniach (np. pobór z sieci zamiast poboru domu) ma pierwszeństwo przed YAML i wykrywaniem
    const own = this.row(this.uiPrefs().energy_tile);
    if (own) return own;
    const id = this.config?.power_entity || this.config?.energy_page?.power || this.config?.energy?.power;
    return this.row(id) || rows.find(row=>row.attrs.device_class === 'power' && /^(sensor\.)((house|home|mains|grid)_(power|active_power)|power_(house|home|mains|grid))$/.test(row.id) && available(row));
  }

  /* ---------- karty „Teraz” ---------- */
  overview(rows,rooms) {
    const lights = rows.filter(row => this.isLight(row));
    const lightsOn = lights.filter(row=>row.state === 'on');
    const climate = rows.filter(row=>row.domain === 'climate' && available(row) && !row.vehicle);
    const climateRow = this.mainClimate();
    const energy = this.powerRow(rows);
    const priceId = this.config?.price_entity || this.config?.energy_page?.el_rate;
    const price = this.row(priceId) || rows.find(row=>row.domain === 'sensor' && available(row) && /\/\s*[kmg]?wh$/i.test(String(row.attrs.unit_of_measurement || '').trim()) && /agile|tariff|taryfa|octopus.*(rate|price)/.test(row.search));
    const flow = this.energyNow();
    const flowHome = !energy && flow?.home != null ? flow.home : null;
    const power = available(energy) ? format(energy.state,energy.attrs.unit_of_measurement || 'W') : flowHome != null ? fmtW(flowHome) : '';
    const car = (flow?.evs || this.evList().map(ev=>this.evState(ev))).find(e=>e.soc != null);
    const flowNote = [flow?.solar != null && flow.src.solar.length && `${T('PV')} ${fmtW(flow.solar)}`,flow?.soc != null && `${T('magazyn')} ${format(flow.soc)}%`,car && `${T('auto')} ${format(car.soc)}%${car.charging ? ` · ${T('ładuje')}` : ''}`].filter(Boolean).join(' · ');
    const security = this.securityRows(rows);
    const urgent = [...new Set([...security.filter(row=>(criticalClasses.has(row.attrs.device_class) && row.state === 'on') || row.state === 'triggered'),...this.lifeAlarms(rows)])];
    const alarm = security.find(row=>row.domain === 'alarm_control_panel' && available(row));
    const configuredOpenings = listOf(this.securityConfig()?.windows).map(item=>this.row(item.entity));
    const openings = configuredOpenings.length ? configuredOpenings : security.filter(row=>row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class));
    const open = openings.filter(row=>openingReading(row) === 'open');
    const weather = rows.find(row=>row.id === this.config?.weather_entity && row.domain === 'weather' && available(row)) || rows.find(row=>row.domain === 'weather' && available(row));
    const heating = climate.some(row=>row.attrs.hvac_action === 'heating');
    const unit = this.tempUnit();
    const temperature = climateRow?.attrs.current_temperature;
    const powerUnit = energy?.attrs.unit_of_measurement || 'W';
    const watts = available(energy) && Number.isFinite(Number(energy.state)) ? Number(energy.state) * (/^kW$/i.test(powerUnit) ? 1000 : 1) : flowHome;
    if (available(energy)) this.trackPower(energy);

    // nastrój kuli: kolor = temperatura w pokojach, tempo = pobór, alarm = czerwień
    const temps = rooms.map(room=>this.roomTemp(room)).filter(Number.isFinite).map(t=>unit === '°F' ? (t - 32) * 5 / 9 : t);
    const avg = temps.length ? temps.reduce((a,b)=>a + b,0) / temps.length : 21;
    const h = this.hour();
    const mood = urgent.length ? 'alert' : (h >= 23 || h < 6) && !lightsOn.length ? 'night' : climateRow?.attrs.hvac_action === 'heating' || (watts ?? 0) > 1500 ? 'active' : 'calm';
    const chips = [];
    if (urgent.length) chips.push(['shield',`${T('Wykryto alarm')}: ${urgent.slice(0,3).map(r=>this.labelFor(r)).join(', ')}${urgent.length > 3 ? ` ${T('i {n} więcej',{n:urgent.length - 3})}` : ''}`]);
    if (lights.some(available)) chips.push(['light',`${lightsOn.length} ${T('wł.')}`]);
    const mainHeats = climateRow?.attrs.hvac_action === 'heating';
    const roomsCall = !mainHeats && climate.some(row=>row !== climateRow && (row.attrs.hvac_action === 'heating' || Number(row.attrs.valve_open_percent) > 0));
    const houseT = this.houseTemp();
    if (houseT.mode === 'thermostat') { if (temperature != null) chips.push(['thermo',`${format(temperature,unit)}${mainHeats ? ` · ${T('grzeje')}` : roomsCall ? ` · ${T('pokoje proszą o ciepło')}` : ''}`]); }
    else if (houseT.value != null) chips.push(['thermo',`${format(houseT.value,unit)} · ${houseT.mode === 'room' ? houseT.room.name : T('średnia')}${mainHeats ? ` · ${T('grzeje')}` : roomsCall ? ` · ${T('pokoje proszą o ciepło')}` : ''}`]);
    if (power) chips.push(['bolt',power]);
    const f1c = this.f1Chip();
    if (f1c) chips.push(['flag',f1c]);
    const fbc = this.footballChip();
    if (fbc) chips.push(['ball',fbc]);
    const calNext = this.tabVisible('calendar') ? (this.calEventsSorted() || []).find(e=>!e.allDay && this.dayDiff(e.k) === 0) : null;
    const people = this.peopleRows();
    if (people.length) chips.push(['person',T('W domu {n}/{m}',{n:people.filter(r=>r.state === 'home').length,m:people.length})]);
    const cs = this.coverSummary();
    const overviewKeys = this.homeCards().filter(c=>c.on).map(c=>c.key);
    if (cs && !overviewKeys.includes('covers')) chips.push(['blinds',cs.text]);
    if (calNext) chips.push(['calendar',`${calNext.t <= Date.now() ? T('Teraz') : this.time(calNext.t)} · ${calNext.summary || ''}`]);
    const binsVisible = this.tabVisible('bins');
    const binNext = binsVisible ? this.binCollections()[0] : null;
    if (binNext && binNext.n <= 1) chips.push(['bin',`${T(binNext.n === 0 ? 'Kosze dziś' : 'Kosze jutro')}: ${andList(binNext.bins.map(b=>b.adj))}`]);
    const weak = this.batteryChipOn() ? this.lowBatteries(rows).filter(r=>!this.batteryMuted(r.id)) : [], deaf = [...new Set([...security.filter(row=>!available(row)),...listOf(this.securityConfig()?.locks).map(i=>this.row(i.entity)).filter(r=>r && !available(r))])];
    const few = list => `${list.slice(0,3).map(r=>this.labelFor(r)).join(', ')}${list.length > 3 ? ` ${T('i {n} więcej',{n:list.length - 3})}` : ''}`;
    if (weak.length) chips.push(['bolt',plN(weak.length,'słaba bateria','słabe baterie','słabych baterii'),'battery-list']);
    if (deaf.length) chips.push(['sensor',T('{n} bez odczytu',{n:deaf.length})]);
    const brief = [lights.some(available) && `${T('Światła')} · ${lightsOn.length} ${T('wł.')}`,mainHeats ? T('Ogrzewanie pracuje') : roomsCall && T('Pokoje proszą o ciepło'),urgent.length && T('Wykryto alarm'),
      weak.length && `${cap(plN(weak.length,'słaba bateria','słabe baterie','słabych baterii'))}: ${few(weak)}`,deaf.length && `${T('Brak odczytu')}: ${few(deaf)}`].filter(Boolean).join(' / ');
    this.snapshot = {
      brief:brief || T('Stan urządzeń i pomieszczeń'), weather:weather ? [this.stateText(weather),(()=>{ const a = this.airSummary(); return a?.level != null ? `${T('jakość powietrza')}: ${T(AQ_LEVELS[a.level]).toLowerCase()}` : ''; })()].filter(Boolean).join(' · ') : '', power, chips, mood,
      hue:mood === 'alert' ? 6 : Math.round(210 + Math.min(1,Math.max(0,(avg - 16) / 6)) * 175) % 360,
      tempo:mood === 'alert' ? 1.6 : watts == null ? 6.5 : Math.round(Math.max(2.2,Math.min(6.5,6.5 - watts / 700)) * 4) / 4,
      caption:T({alert:'Uwaga',night:'Dom odpoczywa',active:'Dom pracuje',calm:'Spokojnie'}[mood]),
    };

    const roomsOn = [...new Set(lightsOn.map(row=>row.roomName).filter(name=>name !== T('Bez pokoju')))];
    const lightsBody = `<span class="value">${lights.some(available) ? `${lightsOn.length} ${T('wł.')}` : '—'}</span><small>${T('{n} w pokojach',{n:plN(lights.length,'światło','światła','świateł')})}</small>
      ${roomsOn.length ? `<div class="tags">${roomsOn.slice(0,4).map(name=>`<span class="tag">${escapeHTML(this.displayText(name))}</span>`).join('')}</div>` : ''}
      ${lightsOn.length ? `<button class="mini" data-act="all-off" ${this.pending.has('all-off') ? 'disabled' : ''}>${icon('power')}${T('Zgaś wszystkie')}</button>` : ''}`;

    const rate = this.energyRate(price), pence = rate?.pence;
    const usage = this.usageEnergy();
    const cheap = this.config?.price_cheap ?? 15, dear = this.config?.price_expensive ?? 25;
    const priceLevel = pence != null && pence < cheap ? ['var(--good)',T('tanio')] : pence != null && pence < dear ? ['var(--warn)',T('średnio')] : ['var(--bad)',T('drogo')];
    const energyBody = `<span class="value">${escapeHTML(power || '—')}</span>${this.spark()}${rate ? `<span class="price"${pence == null ? '' : ` style="color:${priceLevel[0]}"`}>${pence == null ? '' : '<i></i>'}${escapeHTML(rate.text)}${pence == null ? '' : ` · ${priceLevel[1]}`}</span>` : `<small>${escapeHTML(energy ? this.labelFor(energy) : flowHome != null ? T('Pobór domu') : T('Brak czujnika mocy'))}</small>`}${usage ? `<small class="usage">${escapeHTML([format(usage.kwh,'kWh'),usage.label].filter(Boolean).join(' · '))}</small>` : ''}${flowNote ? `<small>${escapeHTML(flowNote)}</small>` : ''}`;

    const missing = security.filter(row=>!available(row));
    const configuredEntrances = listOf(this.securityConfig()?.locks);
    const entranceRows = configuredEntrances.map(item=>this.row(item.entity));
    const entrances = entranceRows.filter(Boolean);
    const entrancesMissing = entranceRows.some(row=>['unknown','unavailable'].includes(entranceReading(row)));
    missing.push(...entrances.filter(r=>['unknown','unavailable'].includes(entranceReading(r)) && !missing.includes(r)));
    const openingsMissing = openings.filter(row=>['unknown','unavailable'].includes(openingReading(row))).length;
    const nameOf = row => this.labelFor(row);
    const securityNote = urgent.length ? urgent.map(nameOf).join(', ') : open.length ? `${T('Otwarte')}: ${open.map(nameOf).join(', ')}`
      : !openings.length ? plN(security.length,'czujnik','czujniki','czujników') : T(openingsMissing ? 'Brak odczytu okien' : 'Okna zamknięte');
    const missingNote = missing.length ? `<small class="warn">${T('Brak odczytu')}: ${escapeHTML(missing.slice(0,3).map(nameOf).join(', '))}${missing.length > 3 ? ` ${T('i {n} więcej',{n:missing.length - 3})}` : ''}</small>` : '';
    const guard = this.row(this.securityConfig()?.guard);
    const guardName = guard && available(guard) ? this.displayText(this.securityConfig()?.guard_options?.[guard.state]?.name || guard.state) : '';
    const unlocked = entrances.filter(r=>r.domain === 'lock' ? ['unlocked','open','jammed'].includes(r.state) : ['open','opening'].includes(r.state));
    const lockedAll = entranceRows.length > 0 && entranceRows.every(row=>entranceReading(row) === 'closed');
    const securityValue = urgent.length ? 'Alarm!' : entrancesMissing ? T('Niepełne dane') : guardName || ((!alarm || alarm.state === 'disarmed') && lockedAll ? T('Zaryglowane') : alarm ? (alarmShort[alarm.state] ? T(alarmShort[alarm.state]) : this.stateText(alarm)) : security.length ? T('Ochrona') : '—');
    const lockNote = !unlocked.length || urgent.length ? '' : [[unlocked.filter(r=>r.domain === 'lock'),'Odryglowane'],[unlocked.filter(r=>r.domain !== 'lock'),'Otwarte']]
      .filter(([list])=>list.length).map(([list,label])=>`<small class="warn">${T(label)}: ${escapeHTML(list.map(nameOf).join(', '))}</small>`).join('');
    const alarmNote = alarm && lockedAll && alarm.state === 'disarmed' && !urgent.length && !guardName ? `<small>${escapeHTML(`${T('Alarm')}: ${T(alarmShort.disarmed).toLowerCase()}`)}</small>` : '';
    const securityBody = `<span class="value">${escapeHTML(securityValue)}</span><small>${escapeHTML(securityNote)}</small>${alarmNote}${lockNote}${missingNote}`;

    const shadesOpen = cs ? cs.list.filter(r=>r.state !== 'closed').length : 0;
    const coversBody = cs ? `<span class="value">${escapeHTML(cs.text.split(' · ').slice(1).join(' · ') || '—')}</span><small>${escapeHTML(T('{x} z {n}',{x:plN(shadesOpen,'otwarta','otwarte','otwartych'),n:cs.list.length}))}</small>
      <div class="device-actions"><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz')}</button><button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij')}</button></div>` : '';
    const cards = {
      lights:this.card('lights',lightsOn.length > 0,lightsBody,drawing('light'),true),
      climate:this.card('climate',heating,houseT.mode === 'thermostat' ? this.climateBody(climateRow) : this.houseTempBody(houseT),'',true),
      energy:this.card('energy',available(energy) || flowHome != null,energyBody,'',true),
      security:this.card('security',urgent.length > 0 || open.length > 0 || missing.length > 0 || openingsMissing > 0 || entrancesMissing || unlocked.length > 0,securityBody,drawing('shield'),true),
      covers:cs ? this.card('covers',shadesOpen > 0,coversBody,drawing('blinds'),true) : '',
      bins:binsVisible && overviewKeys.includes('bins') ? this.binHomeCard(binNext) : '',
      football:overviewKeys.includes('football') && this.tabVisible('football') ? this.footballHomeCard() : '',
      shopping:overviewKeys.includes('shopping') ? this.todoHomeCard() : '',
    };
    const list = overviewKeys.map(k=>cards[k]).filter(Boolean);
    this.overviewCount = list.length;
    return list.join('');
  }

  displayText(text) {
    const aliases = this.config?.labels?.[this.lang];
    return typeof text === 'string' && aliases && Object.hasOwn(aliases,text) && typeof aliases[text] === 'string'
      ? aliases[text] : text;
  }

  // nazwa z konfiguracji, potem indywidualna nazwa encji i nazwa zastępcza
  labelFor(row) {
    if (!row) return '';
    if (!this.nameMap) {
      this.nameMap = new Map();
      const put = list => listOf(list).forEach(item=>{ if (item.name && !this.nameMap.has(item.entity)) this.nameMap.set(item.entity,item.name); });
      for (const room of this.getModel().roomsCfg) for (const key of ['lights','climate','media','sensors','cameras','covers']) put(room[key]);
      const sec = this.securityConfig() || {};
      for (const key of ['windows','motion','leaks','co','batteries','locks']) put(sec[key]);
      put(this.config?.climate);
    }
    return this.displayText(row.alias || this.nameMap.get(row.id) || row.entityName || row.name);
  }

  card(group,active,body,artwork,clickable) {
    const {glyph} = groups[group], label = T(groups[group].label);
    return `<article class="tile card${active ? ' active' : ''}"${clickable ? ` data-card="${group}"` : ''}><span class="label">${icon(glyph)}${label}</span><button class="arrow" data-group="${group}" aria-label="${T('Pokaż')}: ${label}">${icon('arrow')}</button><div class="card-body">${body}</div>${artwork}</article>`;
  }

  climateBody(row) {
    if (!row) return `<span class="value">—</span><small>${T('Brak termostatu')}</small>`;
    const a = row.attrs, unit = this.tempUnit();
    const pending = this.targets.get(row.id);
    if (pending && (pending.value === a.temperature || Date.now() - pending.at > 8000)) this.targets.delete(row.id);
    const target = this.targets.get(row.id)?.value ?? a.temperature;
    const current = Number(a.current_temperature);
    const min = unit === '°F' ? 59 : 15, max = unit === '°F' ? 82 : 28;
    const f = v => Math.min(1,Math.max(0,(v - min) / (max - min)));
    const len = 2 * Math.PI * 48 * .75;
    // wyłączone tylko przy stanie „off”; bez jednej nastawy (sam nawiew, osuszanie, zakres od–do w auto) urządzenie dalej pracuje
    const off = row.state === 'off', noTarget = !off && target == null || this.readOnly(row.id);
    const range = noTarget && a.target_temp_low != null && a.target_temp_high != null ? `${format(a.target_temp_low,'°')}–${format(a.target_temp_high,'°')}` : '';
    const midText = off ? T('wyłączone') : noTarget ? (range ? `${T('cel')} ${range}` : stl(row.state)) : `${T('cel')} ${format(target,'°')}`;
    const action = stateLabels[a.hvac_action] ? stl(a.hvac_action) : stl(row.state);
    const id = escapeHTML(row.id);
    return `<div class="climate-row">
      <button class="round" data-act="temp" data-step="-1" data-id="${id}" aria-label="${T('Obniż temperaturę')}" ${off || noTarget ? 'disabled' : ''}>−</button>
      <div class="dial"><svg viewBox="0 0 118 100" fill="none" stroke-linecap="round" aria-hidden="true">
        <defs><linearGradient id="dial-heat" x1="0" x2="1" gradientTransform="rotate(-135 .5 .5)"><stop offset="0" stop-color="#7aa7e0"/><stop offset=".55" stop-color="#e9a56b"/><stop offset="1" stop-color="#e9643f"/></linearGradient></defs>
        <circle cx="59" cy="59" r="48" class="trk" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" transform="rotate(135 59 59)"/>
        <circle cx="59" cy="59" r="48" class="val" stroke="url(#dial-heat)" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" stroke-dashoffset="${(len * (1 - f(current))).toFixed(1)}" transform="rotate(135 59 59)"/>
        ${off || noTarget ? '' : `<circle cx="107" cy="59" r="6" class="knob" style="transform:rotate(${(135 + f(target) * 270).toFixed(1)}deg)"/>`}
      </svg><div class="mid"><b>${format(current,'°')}</b><span>${escapeHTML(midText)}</span></div></div>
      <button class="round" data-act="temp" data-step="1" data-id="${id}" aria-label="${T('Podwyższ temperaturę')}" ${off || noTarget ? 'disabled' : ''}>+</button>
    </div><small>${escapeHTML(this.labelFor(row))} · ${escapeHTML(action)}</small>`;
  }

  // tryby zwykłego termostatu (nie klimatyzacji): przyciski z `hvac_modes`, np. Wył. / Grzanie / Auto
  hvacModes(row) {
    const modes = Array.isArray(row?.attrs.hvac_modes) ? [...new Set(row.attrs.hvac_modes.filter(m=>typeof m === 'string' && /^[a-z0-9_]{1,24}$/.test(m)))].slice(0,6) : [];
    if (!available(row) || modes.length < 2 || this.readOnly(row.id)) return '';
    const id = escapeHTML(row.id), busy = this.pending.has(`${row.id}:set_hvac_mode`);
    return `<div class="modes hvac-modes">${modes.map(m=>`<button class="preset" data-act="hvac" data-val="${escapeHTML(m)}" data-id="${id}" aria-pressed="${row.state === m}" ${busy || row.state === m ? 'disabled' : ''}>${icon(m === 'off' ? 'power' : acModeGlyph[m] || 'thermo')}${escapeHTML(stateLabels[m] ? stl(m) : cap(m.replace(/_/g,' ')))}</button>`).join('')}</div>`;
  }
  presets(rows) {
    const quick = strList(this.uiPrefs().quick);
    const configured = quick.length ? quick.map(entity=>({entity})) : Array.isArray(this.config?.scenes) ? this.config.scenes.map(item=>typeof item === 'string' ? {entity:item} : item) : rows.filter(row=>row.domain === 'scene').slice(0,6).map(row=>({entity:row.id}));
    const list = configured.map(item=>{
      const row = this.row(item.entity);
      if (!row) return null;
      const name = item.name || this.labelFor(row);
      return {id:row.id,name,glyph:item.icon || this.uiPrefs().quick_icons?.[row.id] || (['scene','script'].includes(row.domain) ? presetIcon(name) : QUICK_GLYPH[row.domain]) || presetIcon(name),at:row.domain === 'scene' ? Date.parse(row.state) || 0 : 0,on:['on','playing'].includes(row.state)};
    }).filter(Boolean);
    const recent = list.filter(item=>Date.now() - item.at < 4 * 3600e3).sort((a,b)=>b.at - a.at)[0];
    const active = this.lastPreset && Date.now() - this.lastPreset.at < 5000 ? this.lastPreset.id : recent?.id;
    return list.map(item=>`<button class="preset" data-act="scene" data-id="${escapeHTML(item.id)}" aria-pressed="${item.id === active || item.on}">${icon(item.glyph)}${escapeHTML(this.displayText(item.name))}</button>`).join('');
  }

  // temperatura zadana włączonego termostatu pokoju (zwykły termostat przed klimatyzacją); null, gdy nie ma jednej wartości
  roomTarget(room) {
    const row = this.ringClimates(room)[0];
    if (!row) return null;
    const v = this.targets.get(row.id)?.value ?? row.attrs.temperature;
    return Number.isFinite(Number(v)) ? Number(v) : null;
  }
  roomStatus(room) {
    const lights = this.roomLights(room);
    const on = lights.filter(row=>row.state === 'on').length;
    const temp = this.roomTemp(room);
    const status = [];
    if (lights.length) status.push(on ? plN(on,'światło','światła','świateł') : T('Zgaszone'));
    if (temp != null) status.push(format(temp,this.tempUnit()));
    if (!status.length && room.cfg?.devices?.length) {
      const device = room.cfg.devices.find(d=>this.row(d.status)) || room.cfg.devices[0];
      const st = this.row(device.status);
      const name = this.displayText(device.name || T('Urządzenie'));
      status.push(st ? `${name}: ${this.stateText(st)}` : name);
    }
    // pokój ma urządzenia, ale chwilowo nic nie odpowiada (np. bramka po aktualizacji): „brak odczytu”, a nie „brak urządzeń”
    const silent = room.cfg && (room.cfg.temperature || room.cfg.humidity || listOf(room.cfg.lights).length || listOf(room.cfg.covers).length || listOf(room.cfg.climate).length);
    return {lights,on,text:status.join(' · ') || (room.cfg ? T(silent ? 'Brak odczytu' : 'Brak urządzeń') : plN(room.rows.length,'encja','encje','encji'))};
  }

  // piętra: z obszarów HA (Ustawienia → Obszary → piętra) albo `floor:` w konfiguracji pokoju
  floorGroups(rooms) {
    const named = rooms.filter(r=>r.id !== '__unassigned');
    const groups = new Map();
    for (const room of named) { const f = room.cfg?.floor ? String(room.cfg.floor) : ''; if (!groups.has(f)) groups.set(f,[]); groups.get(f).push(room); }
    if (groups.size < 2) return `<div class="rooms">${this.roomTiles(rooms)}</div>`;
    const levels = Object.fromEntries(Object.values(this._hass?.floors || {}).map(f=>[f.name,Number(f.level ?? 0)]));
    const order = [...groups.keys()].sort((a,b)=>(a === '') - (b === '') || (levels[a] ?? 99) - (levels[b] ?? 99));
    return order.map(f=>{
      const list = groups.get(f), lights = list.flatMap(r=>this.roomLights(r)), on = lights.filter(r=>r.state === 'on').length;
      const temps = list.map(r=>this.roomTemp(r)).filter(Number.isFinite);
      const sum = [lights.length && (on ? T('{n} wł.',{n:on}) : T('Zgaszone')),temps.length && (Math.min(...temps) === Math.max(...temps) ? format(temps[0],this.tempUnit()) : `${format(Math.min(...temps))}–${format(Math.max(...temps),this.tempUnit())}`)].filter(Boolean).join(' · ');
      return this.block(f ? this.displayText(f) : T('Pozostałe'),'home',`<div class="rooms">${this.roomTiles(list)}</div>`,sum ? `<span class="floor-sum">${escapeHTML(sum)}</span>` : '');
    }).join('');
  }

  roomTiles(rooms) {
    if (!rooms.length) return `<p class="empty">${T('Brak pomieszczeń. Dodaj listę „rooms” w konfiguracji karty.')}</p>`;
    return rooms.map(room=>{
      const {lights,on,text} = this.roomStatus(room);
      const note = this.displayText(room.cfg?.subtitle || '');
      const glyph = roomIcon(room.name);
      const ig = this.igniteAt?.id === room.id && on > 0 ? this.igniteAt : null;
      if (ig) this.igniteAt = null;
      const kinds = this.roomMenu() ? ROOM_RINGS.filter(kind=>this.ringOptions(kind,room).length) : [];
      const cls = `tile room${on ? ' active' : ''}${ig ? ' ignite' : ''}${kinds.length ? ' has-ring' : ''}`;
      const style = ig ? ` style="--cx:${ig.x}px;--cy:${ig.y}px"` : '';
      const id = escapeHTML(room.id), name = escapeHTML(this.displayText(room.name));
      const target = this.roomTarget(room);
      const inner = `<span class="label">${icon(glyph)}${name}</span><span><span class="value">${escapeHTML(text)}${target != null ? `<small class="room-target"><span class="sep"> · </span>${escapeHTML(T('cel'))} ${escapeHTML(format(target,'°'))}</small>` : ''}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}</span>${drawing(roomTileArt(room.name,glyph),true)}`;
      // przy żarówce (przytrzymanie = menu świateł) pasek nie powtarza przycisku świateł
      const stripKinds = lights.length ? kinds.filter(k=>k !== 'light') : kinds;
      const strip = stripKinds.length ? `<div class="ring-strip">${stripKinds.map(kind=>`<button data-act="ring" data-ring="${kind}" data-id="${id}" data-on="${this.ringOn(kind,room)}" aria-haspopup="dialog" aria-label="${T('Szybkie menu')} · ${T(RING[kind].label)}: ${name}">${icon(RING[kind].glyph)}</button>`).join('')}</div>` : '';
      if (!lights.length && strip) return `<article class="${cls}"><button class="room-hit" data-room="${id}" aria-label="${T('Otwórz')}: ${name}"></button>${inner}${strip}</article>`;
      if (!lights.length) return `<button class="${cls}" data-room="${id}">${inner}<span class="arrow">${icon('arrow')}</span></button>`;
      return `<article class="${cls}"${style}><button class="room-hit" data-room="${id}" aria-label="${T('Otwórz')}: ${name}"></button>${inner}${strip}<button class="bulb" data-act="room" data-id="${id}" ${kinds.includes('light') ? 'data-ring="light" ' : ''}aria-pressed="${on > 0}" aria-label="${T(on ? 'Zgaś światła' : 'Zapal światła')}: ${name}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('light')}</button></article>`;
    }).join('');
  }

  roomSignals(rooms) {
    const shown = rooms.slice(0,18);
    return shown.map((room,index)=>{
      const angle = (index / shown.length - .25) * Math.PI * 2;
      const active = this.roomLights(room).some(row=>row.state === 'on');
      return `<circle class="room-signal${active ? ' active' : ''}" cx="${(180 + 153 * Math.cos(angle)).toFixed(1)}" cy="${(180 + 153 * Math.sin(angle)).toFixed(1)}" r="${active ? 4 : 2.8}"/>`;
    }).join('');
  }

  // czy zakładka ma dane w HA (bez tego jest ukryta zawsze)
  tabAvailable(key) {
    switch (key) {
      case 'heating': return Boolean(this.heatCfg());
      case 'covers': return this.shadeRows().length > 0;
      case 'media': return this.mediaRows().some(m=>!m.hidden);
      case 'weather': return Boolean(this.weatherRow());
      case 'calendar': return this.calIds().length > 0;
      case 'bins': return Boolean(this.binSource());
      case 'f1': return Boolean(this.row(this.f1E().next));
      case 'football': return this.footballTeams().length > 0;
      case 'security': return Boolean(this.securityConfig());
      case 'persons': return this.personCards().length > 0;
      case 'energy': return Boolean(this.config?.energy_page || this.config?.energy || this.config?.power_entity || this.energySources() || this.evList().length || this.energyExtras().gas.length || this.energyExtras().devices.length);
      default: return true;
    }
  }
  // ukryte zakładki: `hidden_tabs` z konfiguracji to ustawienie domyślne, a przełączniki w Ustawieniach
  // zapisują wybór tego urządzenia w localStorage (jak motyw) — karta nigdy nie zapisuje konfiguracji pulpitu
  tabPrefs() { try { return JSON.parse(localStorage.getItem('aura-domu:tabs') || '{}') || {}; } catch { return {}; } }
  // kolejność zakładek: wybór tego ekranu, potem `tab_order` z konfiguracji; Dom zawsze pierwszy, Ustawienia ostatnie
  tabOrder() {
    const known = Object.keys(tabNames), list = v => Array.isArray(v) ? v.filter(k=>typeof k === 'string' && known.includes(k)) : [];
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:taborder') || 'null'); } catch {}
    return [...new Set([...list(v),...list(this.config?.tab_order),...known])];
  }
  moveTab(act,key) {
    const list = this.tabOrder(), i = list.indexOf(key), j = act === 'tab-up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:taborder',JSON.stringify(list)); } catch {}
    this.queue();
  }
  hiddenTabs() {
    const base = Array.isArray(this.config?.hidden_tabs) ? this.config.hidden_tabs : [], prefs = this.tabPrefs();
    return Object.keys(tabNames).filter(key=>typeof prefs[key] === 'boolean' ? prefs[key] : base.includes(key));
  }
  toggleTab(key) {
    const prefs = this.tabPrefs();
    prefs[key] = !this.hiddenTabs().includes(key);
    try { localStorage.setItem('aura-domu:tabs',JSON.stringify(prefs)); } catch {}
    this.queue();
  }
  tabVisible(key) { return this.tabAvailable(key) && !this.hiddenTabs().includes(key); }

  render() {
    setLang(this.lang || 'pl');
    this.nameMap = null;
    const {rows,rooms} = this.getModel();
    const tabKey = this.ui.page === 'room' ? 'rooms' : this.ui.page;
    if (tabNames[tabKey] && !this.tabVisible(tabKey)) {
      this.stopSectionEnter();
      Object.assign(this.ui,{page:'home',area:''});
    }
    const {page} = this.ui;
    if (page !== 'room') this.editMode = false;
    this.root.toggleAttribute('data-edit',Boolean(this.editMode));
    this.theme = this.themeMode === 'auto' ? (this.darkQuery.matches ? 'dark' : 'light') : this.themeMode;
    this.root.dataset.theme = this.theme;
    this.root.dataset.nav = this.navMode();
    this.applyScreen();
    this.$('#brand').textContent = this.displayText(this.config?.title || 'Aura domu');
    const online = Boolean(this._hass && this._hass.connected !== false);
    this.$('#connection').toggleAttribute('data-offline',!online);
    this.setHTML('#connection',`<span class="led"></span>${T(this.config?.demo ? 'Dane demonstracyjne' : online ? 'Połączono z HA' : 'Brak połączenia')}`);
    this.setHTML('.theme',icon(this.theme === 'dark' ? 'sun' : 'moon'));
    this.$('.theme').setAttribute('aria-label',T(this.theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'));
    this.renderRing();
    const tab = page === 'room' ? 'rooms' : page;
    this.shadowRoot.querySelectorAll('.nav [data-go], .settings-shortcut').forEach(button=>button.dataset.go === tab ? button.setAttribute('aria-current','page') : button.removeAttribute('aria-current'));
    for (const section of ['home','rooms','room','climate','heating','covers','media','weather','calendar','energy','security','persons','bins','f1','football','settings']) this.$(`#${section}`).hidden = section !== page;
    for (const key of Object.keys(tabNames)) {
      const b = this.$(`.nav [data-go=${key}]`), label = this.tabLabel(key);
      if (!b) continue;
      b.hidden = !this.tabVisible(key);
      if (b.dataset.label !== label) { b.dataset.label = label; b.title = label; const t = b.querySelector('.nav-txt'); if (t) t.textContent = label; const h = this.$(`#${key} .page-title`); if (h) { h.dataset.orig ??= h.textContent; h.textContent = this.uiPrefs().tab_names?.[key] ? label : h.dataset.orig; } }
    }
    {
      const navEl = this.$('.nav'), bottom = this.navMode() === 'bottom', order = this.tabOrder();
      // przyciski menu w wybranej kolejności (przestawiamy tylko po zmianie, żeby nie ruszać fokusu przy każdym odświeżeniu)
      if (this.navOrder !== order.join()) {
        this.navOrder = order.join();
        const end = navEl.querySelector('[data-go=settings]');
        for (const key of order) { const b = navEl.querySelector(`[data-go=${key}]`); if (b && end) navEl.insertBefore(b,end); }
        this.revealedTab = null;
      }
      const visible = ['home',...order.filter(k=>this.tabVisible(k)),'settings'];
      const want = [...new Set(Array.isArray(this.config?.nav_bottom) ? this.config.nav_bottom : ['home','rooms','climate','security'])].filter(k=>visible.includes(k));
      const main = [...want,...visible.filter(k=>!want.includes(k))].slice(0,4);
      navEl.querySelectorAll('[data-go]').forEach(b=>{ b.dataset.slot = main.includes(b.dataset.go) ? 'main' : 'more'; });
      if (!bottom) this.navOpen = false;
      navEl.classList.toggle('open',bottom && Boolean(this.navOpen));
      this.$('.nav-scrim').hidden = !(bottom && this.navOpen);
      const more = navEl.querySelector('.nav-more');
      const inMore = bottom && !main.includes(tab);
      more.toggleAttribute('aria-current',inMore && !this.navOpen);
      if (inMore && !this.navOpen) more.setAttribute('aria-current','page');
      more.setAttribute('aria-expanded',String(Boolean(this.navOpen)));
      more.querySelector('.nav-txt').textContent = this.navOpen ? T('Zwiń') : inMore ? T({...tabNames,home:'Dom',settings:'Ustawienia'}[tab] || 'Więcej') : T('Więcej');
    }
    const activeTab = this.$(`.nav [data-go=${tab}]`);
    if (activeTab !== this.revealedTab) {
      this.revealedTab = activeTab;
      this.revealTab();
    }
    if (this.enterSection && !this.playEnter) return;
    const named = rooms.filter(room=>room.id !== '__unassigned');
    if (page === 'home') {
      this.setHTML('.overview',this.overview(rows,named));
      this.$('.overview').dataset.n = String(this.overviewCount || 4);
      this.$('.overview').parentElement.hidden = !this.overviewCount;
      const presets = this.presets(rows);
      this.$('#presets').hidden = !presets;
      this.setHTML('#presets',presets);
      // pokoje na Domu: wybór i kolejność z Ustawień (zakładka Pokoje dalej pokazuje wszystkie)
      const pick = strList(this.uiPrefs().home_rooms), pool = named.length ? named : rooms;
      const homeRooms = pick.length ? pick.map(id=>pool.find(r=>String(r.id) === id)).filter(Boolean) : pool;
      this.setHTML('#home-rooms',this.roomTiles(homeRooms.length ? homeRooms : pool));
      this.setHTML('#room-signals',this.roomSignals(named));
      this.$('#activity').hidden = this.events.length === 0;
      this.setHTML('.activity',this.events.slice(0,6).map((event,i)=>`<button data-index="${i}"><span class="led"></span><span class="entry">${escapeHTML(event.title)}</span><time>${escapeHTML(this.time(event.at))}</time></button>`).join(''));
      this.renderStage();
      this.fitHome();
    } else {
      // poza ekranem Dom wystarczy dopisać pomiar mocy do historii wykresu (karty Dom liczą się po powrocie)
      const energy = this.powerRow(rows);
      if (available(energy)) this.trackPower(energy);
    }
    if (page === 'rooms') {
      const lights = rows.filter(row=>this.isLight(row));
      const lightsOn = lights.filter(row=>row.state === 'on').length;
      const knownOff = lights.length && lights.every(row=>row.state === 'off');
      this.renderPageScene('rooms','Światła',
        lightsOn ? T('{n} wł. świateł',{n:lightsOn}) : T(knownOff ? 'Wszystkie światła zgaszone' : 'Brak odczytu'),'',[
          ['rooms',plN(named.length,'pomieszczenie','pomieszczenia','pomieszczeń')]
        ],lightsOn > 0);
      const cs = this.coverSummary();
      this.setHTML('#rooms-head',cs && false ? `<div class="rooms-head"><span class="state-chip">${icon('blinds')}${escapeHTML(cs.text)}</span><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz wszystkie')}</button><button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij wszystkie')}</button></div>` : '');
      this.setHTML('#all-rooms',this.floorGroups(rooms));
    }
    if (page === 'room') this.renderRoom(rooms);
    if (page === 'settings') this.renderSettings(named,rows);
    if (page === 'covers') this.renderCovers();
    if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }
    if (page === 'climate') this.renderClimate(named);
    if (page === 'energy') this.renderEnergy(rows);
    if (page === 'media') this.renderMedia();
    if (page === 'security') this.renderSecurity();
    // obraz na żywo tylko na otwartej zakładce Ochrona
    else if (this.signatures['#security-cams']?.includes('camera_proxy_stream')) this.setHTML('#security-cams','');
    if (page === 'weather') this.renderWeather();
    if (page === 'calendar') this.renderCalendar();
    if (page === 'bins') this.renderBins();
    if (page === 'persons') this.renderPersons();
    if (page === 'f1') this.renderF1();
    if (page === 'football') this.renderFootball();
    if (this.editing) this.renderEditor();
    this.shadowRoot.querySelectorAll('[data-act="covers"]').forEach(b=>b.classList.toggle('arm',this.lockArm === `covers:${b.dataset.cmd}`));
    if (this.playEnter) { this.playEnter = false; this.playSectionEnter(page); }
    if (this.idle) this.shadowRoot.querySelectorAll('svg').forEach(svg=>{ try { svg.pauseAnimations?.(); } catch {} });
  }

  // czy w poziomym pasku coś jest schowane z lewej / prawej (strzałki na komputerze)
  navEdges() {
    const nav = this.$('.nav'), top = this.$('.top');
    if (!nav || !top) return;
    const row = getComputedStyle(nav).flexDirection !== 'column', max = nav.scrollWidth - nav.clientWidth;
    top.toggleAttribute('data-scroll-left',row && max > 2 && nav.scrollLeft > 2);
    top.toggleAttribute('data-scroll-right',row && max > 2 && nav.scrollLeft < max - 2);
    // pojawienie się strzałki zwęża pasek: aktywna zakładka mogła wyjść poza krawędź, więc jeszcze raz ją pokazujemy
  }
  // aktywna zakładka zawsze widoczna w przewijanym pasku (także po obróceniu ekranu)
  revealTab(again = false) {
    requestAnimationFrame(()=>this.navEdges());
    // strzałka pojawia się po przewinięciu i zwęża pasek: po chwili sprawdzamy jeszcze raz, czy zakładka jest cała widoczna
    if (!again) { clearTimeout(this.revealTimer); this.revealTimer = setTimeout(()=>this.revealTab(true),550); }
    const nav = this.$('.nav'), cur = nav?.querySelector('[aria-current=page]');
    this.navWidth = nav?.clientWidth;
    if (cur && getComputedStyle(nav).flexDirection === 'column') {
      // pionowy pasek: przewijamy tylko wtedy, gdy aktywnej zakładki w ogóle nie widać, i tylko tyle, ile trzeba
      // (centrowanie przy każdym wejściu powodowało skakanie ikon góra–dół)
      if (nav.scrollHeight <= nav.clientHeight) return;
      const t = nav.getBoundingClientRect(), b = cur.getBoundingClientRect();
      if (b.bottom <= t.top + 4) nav.scrollTop -= t.top - b.top + 12;
      else if (b.top >= t.bottom - 4) nav.scrollTop += b.bottom - t.bottom + 12;
      return;
    }
    if (!cur || nav.scrollWidth <= nav.clientWidth) return;
    const track = nav.getBoundingClientRect(), button = cur.getBoundingClientRect();
    // margines na zanikającą krawędź paska: zakładka ma być cała widoczna, nie ucięta
    if (button.left < track.left + 14 || button.right > track.right - 14) {
      nav.scrollLeft += (button.left + button.right - track.left - track.right) / 2;
    }
  }

  // format godzin: wybór na tym urządzeniu, a domyślnie profil użytkownika HA (12 h, 24 h, jak w języku / systemie)
  clockMode() { let v = null; try { v = localStorage.getItem('aura-domu:clock'); } catch {} return ['12','24'].includes(v) ? v : 'auto'; }
  hour12() {
    const m = this.clockMode(), ha = String(this._hass?.locale?.time_format || '');
    if (m !== 'auto') return m === '12';
    if (ha === '12' || ha === '24') return ha === '12';
    if (ha === 'system') { try { return new Intl.DateTimeFormat(undefined,{hour:'numeric'}).resolvedOptions().hour12; } catch {} }
    return undefined;
  }
  // dzisiaj: sama godzina; inny dzień: data i godzina
  when(at) { return this.dayKey(at) === this.dayKey(Date.now()) ? this.time(at) : `${new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}).format(at)} · ${this.time(at)}`; }
  time(at) { return new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:this._hass?.config?.time_zone}).format(at); }

  renderStage() {
    const evt = this.ui.event;
    const stage = this.$('.stage');
    const awake = Boolean(evt);
    const s = this.snapshot;
    stage.dataset.awake = awake;
    stage.dataset.kind = evt?.kind || (awake ? 'status' : 'idle');
    stage.dataset.mood = s.mood;
    stage.style.setProperty('--orb-hue',s.hue);
    stage.style.setProperty('--orb-tempo',`${s.tempo}s`);
    this.$('.orb').setAttribute('aria-pressed',String(awake));
    this.$('.orb').setAttribute('aria-label',T(awake ? 'Zamknij podgląd zdarzenia' : 'Pokaż zdarzenie lub stan domu'));
    this.$('.orb-caption').textContent = s.caption;
    this.$('.stage-copy').classList.toggle('is-event',awake);
    this.$('.stage-foot [data-act=close-event]').hidden = !awake;
    this.$('[data-act=power]').hidden = awake || !s.power;
    this.$('.headline').textContent = evt?.livePower ? s.power || T('Brak odczytu') : evt?.title || this.greeting();
    const status = evt?.text || (this._hass?.connected === false ? T('Brak połączenia z Home Assistantem') : '');
    const chips = s.chips.map(([glyph,text,act])=>act ? `<button class="state-chip" type="button" data-act="${act}" aria-haspopup="dialog">${icon(glyph)}${escapeHTML(text)}</button>` : `<span class="state-chip">${icon(glyph)}${escapeHTML(text)}</span>`).join('');
    const media = status ? '' : this.mediaChips();
    this.setHTML('#summary',status ? escapeHTML(status) : chips + media || escapeHTML(s.brief));
    this.setHTML('#stage-weather',s.weather ? `${icon('weather')}${escapeHTML(s.weather)}` : '');
    if (evt) this.$('.date').textContent = evt.at ? `${T('Zdarzenie')} · ${this.time(evt.at)}` : T(evt.kind === 'energy' ? 'Energia · na żywo' : 'Stan domu');
    const progress = this.$('.signal-progress');
    progress.hidden = !awake;
    if (evt !== this.visibleEvent) {
      progress.classList.remove('run');
      if (evt) { void progress.offsetWidth; progress.classList.add('run'); }
      this.visibleEvent = evt;
    }
    this.tick();
  }

  /* ---------- wspólne klocki ---------- */
  pageHeroSize(key) {
    let saved = this.pageHeroSizes?.[key];
    if (saved == null) try { saved = localStorage.getItem(`aura-domu:hero-size:${key}`); } catch {}
    // Osoby: `persons_header: none` chowa obrazek domyślnie (wybór z koła zębatego na ekranie dalej wygrywa)
    return Object.hasOwn(heroSizes,saved) ? saved : key === 'persons' && this.config?.persons_header === 'none' ? 'hidden' : 'large';
  }

  setPageHeroSize(key,size) {
    if (!resizableHeroTabs.includes(key) || !Object.hasOwn(heroSizes,size)) return;
    (this.pageHeroSizes ??= {})[key] = size;
    try { localStorage.setItem(`aura-domu:hero-size:${key}`,size); } catch {}
    this.applyPageHeroSize(key);
  }

  applyPageHeroSize(key) {
    const section = this.root?.querySelector(`#${key}`);
    if (!section) return;
    const size = this.pageHeroSize(key);
    section.dataset.heroSize = size;
    section.querySelectorAll('[data-act="page-hero-size"]').forEach(button => {
      button.setAttribute('aria-pressed',String(button.dataset.mode === size));
    });
  }

  // własna nazwa zakładki z Ustawień (konto HA), np. „Ciepło” zamiast „Klimat”; bez niej nazwa z tłumaczenia
  tabLabel(key) { const own = this.uiPrefs().tab_names?.[key]; return typeof own === 'string' && own.trim() ? own.trim() : T(tabNames[key] || key); }
  pageHeroHeading(key,title) {
    const selected = this.pageHeroSize(key);
    const modes = Object.entries(heroSizes).map(([size,[label,glyph]])=>`<button class="preset" data-act="page-hero-size" data-mode="${size}" aria-pressed="${size === selected}">${icon(glyph)}${T(label)}</button>`).join('');
    return `<div class="page-hero-head"><h1 class="page-title">${T(title)}</h1>
      <details class="page-hero-tools"><summary class="mini" aria-label="${escapeHTML(T('Dostosuj'))}">${icon('settings')}</summary>
      <div class="modes page-hero-options" role="group" aria-label="${escapeHTML(T('Obrazek na górze'))}">${modes}</div></details></div>`;
  }

  renderPageScene(key, label, value, note = '', chips = [], active = false) {
    const tags = chips.filter(([,text])=>text).map(([glyph,text,cls])=>`<span class="state-chip${cls ? ` ${cls}` : ''}">${icon(glyph)}${escapeHTML(text)}</span>`).join('');
    this.setHTML(`#${key}-scene-copy`,`<span class="date" data-active="${active}">${escapeHTML(T(label))}</span>
      <strong class="page-scene-value">${escapeHTML(value)}</strong>${note ? `<p class="note-line">${escapeHTML(note)}</p>` : ''}
      ${tags ? `<div class="chips">${tags}</div>` : ''}`);
  }

  block(title,glyph,body,head = '') {
    if (!body) return '';
    return `<section class="block"><div class="block-head"><h2>${icon(glyph)}${escapeHTML(T(title))}</h2>${head}</div>${body}</section>`;
  }

  entityTile(row,item = {},extra = '') {
    if (!row) return item.entity ? `<article class="entity" data-warn="true"><div class="entity-main"><span class="entity-icon">${icon('device')}</span><span class="entity-text"><span class="entity-name">${escapeHTML(this.displayText(item.name || item.entity))}</span><span class="entity-state">${T('Brak encji w HA')}</span></span></div></article>` : '';
    const id = escapeHTML(row.id);
    const label = escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row));
    const isOn = row.state === 'on' || row.state === 'playing' || ['heating','cooling'].includes(row.attrs.hvac_action);
    const ro = this.readOnly(row.id);
    if (ro) extra = '';
    const canToggle = !ro && item.toggle !== false && toggleDomains.has(row.domain) && ['on','off'].includes(row.state);
    const dimmable = !ro && row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null && !(row.attrs.supported_color_modes || []).every(mode=>mode === 'onoff');
    const warn = item.warn ?? (!available(row) || (row.domain === 'binary_sensor' && row.state === 'on' && (criticalClasses.has(row.attrs.device_class) || row.attrs.device_class === 'problem')));
    const glyph = this.prefs().entities[row.id]?.icon || item.glyph || (item.type && sensorGlyph[item.type]) || glyphFor[row.domain];
    const off = !available(row);
    return `<article class="entity${dimmable ? ' has-dim' : ''}" data-on="${isOn}" data-warn="${Boolean(warn) && !off}" data-off="${off}"><button class="entity-main" data-act="details" data-id="${id}" title="${id}">
      <span class="entity-icon">${icon(glyph)}</span><span class="entity-text"><span class="entity-name">${label}</span><span class="entity-state">${escapeHTML(item.state || this.stateText(row))}</span></span></button>
      ${extra}${canToggle ? `<button class="toggle" data-act="toggle" data-id="${id}" aria-label="${T('Zasilanie')} · ${label}" aria-pressed="${row.state === 'on'}" ${this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}</button>` : ''}
      ${dimmable ? `<input class="dim" type="range" min="1" max="100" value="${Math.round(row.attrs.brightness / 2.55)}" data-id="${id}" aria-label="${T('Jasność')} · ${label}">` : ''}</article>`;
  }

  // gniazdko: włącz / wyłącz i pobór mocy z czujnika tego samego urządzenia w HA (albo `power` z konfiguracji)
  // czujnik mocy gniazdka: wybór w oknie urządzenia, `power` z YAML, a bez nich czujnik mocy tego samego urządzenia HA.
  // Przy kilku czujnikach pomijamy „zużycie własne” samego gniazdka i wolimy ten z nazwą jak gniazdko.
  socketPowerOptions(id) {
    const dev = this._hass?.entities?.[id]?.device_id, reg = this._hass?.entities || {};
    return dev ? this.getModel().rows.filter(r=>r.domain === 'sensor' && reg[r.id]?.device_id === dev && fold(r.attrs.unit_of_measurement || '') in POWER_UNIT && (r.attrs.device_class === 'power' || !r.attrs.device_class)) : [];
  }
  socketPower(item) {
    const chosen = this.row(this.prefs().entities[item.entity]?.power) || this.row(item.power);
    if (chosen) return chosen;
    const list = this.socketPowerOptions(item.entity);
    if (list.length < 2) return list[0] || null;
    const base = fold(String(item.entity).split('.')[1] || '');
    const score = r => (/wlasn|self|own[\s_]?consumption|standby|internal|device[\s_]power/.test(fold(`${r.id} ${r.name}`)) ? -10 : 0) + (base && fold(r.id).includes(base) ? 2 : 0) + (r.attrs.device_class === 'power' ? 1 : 0);
    return [...list].sort((a,b)=>score(b) - score(a))[0];
  }
  socketTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const p = this.socketPower(item), w = p && available(p) ? this.watts(p.id) : null;
    return this.entityTile(row,{...item,glyph:'plug',state:[this.stateText(row),w != null && fmtW(w)].filter(Boolean).join(' · ')});
  }
  // podgląd odświeżany co 30 s (token z entity_picture HA zmienia się sam); stuknięcie = okno HA z obrazem na żywo
  cameraTile(item,note = '',alert = false,live = false) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const name = escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row));
    const src = available(row) ? safePic(row.attrs.entity_picture) : '';
    // na żywo: strumień MJPEG z HA (camera_proxy_stream) ze stałym adresem, żeby odświeżenie ekranu go nie przerywało
    const pic = !src ? '' : live && src.includes('/api/camera_proxy/') ? src.replace('/api/camera_proxy/','/api/camera_proxy_stream/') : `${src}${src.includes('?') ? '&' : '?'}t=${Math.floor(Date.now() / 30000)}`;
    const off = !available(row) || row.state === 'off';
    return `<button class="tile cam" data-act="details" data-id="${escapeHTML(row.id)}" data-alert="${alert}">${pic && !off ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="cam-off">${icon('shield')}${escapeHTML(T(off ? 'Kamera wyłączona' : 'Brak podglądu'))}</span>`}<span class="cam-label">${icon('shield')}${name}<small>${escapeHTML(note || (row.state === 'idle' ? '' : this.stateText(row)))}</small></span></button>`;
  }
  // roleta / brama: ▲ ■ ▼ według możliwości encji (OPEN 1, CLOSE 2, STOP 8)
  coverTile(item) {
    const row = this.row(item.entity);
    if (!row || this.readOnly(row.id)) return this.entityTile(row,{...item,glyph:'blinds',toggle:false});
    const id = escapeHTML(row.id), sf = Number(row.attrs.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0, on = available(row);
    const pos = row.attrs.current_position != null ? Number(row.attrs.current_position) : null;
    const b = (cmd,label,txt,ok = true) => `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${!on || !ok || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${txt}</button>`;
    const gate = ['gate','door'].includes(this.coverKindOf(row,item)), guarded = this.coverGuarded(row,item), armed = this.lockArm === `${row.id}:open`;
    const openOk = !(row.state === 'open' && (pos == null || pos >= 100));
    const openBtn = !can(1) ? '' : guarded
      ? `<button class="round${armed ? ' arm' : ''}" data-act="gate-open" data-id="${id}" aria-label="${escapeHTML(T(armed ? 'Stuknij ponownie' : 'Otwórz'))}" title="${escapeHTML(T(armed ? 'Stuknij ponownie' : 'Otwórz'))}" ${!on || !openOk || this.pending.has(`${row.id}:open_cover`) ? 'disabled' : ''}>▲</button>`
      : b('open_cover','Otwórz','▲',openOk);
    const extra = `<span class="entity-extra">${openBtn}${can(8) ? b('stop_cover','Zatrzymaj','■',['opening','closing'].includes(row.state) || !can(1) || !can(2)) : ''}${can(2) ? b('close_cover','Zamknij','▼',row.state !== 'closed') : ''}</span>`;
    return this.entityTile(row,{...item,glyph:gate ? 'door' : 'blinds',toggle:false,warn:item.warn ?? (!on || gate && row.state !== 'closed')},extra);
  }
  // zamek: zamknięcie jednym stuknięciem, otwarcie dopiero po drugim (jak tryby ogrzewania)
  lockTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    if (row.domain === 'cover') return this.coverTile(item);
    // oba przyciski zawsze widoczne; nieaktywny jest ten, który odpowiada obecnemu stanowi. Odblokowanie: drugie stuknięcie
    const id = escapeHTML(row.id), st = row.state, armed = this.lockArm === row.id, armedOpen = this.lockArm === `${row.id}#open`, busy = ['locking','unlocking','opening'].includes(st);
    // LockEntityFeature.OPEN (1): zamek umie otworzyć drzwi (zwolnić zapadkę), np. Aqara, Nuki
    const canOpen = (Number(row.attrs.supported_features) & 1) > 0;
    const lockBtn = (cmd,label,off,cls = '') => `<button class="mini${cls}" data-act="lock" data-cmd="${cmd}" data-id="${id}" ${off || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${icon('lock')}${escapeHTML(T(label))}</button>`;
    const btn = !available(row) || busy ? ''
      : lockBtn('unlock',armed ? 'Stuknij ponownie' : 'Odblokuj',['unlocked','open'].includes(st),armed ? ' arm' : '') + lockBtn('lock','Zablokuj',st === 'locked')
        + (canOpen ? lockBtn('open',armedOpen ? 'Stuknij ponownie' : 'Otwórz drzwi',st === 'open',armedOpen ? ' arm' : '') : '');
    return this.entityTile(row,{...item,glyph:'lock',toggle:false,warn:['unlocked','open','jammed'].includes(row.state)},`<span class="entity-extra lock-btns">${btn}</span>`);
  }
  // domownicy: encje person.* (albo lista `people`), zdjęcie z profilu HA, stan: w domu / poza domem / strefa
  peopleRows() {
    const P = this.config?.people, own = strList(this.uiPrefs().people);
    if (P === false && !own.length) return [];
    const S = this._hass?.states || {};
    // wybór w Ustawieniach (np. bez konta technicznego) ma pierwszeństwo przed YAML i automatem
    const ids = own.length ? own : Array.isArray(P) ? listOf(P).map(x=>x.entity) : Object.keys(S).filter(id=>id.startsWith('person.')).sort();
    return ids.map(id=>this.row(id)).filter(r=>r && !r.hidden);
  }
  personTile(row) {
    const pic = safePic(row.attrs.entity_picture), home = row.state === 'home', name = this.labelFor(row);
    const ava = pic ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : escapeHTML(String(name).trim().charAt(0).toUpperCase());
    const where = !available(row) ? T('Brak odczytu') : stateLabels[row.state] ? stl(row.state) : this.displayText(row.state);
    return `<article class="entity" data-on="${home}" data-away="${!home}"><button class="entity-main" data-act="details" data-id="${escapeHTML(row.id)}"><span class="entity-icon person-ava">${ava}</span><span class="entity-text"><span class="entity-name">${escapeHTML(name)}</span><span class="entity-state">${escapeHTML(where)}</span></span></button></article>`;
  }
  /* ---------- zakładka Osoby: kto gdzie jest, bateria telefonu, adres i opcjonalne czujniki zdrowia ---------- */
  // `persons: [{entity, name, battery, battery_state, location, health: [{entity, name, icon, unit}]}]` — każde pole poza entity
  // jest opcjonalne (`false` ukrywa wiersz). Bez listy: osoby z `people` / Ustawień / wszystkie person.*, a bateria i adres
  // z czujników aplikacji Home Assistant (Companion) na urządzeniu z `device_trackers` tej osoby. `persons: false` wyłącza zakładkę.
  personCards() {
    return this.memo('personCards',()=>{
      const P = this.config?.persons;
      if (P === false) return [];
      const own = (Array.isArray(P) ? P : []).map(x=>typeof x === 'string' ? {entity:x} : x).filter(x=>isObj(x) && typeof x.entity === 'string');
      const items = own.length ? own : this.peopleRows().map(r=>({entity:r.id}));
      return items.map(item=>this.personInfo(item)).filter(Boolean);
    });
  }
  // czujniki aplikacji HA dla osoby: to samo urządzenie co jej tracker (rejestr encji), a bez rejestru nazwy w stylu
  // sensor.<tracker>_battery_level / _battery_state / _geocoded_location
  personPhone(row) {
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    const trackers = strList(row?.attrs?.device_trackers).filter(id=>id.startsWith('device_tracker.'));
    const src = row?.attrs?.source;
    if (typeof src === 'string' && src.startsWith('device_tracker.') && !trackers.includes(src)) trackers.unshift(src);
    // najpierw tracker aplikacji (GPS), potem pozostałe (np. router)
    trackers.sort((a,b)=>Number(R[b]?.platform === 'mobile_app') - Number(R[a]?.platform === 'mobile_app'));
    const out = {tracker:trackers[0] || ''};
    const sensors = id => Object.values(R).filter(e=>e?.device_id === id && typeof e.entity_id === 'string' && e.entity_id.startsWith('sensor.') && S[e.entity_id] && !e.disabled_by).map(e=>e.entity_id);
    const pick = (list,test) => list.find(test) || '';
    for (const t of trackers) {
      const dev = R[t]?.device_id, list = dev ? sensors(dev) : [], obj = t.split('.')[1];
      const named = suffix => S[`sensor.${obj}_${suffix}`] ? `sensor.${obj}_${suffix}` : '';
      const battery = pick(list,id=>/_battery_level$/.test(id)) || pick(list,id=>S[id].attributes?.device_class === 'battery' && S[id].attributes?.unit_of_measurement === '%') || named('battery_level');
      const state = pick(list,id=>/_battery_state$/.test(id)) || named('battery_state');
      const location = pick(list,id=>/_geocoded_location$/.test(id)) || pick(list,id=>{ const a = S[id].attributes || {}; return 'Thoroughfare' in a || 'Locality' in a; }) || named('geocoded_location');
      if (!out.battery && battery) out.battery = battery;
      if (!out.battery_state && state) out.battery_state = state;
      if (!out.location && location) out.location = location;
      if (out.battery && out.location) break;
    }
    return out;
  }
  personAddressOn(item) {
    if (item?.location === false) return false;
    if (typeof item?.location === 'string' && item.location) return true;
    const u = this.uiPrefs().persons_address;
    return typeof u === 'boolean' ? u : this.config?.persons_address === true;
  }
  personInfo(item) {
    const row = this.row(item.entity);
    if (!row || (row.hidden && !Array.isArray(this.config?.persons))) return null;
    const auto = this.personPhone(row);
    const ref = key => item[key] === false ? '' : typeof item[key] === 'string' ? item[key] : auto[key] || '';
    const health = listOf(item.health).filter(h=>this.row(h.entity));
    return {row,item,name:typeof item.name === 'string' && item.name ? this.displayText(item.name) : row.alias ? this.displayText(row.alias) : this.displayText(row.attrs.friendly_name || this.labelFor(row)),
      battery:ref('battery'),battery_state:ref('battery_state'),location:ref('location'),tracker:auto.tracker,health};
  }
  // bateria w %: czujnik, a bez niego atrybut battery_level trackera
  personBattery(p) {
    if (p.item.battery === false) return null;
    const b = this.row(p.battery);
    if (b && available(b) && Number.isFinite(Number(b.state))) return {pct:Math.round(Number(b.state)),id:b.id};
    const t = this.row(p.tracker), v = Number(t?.attrs?.battery_level ?? t?.attrs?.battery);
    return t && Number.isFinite(v) && (t.attrs.battery_level ?? t.attrs.battery) !== '' ? {pct:Math.round(v),id:t.id} : null;
  }
  personCharging(p) {
    const s = this.row(p.battery_state)?.state, b = this.row(p.battery)?.attrs || {};
    return s === 'charging' || s === 'full' || b.is_charging === true || b['Is Charging'] === true;
  }
  // adres „Ulica 12, Miasto” z atrybutów czujnika geokodowania (Android i iOS), a bez nich jego stan
  personAddress(p) {
    const r = this.row(p.location);
    if (!r || !available(r)) return null;
    const a = r.attrs || {}, txt = v => typeof v === 'string' && v.trim() && v.trim() !== 'null' ? v.trim() : '';
    const street = [txt(a.Thoroughfare),txt(a['Sub Thoroughfare'])].filter(Boolean).join(' ') || txt(a.Name);
    const town = txt(a.Locality) || txt(a['Sub Administrative Area']) || txt(a['Administrative Area']);
    const city = [txt(a['Postal Code']),town].filter(Boolean).join(' ');
    if (r.domain === 'sensor' && (street || town)) return {street,city:city || txt(a.Country),id:r.id};
    // zwykły tekst (np. „Ulica 1, 00-001 Miasto, Kraj”): pierwsza część to ulica, dalej kod pocztowy i miejscowość
    const parts = String(r.domain === 'sensor' ? r.state : this.stateText(r)).split(/\s*[,\n]\s*/).filter(Boolean);
    const country = txt(a.Country);
    if (parts.length > 2 && country && parts[parts.length - 1] === country) parts.pop();
    if (parts.length === 1) return {street:'',city:parts[0],id:r.id};
    return {street:parts[0] || '',city:parts.slice(1).join(', '),id:r.id};
  }
  personWhere(row) {
    if (!available(row)) return T('Brak odczytu');
    if (row.state === 'home') return T('W domu');
    if (row.state === 'not_home') return T('Poza domem');
    const zone = Object.values(this._hass?.states || {}).find(z=>z.entity_id?.startsWith('zone.') && (z.entity_id === `zone.${row.state}` || z.attributes?.friendly_name === row.state));
    return this.displayText(zone?.attributes?.friendly_name || row.state);
  }
  personSince(row) {
    const at = Date.parse(this._hass?.states?.[row.id]?.last_changed || '');
    if (!Number.isFinite(at)) return '';
    const tz = this._hass?.config?.time_zone, day = d => new Intl.DateTimeFormat('en-CA',{timeZone:tz}).format(d);
    const when = day(new Date(at)) === day(new Date()) ? this.time(at) : new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:tz}).format(at);
    return T('od {t}',{t:when});
  }
  healthGlyph(h,r) {
    if (typeof h.icon === 'string' && glyphs[h.icon]) return icon(h.icon);
    if (typeof h.icon === 'string' && /^[a-z]+:[a-z0-9-]+$/.test(h.icon)) return `<ha-icon icon="${escapeHTML(h.icon)}"></ha-icon>`;
    const t = fold(`${h.name || ''} ${r.id} ${r.name} ${r.attrs.unit_of_measurement || ''}`);
    return icon(/heart|herz|puls|bpm|tetno/.test(t) ? 'heart' : /step|schritt|krok/.test(t) ? 'steps' : /spo2|oxygen|sauerstoff|tlen|saturat/.test(t) ? 'water' : /sleep|schlaf|sen\b/.test(t) ? 'moon' : /calor|kalor|kcal/.test(t) ? 'fire' : 'sensor');
  }
  healthLine(h) {
    const r = this.row(h.entity);
    const val = !available(r) ? '—' : typeof h.unit === 'string' && Number.isFinite(Number(r.state)) ? format(r.state,h.unit) : this.stateText(r);
    const name = typeof h.name === 'string' && h.name ? this.displayText(h.name) : this.labelFor(r);
    return `<button class="person-line" data-act="details" data-id="${escapeHTML(r.id)}" title="${escapeHTML(r.id)}">${this.healthGlyph(h,r)}<span class="pl-txt"><small>${escapeHTML(name)}</small><span class="pl-val">${escapeHTML(val)}</span></span></button>`;
  }
  personCard(p) {
    const {row} = p, home = row.state === 'home', pic = safePic(row.attrs.entity_picture);
    const ava = pic ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : escapeHTML(String(p.name).trim().charAt(0).toUpperCase());
    // od kiedy w tej strefie: tylko z `persons_since: true`, przy nazwie strefy (np. „Poza domem od 08:25”)
    const since = this.config?.persons_since === true ? this.personSince(row) : '';
    const head = `<button class="person-head" data-act="details" data-id="${escapeHTML(row.id)}" title="${escapeHTML(row.id)}"><span class="entity-icon person-ava">${ava}</span><span class="person-txt"><span class="person-name">${escapeHTML(p.name)}</span></span></button>`;
    const lines = [];
    const bat = this.personBattery(p);
    if (bat) {
      const pct = Math.max(0,Math.min(100,bat.pct)), level = pct <= 15 ? 'low' : pct <= 35 ? 'mid' : 'ok', charging = this.personCharging(p);
      lines.push(`<button class="person-line" data-act="details" data-id="${escapeHTML(bat.id)}" data-warn="${level === 'low' && !charging}" title="${escapeHTML(bat.id)}">${icon(charging ? 'bolt' : 'battery')}<span class="pl-txt"><b>${escapeHTML(T('Bateria telefonu'))} · ${escapeHTML(format(pct,'%'))}</b>${charging ? `<small>${escapeHTML(T('Ładuje się'))}</small>` : ''}<span class="person-bar" data-level="${level}"><i style="width:${pct}%"></i></span></span></button>`);
    }
    // miejsce: kod i miejscowość (pod spodem ulica); stuknięcie otwiera osobę w HA, czyli mapę
    // adres jest prywatny (tablet na ścianie, goście): pokazujemy go dopiero po włączeniu w Ustawieniach,
    // `persons_address: true` albo przy osobie wskazanej w YAML z `location`
    if (this.personAddressOn(p.item) && (p.location || p.tracker)) {
      const ad = p.location ? this.personAddress(p) : null;
      const obj = (p.tracker || '').split('.')[1];
      // w strefie HA (dom, praca, szkoła…) najpierw jej nazwa, pod nią adres; poza strefami kod i miejscowość, pod nimi ulica
      const zone = available(row) && row.state !== 'not_home' ? this.personWhere(row) : '';
      const addr = ad ? [ad.city,ad.street].filter(Boolean).join(', ') : '';
      const main = zone || (ad ? ad.city || ad.street : p.location ? T('Brak odczytu') : T('Brak czujnika lokalizacji'));
      const sub = zone ? addr : ad ? (ad.city ? ad.street : '') : p.location ? '' : T('Włącz w aplikacji HA: {s}',{s:obj ? `sensor.${obj}_geocoded_location` : 'Geocoded location'});
      lines.push(`<button class="person-line" data-act="details" data-id="${escapeHTML(row.id)}" title="${escapeHTML(p.location || row.id)}">${icon('pin')}<span class="pl-txt"><b>${escapeHTML(main)}</b>${sub ? `<small>${escapeHTML(sub)}</small>` : ''}</span></button>`);
    }
    const health = p.health.length ? `<div class="person-health">${p.health.map(h=>this.healthLine(h)).join('')}</div>` : '';
    return `<article class="tile person-card${home ? ' active' : ''}" data-away="${!home}"><span class="label">${icon('person')}${escapeHTML([this.personWhere(row),since].filter(Boolean).join(' '))}</span><div class="card-body">${head}${lines.length ? `<div class="person-lines">${lines.join('')}</div>` : ''}${health}</div></article>`;
  }
  renderPersons() {
    const list = this.personCards(), athome = list.filter(p=>p.row.state === 'home').length;
    // `persons_header`: auto (domyślnie) — liczba osób w domu i imiona (osobno w domu i poza domem, przy wielu skrócone);
    // summary — sama liczba; none — bez obrazka na górze. Miejsce każdej osoby jest na jej karcie.
    const mode = ['auto','summary','none'].includes(this.config?.persons_header) ? this.config.persons_header : 'auto';
    const names = group => group.length > 3 ? `${group.slice(0,2).map(p=>p.name).join(', ')} +${group.length - 2}` : group.map(p=>p.name).join(', ');
    const home = list.filter(p=>p.row.state === 'home'), away = list.filter(p=>p.row.state !== 'home');
    this.renderPageScene('persons','Osoby',T('W domu {n}/{m}',{n:athome,m:list.length}),'',mode === 'auto' ? [['home',home.length ? T('W domu: {n}',{n:names(home)}) : ''],['pin',away.length ? T('Poza domem: {n}',{n:names(away)}) : '','away']] : [],athome > 0);
    this.setHTML('#persons-body',list.length ? `<div class="cards person-cards">${list.map(p=>this.personCard(p)).join('')}</div>` : `<p class="empty">${T('Brak osób w Home Assistant.')}</p>`);
  }
  // rolety w pokojach (bez bram i drzwi garażowych): średnie otwarcie i przyciski dla wszystkich
  // tylko pewne rolety; bramy, drzwi, markizy, okna i urządzenia nierozpoznane nigdy nie są sterowane razem z nimi
  shadeRows() {
    const seen = new Set();
    return this.getModel().roomsCfg.flatMap(r=>listOf(r.covers)).map(i=>({i,r:this.row(i.entity)}))
      .filter(({i,r})=>r && !seen.has(r.id) && this.coverKindOf(r,i) === 'shade' && seen.add(r.id)).map(({r})=>r);
  }
  // rysowane okno z roletą opuszczoną do prawdziwej pozycji, suwak i ▲ ■ ▼
  blindTile(item,room = '') {
    const row = this.row(item.entity);
    if (!row) return '';
    const a = row.attrs, id = escapeHTML(row.id), sf = Number(a.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0, on = available(row);
    const known = a.current_position != null;
    const pos = known ? Math.max(0,Math.min(100,Number(a.current_position))) : row.state === 'closed' ? 0 : row.state === 'open' ? 100 : 50;
    const unsure = on && !known && row.state !== 'closed';
    const h = !on ? 0 : unsure ? 31 : Math.round(62 * (100 - pos) / 100);
    const slats = Array.from({length:Math.max(0,Math.floor(h / 7))},(_,i)=>`<path class="slat${unsure ? ' unsure' : ''}" d="M15 ${12 + i * 7 + 6}h90"/>`).join('');
    const art = `<svg class="blind-art" viewBox="0 0 120 86" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true">
      <rect class="glass" x="13" y="10" width="94" height="64" rx="2" stroke="none"/><path d="M60 10v64M13 42h94" stroke-opacity=".35"/>
      <rect class="shade" x="13" y="10" width="94" height="${h}" stroke="none"/>${slats}<path d="M8 8h104" stroke-width="2.2"/><rect x="11" y="8" width="98" height="68" rx="3"/>
      ${h ? `<path d="M60 ${10 + h}v5" stroke-width="1.6"/><circle cx="60" cy="${16 + h}" r="1.8" fill="currentColor"/>` : ''}<path d="M4 80h112" stroke-opacity=".5"/></svg>`;
    const b = (cmd,label,txt,ok = true) => `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${!on || !ok || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${txt}</button>`;
    const slider = can(4) && on ? `<input class="cover-pos" type="range" min="0" max="100" step="5" value="${Math.round(pos)}" data-id="${id}" aria-label="${escapeHTML(T('Pozycja'))} · ${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}">` : '<span style="flex:1"></span>';
    const moving = ['opening','closing'].includes(row.state);
    return `<article class="tile blind${on && pos > 0 ? ' active' : ''}${moving ? ' moving' : ''}${on ? '' : ' off'}"><span class="label">${icon('blinds')}<span>${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}${room ? `<small>${escapeHTML(room)}</small>` : ''}</span></span>
      <div class="card-body">${art}<span class="value">${escapeHTML(this.stateText(row))}</span><div class="blind-ctl">${slider}${can(1) ? b('open_cover','Otwórz','▲',!(row.state === 'open' && pos >= 100)) : ''}${can(8) ? b('stop_cover','Zatrzymaj','■',moving || !can(1) || !can(2)) : ''}${can(2) ? b('close_cover','Zamknij','▼',row.state !== 'closed') : ''}</div></div></article>`;
  }
  renderCovers() {
    const cs = this.coverSummary();
    const shades = new Set(this.shadeRows().map(r=>r.id));
    const any50 = this.shadeRows().some(r=>available(r) && (Number(r.attrs.supported_features) & 4));
    this.renderPageScene('covers','Pozycja',cs ? cap(this.shadesText(cs.list)) : T('Brak odczytu'),'',[
      ['blinds',cs ? plN(cs.list.length,'roleta','rolety','rolet') : '']
    ],Boolean(cs?.list.some(row=>row.state === 'open' || row.state === 'opening')));
    const head = `<div class="rooms-head"><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz wszystkie')}</button>${any50 ? `<button class="mini" data-act="covers" data-cmd="set_cover_position" data-val="50" ${this.pending.has('covers') ? 'disabled' : ''}>◐ 50%</button>` : ''}<button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij wszystkie')}</button></div>`;
    const levels = Object.fromEntries(Object.values(this._hass?.floors || {}).map(f=>[f.name,Number(f.level ?? 0)]));
    const rooms = this.getModel().rooms.filter(r=>listOf(r.cfg?.covers).some(i=>shades.has(i.entity)))
      .sort((x,y)=>(levels[x.cfg?.floor] ?? 99) - (levels[y.cfg?.floor] ?? 99));
    // jedna siatka na piętro (bez pustych miejsc przy pokoju z jedną roletą), pokój podpisany na kafelku
    const floors = [...new Set(rooms.map(r=>r.cfg?.floor ? String(r.cfg.floor) : ''))];
    const tiles = list => `<div class="cards blind-cards">${list.flatMap(r=>listOf(r.cfg.covers).filter(i=>shades.has(i.entity)).map(i=>this.blindTile(i,this.displayText(r.name)))).join('')}</div>`;
    const body = floors.length === 1 && !floors[0] ? tiles(rooms) : floors.map(f=>this.block(f ? this.displayText(f) : T('Pozostałe'),'blinds',tiles(rooms.filter(r=>(r.cfg?.floor ? String(r.cfg.floor) : '') === f)))).join('');
    this.setHTML('#covers-body',head + (body || `<p class="empty">${T('Brak rolet w konfiguracji pokoi.')}</p>`));
  }

  coverSummary() {
    const list = this.shadeRows().filter(available);
    if (!list.length) return null;
    return {list,text:`${T('Rolety')} · ${this.shadesText(list)}`};
  }
  shadesText(list) {
    const pos = list.map(r=>r.attrs.current_position).filter(v=>v != null).map(Number);
    const avg = pos.length === list.length ? Math.round(pos.reduce((a,b)=>a + b,0) / pos.length) : null;
    const open = list.filter(r=>r.state !== 'closed').length;
    return !open ? T('zamknięte') : avg === 100 && open === list.length ? T('otwarte') : avg != null ? `${avg}%` : plN(open,'otwarta','otwarte','otwartych');
  }

  cams(items) { const html = items.map(item=>this.cameraTile(item)).join(''); return html ? `<div class="cams">${html}</div>` : ''; }

  grid(items,map) { const html = items.map(map).join(''); return html ? `<div class="entity-grid">${html}</div>` : ''; }

  /* ---------- widok pokoju ---------- */
  renderRoom(rooms) {
    const room = rooms.find(item=>item.id === this.ui.area);
    if (!room) { this.navigate('rooms'); return; }
    const cfg = room.cfg || {};
    const {lights,on} = this.roomStatus(room);
    const temp = this.roomTemp(room);
    const humidity = this.reading(cfg.humidity);
    const chips = [
      temp != null && ['thermo',format(temp,this.tempUnit())],
      humidity != null && ['water',`${format(humidity)}%`],
      lights.length && ['light',on ? T('{on} z {n} wł.',{on,n:lights.length}) : T('Zgaszone')],
    ].filter(Boolean).map(([g,t])=>`<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`).join('');
    this.setHTML('.room-banner',`${room.cfg ? `<button class="mini room-edit" data-act="edit-mode" aria-pressed="${Boolean(this.editMode)}">${icon('settings')}${T(this.editMode ? 'Zakończ' : 'Dostosuj')}</button>` : ''}<button class="quiet back" data-go="rooms">← ${T('Pokoje')}</button><h1 class="page-title">${escapeHTML(this.displayText(room.name))}</h1><p>${escapeHTML(this.displayText(cfg.subtitle || ''))}</p><div class="chips">${chips}</div>${drawing(roomIcon(room.name),true)}`);

    let body = '';
    if (room.cfg) {
      const lightItems = listOf(cfg.lights);
      const allBtn = lights.length ? `<button class="mini" data-act="room" data-id="${escapeHTML(room.id)}" aria-pressed="${on > 0}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('power')}${T(on ? 'Zgaś wszystkie' : 'Zapal wszystkie')}</button>` : '';
      body += this.block('Światła','light',this.grid(lightItems,item=>this.entityTile(this.row(item.entity),{...item,glyph:item.type === 'fan' ? 'fan' : 'light'})),allBtn);
      body += this.block('Gniazdka','plug',this.grid(listOf(cfg.sockets),item=>this.socketTile(item)));
      body += this.block('Klimat','thermo',this.climateCards(listOf(cfg.climate)));
      body += this.block('Multimedia','film',this.grid(listOf(cfg.media),item=>this.mediaTile(item)));
      body += this.block('Czujniki','sensor',this.grid(listOf(cfg.sensors),item=>this.entityTile(this.row(item.entity),item)));
      body += this.block('Rolety i bramy','blinds',this.grid(listOf(cfg.covers),item=>this.coverTile(item)));
      body += this.block('Kamery','shield',this.cams(listOf(cfg.cameras)));
      const devices = (cfg.devices || []).map(device=>this.deviceCard(device)).join('');
      body += this.block('Urządzenia','device',devices ? `<div class="cards">${devices}</div>` : '');
      if (!body) body = `<p class="empty">${T('Ten pokój nie ma jeszcze przypisanych urządzeń w konfiguracji karty.')}</p>`;
    } else {
      // tryb bez konfiguracji: tylko światła i klimat z obszaru, bez tysięcy encji diagnostycznych
      body += this.block('Światła','light',this.grid(lights,row=>this.entityTile(row)));
      body += this.block('Klimat','thermo',this.climateCards(room.rows.filter(row=>row.domain === 'climate').map(row=>({entity:row.id}))));
      body += this.block('Kamery','shield',this.cams(this.pickCameras(room.rows.filter(row=>row.domain === 'camera')).map(({row,name})=>({entity:row.id,name}))));
      if (!body) body = `<p class="empty">${T('Dodaj listę „rooms” w konfiguracji karty, aby wybrać urządzenia tego pokoju.')}</p>`;
    }
    if (room.cfg && this.editMode) body = this.roomEditTools(room) + body;
    this.setHTML('#room-body',body);
    this.setHTML('.room-strip',rooms.filter(r=>r.id !== '__unassigned').map(r=>{
      const lit = this.roomLights(r).some(row=>row.state === 'on');
      return `<button data-room="${escapeHTML(r.id)}" data-on="${lit}"${r.id === room.id ? ' aria-current="page"' : ''}>${icon(roomIcon(r.name))}${escapeHTML(this.displayText(r.name))}</button>`;
    }).join(''));
  }

  // kafelki zakładki po kolei „wyrastają” z wklęsłego kółka; tylko przy wejściu, nie przy każdej zmianie stanu
  playSectionEnter(page) {
    const section = this.$(`#${page}`);
    if (!section || page === 'home' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [...section.querySelectorAll('.page-title, .intro, .heat-top, .block-head, .entity, .tile, .hour, .day, .bin-row')].forEach((el,i)=>el.style.setProperty('--i',Math.min(i,16)));
    section.classList.add('enter');
    this.enterSection = section;
    // Zastosuj najświeższy stan po animacji, bez ponownego tworzenia animowanych kafelków.
    this.enterTimer = setTimeout(()=>{
      this.stopSectionEnter();
      this.queue();
    },2200);
  }

  stopSectionEnter() {
    clearTimeout(this.enterTimer);
    this.enterSection?.classList.remove('enter');
    this.enterSection = null;
  }

  isAC(row) { return row?.domain === 'climate' && (row.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m)); }
  // klimatyzacja: przyciski powstają z tego, co HA podaje dla danej encji (tryby, nawiew, kierunki, presety)
  acControls(row) {
    const a = row.attrs, id = escapeHTML(row.id), on = available(row), off = row.state === 'off', sf = Number(a.supported_features) || 0;
    const has = bit => !sf || (sf & bit) > 0;
    const dis = cmd => !on || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : '';
    const lab = v => v == null || v === '' ? '—' : T(acValueLabels[v] || String(v).replace(/_/g,' '));
    const modes = (a.hvac_modes || []).filter(m=>m !== 'off').map(m=>`<button class="preset" data-act="ac" data-cmd="set_hvac_mode" data-field="hvac_mode" data-val="${escapeHTML(m)}" data-id="${id}" aria-pressed="${row.state === m}" ${dis('set_hvac_mode')}>${icon(acModeGlyph[m] || 'thermo')}${escapeHTML(T(acModeLabels[m] || m))}</button>`).join('');
    // TURN_OFF 128, TURN_ON 256; bez nich: tryb „off” i powrót do ostatniego trybu pracy
    this.acLast ||= {};
    if (!off && row.state) this.acLast[row.id] = row.state;
    const work = (a.hvac_modes || []).filter(m=>m !== 'off'), back = this.acLast[row.id] && work.includes(this.acLast[row.id]) ? this.acLast[row.id] : work.find(m=>m === 'cool') || work[0];
    const canPower = (a.hvac_modes || []).includes('off') || has(128) && has(256) && sf;
    const pw = off ? (sf && has(256) ? ['turn_on','',''] : ['set_hvac_mode','hvac_mode',back]) : (sf && has(128) ? ['turn_off','',''] : ['set_hvac_mode','hvac_mode','off']);
    const power = canPower && (pw[0] !== 'set_hvac_mode' || pw[2]) ? `<button class="toggle" data-act="ac" data-cmd="${pw[0]}"${pw[1] ? ` data-field="${pw[1]}" data-val="${escapeHTML(pw[2])}"` : ''} data-id="${id}" aria-pressed="${!off}" aria-label="${escapeHTML(T('Zasilanie'))}" ${dis(pw[0])}>${icon('power')}</button>` : '';
    const step = (label,attr,list,svc,field,bit) => {
      if (!has(bit) || !Array.isArray(list) || list.length < 2) return '';
      const cur = a[attr], i = list.indexOf(cur);
      if (list.length === 2 && list.every(v=>['on','off'].includes(v))) {
        const next = cur === 'on' ? 'off' : 'on';
        return `<div class="ac-row"><span>${escapeHTML(T(label))}</span><button class="mini" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${next}" data-id="${id}" aria-pressed="${cur === 'on'}" ${dis(svc)}>${escapeHTML(lab(cur))}</button></div>`;
      }
      const prev = list[(i < 0 ? 0 : i - 1 + list.length) % list.length], nx = list[(i + 1) % list.length];
      return `<div class="ac-row"><span>${escapeHTML(T(label))}</span><span class="ac-step"><button class="round" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${escapeHTML(prev)}" data-id="${id}" aria-label="${escapeHTML(T('Poprzedni'))}" ${dis(svc)}>‹</button><b>${escapeHTML(lab(cur))}</b><button class="round" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${escapeHTML(nx)}" data-id="${id}" aria-label="${escapeHTML(T('Następny'))}" ${dis(svc)}>›</button></span></div>`;
    };
    const presets = has(16) && Array.isArray(a.preset_modes) && a.preset_modes.length ? `<div class="ac-row"><span>${escapeHTML(T('Tryb pracy'))}</span><span class="ac-presets">${a.preset_modes.map(pm=>`<button class="mini" data-act="ac" data-cmd="set_preset_mode" data-field="preset_mode" data-val="${escapeHTML(pm)}" data-id="${id}" aria-pressed="${a.preset_mode === pm}" ${dis('set_preset_mode')}>${escapeHTML(lab(pm))}</button>`).join('')}</span></div>` : '';
    return `<div class="ac-panel"><div class="ac-head"><div class="ac-modes">${modes}</div>${power}</div>
      ${step('Siła nawiewu','fan_mode',a.fan_modes,'set_fan_mode','fan_mode',8)}${step('Kierunek góra–dół','swing_mode',a.swing_modes,'set_swing_mode','swing_mode',32)}${step('Kierunek lewo–prawo','swing_horizontal_mode',a.swing_horizontal_modes,'set_swing_horizontal_mode','swing_horizontal_mode',512)}${presets}</div>`;
  }

  climateCards(items) {
    const html = items.map(item=>{
      const row = this.row(item.entity);
      if (!row) return '';
      const heating = row.attrs.hvac_action === 'heating' || row.attrs.hvac_action === 'cooling';
      const ac = this.isAC(row) && available(row) && !this.readOnly(row.id);
      return `<article class="tile${ac ? ' ac-tile' : ''}${heating || ac && row.state !== 'off' ? ' active' : ''}"><span class="label">${icon('thermo')}${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}</span><div class="card-body">${available(row) ? this.climateBody(row) : `<span class="value">—</span><small>${T('Niedostępne')}</small>`}${ac ? this.acControls(row) : this.hvacModes(row)}${item.note ? `<p class="note-line">${escapeHTML(this.displayText(item.note))}</p>` : ''}</div></article>`;
    }).join('');
    return html ? `<div class="cards">${html}</div>` : '';
  }

  mediaTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const vol = this.row(item.volume_entity) || row;
    const id = escapeHTML(row.id), vid = escapeHTML(vol.id);
    const live = available(row) && !['off','standby'].includes(row.state);
    const extra = live ? `<span class="entity-extra">
        ${item.speaker || row.attrs.supported_features == null || row.attrs.supported_features & 1 ? `<button class="round" data-act="media" data-cmd="media_play_pause" data-id="${id}" aria-label="${T('Odtwórz / pauza')}">${row.state === 'playing' ? '❚❚' : '▶'}</button>` : ''}
        <button class="round" data-act="media" data-cmd="volume_down" data-id="${vid}" aria-label="${T('Ciszej')}">−</button><button class="round" data-act="media" data-cmd="volume_up" data-id="${vid}" aria-label="${T('Głośniej')}">+</button></span>` : '';
    return this.entityTile(row,{...item,glyph:'film',toggle:false},extra);
  }

  // odkurzacz: stan, bateria, moc ssania; Sprzątaj / Wstrzymaj / Do stacji (usługi vacuum.*)
  vacuumCard(device) {
    const row = this.row(device.entity);
    if (!row) return '';
    const a = row.attrs, id = escapeHTML(row.id), on = available(row);
    const bat = this.row(device.battery);
    const level = bat && available(bat) ? this.stateText(bat) : a.battery_level != null ? `${format(a.battery_level)}%` : null;
    const busy = ['cleaning','returning'].includes(row.state);
    const rows = [level && [T('Bateria'),level],a.fan_speed && [T('Moc ssania'),String(a.fan_speed)],a.status && String(a.status) !== String(row.state) && [T('Stan'),String(a.status)]].filter(Boolean)
      .map(([k,v])=>`<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('');
    const sf = Number(a.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0;
    const cmd = (svc,label,glyph,ok = true) => `<button class="mini" data-act="vacuum" data-cmd="${svc}" data-id="${id}" ${!on || !ok || this.pending.has(`${row.id}:${svc}`) ? 'disabled' : ''}>${icon(glyph)}${escapeHTML(T(label))}</button>`;
    const actions = (row.state === 'cleaning' ? (can(4) ? cmd('pause','Wstrzymaj','power') : '') : can(8192) ? cmd('start','Sprzątaj','arrow') : '')
      + (can(16) ? cmd('return_to_base','Do stacji','home',row.state !== 'docked' && row.state !== 'returning') : '');
    return `<article class="tile${busy ? ' active' : ''}"><span class="label">${icon('vacuum')}${escapeHTML(device.name ? this.displayText(device.name) : this.labelFor(row))}</span>
      <div class="card-body"><span class="big-value">${escapeHTML(this.stateText(row))}</span>${rows ? `<div class="device-rows">${rows}</div>` : ''}${actions ? `<div class="device-actions">${actions}</div>` : ''}</div></article>`;
  }

  // stan AGD: czujnik enum (np. Home Connect „run”) w tłumaczeniu z Home Assistanta, gdy HA je podaje
  applianceState(row) {
    const st = this._hass?.states?.[row.id];
    if (row.domain === 'sensor' && row.attrs.device_class === 'enum' && available(row) && st && typeof this._hass.formatEntityState === 'function') {
      try { const t = this._hass.formatEntityState(st); if (typeof t === 'string' && t.trim()) return t; } catch {}
    }
    return this.stateText(row);
  }
  deviceCard(device) {
    if (device.type === 'vacuum') return this.vacuumCard(device);
    const status = this.row(device.status) || this.row(device.entity);
    const main = this.row(device.entity);
    const appliance = ['washer','dryer','dishwasher','coffee','oven'].includes(device.type);
    // AGD: „on” (Miele), „programmed”, „initial” (LG) itp. to gotowość, nie praca
    const busy = status && available(status) && !/^(off|idle|standby|finished|zakonczony|gotowa|gotowy|ready|none|unknown|inactive|program_ended|end|delayedstart|delayed_start|stop|stopped|power_off|poweroff)$/i.test(fold(status.state))
      && !(appliance && /^(on|programmed|waiting_to_start|initial|reservation|not_connected|failure|service|program_interrupted)$/.test(fold(status.state)));
    const rowsHTML = Object.entries(device).filter(([key,value])=>!deviceSkip.has(key) && key !== 'status' && key !== 'entity' && !deviceActions[key] && typeof value === 'string').map(([key,id])=>{
      const row = this.row(id);
      if (!row || ['button','switch','light','select'].includes(row.domain)) return '';
      // AGD w spoczynku: koniec, pozostały czas i postęp są niedostępne do startu programu, więc ich nie pokazujemy
      if (appliance && !busy && !available(row)) return '';
      const text = row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class) ? this.stateText(row) : row.domain === 'binary_sensor' ? T(row.state === 'on' ? (key === 'bin_full' ? 'Pełny' : key === 'water_full' ? 'Pełny' : 'Tak') : (key === 'bin_full' || key === 'water_full') ? 'OK' : 'Nie') : this.stateText(row);
      return `<div><span>${escapeHTML(deviceLabels[key] ? T(deviceLabels[key]) : key)}</span><b>${escapeHTML(text)}</b></div>`;
    }).join('');
    const problems = listOf(device.problems).map(item=>this.row(item.entity)).filter(row=>row?.state === 'on');
    const actions = [
      ...(main && toggleDomains.has(main.domain) ? [{key:'entity',row:main,name:T('Zasilanie')}] : []),
      ...Object.entries(device).filter(([key,value])=>deviceActions[key] && typeof value === 'string' && !(appliance && ['stop','pause','resume'].includes(key) && !busy)).map(([key,id])=>({key,row:this.row(id),name:T(deviceActions[key])})),
      ...listOf(device.switches).map(item=>({key:'switch',row:this.row(item.entity),name:item.name})),
    ].filter(a=>a.row).map(({key,row,name})=>{
      const id = escapeHTML(row.id), sure = appliance && key === 'stop';
      if (row.domain === 'button') return `<button class="mini${sure && this.lockArm === `confirm:${row.id}` ? ' arm' : ''}" data-act="press" data-id="${id}"${sure ? this.confirmAttrs(row.id) : ''} ${!available(row) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('arrow')}${escapeHTML(sure ? this.confirmLabel(row.id,this.displayText(name)) : this.displayText(name))}</button>`;
      if (toggleDomains.has(row.domain)) return `<button class="mini" data-act="toggle" data-id="${id}" aria-pressed="${row.state === 'on'}" ${!['on','off'].includes(row.state) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}${escapeHTML(this.displayText(name))}</button>`;
      return '';
    }).join('');
    const glyph = deviceGlyph[device.type] || 'device';
    const program = appliance && !busy ? this.programPicker(device) : '';
    return `<article class="tile${busy ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(this.displayText(device.name || T('Urządzenie')))}</span>
      <div class="card-body"><span class="big-value">${escapeHTML(status ? this.applianceState(status) : '—')}</span>${problems.length ? `<small class="warn">Problem: ${escapeHTML(problems.map(r=>this.labelFor(r)).join(', '))}</small>` : ''}
      ${rowsHTML ? `<div class="device-rows">${rowsHTML}</div>` : ''}${program}${actions ? `<div class="device-actions">${actions}</div>` : ''}</div></article>`;
  }
  // wybór programu i start (Home Connect: wybór w „wybranym programie”, start = ten sam program w „aktywnym programie”);
  // start tylko przy włączonym na urządzeniu zdalnym starcie (Fernstart), inaczej podpowiedź
  programLabel(sel,o) {
    const st = this._hass?.states?.[sel.id];
    try { const t = typeof this._hass?.formatEntityState === 'function' && st ? this._hass.formatEntityState(st,o) : ''; if (typeof t === 'string' && t.trim() && t !== o) return t; } catch {}
    return cap(this.displayText(String(o).replace(/^.*_program_/,'').replace(/_/g,' ')));
  }
  // Start i Stop AGD wymagają drugiego stuknięcia (przypadkowe stuknięcie na tablecie nie zatrzyma prania ani nie włączy piekarnika)
  confirmLabel(id,label) { return this.lockArm === `confirm:${id}` ? T('Stuknij ponownie') : label; }
  confirmAttrs(id) { return ` data-confirm="1"${this.lockArm === `confirm:${id}` ? ' data-armed="1"' : ''}`; }
  programPicker(device) {
    const sel = this.row(device.program), start = this.row(device.start), remote = this.row(device.remote_start);
    const list = sel && available(sel) && Array.isArray(sel.attrs.options) && sel.attrs.options.length ? sel.attrs.options : null;
    if (!list && !start) return '';
    const chosen = list ? list.includes(sel.state) : true;
    const pick = list ? this.pickButton('program','dev-program-pick',sel.id) : '';
    const allowed = !remote || remote.state === 'on', off = !start || start.state === 'unavailable' || this.pending.has(start.id) || !allowed;
    // Home Connect: start = ten sam program w „aktywnym programie”; inne integracje: przycisk startu
    const go = !start ? '' : start.domain === 'select'
      ? (list ? `<button class="mini${this.lockArm === `confirm:${start.id}` ? ' arm' : ''}" data-act="select" data-id="${escapeHTML(start.id)}" data-option="${escapeHTML(sel.state)}"${this.confirmAttrs(start.id)} ${off || !chosen ? 'disabled' : ''}>${icon('play')}${escapeHTML(this.confirmLabel(start.id,T('Start')))}</button>` : '')
      : `<button class="mini${this.lockArm === `confirm:${start.id}` ? ' arm' : ''}" data-act="press" data-id="${escapeHTML(start.id)}"${this.confirmAttrs(start.id)} ${off ? 'disabled' : ''}>${icon('play')}${escapeHTML(this.confirmLabel(start.id,T('Start')))}</button>`;
    const hint = start && !allowed ? `<small class="note-line">${escapeHTML(T('Włącz zdalny start na urządzeniu, aby uruchomić program z Aury.'))}</small>` : '';
    return pick || go ? `<div class="device-program">${pick}${go}</div>${hint}` : '';
  }

  /* ---------- zakładka Klimat ---------- */
  renderClimate(rooms) {
    const unit = this.tempUnit();
    const tiles = rooms.map(room=>{
      const temp = this.roomTemp(room);
      const humidity = this.reading(room.cfg?.humidity);
      // pokój z czujnikiem bez wartości zostaje na liście z „—”, żeby było widać, że czujnik nie odpowiada
      if (temp == null && humidity == null && !room.cfg?.temperature && !room.cfg?.humidity) return '';
      const windows = listOf(room.cfg?.sensors).filter(item=>item.type === 'window').map(item=>this.row(item.entity)).filter(Boolean);
      const open = windows.filter(row=>row.state === 'on');
      const climates = listOf(room.cfg?.climate).map(item=>this.row(item.entity)).filter(available);
      const heating = climates.some(row=>row.attrs.hvac_action === 'heating');
      const target = this.roomTarget(room);
      const note = [temp == null && humidity == null && T('Brak odczytu'),target != null && `${T('cel')} ${format(target,'°')}`,humidity != null && `${T('wilgotność')} ${format(humidity)}%`,heating && T('grzeje'),open.length && T('okno otwarte')].filter(Boolean).join(' · ');
      return `<button class="tile room${heating ? ' active' : ''}" data-room="${escapeHTML(room.id)}"><span class="label">${icon(roomIcon(room.name))}${escapeHTML(this.displayText(room.name))}</span><span><span class="value">${temp != null ? escapeHTML(format(temp,unit)) : '—'}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}</span><span class="arrow">${icon('arrow')}</span></button>`;
    }).join('');
    const seen = new Set();
    const items = [...listOf(this.config?.climate),...rooms.flatMap(room=>listOf(room.cfg?.climate))].filter(item=>!seen.has(item.entity) && seen.add(item.entity));
    // własne pokoje: termostaty spoza list zostają poza zakładką, ale klimatyzator (który Dom i tak pokazuje) dopisujemy
    for (const row of this.getModel().rows) if (row.domain === 'climate' && !row.hidden && !row.vehicle && !seen.has(row.id) && (this.getModel().autoRooms || this.isAC(row))) { seen.add(row.id); items.push({entity:row.id}); }
    const h = this.houseTemp();
    let average, count, label = 'Średnia temperatura';
    if (['room','all','selected'].includes(h.mode)) {
      average = h.value != null ? format(h.value,unit) : null; count = h.count;
      if (h.mode === 'room') label = T('Temperatura: {n}',{n:h.room.name});
    } else {
      // jak dotąd: średnia wszystkich pomieszczeń, a bez ich odczytów termostaty
      const temps = h.rooms.map(x=>x.t).filter(v=>v != null);
      if (!temps.length) for (const item of items) {
        const temperature = this.reading(item.entity);
        if (temperature != null) temps.push(temperature);
      }
      average = temps.length ? format(temps.reduce((a,b)=>a + b,0) / temps.length,unit) : null; count = temps.length;
    }
    this.renderPageScene('climate',label,average ?? T('Brak odczytów temperatury'),'',[
      ['rooms',count && h.mode !== 'room' ? plN(count,'pomieszczenie','pomieszczenia','pomieszczeń') : '']
    ],average != null);
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const head = `${weather ? `<span class="state-chip">${icon('weather')}${T('Na zewnątrz')} · ${escapeHTML(this.stateText(weather))}</span>` : ''}<button class="mini" data-act="clim-settings">${icon('settings')}${T('Temperatura domu')}</button>`;
    this.setHTML('#climate-body',this.block('Pomieszczenia','rooms',tiles ? `<div class="rooms">${tiles}</div>` : '',head) + this.block('Termostaty i klimatyzacja','thermo',this.climateCards(items)));
  }

  /* ---------- zakładka Energia ---------- */
  /* ---------- energia: ustawienia panelu Energia HA + ręczne przypisania ---------- */
  // panel Energia HA (sieć, fotowoltaika, magazyny, dom): odczyt raz na 30 min; brak uprawnień albo stary HA = tylko ręczne
  async loadEnergyPrefs(force = false) {
    if (!this._hass?.callWS || this.energyBusy || !force && this.energyAt && Date.now() - this.energyAt < 30 * 60e3) return;
    this.energyBusy = true;
    try {
      // tylko prawidłowe listy: nietypowa odpowiedź nie może zatrzymać wczytywania Energii
      const p = await this._hass.callWS({type:'energy/get_prefs'}), list = v => (Array.isArray(v) ? v : []).filter(isObj);
      this.energyPrefs = isObj(p) ? {...p,energy_sources:list(p.energy_sources),device_consumption:list(p.device_consumption)} : null;
      if (this.config?.energy_page?.costs !== false && this.energyGridCosts().some(flow=>!flow.stat_cost && (flow.entity_energy_price || costNumber(flow.number_energy_price) != null))) {
        try {
          const info = await this._hass.callWS({type:'energy/info'});
          this.energyCostSensors = isObj(info?.cost_sensors) ? info.cost_sensors : {};
        } catch { this.energyCostSensors = {}; }
      } else this.energyCostSensors = {};
    } catch { this.energyPrefs ||= null; }
    // gaz bywa liczony w kWh albo w m³: jednostkę podają metadane statystyki (także bez encji w HA)
    const gas = (this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'gas' && typeof x.stat_energy_from === 'string').map(x=>x.stat_energy_from);
    if (gas.length) try {
      const meta = await this._hass.callWS({type:'recorder/get_statistics_metadata',statistic_ids:gas});
      if (Array.isArray(meta)) this.gasUnits = Object.fromEntries(meta.filter(isObj).map(x=>[x.statistic_id,x.statistics_unit_of_measurement]));
    } catch {}
    this.energyAt = Date.now(); this.energyBusy = false;
    this.invalidate(); this.queue();
  }
  // źródła energii: z panelu HA, a `energy_page` (grid_power, solar_power, battery_power, battery_soc, home_power) i
  // ustawienia Aura (energy) nadpisują czujniki mocy. Moc wg konwencji HA: sieć + = pobór, magazyn + = rozładowanie.
  detectedEnergySensors() {
    return this.memo('detectedEnergySensors',()=>{
      const roles = {
        solar: /(?:^|_)(?:(?:pv|solar|photovoltaic)(?:_production)?_(?:active_)?power|(?:moc|power)_(?:pv|solar|fotowoltaiki))$/,
        grid: /(?:^|_)(?:(?:total_)?(?:grid|mains)(?:_total)?_(?:active_)?power|(?:moc|power)_(?:grid|mains|sieci))$/,
        battery: /(?:^|_)(?:battery_(?:active_)?power|(?:moc|power)_(?:battery|baterii|magazynu))$/,
        home: /(?:^|_)(?:(?:total_)?(?:home|house|load)(?:_total)?_(?:active_)?power|(?:moc|power)_(?:home|house|load|domu))$/,
        soc: /(?:^|_)(?:battery(?:_(?:soc|level|state_of_charge))?|state_of_charge|soc)$/,
      };
      const normalize = value => fold(value || '').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
      const registry = this._hass?.entities || {}, groups = new Map();
      for (const row of this.getModel().rows) {
        const entry = registry[row.id];
        if (row.domain !== 'sensor' || row.hidden || row.vehicle || entry?.hidden || entry?.hidden_by || entry?.disabled_by || entry?.entity_category === 'diagnostic') continue;
        const {device_class: kind, state_class: stateClass} = row.attrs;
        const unit = fold(row.attrs.unit_of_measurement || ''), percent = unit === '%', device = entry?.device_id;
        if (stateClass && stateClass !== 'measurement' || kind && kind !== (percent ? 'battery' : 'power')) continue;
        if (!percent && !Object.hasOwn(POWER_UNIT,unit)) continue;
        const id = normalize(row.id.slice('sensor.'.length));
        const names = [id, normalize(entry?.translation_key), normalize(row.entityName), normalize(row.name)];
        for (const [role,pattern] of Object.entries(roles)) {
          if ((role === 'soc') !== percent || !names.some(name=>pattern.test(name))) continue;
          const match = id.match(pattern);
          const prefix = match && id.slice(0,match.index);
          const key = device ? `device:${device}` : prefix ? `prefix:${prefix}` : null;
          if (!key) break;
          if (!groups.has(key)) groups.set(key,{});
          const group = groups.get(key);
          // Multiple matching sensors in one role can be duplicate readings. Do not sum or guess.
          group[role] = Object.hasOwn(group,role) ? null : row.id;
          break;
        }
      }
      const systems = [...groups.values()].filter(g=>(g.grid || g.solar) && [g.grid,g.solar,g.battery,g.home].filter(Boolean).length >= 2);
      return systems.length === 1 ? systems[0] : {};
    });
  }
  energySources() {
    return this.memo('energySources',()=>{
      const out = {grid:[],solar:[],battery:[],home:null};
      const rate = src => { const pc = isObj(src.power_config) ? src.power_config : {}; if (pc.stat_rate_from && pc.stat_rate_to) return {from:pc.stat_rate_from,to:pc.stat_rate_to}; if (pc.stat_rate_inverted) return {rate:pc.stat_rate_inverted,inv:true}; const r = pc.stat_rate || src.stat_rate; return r ? {rate:r} : null; };
      for (const src of this.energyPrefs?.energy_sources || []) {
        if (src.type === 'grid') out.grid.push({import:Array.isArray(src.flow_from) ? src.flow_from.map(f=>f.stat_energy_from).filter(Boolean) : [src.stat_energy_from].filter(Boolean),
          export:Array.isArray(src.flow_to) ? src.flow_to.map(f=>f.stat_energy_to).filter(Boolean) : [src.stat_energy_to].filter(Boolean),power:rate(src)});
        if (src.type === 'solar') out.solar.push({stat:src.stat_energy_from,power:rate(src)});
        if (src.type === 'battery') out.battery.push({discharge:src.stat_energy_from,charge:src.stat_energy_to,power:rate(src),soc:src.stat_soc || null,capacity:Number(src.capacity) > 0 ? Number(src.capacity) : null,capEntity:typeof src.entity_capacity === 'string' ? src.entity_capacity : null});
        if (src.type === 'home') out.home = {stat:src.stat_energy_to,power:rate(src)};
      }
      const own = {...(isObj(this.config?.energy_page) ? this.config.energy_page : {}),...this.prefs().energy};
      const ids = v => (Array.isArray(v) ? v : v ? [v] : []).filter(x=>typeof x === 'string');
      // n-ty ręczny czujnik zastępuje czujnik n-tego źródła z panelu; pozostałe źródła i ich statystyki zostają
      ids(own.grid_power).forEach((id,i)=>{ out.grid[i] = {import:[],export:[],...(out.grid[i] || {}),power:{rate:id}}; });
      ids(own.solar_power).forEach((id,i)=>{ out.solar[i] = {stat:null,...(out.solar[i] || {}),power:{rate:id}}; });
      const bpw = ids(own.battery_power), bsoc = ids(own.battery_soc);
      for (let i = 0; i < Math.max(bpw.length,bsoc.length); i++) out.battery[i] = {charge:null,discharge:null,capacity:null,...(out.battery[i] || {}),power:bpw[i] ? {rate:bpw[i]} : out.battery[i]?.power || null,soc:bsoc[i] || out.battery[i]?.soc || null};
      const homeIds = [...new Set(ids(own.home_power))];
      if (homeIds.length === 1) out.home = {...out.home,power:{rate:homeIds[0]}};
      if (homeIds.length > 1) {
        const selected = new Set(homeIds);
        const childrenOf = (id,visited = new Set())=>{
          if (visited.has(id)) return [];
          visited.add(id);
          const members = this.row(id)?.attrs.entity_id;
          const children = Array.isArray(members) ? members : [];
          return children.flatMap(member=>[member,...childrenOf(member,visited)]);
        };
        const counted = new Set(homeIds.flatMap(id=>childrenOf(id)));
        out.selectedPower = homeIds.filter(id=>!counted.has(id) && selected.has(id));
        out.home = {...out.home,power:{sum:out.selectedPower}};
      }
      if (homeIds.length) out.homeFrom = 'settings';
      // Automatic readings fill only unambiguous slots after HA and explicit assignments.
      const auto = this.detectedEnergySensors();
      if (out.grid.length < 2 && !out.grid[0]?.power && auto.grid) out.grid[0] = {import:[],export:[],...out.grid[0],power:{rate:auto.grid}};
      if (out.solar.length < 2 && !out.solar[0]?.power && auto.solar) out.solar[0] = {stat:null,...out.solar[0],power:{rate:auto.solar}};
      if (out.battery.length < 2 && (auto.battery || auto.soc)) {
        const b = out.battery[0] || {charge:null,discharge:null,capacity:null};
        // Keep a manually selected battery paired with its own readings.
        if ((!b.power || b.power.rate === auto.battery) && (!b.soc || b.soc === auto.soc)) {
          out.battery[0] = {...b,power:b.power || (auto.battery ? {rate:auto.battery} : null),soc:b.soc || auto.soc || null};
        }
      }
      if (!out.home?.power && auto.home) out.home = {...out.home,power:{rate:auto.home}};
      // tylko czujnik wskazany wprost (`power_entity`, `energy_page.power`), bez automatu „Mocy teraz”, który zgaduje po nazwie
      const nowId = [this.config?.power_entity,this.config?.energy_page?.power,this.config?.energy?.power].find(id=>typeof id === 'string' && this.row(id));
      if (!out.home?.power && nowId && (out.grid.length || out.solar.length || out.battery.length)) { out.home = {...out.home,power:{rate:nowId}}; out.homeFrom = 'power'; }
      // czujniki liczące odwrotnie (np. Huawei EMMA: plus = ładowanie): `energy_page.invert` i przycisk ⇅ w Ustawieniach
      const flip = new Set([...ids(this.config?.energy_page?.invert),...ids(this.prefs().energy.invert)]);
      for (const p of [...out.grid,...out.solar,...out.battery,out.home].map(x=>x?.power)) if (p?.rate && flip.has(p.rate) && out.homeFrom !== 'power') { p.inv = !p.inv; }
      return out.grid.length || out.solar.length || out.battery.length || out.home || out.selectedPower ? out : null;
    });
  }
  energyGridCosts() {
    const flows = (this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'grid')
      .flatMap(x=>Array.isArray(x.flow_from) ? x.flow_from : [x]).filter(x=>isObj(x) && costStat(x.stat_energy_from));
    return [...new Map(flows.map(flow=>[flow.stat_energy_from,flow])).values()];
  }

  // kandydaci na statystyki: liczniki energii (kWh, rosnące) i narastający koszt (waluta); bez panelu Energia HA
  // podpowiadamy pobór z sieci i zużycie domu po nazwie, a jedyny licznik kosztu bierzemy wprost
  costCandidates() {
    return this.memo('costCandidates',()=>{
      const reg = this._hass?.entities || {};
      const ok = r => r.domain === 'sensor' && !r.hidden && !reg[r.id]?.disabled_by && ['total','total_increasing'].includes(r.attrs.state_class);
      const energy = this.getModel().rows.filter(r=>ok(r) && (r.attrs.device_class === 'energy' || fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT));
      const money = this.getModel().rows.filter(r=>ok(r) && r.attrs.device_class !== 'energy' && !(fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT) && (r.attrs.device_class === 'monetary' || costCurrency(String(r.attrs.unit_of_measurement || '').toUpperCase())));
      const pick = (list,want,avoid) => { const hit = list.filter(r=>{ const n = fold(`${r.id} ${r.name}`).replace(/[^a-z0-9]+/g,' '); return want.test(n) && !avoid.test(n); }); return hit.length === 1 ? hit[0].id : null; };
      const avoid = /export|feed|oddan|sprzeda|solar|pv |fotowolt|battery|bateri|magazyn|charge|ev |car |samoch/;
      return {energy,money,grid:pick(energy,/grid|mains|import|from grid|pobor z sieci|z sieci|sieci/,avoid),home:pick(energy,/home|house|load|domu|consumption|zuzycie/,new RegExp(`${avoid.source}|grid|import|sieci`)),cost:money.length === 1 ? money[0].id : null};
    });
  }

  energyCostConfig() {
    let local = null;
    try { local = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const raw = {...this.config?.energy_page?.costs,...(isObj(local) ? local : {})};
    const price = costNumber(raw.price);
    // bez panelu Energia HA i bez własnego wyboru: statystyki wykryte automatycznie
    const auto = this.energyGridCosts().length ? {} : this.costCandidates();
    return {price:price != null && price >= 0 ? price : null,
      currency:costCurrency(raw.currency || this._hass?.config?.currency),
      grid:costStat(raw.grid) || (raw.grid === '' ? null : auto.grid || null), home:costStat(raw.home) || (raw.home === '' ? null : auto.home || null), cost:costStat(raw.cost) || (raw.cost === '' ? null : auto.cost || null),
      auto:{grid:!costStat(raw.grid) && raw.grid !== '' && Boolean(auto.grid),home:!costStat(raw.home) && raw.home !== '' && Boolean(auto.home),cost:!costStat(raw.cost) && raw.cost !== '' && Boolean(auto.cost)},
      devices:isObj(raw.devices) ? raw.devices : {},
      // początek naliczania po resecie (ms); przyszła albo zła wartość jest pomijana
      since:Number.isFinite(Number(local?.since)) && Number(local.since) > 0 && Number(local.since) <= Date.now() ? Number(local.since) : null};
  }
  // reset: zapisujemy tylko chwilę startu, a koszty i zużycie od tej chwili liczy HA ze swoich statystyk
  setCostSince(value) {
    let cur = null;
    try { cur = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const next = {...(isObj(cur) ? cur : {})};
    if (value) next.since = value; else delete next.since;
    try { localStorage.setItem('aura-domu:energy-costs',JSON.stringify(next)); } catch { this.toast(T('Nie udało się zapisać ustawień kosztów.')); return; }
    this.energyCostData = null;
    this.toast(T(value ? 'Koszty liczone od teraz.' : 'Przywrócono pełne okresy kosztów.'));
    this.queue();
  }

  setCostStat(key,val) {
    if (!['grid','home','cost'].includes(key) || val && val !== 'none' && !costStat(val)) return;
    let cur = null;
    try { cur = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const next = {...(isObj(cur) ? cur : {}),[key]:val === 'none' ? '' : val || null};
    try { localStorage.setItem('aura-domu:energy-costs',JSON.stringify(next)); } catch { this.toast(T('Nie udało się zapisać ustawień kosztów.')); return; }
    this.queue();
  }
  saveEnergyCostConfig(data) {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const keep = k => isObj(saved) && typeof saved[k] === 'string' ? (saved[k] === '' ? 'none' : saved[k]) : '';
    const input = Object.fromEntries(['price','currency','grid','home','cost'].map(key=>[key,data.has(key) ? String(data.get(key) ?? '').trim() : keep(key)]));
    const fields = ['grid','home','cost'];
    const price = costNumber(input.price);
    // bez waluty w formularzu: waluta z Home Assistant (jedno pole mniej do wypełnienia)
    const currency = costCurrency((input.currency || (input.price ? this._hass?.config?.currency || '' : '')).toUpperCase());
    if (fields.some(key=>input[key] && input[key] !== 'none' && !costStat(input[key])) || input.currency && !currency ||
        input.price && (price == null || price < 0 || !currency)) {
      this.toast(T('Sprawdź stawkę, walutę i identyfikatory statystyk.'));
      return;
    }
    try {
      localStorage.setItem('aura-domu:energy-costs',JSON.stringify({price,currency,...Object.fromEntries(fields.map(key=>[key,input[key] === 'none' ? '' : input[key] || null])),...(isObj(saved) && saved.since ? {since:saved.since} : {})}));
    } catch {
      this.toast(T('Nie udało się zapisać ustawień kosztów.'));
      return;
    }
    this.toast(T('Zapisano ustawienia kosztów.'));
    this.queue();
  }

  energyCostPlan(e) {
    const cfg = this.energyCostConfig(), haCurrency = costCurrency(this._hass?.config?.currency);
    const grid = this.energyGridCosts();
    const hasTariff = cfg.price != null && cfg.currency || grid.some(x=>x.entity_energy_price || x.stat_cost || costNumber(x.number_energy_price) != null);
    const costSources = cfg.cost ? [{id:cfg.cost}] : grid.map(flow=>{
      const id = costStat(flow.stat_cost) || costStat(this.energyCostSensors?.[flow.stat_energy_from]);
      const fixed = costNumber(flow.number_energy_price);
      // A current dynamic price cannot be used to reconstruct costs.
      if (flow.entity_energy_price) return {id};
      return {id,energy:flow.stat_energy_from,price:cfg.price ?? fixed,currency:cfg.price != null ? cfg.currency : haCurrency};
    });
    const sources = !cfg.cost && cfg.grid && cfg.price != null && cfg.currency && !grid.some(flow=>flow.entity_energy_price || flow.stat_cost || this.energyCostSensors?.[flow.stat_energy_from])
      ? [{energy:cfg.grid,price:cfg.price,currency:cfg.currency}] : costSources;
    const src = this.energySources();
    // Only present a whole-home total when its meter is known, or the complete energy balance is available.
    const home = cfg.home || costStat(src?.home?.stat);
    const balance = !home && src?.grid.length && src.grid.every(g=>g.import.length) && src.solar.every(x=>x.stat) &&
      src.battery.every(x=>x.charge && x.discharge) ? [
        ...src.grid.flatMap(x=>x.import.map(id=>[id,1])), ...src.grid.flatMap(x=>x.export.map(id=>[id,-1])),
        ...src.solar.map(x=>[x.stat,1]), ...src.battery.flatMap(x=>[[x.discharge,1],[x.charge,-1]]),
      ] : [];
    const consumption = home ? [[home,1]] : new Set(balance.map(x=>x[0])).size === balance.length ? balance : [];
    const knownCosts = new Map();
    for (const d of this.energyPrefs?.device_consumption || []) if (costStat(d.stat_consumption)) {
      const id = costStat(d.stat_cost) || costStat(this.energyCostSensors?.[d.stat_consumption]);
      if (id) knownCosts.set(d.stat_consumption,{id,name:d.name || d.stat_consumption});
    }
    for (const [meter,cost] of Object.entries(cfg.devices)) if (costStat(meter) && costStat(cost)) {
      knownCosts.set(meter,{id:costStat(cost),name:this.row(meter) ? this.labelFor(this.row(meter)) : meter});
    }
    const used = new Set(sources.map(x=>x.id).filter(Boolean));
    if (e.el_cost) used.add(e.el_cost);
    const devices = [...knownCosts.values()].filter(d=>!used.has(d.id) && used.add(d.id)).slice(0,20);
    const ownSensors = Object.keys(COST_SENSORS).some(k=>typeof this.prefs().energy[k] === 'string');
    return {enabled:e.costs !== false && Boolean(hasTariff || cfg.cost || cfg.home || e.el_cost || devices.length || ownSensors),cfg,sources,consumption,devices};
  }

  async loadEnergyCosts(plan) {
    const hass = this._hass;
    if (!hass?.callWS) return;
    const unique = xs => [...new Set(xs.filter(Boolean))];
    const energy = unique([...plan.consumption.map(x=>x[0]),...plan.sources.filter(x=>x.price != null && x.currency).map(x=>x.energy)]);
    const costs = unique([...plan.sources.map(x=>x.id),...plan.devices.map(x=>x.id)]);
    const since = plan.cfg?.since || null;
    const day = this.dayKey(Date.now()), key = JSON.stringify([day,energy,costs,since]);
    const connection = hass.connection;
    const recent = this.energyCostData;
    if (recent?.key === key && recent.connection === connection && Date.now() - recent.at < 300000 ||
        this.energyCostRequest?.key === key && this.energyCostRequest.connection === connection) return;
    const req = {key,connection};
    this.energyCostRequest = req;
    const result = {key,day,connection,at:Date.now(),currency:Object.create(null),energy:{day:Object.create(null),month:Object.create(null)},costs:{day:Object.create(null),month:Object.create(null)}};
    const call = async msg => { try { return await hass.callWS(msg); } catch { return null; } };
    try {
      const ids = unique([...energy,...costs]);
      const meta = new Map();
      const metadata = ids.length ? await call({type:'recorder/get_statistics_metadata',statistic_ids:ids}) : [];
      for (const x of Array.isArray(metadata) ? metadata : []) meta.set(x.statistic_id,x.statistics_unit_of_measurement);
      const jobs = [];
      for (const id of costs) {
        const currency = costCurrency(meta.get(id) ?? this.row(id)?.attrs?.unit_of_measurement);
        if (currency) { result.currency[id] = currency; jobs.push(['costs',id]); }
      }
      for (const id of energy) {
        const unit = meta.get(id) ?? this.row(id)?.attrs?.unit_of_measurement;
        // HA normalizes known energy units to kWh; an unknown unit is not a kWh reading.
        if (['Wh','kWh','MWh','GWh','J','kJ','MJ','GJ'].includes(unit)) jobs.push(['energy',id]);
      }
      for (const period of ['day','month']) {
        for (let i = 0; i < jobs.length; i += 8) await Promise.all(jobs.slice(i,i + 8).map(async ([kind,id])=>{
          // po resecie w tym dniu albo miesiącu: zmiana statystyki od chwili resetu, a nie od początku okresu
          const start = new Date(); start.setHours(0,0,0,0); if (period === 'month') start.setDate(1);
          const span = since && since > start.getTime() ? {fixed_period:{start_time:new Date(since).toISOString()}} : {calendar:{period}};
          const reading = await call({type:'recorder/statistic_during_period',statistic_id:id,...span,types:['change'],
            ...(kind === 'energy' ? {units:{energy:'kWh'}} : {})});
          result[kind][period][id] = costNumber(reading?.change);
        }));
      }
      if (this.energyCostRequest === req && this._hass?.connection === connection) {
        this.energyCostData = result;
        this.queue();
      }
    } finally {
      if (this.energyCostRequest === req) this.energyCostRequest = null;
    }
  }

  energyCostSummary(plan,e) {
    const day = this.dayKey(Date.now());
    const current = this.energyCostData;
    const data = current?.day === day && current.connection === this._hass?.connection ? current : null;
    const recorded = (id,period) => {
      const value = data?.costs[period][id], currency = data?.currency[id];
      return value != null && currency ? {value,currency,estimate:false} : null;
    };
    const total = period => {
      const seen = new Set();
      const sources = plan.sources.filter(x=>{
        const id = x.id || x.energy;
        return !id || !seen.has(id) && seen.add(id);
      });
      return costJoin(sources.map(x=>{
        const actual = recorded(x.id,period);
        const kwh = data?.energy[period][x.energy];
        return actual || (kwh != null && kwh >= 0 && x.price != null && x.currency && Number.isFinite(kwh * x.price)
          ? {value:kwh * x.price,currency:x.currency,estimate:true} : null);
      }));
    };
    const legacy = this.row(e.el_cost), value = available(legacy) ? costNumber(legacy.state) : null;
    const currency = costCurrency(legacy?.attrs?.unit_of_measurement);
    const today = total('day') || (value != null && currency ? {value,currency,estimate:false} : null);
    const month = total('month');
    const since = plan.cfg?.since, monthStart = new Date(); monthStart.setHours(0,0,0,0); monthStart.setDate(1);
    const days = since && since > monthStart.getTime() ? this.dayDiff(this.dayKey(since)) * -1 + 1 : Number(day.slice(-2));
    const mean = month ? {...month,value:month.value / Math.max(1,days)} : null;
    const kwh = period => {
      const readings = plan.consumption.map(([id,sign])=>{
        const value = data?.energy[period][id];
        return value != null && value >= 0 ? value * sign : null;
      });
      if (!readings.length || readings.some(x=>x == null)) return null;
      const value = readings.reduce((sum,x)=>sum + x,0);
      return Number.isFinite(value) && value >= 0 ? value : null;
    };
    // czujniki kosztu wskazane w Ustawieniach: odczyt z HA zamiast wyliczenia (np. z opustem albo z własnej taryfy)
    const own = key => { const r = this.row(this.prefs().energy[key]); const v = available(r) ? costNumber(r.state) : null, c = costCurrency(r?.attrs.unit_of_measurement) || costCurrency(this._hass?.config?.currency); return r && v != null && c ? {value:v,currency:c,estimate:false} : null; };
    const ownToday = own('cost_today'), ownMonth = own('cost_month'), forecast = own('cost_forecast');
    return {today:ownToday || today,month:ownMonth || month,mean:ownMonth ? {...ownMonth,value:ownMonth.value / Math.max(1,days)} : mean,forecast,totalToday:kwh('day'),totalMonth:kwh('month'),
      devices:plan.devices.map(d=>({...d,today:recorded(d.id,'day'),month:recorded(d.id,'month')}))};
  }

  renderEnergyCosts(e) {
    const plan = this.energyCostPlan(e);
    if (e.costs === false) {
      this.setHTML('#energy-cost-settings','');
      this.setHTML('#energy-cost-results','');
      return;
    }
    const input = (key,label,type = 'text',attrs = '')=>`<label>${T(label)}<input class="ed-input" name="${key}" type="${type}" value="${escapeHTML(plan.cfg[key] ?? '')}" ${attrs}></label>`;
    // statystyki z listy (bez wpisywania identyfikatorów): Automatycznie / Brak / wykryte liczniki
    const cand = this.costCandidates(), haGrid = this.energyGridCosts().length > 0;
    const pickStat = (key,label,list) => {
      const own = plan.cfg.auto?.[key] ? '' : plan.cfg[key] ?? 'none', autoName = plan.cfg.auto?.[key] ? (this.row(plan.cfg[key])?.name || plan.cfg[key]) : '';
      const ids = [...new Set([...(own && own !== 'none' ? [own] : []),...list.map(r=>r.id)])].slice(0,6);
      const opt = (val,text) => `<button class="preset" type="button" data-act="cost-stat" data-key="${key}" data-val="${escapeHTML(val)}" aria-pressed="${own === val}">${escapeHTML(text)}</button>`;
      return `<div class="cost-stat"><span>${T(label)}</span><div class="modes">${opt('',haGrid && key !== 'cost' ? T('Z panelu Energia HA') : autoName ? `${T('Automatycznie')}: ${autoName}` : T('Automatycznie'))}${opt('none',T('Brak'))}${ids.map(id=>opt(id,this.row(id)?.name || id)).join('')}</div></div>`;
    };
    // przerysowanie (np. „Stuknij ponownie, aby wyzerować”) nie może zwijać otwartych ustawień
    const costOpen = Boolean(this.$('#energy-cost-settings > details')?.open);
    this.setHTML('#energy-cost-settings',`<details class="tile wide-tile"${costOpen ? ' open' : ''}><summary>${T('Ustawienia kosztów energii')}</summary>
      <p class="note-line">${T('Najprościej: wskaż czujniki kosztu z Home Assistant, np. koszt miesiąca z opustem albo prognozę rachunku. Zapis: Twoje konto HA.')}</p>
      <div class="cost-sensors">${Object.entries(COST_SENSORS).map(([key,label])=>`<div class="ui-pref"><p>${escapeHTML(T(label))}</p>${this.pickButton('cost',`cost-pick`,key)}</div>`).join('')}</div>
      <p class="note-line">${T('Bez czujników Aura liczy koszt sama: z ceny za kWh albo ze statystyk Home Assistant.')}</p>
      <form class="energy-cost-form">${input('price','Stała cena za kWh','number','min="0" step="any"')}
      ${input('currency','Waluta (puste = z Home Assistant)','text',`maxlength="3" placeholder="${escapeHTML(this._hass?.config?.currency || 'EUR')}"`)}
      ${pickStat('grid','Statystyka poboru z sieci',cand.energy)}
      ${pickStat('home','Statystyka zużycia domu',cand.energy)}
      ${pickStat('cost','Statystyka narastającego kosztu',cand.money)}
      <button class="preset" type="submit">${T('Zapisz')}</button></form>
      <small>${T('Stała cena daje szacunek. Do taryf dynamicznych użyj statystyki kosztu z HA.')}</small>
      <div class="cost-reset"><p class="note-line">${escapeHTML(plan.cfg.since ? T('Liczone od: {d}',{d:`${this.f1Day(plan.cfg.since)} ${this.time(plan.cfg.since)}`}) : T('Liczone od początku dnia i miesiąca.'))}</p>
      <p class="note-line">${T('Reset zaczyna liczenie kosztów i zużycia od teraz. Ceny, czujniki i historia w Home Assistant zostają.')}</p>
      <div class="device-actions"><button class="mini${this.lockArm === 'cost-reset' ? ' arm' : ''}" type="button" data-act="cost-reset">${icon('arrow')}${T(this.lockArm === 'cost-reset' ? 'Stuknij ponownie, aby wyzerować' : 'Zeruj naliczanie')}</button>${plan.cfg.since ? `<button class="mini" type="button" data-act="cost-reset-undo">${T('Przywróć pełne okresy')}</button>` : ''}</div></div></details>`);
    if (!plan.enabled) { this.setHTML('#energy-cost-results',''); return; }
    void this.loadEnergyCosts(plan);
    const result = this.energyCostSummary(plan,e);
    const label = x=>x ? new Intl.NumberFormat(loc(),{style:'currency',currency:x.currency,currencyDisplay:'code'}).format(x.value)
      + (x.estimate ? ` · ${T('Szacunek')}` : '') : '—';
    // jeden opis pod tabelą zamiast „Odczyt” przy każdej linii
    const anyEstimate = [result.today,result.month,result.mean,result.forecast,...result.devices.flatMap(d=>[d.today,d.month])].some(x=>x?.estimate);
    const energy = value=>value == null ? '—' : format(value,'kWh');
    const item = (title,value)=>`<div><span>${T(title)}</span><b>${escapeHTML(value)}</b></div>`;
    const devices = result.devices.length ? `<h3>${T('Koszty urządzeń')}</h3><div class="device-rows">${result.devices.map(d=>
      `<div><span>${escapeHTML(d.name)}</span><b>${escapeHTML(`${T('Dziś')}: ${label(d.today)} · ${T('Miesiąc')}: ${label(d.month)}`)}</b></div>`).join('')}</div>` : '';
    const sinceNote = plan.cfg.since ? `<p class="note-line cost-since">${escapeHTML(T('Liczone od: {d}',{d:`${this.f1Day(plan.cfg.since)} ${this.time(plan.cfg.since)}`}))}</p>` : '';
    const rows = item('Całkowite zużycie domu dziś',energy(result.totalToday)) + item('Całkowite zużycie domu w miesiącu',energy(result.totalMonth))
      + item('Koszt prądu dziś',label(result.today)) + item('Koszt prądu w miesiącu',label(result.month)) + item('Średni dzienny koszt w miesiącu',label(result.mean))
      + (result.forecast ? item('Prognoza rachunku',label(result.forecast)) : '');
    this.setHTML('#energy-cost-results',this.block('Koszty energii','bolt',
      `<article class="tile wide-tile"><div class="card-body">${sinceNote}<div class="device-rows">${rows}</div>${devices}
      <small>${T('Koszt poboru z sieci. Średnia obejmuje dni od początku miesiąca, w tym dzisiejszy dzień.')}${anyEstimate ? ` ${T('„Szacunek” to wyliczenie ze stałej ceny; pozostałe kwoty to odczyty z Home Assistant.')}` : ''}</small></div></article>`));
  }

  // gaz i urządzenia z panelu Energia. Gaz albo lista `devices` w `energy_page` mają pierwszeństwo (pusta lista wyłącza urządzenia)
  energyExtras() {
    return this.memo('energyExtras',()=>{
      const e = this.config?.energy_page || this.config?.energy || {}, P = this.energyPrefs || {}, text = v => typeof v === 'string' && v ? v : null, seen = new Set();
      const gas = e.gas_today_kwh || e.gas_today_m3 ? [] : [...new Set((Array.isArray(P.energy_sources) ? P.energy_sources : []).filter(x=>x?.type === 'gas').map(x=>text(x.stat_energy_from)).filter(Boolean))];
      const devices = Array.isArray(e.devices) ? [] : (Array.isArray(P.device_consumption) ? P.device_consumption : [])
        .map(x=>({stat:text(x?.stat_consumption),name:text(x?.name),rate:text(x?.stat_rate)}))
        .filter(x=>x.stat && !this.row(x.stat)?.hidden && !seen.has(x.stat) && seen.add(x.stat));
      return {gas,devices};
    });
  }
  gasVolume() { return this._hass?.config?.unit_system?.length === 'mi' ? 'ft³' : 'm³'; }
  // zużycie gazu dziś, osobno dla kWh i objętości; brak jednego odczytu daje „—”, a nie zaniżoną sumę
  gasToday(day) {
    const sums = {};
    for (const id of this.energyExtras().gas) {
      const unit = String(this.gasUnits?.[id] || this.row(id)?.attrs.unit_of_measurement || '');
      const key = /^[kMGT]?(Wh|J|cal)$/.test(unit) ? 'kWh' : /^(m³|ft³|CCF|MCF|L|gal)$/.test(unit) ? this.gasVolume() : null;
      if (!key || day[id] == null) return '—';
      sums[key] = (sums[key] || 0) + day[id];
    }
    return Object.entries(sums).map(([unit,v])=>format(v,unit)).join(' · ') || '—';
  }
  energyDeviceTiles(day) {
    const list = this.energyExtras().devices.map(d=>({...d,row:this.row(d.stat),today:day[d.stat] ?? null,now:d.rate ? this.watts(d.rate) : undefined}));
    // najpierw urządzenia z największym zużyciem, na końcu te bez odczytu
    list.sort((a,b)=>(b.today ?? -Infinity) === (a.today ?? -Infinity) ? 0 : (b.today ?? -Infinity) - (a.today ?? -Infinity));
    return list.slice(0,40).map(d=>{
      const state = [`${T('dziś')} ${d.today == null ? '—' : format(d.today,'kWh')}`,d.now !== undefined && fmtW(d.now)].filter(Boolean).join(' · ');
      if (d.row) return this.entityTile(d.row,{name:d.name || undefined,glyph:'bolt',toggle:false,state});
      return `<article class="entity"><div class="entity-main"><span class="entity-icon">${icon('bolt')}</span><span class="entity-text"><span class="entity-name">${escapeHTML(d.name || d.stat)}</span><span class="entity-state">${escapeHTML(state)}</span></span></div></article>`;
    }).join('');
  }
  watts(id) {
    const row = this.row(id), unit = fold(row?.attrs.unit_of_measurement || 'W');
    if (!available(row) || !(unit in POWER_UNIT) || !Number.isFinite(Number(row.state))) return null;
    return Number(row.state) * POWER_UNIT[unit];
  }
  powerOf(p) {
    if (!p) return undefined;
    // suma kilku czujników: brak któregokolwiek odczytu = brak sumy (nie zaniżone 0 W)
    if (Array.isArray(p.sum)) { if (!p.sum.length) return undefined; let t = 0; for (const id of p.sum) { const w = this.watts(id); if (w == null) return null; t += w; } return t; }
    if (p.from) { const a = this.watts(p.from), b = this.watts(p.to); return a == null || b == null ? null : a - b; }
    const w = this.watts(p.rate);
    return w == null ? null : p.inv ? -w : w;
  }
  // samochody elektryczne: `energy_page.ev` (lista {name, soc, power, range, charging}), ustawienia Aura (energy.ev),
  // a domyślnie rozpoznane auta (czujnik baterii %, moc ładowania, zasięg, stan ładowania) i ładowarki znanych integracji.
  // `ev: false` wyłącza. Auto bez czujnika baterii (np. tylko lokalizacja) nie jest pokazywane.
  evList() {
    return this.memo('ev',()=>{
      // pierwszeństwo: `energy_page.ev` w konfiguracji pulpitu (admin, dla wszystkich), potem ustawienia konta, potem automat
      const cfg = this.config?.energy_page?.ev !== undefined ? this.config.energy_page.ev : this.prefs().energy.ev;
      if (cfg === false) return [];
      const one = v => typeof v === 'string' && v ? v : Array.isArray(v) && typeof v[0] === 'string' ? v[0] : null;
      if (Array.isArray(cfg)) return cfg.filter(isObj).map(x=>{
        const ev = {name:typeof x.name === 'string' ? x.name : '',soc:one(x.soc),power:one(x.power),range:one(x.range),charging:one(x.charging)};
        for (const k of EV_EXTRA) { const v = one(x[k]); if (v) ev[k] = v; }
        if (isObj(x.openings)) ev.openings = Object.entries(x.openings).filter(([,id])=>typeof id === 'string').slice(0,8);
        if (isObj(x.tyres)) ev.tyres = Object.fromEntries(['fl','fr','rl','rr'].map(k=>[k,one(x.tyres[k])]).filter(([,v])=>v));
        if (Array.isArray(x.tyre_warnings)) ev.tyre_warnings = strList(x.tyre_warnings);
        for (const k of ['subtitle','image','tyre_unit']) if (typeof x[k] === 'string' && x[k]) ev[k] = x[k];
        // pełna karta: `card: true` albo dowolne pole poza podstawowymi; `card: false` zostawia mały kafelek
        ev.card = x.card === false ? false : x.card === true || EV_EXTRA.some(k=>ev[k]) || Boolean(ev.openings?.length || (ev.tyres && Object.keys(ev.tyres).length));
        return ev;
      });
      const reg = this._hass?.entities || {}, devs = this._hass?.devices || {}, m = this.getModel();
      const byDev = new Map();
      for (const e of Object.values(reg)) if (e?.device_id && m.byId.has(e.entity_id) && !m.byId.get(e.entity_id).hidden) { if (!byDev.has(e.device_id)) byDev.set(e.device_id,[]); byDev.get(e.device_id).push(m.byId.get(e.entity_id)); }
      const key = r => fold(`${r.id.split('.')[1]} ${reg[r.id]?.translation_key || ''} ${r.name}`);
      const pick = (rows,test,prefer) => { const all = rows.filter(test); return all.find(r=>prefer.test(key(r))) || all[0] || null; };
      const cars = [...(this.vehicleDevs || [])].map(dev=>{
        const rows = byDev.get(dev) || [];
        const soc = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'battery' && r.attrs.unit_of_measurement === '%' && !/12v|aux|key|kluczyk|tpms|tire|opon/.test(key(r)),/battery_level|state_of_charge|(^|_)soc|charge_level|bateria|battery/);
        if (!soc) return null;
        const power = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'power',/charg|ladow/);
        const range = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'distance' && /range|zasieg/.test(key(r)),/range|zasieg/);
        const charging = pick(rows,r=>r.domain === 'binary_sensor' && ['battery_charging','plug'].includes(r.attrs.device_class) || r.domain === 'sensor' && /charging_state|charge_state|charging_status|charger_state|stan_ladowania/.test(key(r)),/charging|ladow/);
        const d = devs[dev] || {};
        const ev = {name:d.name_by_user || d.name || soc.name,soc:soc.id,power:power?.id || null,range:range?.id || null,charging:charging?.id || null,card:true};
        const s = (re,test = r=>r.domain === 'sensor') => rows.find(r=>test(r) && re.test(key(r)))?.id;
        Object.assign(ev,Object.fromEntries(Object.entries({
          charge_limit:s(/charge_limit|target_soc|charge_target|limit_ladowania/,r=>['sensor','number'].includes(r.domain)),
          time_to_full:s(/time_to_full|minutes_to_full|time_to_charge|remaining_charge_time|charge_time_remaining/),
          energy_added:s(/energy_added|charge_energy_added|charged_energy/),
          plugged_in:rows.find(r=>r.domain === 'binary_sensor' && (r.attrs.device_class === 'plug' || /charge_cable|plugged|cable/.test(key(r))))?.id,
          state:s(/vehicle_state|car_state|(^| )status( |$)|sleep|asleep/,r=>['sensor','binary_sensor'].includes(r.domain) && !/charg|lock|door|window/.test(key(r))),
          shift_state:s(/shift_state|gear|bieg/),
          speed:rows.find(r=>r.domain === 'sensor' && (r.attrs.device_class === 'speed' || /speed|predkosc/.test(key(r))) && !/wind|fan/.test(key(r)))?.id,
          location:rows.find(r=>r.domain === 'device_tracker' && !/destination|route|cel/.test(key(r)))?.id,
          locked:rows.find(r=>r.domain === 'lock' && !/charge|port|ladow/.test(key(r)))?.id || rows.find(r=>r.domain === 'binary_sensor' && r.attrs.device_class === 'lock')?.id,
          sentry:s(/sentry|straznik/,r=>['switch','binary_sensor'].includes(r.domain)),
          inside_temp:s(/inside|interior|cabin|wewn/,r=>r.domain === 'sensor' && r.attrs.device_class === 'temperature'),
          outside_temp:s(/outside|exterior|ambient|zewn/,r=>r.domain === 'sensor' && r.attrs.device_class === 'temperature'),
          climate_on:rows.find(r=>r.domain === 'climate')?.id,
          odometer:s(/odometer|przebieg|mileage/),
          update:rows.find(r=>r.domain === 'update')?.id,
        }).filter(([,v])=>v)));
        const tp = rows.filter(r=>r.domain === 'sensor' && (r.attrs.device_class === 'pressure' || /tpms|tire|tyre|opon/.test(key(r))));
        const tyre = re => tp.find(r=>re.test(key(r)))?.id;
        const tyres = Object.fromEntries(Object.entries({fl:tyre(/front_left|(^|_)fl( |_|$)|left_front|lewa_przod|przednia_lewa/),fr:tyre(/front_right|(^|_)fr( |_|$)|right_front|prawa_przod|przednia_prawa/),rl:tyre(/rear_left|(^|_)rl( |_|$)|left_rear|lewa_tyl|tylna_lewa/),rr:tyre(/rear_right|(^|_)rr( |_|$)|right_rear|prawa_tyl|tylna_prawa/)}).filter(([,v])=>v));
        if (Object.keys(tyres).length) ev.tyres = tyres;
        const op = (re,label) => rows.filter(r=>r.domain === 'binary_sensor' && ['door','window','opening','garage_door'].includes(r.attrs.device_class) && re.test(key(r))).map(r=>[label,r.id]);
        const openings = [...op(/frunk/,'Przedni bagażnik'),...op(/trunk|boot|tailgate|bagaz/,'Bagażnik'),...op(/window|okn/,'Okna'),...op(/door|drzwi/,'Drzwi')];
        if (openings.length) ev.openings = openings.slice(0,12);
        return ev;
      }).filter(Boolean);
      // ładowarka bez auta w HA albo jedno auto + jedna ładowarka: moc ładowania z ładowarki
      const chargers = [...byDev.entries()].filter(([dev,rows])=>!this.vehicleDevs?.has(dev) && rows.some(r=>CHARGER_PLATFORMS.test(reg[r.id]?.platform || '')))
        .map(([dev,rows])=>({dev,power:pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'power',/charg|ladow|power|moc/)})).filter(c=>c.power);
      return [...cars,...chargers.map(c=>({name:devs[c.dev]?.name_by_user || devs[c.dev]?.name || this.labelFor(c.power),soc:null,power:c.power.id,range:null,charging:null,charger:true}))];
    });
  }
  // stan auta: bateria %, moc ładowania (W), zasięg, ładuje / podłączony / nie ładuje (tylko gdy wiadomo)
  evState(ev) {
    const soc = this.row(ev.soc), range = this.row(ev.range), ch = this.row(ev.charging);
    const power = ev.power ? this.watts(ev.power) : undefined;
    const st = fold(ch?.state || '').replace(/[\s-]+/g,'_');
    let charging = null, plugged = null;
    if (ch?.domain === 'binary_sensor' && available(ch)) { if (ch.attrs.device_class === 'plug') plugged = ch.state === 'on'; else charging = ch.state === 'on'; }
    else if (ch && available(ch)) {
      charging = /^(charging|on|laduje|ladowanie)$/.test(st);
      plugged = /^(charging|connected|plugged|plugged_in|stopped|complete|completed|nopower|no_power|ready|podlaczony)$/.test(st) ? true : /^(disconnected|unplugged|odlaczony)$/.test(st) ? false : null;
    }
    if (charging == null && power != null) charging = power > 50;
    return {name:ev.name,card:Boolean(ev.card) && ev.soc != null,charger:Boolean(ev.charger),soc:available(soc) && Number.isFinite(Number(soc.state)) ? Number(soc.state) : null,power,
      range:available(range) && Number.isFinite(Number(range.state)) ? format(range.state,range.attrs.unit_of_measurement || '') : null,charging,plugged};
  }

  // moc teraz: undefined = źródło nie ma czujnika mocy, null = jest, ale brak odczytu. Bez zgadywania: dom liczony tylko,
  // gdy znane są wszystkie składniki (sieć, każda fotowoltaika, każdy magazyn)
  energyNow() {
    const src = this.energySources();
    if (!src) return null;
    // suma źródeł jednego rodzaju: żadne nie ma czujnika = undefined; któreś bez czujnika albo bez odczytu = null (niepełne)
    const total = list => { if (!list.length || list.every(v=>v === undefined)) return undefined; let t = 0; for (const v of list) { if (v == null) return null; t += v; } return t; };
    const grid = total(src.grid.map(g=>this.powerOf(g.power)));
    // wycofane PV (#25): bez czujnika mocy, a jego licznik energii już nie istnieje w HA (zostaje tylko dla historii w panelu Energia)
    // (tylko gdy inne źródło PV ma czujnik mocy; samo PV bez czujnika dalej znaczy „brak pełnych danych”)
    const retired = x => !x.power && x.stat && !this._hass?.states?.[x.stat] && src.solar.some(y=>y.power);
    const solarAll = src.solar.filter(x=>!retired(x)).map(x=>this.powerOf(x.power)), solar = total(solarAll);
    const batteries = src.battery.map(b=>{ const soc = this.row(b.soc); return {power:this.powerOf(b.power),soc:available(soc) && Number.isFinite(Number(soc.state)) ? Number(soc.state) : null,capacity:b.capacity ?? (Number(this.row(b.capEntity)?.state) > 0 ? Number(this.row(b.capEntity).state) : null),name:soc ? this.labelFor(soc) : ''}; });
    const battery = total(batteries.map(b=>b.power));
    let home = src.home?.power ? this.powerOf(src.home.power) : undefined;
    if (home === undefined && grid != null && !solarAll.some(v=>v == null) && !batteries.some(b=>b.power == null)) home = grid + (solar || 0) + (battery || 0);
    // odwrotnie: znane zużycie domu (np. Huawei EMMA) bez czujnika mocy sieci — sieć tylko wtedy, gdy znamy też PV i magazyn
    let gridNow = grid;
    // tylko przy falowniku (PV albo magazyn): bez nich suma gniazdek nie jest poborem z sieci, więc sieć zostaje „—”
    if (grid === undefined && src.grid.length && home != null && (src.solar.length || src.battery.length) && !solarAll.some(v=>v == null) && !batteries.some(b=>b.power == null)) gridNow = home - (solar || 0) - (battery || 0);
    const withSoc = batteries.filter(b=>b.soc != null);
    // jak w panelu Energia HA: średnia z magazynów, które podają stan naładowania, ważona pojemnością;
    // magazyn bez pojemności liczy się ze średnią pojemnością pozostałych (albo 1, gdy żaden jej nie ma)
    const caps = withSoc.map(b=>b.capacity).filter(c=>c > 0), fill = caps.length ? caps.reduce((a,c)=>a + c,0) / caps.length : 1;
    const soc = !withSoc.length ? (batteries.length === 1 ? null : undefined)
      : withSoc.reduce((a,b)=>a + b.soc * (b.capacity > 0 ? b.capacity : fill),0) / withSoc.reduce((a,b)=>a + (b.capacity > 0 ? b.capacity : fill),0);
    // ładowanie aut na diagramie: suma tylko wtedy, gdy nie ma ryzyka podwójnego liczenia — same ładowarki, same auta
    // albo ręczna lista `energy_page.ev` (każda pozycja to jedno źródło). Auta i ładowarki z czujnikiem mocy naraz, bez
    // wskazania, co czym jest ładowane = suma nieznana („—”); kafle pokazują każde urządzenie osobno
    const evs = this.evList().map(ev=>this.evState(ev)), withPower = evs.filter(e=>e.power !== undefined);
    let ev;
    if (withPower.length) {
      const mixed = withPower.some(e=>e.charger) && withPower.some(e=>!e.charger);
      ev = mixed || withPower.some(e=>e.power == null) ? null : withPower.reduce((a,e)=>a + e.power,0);
    }
    return {grid:gridNow,solar,battery,batteries,home:home ?? null,soc:soc ?? null,evs,ev,src};
  }
  // energia dziś: zmiana statystyk HA od północy (recorder/statistic_during_period), odświeżana co 5 min
  async loadEnergyDay() {
    const src = this.energySources() || {grid:[],solar:[],battery:[]}, extras = this.energyExtras();
    if (!this._hass?.callWS || this.energyDayBusy) return;
    const day = this.dayKey(Date.now());
    const stats = [...new Set([...extras.gas,...extras.devices.map(d=>d.stat),...src.grid.flatMap(g=>[...g.import,...g.export]),...src.solar.map(x=>x.stat),...src.battery.flatMap(b=>[b.charge,b.discharge]),src.home?.stat].filter(Boolean))];
    if (!stats.length || this.energyDayFor === day && Date.now() - this.energyDayAt < 5 * 60e3 && stats.every(id=>id in (this.energyDay || {}))) return;
    this.energyDayBusy = true;
    const res = {};
    await Promise.all(stats.map(id=>Promise.resolve(this._hass.callWS({type:'recorder/statistic_during_period',statistic_id:id,calendar:{period:'day'},types:['change'],units:{energy:'kWh',volume:this.gasVolume()}}))
      .then(r=>{ res[id] = Number.isFinite(Number(r?.change)) && r?.change != null ? Number(r.change) : null; }).catch(()=>{ res[id] = null; })));
    this.energyDay = res; this.energyDayFor = day; this.energyDayAt = Date.now(); this.energyDayBusy = false;
    this.queue();
  }
  energyToday() {
    void this.loadEnergyDay();
    const src = this.energySources(), d = this.energyDayFor === this.dayKey(Date.now()) ? this.energyDay || {} : {};
    if (!src) return null;
    // każde źródło: lista statystyk albo null (brak). Żadne nie ma = undefined; któreś nie ma albo brak wartości = null.
    // Wyjątek: oddawanie do sieci jest opcjonalne (sieć bez eksportu to 0, nie brak danych)
    const sum = list => { if (!list.length || list.every(x=>x == null)) return undefined; let t = 0; for (const id of list.flat()) { if (id == null || d[id] == null) return null; t += d[id]; } return t; };
    const gridIn = sum(src.grid.map(g=>g.import?.length ? g.import : null)), gridOut = sum(src.grid.filter(g=>g.export?.length).map(g=>g.export));
    const solar = sum(src.solar.map(x=>x.stat || null)), charge = sum(src.battery.map(b=>b.charge || null)), discharge = sum(src.battery.map(b=>b.discharge || null));
    let home = src.home?.stat ? sum([src.home.stat]) : undefined;
    // dom liczymy tylko, gdy każde istniejące źródło ma dzienną statystykę (PV bez statystyki ≠ PV z zerem)
    const known = (n,v) => !n || v != null;
    if (home === undefined && gridIn != null && gridOut !== null && known(src.solar.length,solar) && known(src.battery.length,charge) && known(src.battery.length,discharge)) home = gridIn - (gridOut || 0) + (solar || 0) + (discharge || 0) - (charge || 0);
    return {gridIn,gridOut,solar,charge,discharge,home:home ?? null};
  }
  // diagram przepływu: węzły tylko dla posiadanych źródeł, kropki płyną w kierunku energii, szybciej przy większej mocy.
  // Struktura (węzły, kierunki, tempo w progach) jest stała między odświeżeniami — liczby wpisujemy osobno, żeby animacja
  // nie startowała od nowa przy każdej zmianie stanu. Zwraca {html, labels}.
  energyDiagram(now) {
    if (!now || this.config?.energy_flow === false) return null;
    const src = now.src;
    const hasEv = now.ev !== undefined;
    if (!src.solar.length && !src.battery.length && !hasEv) return null;
    const C = {grid:'var(--accent)',solar:'var(--warn)',battery:'var(--good)',home:'var(--hot)',ev:'var(--accent)'};
    const pos = {grid:[52,118],home:[288,118],solar:[170,34],battery:[170,202],ev:[288,206]}, hub = [170,118];
    const seg = {grid:`M74 118H162`,home:`M178 118H266`,solar:`M170 56V110`,battery:`M170 180V126`,ev:`M288 140V184`};
    const tempo = w => Math.round(Math.max(.8,Math.min(5,6 - Math.log10(Math.max(1,Math.abs(w))) * 1.2)) * 4) / 4;
    // kierunek względem ścieżki: +1 = jak narysowana (do środka / do domu), −1 = odwrotnie, 0 = brak przepływu, null = brak odczytu
    const flows = {home:now.home};
    if (src.grid.length) flows.grid = now.grid;
    if (src.solar.length) flows.solar = now.solar;
    if (src.battery.length) flows.battery = now.battery;
    if (hasEv) flows.ev = now.ev;
    const line = key => {
      const w = flows[key], dir = w == null ? null : Math.abs(w) < 5 ? 0 : w > 0 ? 1 : -1;
      if (!dir) return `<path class="ln${dir === null ? ' off' : ''}" d="${seg[key]}"/>`;
      const d = tempo(w), pts = dir > 0 ? '0;1' : '1;0';
      const dots = [0,1,2].map(i=>`<circle r="3.3" fill="${C[key]}"><animateMotion dur="${d}s" begin="${(-i * d / 3).toFixed(2)}s" repeatCount="indefinite" keyPoints="${pts}" keyTimes="0;1" calcMode="linear" path="${seg[key]}"/></circle>`).join('');
      return `<path class="ln" d="${seg[key]}" style="stroke:${C[key]};stroke-opacity:.35"/>${dots}`;
    };
    const glyph = {grid:'pylon',home:'home',solar:'sun',battery:'battery',ev:'car'};
    const node = key => { const [x,y] = pos[key]; return `<circle class="nd" cx="${x}" cy="${y}" r="21"/><g transform="translate(${x - 10.8} ${y - 10.8}) scale(.9)" style="color:${C[key]}"><path class="ic" d="${glyphs[glyph[key]]}"/></g>`; };
    const keys = Object.keys(flows);
    const labelAt = {grid:[52,156],home:hasEv ? [288,74] : [288,156],solar:[226,30],battery:[226,198],ev:[288,244]};
    const html = `<svg class="flow-svg" viewBox="0 0 340 ${hasEv ? 266 : 236}" role="img" aria-label="">${keys.map(line).join('')}<circle cx="${hub[0]}" cy="${hub[1]}" r="4" fill="currentColor" fill-opacity=".3"/>${keys.map(node).join('')}
      ${keys.map(k=>{ const [x,y] = labelAt[k]; return `<text class="lb" x="${x}" y="${y}" data-k="${k}"></text><text class="sub" x="${x}" y="${y + 14}" data-k="${k}-s"></text>`; }).join('')}</svg>`;
    const name = {grid:'Sieć',home:'Dom',solar:'Fotowoltaika',battery:'Magazyn energii',ev:'Samochód'};
    const sub = {grid:now.grid == null || Math.abs(now.grid) < 5 ? T('Sieć') : T(now.grid > 0 ? 'pobór z sieci' : 'oddawanie do sieci'),home:T('Dom'),solar:T('Fotowoltaika'),
      battery:now.soc != null ? `${format(now.soc)}% · ${T(now.battery == null || Math.abs(now.battery) < 5 ? 'Magazyn energii' : now.battery > 0 ? 'rozładowanie' : 'ładowanie')}` : T('Magazyn energii'),
      ev:(()=>{ const e = (now.evs || []).find(x=>x.soc != null); return e ? `${format(e.soc)}% · ${T(e.charging ? 'ładuje' : 'Samochód')}` : T('Samochód'); })()};
    const labels = {};
    for (const k of keys) { labels[k] = fmtW(flows[k] == null ? null : Math.abs(flows[k])); labels[`${k}-s`] = sub[k]; }
    labels.aria = keys.map(k=>`${T(name[k])} ${labels[k]}${labels[`${k}-s`] !== T(name[k]) ? ` (${labels[`${k}-s`]})` : ''}`).join(', ');
    return {html,labels};
  }
  // wpisanie liczb do narysowanego diagramu
  fillDiagram(labels) {
    const svg = this.$('#energy-flow svg');
    if (!svg || !labels) return;
    for (const el of svg.querySelectorAll('[data-k]')) if (el.textContent !== labels[el.dataset.k]) el.textContent = labels[el.dataset.k] ?? '';
    svg.setAttribute('aria-label',labels.aria);
    if (this.idle) try { svg.pauseAnimations(); } catch {}
  }

  // kafle przepływu energii: tylko dla źródeł, które dom ma; „—”, gdy brak odczytu
  energyFlowTiles(tile) {
    const now = this.energyNow();
    if (!now) return this.evTiles(tile,this.evList().map(ev=>this.evState(ev)));
    const src = now.src, day = this.energyToday() || {}, kwh = v => v == null ? '—' : format(v,'kWh');
    const out = [];
    // ustawiony czujnik domu bez odczytu: kafelek z „—”, a nie znikający albo z fikcyjnym 0 W
    const hasHome = now.home != null || day.home != null || Boolean(src.home?.power);
    if (hasHome) out.push(tile('home','Dom',fmtW(now.home),[day.home !== undefined && ['Dziś',kwh(day.home)]],now.home > 0));
    if (src.grid.length) out.push(tile('pylon','Sieć',now.grid == null ? '—' : fmtW(Math.abs(now.grid)),[
      now.grid != null && now.grid !== 0 && ['Teraz',T(now.grid > 0 ? 'pobór z sieci' : 'oddawanie do sieci')],
      day.gridIn !== undefined && ['Pobrano dziś',kwh(day.gridIn)],day.gridOut !== undefined && ['Oddano dziś',kwh(day.gridOut)]],now.grid > 0));
    if (src.solar.length) out.push(tile('sun','Fotowoltaika',fmtW(now.solar),[day.solar !== undefined && ['Dziś',kwh(day.solar)],src.solar.length > 1 && ['Instalacje',String(src.solar.length)]],now.solar > 0));
    if (src.battery.length) {
      const dir = now.battery == null || now.battery === 0 ? null : now.battery > 0 ? 'rozładowanie' : 'ładowanie';
      out.push(tile('battery','Magazyn energii',now.soc != null ? `${format(now.soc)}%` : now.batteries.length > 1 ? now.batteries.map(b=>b.soc == null ? '—' : `${format(b.soc)}%`).join(' · ') : '—',[
        now.battery !== undefined && ['Moc',now.battery == null ? '—' : `${fmtW(Math.abs(now.battery))}${dir ? ` · ${T(dir)}` : ''}`],
        day.charge !== undefined && ['Naładowano dziś',kwh(day.charge)],day.discharge !== undefined && ['Oddano z magazynu dziś',kwh(day.discharge)],
        ...(now.batteries.length > 1 ? now.batteries.map((b,i)=>[b.name || T('Magazyn {n}',{n:i + 1}),`${b.soc == null ? '—' : `${format(b.soc)}%`}${b.power != null && b.power !== undefined ? ` · ${fmtW(b.power)}` : ''}`]) : [])],dir === 'ładowanie'));
    }
    out.push(this.evTiles(tile,now.evs));
    return out.join('');
  }
  /* ---------- pełna karta auta na zakładce Energia (#30): bateria, stan, szczegóły i rysunek z animacją ---------- */
  evCards() { return this.evList().filter(ev=>ev.card && ev.soc).map(ev=>this.evCard(ev)).join(''); }
  // odczyt tylko wtedy, gdy encja ma wartość; uśpione auto ma wiele encji „unavailable”, a wtedy wiersz znika
  evVal(id) { const r = this.row(id); return r && available(r) && String(r.state).trim() !== '' ? r : null; }
  evNum(id) { const r = this.evVal(id), v = Number(r?.state); return r && Number.isFinite(v) ? v : null; }
  evInfo(ev) {
    const st = this.evState(ev), v = id => this.evVal(id), n = id => this.evNum(id);
    const shift = fold(v(ev.shift_state)?.state || ''), speed = n(ev.speed);
    const chState = fold(v(ev.charging)?.state || '').replace(/[\s-]+/g,'_');
    const plugRow = v(ev.plugged_in), plugged = plugRow ? plugRow.state === 'on' : st.plugged ?? (chState ? !/^(disconnected|unplugged|odlaczony|off)$/.test(chState) : false);
    // jazda: bieg D/R/N i prędkość > 0 (wiele integracji trzyma ostatni bieg na postoju)
    const driving = /^(d|r|n|drive|reverse|neutral)$/.test(shift) && speed > 0;
    const reverse = driving && /^(r|reverse)$/.test(shift);
    const complete = /^(complete|completed|full|naladowany)$/.test(chState);
    const sleepy = /^(asleep|sleep|sleeping|offline|suspended|uspiony)$/.test(fold(v(ev.state)?.state || ''));
    const loc = v(ev.location), zone = loc && loc.state !== 'not_home' ? (loc.state === 'home' ? T('W domu') : this.stateText(loc)) : '';
    const sp = speed == null ? '' : format(Math.round(speed),this.row(ev.speed)?.attrs.unit_of_measurement || 'km/h');
    const status = driving ? `${T(reverse ? 'Cofanie' : 'Jazda')} · ${sp}`
      : st.charging ? [T('Ładowanie'),st.power != null && st.power !== undefined && fmtW(st.power)].filter(Boolean).join(' · ')
      : complete ? T('Naładowane') : plugged ? T('Podłączone')
      : [T('Zaparkowane'),zone,sleepy && T('uśpione')].filter(Boolean).join(' · ');
    return {st,driving,reverse,speed,plugged:plugged || Boolean(st.charging),charging:Boolean(st.charging),status,mode:driving ? 'driving' : st.charging ? 'charging' : plugged ? 'plugged' : 'parked',home:!loc || loc.state === 'home'};
  }
  evRows(ev,info) {
    const v = id => this.evVal(id), n = id => this.evNum(id), rows = [];
    const add = (label,value,cls = '') => { if (value) rows.push([label,value,cls]); };
    if (info.charging) { const h = n(ev.time_to_full), u = String(this.row(ev.time_to_full)?.attrs.unit_of_measurement || 'h'); if (h != null && h > 0) { const min = Math.round(/min/.test(u) ? h : h * 60); add('Pełne za',min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`); } }
    const lim = n(ev.charge_limit); add('Limit ładowania',lim == null ? '' : `${format(lim)}%`);
    const kwh = n(ev.energy_added); add(info.charging ? 'Dodano' : 'Ostatnie ładowanie',kwh == null || kwh <= 0 ? '' : format(kwh,'kWh'));
    // zamki: lock.* (locked/unlocked); binary_sensor z klasą lock: on = otwarte; bez klasy: on = zamknięte
    const lk = v(ev.locked);
    if (lk) { const locked = lk.domain === 'lock' ? lk.state === 'locked' : lk.attrs.device_class === 'lock' ? lk.state === 'off' : lk.state === 'on'; add('Zamki',T(locked ? 'Zaryglowane' : 'Odryglowane'),locked ? '' : info.home && !info.driving ? 'warn' : 'bad'); }
    const open = (ev.openings || []).filter(([,id])=>v(id)?.state === 'on').map(([label])=>T(label));
    if (open.length) add('Otwarte',[...new Set(open)].join(', '),'warn');
    if (v(ev.sentry)?.state === 'on') add('Tryb strażnika',T('Włączony'));
    const tin = n(ev.inside_temp), tout = n(ev.outside_temp), clim = v(ev.climate_on);
    const climOn = clim && (clim.domain === 'climate' ? clim.state !== 'off' : clim.state === 'on');
    add('Kabina',[tin != null && `${format(tin)}°`,climOn && T('klimatyzacja włączona'),tout != null && `${T('na zewnątrz')} ${format(tout)}°`].filter(Boolean).join(' · '));
    // opony: przeliczenie z jednostki czujnika na wybraną (bar, psi, kPa)
    const tu = ['psi','bar','kpa'].includes(fold(ev.tyre_unit || '')) ? fold(ev.tyre_unit) : 'bar';
    const toU = id => { const r = v(id), x = n(id); if (x == null) return null; const u = fold(r.attrs.unit_of_measurement || 'bar'); const barV = u === 'psi' ? x / 14.5038 : u === 'kpa' ? x / 100 : x; return tu === 'psi' ? barV * 14.5038 : tu === 'kpa' ? barV * 100 : barV; };
    const ty = ev.tyres || {}, tv = ['fl','fr','rl','rr'].map(k=>ty[k] ? toU(ty[k]) : null);
    if (tv.some(x=>x != null)) {
      const f = x => x == null ? '—' : tu === 'bar' ? new Intl.NumberFormat(loc(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(x) : format(Math.round(x));
      const warn = strList(ev.tyre_warnings).some(id=>v(id)?.state === 'on');
      add('Opony',`${f(tv[0])} · ${f(tv[1])} / ${f(tv[2])} · ${f(tv[3])} ${tu === 'kpa' ? 'kPa' : tu}${warn ? ` · ${T('sprawdź')}` : ''}`,warn ? 'warn' : '');
    }
    const odo = v(ev.odometer); add('Przebieg',odo ? this.stateText(odo) : '');
    const up = v(ev.update), sw = v(ev.software)?.state || up?.attrs.installed_version;
    add('Oprogramowanie',[sw,up?.state === 'on' && T('aktualizacja gotowa')].filter(Boolean).join(' · '));
    const chs = v(ev.charger_status); add('Ładowarka',chs ? this.stateText(chs) : '');
    return rows;
  }
  evScene(ev,info) {
    const cyc = info.driving ? Math.min(1.4,Math.max(.25,40 / Math.max(10,Math.round((info.speed || 30) / 10) * 10))).toFixed(2) : '';
    const img = typeof ev.image === 'string' && /^(\/|https?:)/.test(ev.image) ? ev.image : EV_CAR;
    return `<svg class="ev-scene" viewBox="80 150 1290 500" data-s="${info.mode}" data-plug="${info.plugged}" data-dir="${info.reverse ? 'rev' : 'fwd'}"${cyc ? ` style="--cycle:${cyc}s"` : ''} aria-hidden="true">
      <ellipse class="glow" cx="680" cy="420" rx="560" ry="230"/>
      <path class="far" d="M90 590h1250 M220 590l-60 60 M1250 590l70 58"/>
      <path class="streak" d="M1230 330h70 M1250 380h64 M1226 430h58"/>
      <g class="charger"><path class="far" d="M1296 170v420"/><rect class="box" x="1304" y="250" width="32" height="104" rx="12"/><rect class="screen" x="1311" y="268" width="18" height="20" rx="5"/><path class="cable" d="M1320 354c0 110-22 150-70 140-46-10-56-80-64-150"/></g>
      <image class="ev-car${img === EV_CAR ? '' : ' own'}" href="${escapeHTML(img)}" x="110" y="150" width="1140" height="490" preserveAspectRatio="xMidYMid meet"/>
      <g transform="translate(557 512) scale(.82 1)"><circle class="rim" r="74"/></g><g transform="translate(1108 470) scale(.7 1)"><circle class="rim" r="68"/></g>
      <path class="bolt" d="M1196 250l-12 20h14l-12 20"/>
    </svg>`;
  }
  evCard(ev) {
    const info = this.evInfo(ev), soc = info.st.soc, lim = this.evNum(ev.charge_limit), rows = this.evRows(ev,info);
    const pct = soc == null ? 0 : Math.max(0,Math.min(100,soc));
    return `<article class="tile wide-tile ev-card" data-mode="${info.mode}"><span class="label">${icon('car')}${escapeHTML(this.displayText(ev.name || T('Samochód')))}${ev.subtitle ? `<small>${escapeHTML(this.displayText(ev.subtitle))}</small>` : ''}</span>
      <div class="ev-hero"><div class="ev-copy"><span class="kicker">${T('Bateria')}</span>
        <div class="ev-big"><b>${soc == null ? '—' : `${format(Math.round(soc))}%`}</b>${info.st.range ? `<span>${escapeHTML(info.st.range)}</span>` : ''}</div>
        <div class="ev-soc"><i class="${pct <= 20 && !info.charging ? 'low' : ''}" style="width:${pct}%"></i>${lim != null && lim > 0 && lim <= 100 ? `<span class="ev-limit" style="left:${lim}%"></span>` : ''}</div>
        <span class="state-chip ev-status" data-s="${info.mode}"><i></i>${escapeHTML(info.status)}</span></div>
        ${this.evScene(ev,info)}</div>
      ${rows.length ? `<div class="ev-rows">${rows.map(([a,b,c])=>`<div><span>${escapeHTML(T(a))}</span><b${c ? ` class="${c}"` : ''}>${escapeHTML(b)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  evTiles(tile,evs) {
    return (evs || []).filter(e=>!e.card).map(e=>{
      const status = e.charging ? `${T('ładuje')}${e.power != null && e.power !== undefined ? ` · ${fmtW(e.power)}` : ''}` : e.plugged ? T(e.charging === false ? 'podłączony, nie ładuje' : 'podłączony') : e.charging === false ? T('nie ładuje') : '';
      return tile('car',e.name || T(e.charger ? 'Ładowarka' : 'Samochód'),e.soc != null ? `${format(e.soc)}%` : e.charger ? fmtW(e.power) : '—',[
        status && ['Stan',status],e.range && ['Zasięg',e.range]],Boolean(e.charging));
    }).join('');
  }

  renderEnergyHero(energy, now, e, gasFromStats) {
    const power = this.watts(energy?.id) ?? now?.home;
    const meter = id => {
      const row = this.row(id);
      return available(row) && String(row.state ?? '').trim() && Number.isFinite(Number(row.state)) ? this.stateText(row) : null;
    };
    const houseToday = meter(e.el_today);
    const total = houseToday == null ? this.energyToday()?.home : null;
    const electricity = houseToday ?? (total == null ? null : format(total,'kWh'));
    const gas = meter(e.gas_today_kwh) ?? meter(e.gas_today_m3) ?? (gasFromStats === '—' ? null : gasFromStats);
    const label = power != null ? 'Moc teraz' : electricity != null ? 'Prąd dziś' : gas != null ? 'Gaz dziś' : 'Energia';
    const reading = power != null ? fmtW(power) : electricity ?? gas ?? T('Brak danych');
    const single = reading.match(/^(.*?)(\s+(?:[kMGT]?[WJ](?:h)?|m³|ft³))$/u);
    const chip = (glyph,title,value) => `<span class="state-chip">${icon(glyph)}${escapeHTML(T(title))} · ${escapeHTML(value)}</span>`;
    const chips = [power != null && electricity != null && chip('bolt','Prąd dziś',electricity),
      (power != null || electricity != null) && gas != null && chip('fire','Gaz dziś',gas)].filter(Boolean).join('');
    this.setHTML('#energy-hero-copy',`<span class="date" data-electric="${power != null || electricity != null}" data-gas="${gas != null}" data-flow="${Math.round(power) > 0}">${escapeHTML(T(label))}</span>
      <span class="energy-main">${escapeHTML(single ? single[1] : reading)}${single ? `<small>${escapeHTML(single[2])}</small>` : ''}</span>
      <small class="note-line">${escapeHTML(T('Zużycie i koszty z liczników'))}</small>${chips ? `<div class="chips">${chips}</div>` : ''}`);
  }

  /* ---------- dynamiczne ceny prądu ---------- */
  // przedziały cen z atrybutów encji: Nord Pool (raw_today/raw_tomorrow: start, end, value), Energi Data Service
  // (raw_today: hour, price), ENTSO-e (prices_today/prices: time, price), Amber (forecasts: start_time, end_time, per_kwh),
  // Octopus Energy (zdarzenia …_current_day_rates / …_next_day_rates: rates z start, end, value_inc_vat) i podobne.
  // Bez listy z czasami: lista liczb today/tomorrow (Nord Pool) rozłożona równo od północy w strefie HA.
  priceSlots(row) {
    if (!row || !isObj(row.attrs)) return [];
    const a = row.attrs, list = key => Array.isArray(a[key]) ? a[key] : [];
    const START = ['start','start_time','startsAt','time','hour','from','datetime'], END = ['end','end_time','endsAt','till','to'], VAL = ['value','price','value_inc_vat','per_kwh','total','price_inc_vat'];
    const pick = (o,keys) => keys.map(k=>o[k]).find(v=>v != null);
    const parse = items => items.filter(isObj).map(o=>{
      const t = Date.parse(pick(o,START)), e = Date.parse(pick(o,END) ?? ''), v = Number(pick(o,VAL));
      return Number.isFinite(t) && Number.isFinite(v) && pick(o,VAL) !== '' && typeof pick(o,VAL) !== 'boolean' ? {t,e:Number.isFinite(e) && e > t ? e : null,v} : null;
    }).filter(Boolean);
    let slots = [...parse(list('raw_today')),...parse(list('raw_tomorrow'))];
    if (!slots.length) slots = [...parse(list('prices_today')),...parse(list('prices_tomorrow'))];
    if (!slots.length) slots = parse(list('prices'));
    if (!slots.length) slots = parse(list('forecasts'));
    if (!slots.length && list('rates').length) {
      slots = parse(list('rates'));
      // Octopus: wybrane zdarzenie bieżącego dnia; jutro z bliźniaczego …_next_day_rates (i odwrotnie)
      const twin = row.id.includes('_current_day_rates') ? row.id.replace('_current_day_rates','_next_day_rates') : row.id.includes('_next_day_rates') ? row.id.replace('_next_day_rates','_current_day_rates') : '';
      const other = twin && this.row(twin);
      if (other && Array.isArray(other.attrs.rates)) slots.push(...parse(other.attrs.rates));
    }
    if (!slots.length) {
      const nums = key => list(key).every(v=>typeof v === 'number' && Number.isFinite(v)) ? list(key) : [];
      const day = (values,offset) => {
        if (values.length < 4) return [];
        const start = this.dayStart(offset), end = this.dayStart(offset + 1), step = (end - start) / values.length;
        return values.map((v,i)=>({t:start + i * step,e:start + (i + 1) * step,v}));
      };
      slots = [...day(nums('today'),0),...(a.tomorrow_valid === false ? [] : day(nums('tomorrow'),1))];
    }
    slots = [...new Map(slots.sort((x,y)=>x.t - y.t).map(s=>[s.t,s])).values()];
    // koniec przedziału bez pola „end”: początek następnego albo typowy krok (15, 30, 60 min)
    const steps = slots.slice(1).map((s,i)=>s.t - slots[i].t).filter(d=>d > 0).sort((x,y)=>x - y);
    const step = steps.length ? steps[Math.floor(steps.length / 2)] : 3600e3;
    slots.forEach((s,i)=>{ if (s.e == null) s.e = slots[i + 1] && slots[i + 1].t - s.t <= step * 1.5 ? slots[i + 1].t : s.t + step; });
    return slots.length >= 2 ? slots : [];
  }
  // północ dnia (0 = dziś, 1 = jutro) w strefie czasowej HA, jako znacznik czasu
  dayStart(offset = 0) {
    const key = this.dayKey(Date.now() + offset * 864e5), [y,m,d] = key.split('-').map(Number);
    let t = Date.UTC(y,m - 1,d);
    for (let i = 0; i < 3; i++) { const p = this.dayKey(t), h = Number(new Intl.DateTimeFormat('en-GB',{hour:'numeric',minute:'numeric',hourCycle:'h23',timeZone:this._hass?.config?.time_zone}).format(t).replace(':','.')); t -= (p === key ? h : h - 24) * 3600e3; }
    return t;
  }
  // encja z cenami: wybrana w Ustawieniach, „off” = bez wykresu, a domyślnie pierwsza z rozpoznanych
  priceSource({auto = false} = {}) {
    const own = this.prefs().energy.price_chart;
    if (!auto && own === 'off') return null;
    const chosen = !auto && typeof own === 'string' && this.row(own);
    if (chosen && this.priceSlots(chosen).length) return chosen;
    const rows = this.getModel().rows.filter(r=>!r.hidden && ['sensor','event'].includes(r.domain));
    const score = r => /current_day_rates|raw_today|nordpool|nord_pool|entsoe|energi|amber|tibber|price|cena|ceny|rate/.test(`${r.id} ${Object.keys(r.attrs).join(' ')}`) ? (r.id.includes('gas') ? 1 : 2) : 0;
    return rows.filter(r=>score(r) && (r.domain === 'sensor' || r.id.endsWith('_current_day_rates'))).sort((a,b)=>score(b) - score(a)).find(r=>this.priceSlots(r).length) || null;
  }
  // godzinowe średnie jednego dnia (0 = dziś, 1 = jutro) w strefie HA; przedziały 15/30 min uśredniane wagą czasu
  priceHours(slots,day) {
    const start = this.dayStart(day), end = this.dayStart(day + 1), out = [];
    for (let t = start; t < end; t += 3600e3) {
      const e = Math.min(end,t + 3600e3);
      let sum = 0, w = 0;
      for (const s of slots) { const o = Math.min(e,s.e) - Math.max(t,s.t); if (o > 0) { sum += s.v * o; w += o; } }
      out.push({t,e,v:w >= (e - t) * .5 ? sum / w : null});
    }
    return out.some(h=>h.v != null) ? out : [];
  }
  priceChart() {
    const row = this.priceSource();
    if (!row) return '';
    const slots = this.priceSlots(row), now = Date.now();
    const today = this.priceHours(slots,0), tomorrow = this.priceHours(slots,1);
    if (!today.length && !tomorrow.length) return '';
    const day = this.priceDay === 1 && tomorrow.length ? 1 : today.length ? 0 : 1, hours = day ? tomorrow : today;
    // zdarzenia Octopus nie mają jednostki: bierzemy ją z czujnika …_current_rate tego samego licznika
    const unitRow = row.attrs.unit_of_measurement ? row : this.row(row.id.replace(/^event\.(.+)_(?:current|next)_day_rates$/,'sensor.$1_current_rate')) || row;
    const unit = String(unitRow.attrs.unit_of_measurement || (row.attrs.currency ? `${row.attrs.currency}/${row.attrs.unit || 'kWh'}` : '')).replace(/[<>&"'`]/g,'');
    // ta sama jednostka co cena na Domu (np. p/kWh albo gr/kWh według Ustawień)
    const nf = v => this.energyRate({state:String(v),attrs:{unit_of_measurement:unit}})?.text ?? `${rateNumber.format(v)} ${unit}`.trim();
    const cur = slots.find(s=>s.t <= now && now < s.e);
    const stateNum = row.domain === 'sensor' && available(row) && Number.isFinite(Number(row.state)) ? Number(row.state) : null;
    const nowV = cur ? cur.v : stateNum;
    const vals = hours.filter(h=>h.v != null).map(h=>h.v), min = Math.min(...vals), max = Math.max(...vals);
    const sorted = [...vals].sort((a,b)=>a - b), q = f => sorted[Math.min(sorted.length - 1,Math.floor(f * sorted.length))];
    const lo = q(1 / 3), hi = q(2 / 3), flat = max - min < 1e-9 || (max - min) / (Math.abs(max) || 1) < .02;
    const level = v => flat ? 'normal' : v <= lo ? 'cheap' : v >= hi ? 'dear' : 'normal';
    const top = Math.max(0,max), bottom = Math.min(0,min), span = top - bottom || 1, zero = (0 - bottom) / span * 100;
    const pct = (t,list) => (t - list[0].t) / (list.at(-1).e - list[0].t) * 100;
    const cols = hours.map(h=>{
      if (h.v == null) return '<div class="price-col"></div>';
      const size = Math.max(1.5,Math.abs(h.v) / span * 100), pos = h.v >= 0 ? `bottom:${zero.toFixed(2)}%` : `top:${(100 - zero).toFixed(2)}%`;
      return `<div class="price-col" title="${escapeHTML(`${this.time(h.t)}–${this.time(h.e)} · ${nf(h.v)}`)}"><div class="price-bar ${level(h.v)}" style="${pos};height:${size.toFixed(2)}%"></div></div>`;
    }).join('');
    const nowAt = day === 0 && now >= hours[0].t && now < hours.at(-1).e ? pct(now,hours) : null;
    const nowMark = nowAt == null ? '' : `<span class="price-now-tag" style="left:${nowAt.toFixed(2)}%${nowAt > 92 ? ';transform:translateX(-100%)' : nowAt < 8 ? ';transform:none' : ''}">${escapeHTML(T('Teraz'))}</span><div class="price-now-line" style="left:${nowAt.toFixed(2)}%"></div>`;
    const ticks = [0,6,12,18].map(h=>hours[0].t + h * 3600e3).filter(t=>t < hours.at(-1).e).map(t=>`<span style="left:${pct(t,hours).toFixed(2)}%">${escapeHTML(this.time(t))}</span>`).join('') + '<span style="left:100%">24:00</span>';
    const at = v => hours.find(h=>h.v === v);
    const dayBtn = (d,label) => `<button class="preset" data-act="price-day" data-val="${d}" aria-pressed="${day === d}">${escapeHTML(T(label))}</button>`;
    const head = `<div class="price-top"><span class="label">${icon('bolt')}${escapeHTML(T('Ceny prądu'))}</span>${tomorrow.length && today.length ? `<div class="price-days">${dayBtn(0,'Dzisiaj')}${dayBtn(1,'Jutro')}</div>` : `<span class="price-day-name">${escapeHTML(T(day ? 'Jutro' : 'Dzisiaj'))}</span>`}</div>
      <div class="price-now-label">${escapeHTML(T('Aktualna cena'))}${cur ? ` · ${escapeHTML(`${this.time(cur.t)}–${this.time(cur.e)}`)}` : ''}</div><div class="price-now">${escapeHTML(nowV == null ? '—' : nf(nowV))}</div>`;
    const legend = flat ? '' : `<div class="price-legend"><span><i style="background:#8aab9b"></i>${escapeHTML(cap(T('tanio')))}</span><span><i style="background:#d1ad8a"></i>${escapeHTML(cap(T('normalnie')))}</span><span><i style="background:#c98a84"></i>${escapeHTML(cap(T('drogo')))}</span></div>`;
    const minmax = flat ? '' : `<div class="price-minmax"><div><small>${escapeHTML(T('Najniższa cena'))}</small><b>${escapeHTML(nf(min))}</b><span>${escapeHTML(this.time(at(min).t))}</span></div><div><small>${escapeHTML(T('Najwyższa cena'))}</small><b>${escapeHTML(nf(max))}</b><span>${escapeHTML(this.time(at(max).t))}</span></div></div>`;
    const note = !tomorrow.length && day === 0 ? `<p class="price-note">${escapeHTML(T('Ceny na jutro jeszcze niedostępne.'))}</p>` : '';
    return `<article class="tile wide-tile price-chart" aria-label="${escapeHTML(`${T('Wykres cen prądu')} · ${this.labelFor(row)}`)}">${head}
      <div class="price-plot"><div class="price-base" style="bottom:${zero.toFixed(2)}%"></div><div class="price-cols">${cols}</div>${nowMark}</div><div class="price-axis">${ticks}</div>${legend}${minmax}${note}</article>`;
  }

  renderEnergy(rows) {
    const e = this.config?.energy_page || this.config?.energy || {};
    const r = key => this.row(e[key]);
    const energy = this.powerRow(rows);
    const tariffs = [...new Set(this.energyGridCosts().map(flow=>flow.entity_energy_price).filter(Boolean))];
    const price = r('el_rate') || this.row(this.config?.price_entity) || (tariffs.length === 1 ? this.row(tariffs[0]) : null);
    const rate = this.energyRate(price), next = this.energyRate(r('el_next'));
    const tile = (glyph,label,value,lines,active = false,extra = '') => `<article class="tile${active ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(T(label))}</span><div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${extra}${lines.filter(Boolean).length ? `<div class="device-rows">${lines.filter(Boolean).map(([k,v])=>`<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</div></article>`;
    const val = key => r(key) ? this.stateText(r(key)) : null;
    const extras = this.energyExtras();
    if (extras.gas.length || extras.devices.length) void this.loadEnergyDay();
    const today = this.energyDayFor === this.dayKey(Date.now()) ? this.energyDay || {} : {};
    const gasFromStats = extras.gas.length ? this.gasToday(today) : null;
    const cards = [
      // „Moc teraz” powtarza kafelek Dom z Przepływu energii, więc przy przepływie z mocą domu się nie pokazuje
      energy && this.energyNow()?.home == null && tile('bolt','Moc teraz',available(energy) ? this.stateText(energy) : '—',[],available(energy),this.spark()),
      r('el_today') && tile('power','Prąd dziś',val('el_today'),[r('el_cost') && ['Koszt',money(r('el_cost'))],r('el_yday_cost') && ['Wczoraj',money(r('el_yday_cost'))],r('el_standing') && ['Opłata stała',money(r('el_standing'))]]),
      price && tile('spark','Cena prądu',rate?.text ?? '—',[next && ['Następna',next.text],r('cheap_heating') && ['Tanie grzanie',this.stateText(r('cheap_heating'))]]),
      r('gas_today_kwh') && tile('thermo','Gaz dziś',val('gas_today_kwh'),[r('gas_today_m3') && ['Objętość',val('gas_today_m3')],r('gas_cost') && ['Koszt',money(r('gas_cost'))],r('gas_rate') && ['Stawka',this.energyRate(r('gas_rate'))?.text ?? '—']]),
      extras.gas.length && tile('thermo','Gaz dziś',gasFromStats,[]),
      r('water_yday') && tile('water','Woda wczoraj',val('water_yday'),[r('water_cost') && ['Woda',money(r('water_cost'))],r('sewer_cost') && ['Ścieki',money(r('sewer_cost'))],r('water_reading') && ['Odczyt',val('water_reading')]]),
    ].filter(Boolean).join('');
    const devices = (e.devices || []).map(d=>{
      const today = this.row(d.today), power = this.row(d.power);
      if (!today && !power) return '';
      const row = today || power;
      return this.entityTile(row,{name:d.name,glyph:'bolt',toggle:false,state:[today && `${T('dziś')} ${this.stateText(today)}`,power && this.stateText(power)].filter(Boolean).join(' · ')});
    }).join('') + this.energyDeviceTiles(today);
    this.renderEnergyCosts(e);
    const now = this.energyNow();
    this.renderEnergyHero(energy,now,e,gasFromStats);
    void this.loadEnergyPrefs();
    // przepływ z panelu Energia: gdy dom ma fotowoltaikę, magazyn albo czujniki mocy w panelu, albo gdy nie ma własnej `energy_page`
    const src = this.energySources();
    const flowWanted = src && (src.solar.length || src.battery.length || src.home || src.grid.some(g=>g.power) || !(this.config?.energy_page || this.config?.energy)) || this.evList().length > 0;
    const flow = flowWanted ? this.energyFlowTiles(tile) : '';
    const diagram = flowWanted ? this.energyDiagram(now) : null;
    // bez czujnika mocy sieci i domu nie da się pokazać bieżącego zużycia: podpowiedź zamiast samego „—”
    const hint = flow && src && src.grid.length && !src.grid.some(g=>g.power) && !src.home?.power ? `<p class="note-line energy-hint">${T('Dodaj czujnik mocy sieci w panelu Energia w Home Assistant, aby zobaczyć bieżące zużycie domu.')}</p>` : '';
    const selectedPower = '';
    const prices = this.priceChart();
    const carCards = this.evCards();
    const body = (carCards ? `<div class="cards ev-cards">${carCards}</div>` : '') + selectedPower + this.block('Przepływ energii','bolt',flow ? `${hint}<div class="cards">${flow}</div>` : '') + (prices ? `<section class="block">${prices}</section>` : '') + this.block('Liczniki','bolt',cards ? `<div class="cards">${cards}</div>` : '') + this.block('Urządzenia','device',devices ? `<div class="entity-grid">${devices}</div>` : '');
    this.setHTML('#energy-body',body || `<p class="empty">${T(this.config?.energy_page || this.config?.energy ? 'Nie znalazłem w Home Assistant encji wpisanych w „energy_page”.' : 'Dodaj sekcję „energy_page” w konfiguracji karty.')}</p>`);
    // diagram w osobnym miejscu: odświeżenie kafli nie restartuje animacji, a liczby wpisujemy w istniejący rysunek
    this.$('#energy-flow').hidden = !diagram;
    if (diagram) { this.setHTML('#energy-flow',diagram.html); this.fillDiagram(diagram.labels); }
  }

  /* ---------- zakładka Ochrona ---------- */
  secPrefs() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:secsections') || 'null'); } catch {}
    return {order:isObj(v) && Array.isArray(v.order) ? v.order : [],off:isObj(v) && isObj(v.off) ? v.off : {}};
  }
  secSections() {
    const known = Object.keys(SEC_SECTIONS), p = this.secPrefs();
    return [...new Set([...p.order.filter(k=>known.includes(k)),...known])].map(key=>({key,on:p.off[key] !== true}));
  }
  editSec(act,key) {
    const list = this.secSections(), i = list.findIndex(c=>c.key === key), j = act === 'sec-up' ? i - 1 : i + 1;
    if (i < 0) return;
    if (act === 'sec-toggle') list[i].on = !list[i].on;
    else if (j < 0 || j >= list.length) return;
    else [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:secsections',JSON.stringify({order:list.map(c=>c.key),off:Object.fromEntries(list.filter(c=>!c.on).map(c=>[c.key,true]))})); } catch {}
    this.queue();
  }
  secHero() { try { const v = localStorage.getItem('aura-domu:sechero'); return ['large','small','hidden'].includes(v) ? v : 'large'; } catch { return 'large'; } }
  secJump(key) {
    const el = this.shadowRoot.querySelector(`#security [data-sec="${key}"]`);
    if (el) el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
    else if (key !== 'guard') this.toast(T('Ta sekcja jest ukryta. Pokażesz ją w „Dostosuj”.'));
  }
  camLive() { try { return localStorage.getItem('aura-domu:camlive') === 'on'; } catch { return false; } }
  renderSecurity() {
    const cfg = this.securityConfig() || {};
    const groupOf = key => listOf(cfg[key]).map(item=>({item,row:this.row(item.entity)}));
    const windows = groupOf('windows'), motion = groupOf('motion'), leaks = groupOf('leaks'), co = groupOf('co'), batteries = groupOf('batteries');
    const listed = new Set([...leaks,...co].map(({item})=>item.entity));
    const extra = this.lifeAlarms(this.getModel().rows).filter(r=>!listed.has(r.id)).map(row=>({item:{entity:row.id},row}));
    const alerts = [...[...leaks,...co].filter(({row})=>row?.state === 'on'),...extra];
    const open = windows.filter(({row})=>openingReading(row) === 'open');
    const locks = groupOf('locks');
    const incomplete = status => status === 'unknown' || status === 'unavailable';
    const windowGaps = windows.filter(({row})=>incomplete(openingReading(row)));
    const lockGaps = locks.filter(({row})=>incomplete(entranceReading(row)));
    const lowBattery = batteries.filter(({row})=>available(row) && Number(row.state) < this.batteryLow());
    const panel = this.row(cfg.alarm), triggered = panel?.state === 'triggered';
    const sensors = [...motion,...leaks,...co];
    const alarmReading = cfg.alarm ? [{item:{entity:cfg.alarm},row:panel}] : [];
    const guardReading = cfg.guard ? [{item:{entity:cfg.guard},row:this.row(cfg.guard)}] : [];
    const cameraReadings = groupOf('cameras');
    const gaps = [...windowGaps,...lockGaps,...sensors.filter(({row})=>incomplete(openingReading(row))),
      ...[...alarmReading,...guardReading,...batteries,...cameraReadings].filter(({row})=>!available(row))];
    const offline = [...new Map(gaps.map(entry=>[entry.item.entity,entry])).values()];
    const unavailableCount = offline.filter(({row})=>!row || row.state === 'unavailable').length;
    const unknownCount = offline.length - unavailableCount;
    const monitored = windows.length || locks.length || sensors.length || alarmReading.length || cameraReadings.length;
    const bad = triggered || alerts.length > 0;
    const unlocked = locks.filter(({row})=>entranceReading(row) === 'open');
    const names = list => list.map(({item,row})=>item.name ? this.displayText(item.name) : this.labelFor(row)).join(', ');
    const title = triggered ? `${T('Alarm!')} ${this.labelFor(panel)}${alerts.length ? ` · ${names(alerts)}` : ''}` : bad ? `${T('Uwaga')}: ${names(alerts)}`
      : open.length ? `${T('Otwarte')}: ${names(open)}` : unlocked.length ? `${T('Odryglowane')}: ${names(unlocked)}` : offline.length ? T('Niepełne dane') : T(monitored ? 'Wszystko w porządku' : 'Brak skonfigurowanych czujników ochrony');
    const warn = !bad && (open.length > 0 || unlocked.length > 0 || offline.length > 0);
    const sub = [unknownCount && T('Nieznane odczyty: {n}',{n:unknownCount}),unavailableCount && T('Niedostępne odczyty: {n}',{n:unavailableCount}),
      lowBattery.length && plN(lowBattery.length,'słaba bateria','słabe baterie','słabych baterii')].filter(Boolean).join(' · ')
      || (!monitored || bad || open.length || unlocked.length ? '' : T('Czujniki działają, nie ma alarmów'));
    const order = this.secSections(), editing = Boolean(this.secEdit), live = this.camLive(), heroSize = this.secHero();
    const secRows = order.map(({key,on},i)=>{
      const [glyph,label] = SEC_SECTIONS[key], btn = (act,text,sign,off) => `<button class="round" data-act="${act}" data-val="${key}" aria-label="${escapeHTML(T(text,{n:T(label)}))}" ${off ? 'disabled' : ''}>${sign}</button>`;
      return `<div class="f1-row${on ? '' : ' done'}">${icon(glyph)}<div><b>${escapeHTML(T(label))}</b></div>${btn('sec-up','Przesuń wyżej: {n}','▲',i === 0)}${btn('sec-down','Przesuń niżej: {n}','▼',i === order.length - 1)}
        <button class="toggle" data-act="sec-toggle" data-val="${key}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Ukryj sekcję: {n}' : 'Pokaż sekcję: {n}',{n:T(label)}))}">${icon('power')}</button></div>`;
    }).join('');
    const tools = `<div class="sec-tools"><button class="mini" data-act="sec-edit" aria-pressed="${editing}">${icon('settings')}${T(editing ? 'Zakończ' : 'Dostosuj')}</button></div>`
      + (editing ? `<article class="tile wide-tile sec-edit"><span class="label">${icon('shield')}${T('Sekcje ochrony')}</span><div class="card-body"><p class="note-line">${T('Wybierz sekcje i ich kolejność. Wybór zapamiętuje to urządzenie.')}</p><div class="card-list">${secRows}</div>
        <p class="note-line">${T('Obrazek na górze')}</p><div class="modes">${[['large','Duży','sun'],['small','Mały','more'],['hidden','Ukryty','power']].map(([k,l,g])=>`<button class="preset" data-act="sec-hero" data-mode="${k}" aria-pressed="${heroSize === k}">${icon(g)}${T(l)}</button>`).join('')}</div>
        <p class="note-line">${T('Kamery na żywo')}</p><div class="modes">${['off','on'].map(k=>`<button class="preset" data-act="cam-live" data-mode="${k}" aria-pressed="${live === (k === 'on')}">${icon(k === 'on' ? 'spark' : 'power')}${T(k === 'on' ? 'Włączone' : 'Wyłączone')}</button>`).join('')}</div>
        <p class="note-line">${T('Obraz na żywo zużywa więcej danych. Działa tylko, gdy ta zakładka jest otwarta.')}</p></div></article>` : '');
    const parts = {};
    const people = this.peopleRows(), athome = people.filter(r=>r.state === 'home').length;
    let body = tools;
    if (heroSize === 'hidden') body += `<div class="status-banner" data-bad="${bad}" data-warn="${warn}">${icon('shield')}<div><b>${escapeHTML(title)}</b><span>${escapeHTML(sub)}</span></div></div>`;
    else {
      const doorRow = locks.find(({item})=>item.entity.startsWith('lock.'))?.row;
      const gateRow = locks.find(({item})=>item.entity.startsWith('cover.'))?.row;
      const doorReading = entranceReading(doorRow), gateReading = entranceReading(gateRow);
      const doorState = incomplete(doorReading) ? (locks.some(({item})=>item.entity.startsWith('lock.')) ? 'off' : null)
        : doorReading === 'closed' ? 'locked' : ['open','opening'].includes(doorRow.state) ? 'open' : 'unlocked';
      const gateState = incomplete(gateReading) ? (locks.some(({item})=>item.entity.startsWith('cover.')) ? 'off' : null) : gateReading;
      const guardRow = this.row(cfg.guard), guardName = guardRow && available(guardRow) ? this.displayText(cfg.guard_options?.[guardRow.state]?.name || guardRow.state) : '';
      const lockedAll = locks.length > 0 && locks.every(({row})=>entranceReading(row) === 'closed');
      const big = bad ? T('Alarm!') : open.length ? T('Otwarte') : unlocked.length ? T('Odryglowane')
        : offline.length ? T('Niepełne dane') : !monitored ? title
        : guardName || (panel && panel.state !== 'disarmed' ? (alarmShort[panel.state] ? T(alarmShort[panel.state]) : this.stateText(panel)) : lockedAll ? T('Zaryglowane') : panel ? T(alarmShort.disarmed) : T('Spokój'));
      const camRows = (cfg.cameras || []), rec = camRows.some(c=>[c.ring,c.person,c.motion].some(id=>this.row(id)?.state === 'on'));
      const scene = SCENE_IMG.security ? sceneImg('security') : securityScene({state:bad ? 'bad' : warn ? 'warn' : 'good',windows:windows.map(({row})=>({open:openingReading(row) === 'open',off:incomplete(openingReading(row))})),door:doorState,garage:gateState,home:athome,cams:camRows.length,rec,compact:heroSize === 'small'});
      const jump = (key,g,text,hot) => `<button class="state-chip${hot ? ' hot' : ''}" data-act="sec-jump" data-val="${key}">${icon(g)}${escapeHTML(text)}</button>`;
      const chips = [windows.length && jump('windows','door',open.length ? `${T('Otwarte')}: ${open.length}/${windows.length}` : T(windowGaps.length ? 'Brak odczytu okien' : 'Okna zamknięte'),open.length > 0 || windowGaps.length > 0),
        locks.length && jump('locks','lock',unlocked.length ? `${T('Odryglowane')}: ${unlocked.length}` : T(lockGaps.length ? 'Niepełne dane' : 'Zaryglowane'),unlocked.length > 0 || lockGaps.length > 0),
        people.length && jump('people','person',T('W domu {n}/{m}',{n:athome,m:people.length})),
        camRows.length && jump('cameras','shield',plN(camRows.length,'kamera','kamery','kamer')),
        offline.length && `<span class="state-chip hot">${icon('sensor')}${escapeHTML(T('{n} bez odczytu',{n:offline.length}))}</span>`].filter(Boolean).join('');
      body += `<div class="weather-hero sec-hero" data-size="${heroSize}" data-bad="${bad}" data-warn="${warn}"><div class="wx-copy"><span class="date">${escapeHTML(T('Ochrona'))}</span><span class="wx-cond sec-big">${escapeHTML(big)}</span><small class="note-line">${escapeHTML([title,sub].filter(Boolean).join(' · '))}</small><div class="chips">${chips}</div></div>${scene}</div>`;
    }
    const guard = this.row(cfg.guard);
    if (guard) {
      const options = cfg.guard_options ? Object.keys(cfg.guard_options) : guard.attrs.options || [];
      const modes = options.map(option=>{
        const meta = cfg.guard_options?.[option] || {};
        return `<button class="preset" data-act="select" data-id="${escapeHTML(guard.id)}" data-option="${escapeHTML(option)}" aria-pressed="${guard.state === option}" ${this.pending.has(guard.id) ? 'disabled' : ''}>${icon(option === 'Disarmed' ? 'power' : 'shield')}<span>${escapeHTML(this.displayText(meta.name || option))}${meta.desc ? `<small>${escapeHTML(this.displayText(meta.desc))}</small>` : ''}</span></button>`;
      }).join('');
      parts.guard = this.block('Tryb ochrony','shield',`<div class="modes">${modes}</div>`);
    }
    const sensorGrid = list => this.grid(list,({item,row,type})=>this.entityTile(row,{...item,type}));
    const typed = (list,type) => list.map(x=>({...x,type}));
    parts.people = this.block('Domownicy','person',people.length ? `<div class="entity-grid">${people.map(r=>this.personTile(r)).join('')}</div>` : '',people.length ? `<span class="floor-sum">${escapeHTML(T('W domu {n}/{m}',{n:people.filter(r=>r.state === 'home').length,m:people.length}))}</span>` : '');
    parts.locks = this.block('Zamki i bramy','lock',this.grid(listOf(cfg.locks),item=>this.lockTile(item)));
    parts.windows = this.block('Okna','door',sensorGrid(typed(windows,'window')));
    parts.leaks = this.block('Wycieki i czad','water',sensorGrid([...extra.map(x=>({...x,type:x.row.attrs.device_class === 'moisture' ? 'leak' : 'co'})),...typed(leaks,'leak'),...typed(co,'co')]));
    parts.motion = this.block('Ruch i obecność','sensor',sensorGrid(typed(motion,'motion')));
    const cams = (cfg.cameras || []).map(cam=>{
      const states = [['ring','Dzwonek'],['person','Osoba'],['motion','Ruch']].map(([key,label])=>{ const row = this.row(cam[key]); return row?.state === 'on' ? T(label) : null; }).filter(Boolean);
      const enabled = this.row(cam.enabled);
      const note = states.length ? `${T('Wykryto')}: ${states.join(', ')}` : enabled?.state === 'off' ? T('Kamera wyłączona') : '';
      if (this.row(cam.entity)) return this.cameraTile({entity:cam.entity,name:cam.name},note,states.length > 0,live);
      const row = this.row(cam.motion) || this.row(cam.person) || enabled;
      if (!row) return '';
      return this.entityTile(row,{name:cam.name,glyph:'shield',toggle:false,state:states.length ? `${T('Wykryto')}: ${states.join(', ')}` : T(enabled?.state === 'off' ? 'Kamera wyłączona' : 'Spokój')});
    }).join('');
    parts.cameras = this.block('Kamery','shield',cams ? `<div class="${(cfg.cameras || []).some(c=>this.row(c.entity)) ? 'cams' : 'entity-grid'}">${cams}</div>` : '');
    // baterie: domyślnie tylko słabe i bez odczytu; „Pokaż wszystkie” rozwija pełną listę
    const sorted = batteries.sort((a,b)=>Number(a.row?.state ?? 999) - Number(b.row?.state ?? 999));
    const needs = sorted.filter(({row})=>!available(row) || Number(row?.state) < this.batteryLow()), shown = this.batAll ? sorted : needs;
    const batHead = `<button class="quiet" data-act="battery-list" aria-haspopup="dialog">${escapeHTML(T('Ekran główny'))}</button>` + (sorted.length > needs.length ? `<button class="quiet" data-act="bat-all" aria-pressed="${Boolean(this.batAll)}">${escapeHTML(this.batAll ? T('Pokaż tylko słabe') : T('Pokaż wszystkie ({n})',{n:sorted.length}))}</button>` : '');
    parts.batteries = sorted.length ? this.block('Baterie czujników','bolt',shown.length ? this.grid(shown,({item,row})=>this.entityTile(row,{...item,type:'battery',warn:!available(row) || Number(row?.state) < this.batteryLow()})) : `<p class="note-line">${T('Wszystkie baterie są naładowane.')}</p>`,batHead) : '';
    if (!this.securityConfig()) body += `<p class="empty">${T('Dodaj sekcję „security_page” w konfiguracji karty.')}</p>`;
    // kamery w osobnym miejscu: zmiana czujnika obok nie przerywa obrazu na żywo
    const visible = order.filter(x=>x.on).map(x=>x.key), at = visible.indexOf('cameras');
    const before = at < 0 ? visible : visible.slice(0,at), after = at < 0 ? [] : visible.slice(at + 1);
    for (const k of Object.keys(parts)) parts[k] = (parts[k] || '').replace('<section class="block">',`<section class="block" data-sec="${k}">`);
    this.setHTML('#security-body',body + before.map(k=>parts[k] || '').join(''));
    this.setHTML('#security-cams',at < 0 ? '' : parts.cameras || '');
    this.setHTML('#security-rest',after.map(k=>parts[k] || '').join(''));
  }

  /* ---------- zakładka F1 (integracja F1 Sensor, jak w Home Pulse; tylko odczyt) ---------- */
  f1E() { return {...F1_DEF,...(this.config?.f1 || {})}; }
  // obrys toru z F1 to mały obrazek (ok. 120 px): odczytujemy z niego środek toru i rysujemy gładką linią SVG;
  // wynik zapamiętujemy w przeglądarce; gdy się nie uda (inny obrazek, brak dostępu), zostaje zwykły obrazek
  trackArt(url,name,live) {
    const shape = this.trackShape(url);
    const alt = `${T('Obrys toru')} ${name || ''}`.trim();
    if (shape === null) return '<div class="track-wait"></div>';
    if (!shape) return `<img src="${escapeHTML(url)}" alt="${escapeHTML(alt)}" onerror="this.remove()">`;
    const {d,w,h} = shape, sw = Math.max(w,h) / 230;
    return `<svg class="track-svg" viewBox="${(-sw * 6).toFixed(1)} ${(-sw * 6).toFixed(1)} ${(w + sw * 12).toFixed(1)} ${(h + sw * 12).toFixed(1)}" role="img" aria-label="${escapeHTML(alt)}" fill="none">
      <path class="ribbon" d="${d}" stroke-width="${(sw * 7).toFixed(1)}"/><path class="line" d="${d}" stroke-width="${(sw * .8).toFixed(2)}"/>
      ${live ? `<circle class="car" r="${(sw * 3).toFixed(1)}" stroke-width="${(sw * 1.2).toFixed(1)}"><animateMotion dur="7s" repeatCount="indefinite" path="${d}"/></circle>` : ''}</svg>`;
  }
  trackShape(url) {
    this.tracks ||= new Map();
    if (this.tracks.has(url)) return this.tracks.get(url);
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(`aura-domu:track:${url}`) || 'null'); } catch {}
    if (cached?.d) { this.tracks.set(url,cached); return cached; }
    this.tracks.set(url,null);
    this.traceTrack(url).then(shape=>{
      this.tracks.set(url,shape || false);
      if (shape) try { localStorage.setItem(`aura-domu:track:${url}`,JSON.stringify(shape)); } catch {}
      this.queue();
    });
    return null;
  }
  async traceTrack(url) {
    try {
      // obrazki F1 (Cloudinary) można pobrać większe; inne adresy bierzemy bez zmian
      const src = /\/image\/upload\/f_auto,q_auto\//.test(url) ? url.replace('/image/upload/f_auto,q_auto/','/image/upload/f_auto,q_auto,w_600/') : url;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      await img.decode();
      const W = img.naturalWidth, H = img.naturalHeight;
      if (!W || !H || W * H > 4e6) return false;
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d'); x.drawImage(img,0,0);
      const px = x.getImageData(0,0,W,H).data;
      const on = (i,j) => i >= 0 && j >= 0 && i < W && j < H && px[(j * W + i) * 4 + 3] > 128 ? 1 : 0;
      // marching squares: granice nieprzezroczystych pól jako zamknięte pętle
      const adj = new Map(), key = p => `${p[0]},${p[1]}`, link = (p,q) => { const a = key(p), b = key(q); (adj.get(a) || adj.set(a,[]).get(a)).push(b); (adj.get(b) || adj.set(b,[]).get(b)).push(a); };
      const cases = {1:[[3,2]],2:[[2,1]],3:[[3,1]],4:[[0,1]],5:[[3,0],[2,1]],6:[[0,2]],7:[[3,0]],8:[[3,0]],9:[[0,2]],10:[[0,1],[3,2]],11:[[0,1]],12:[[3,1]],13:[[2,1]],14:[[3,2]]};
      for (let j = -1; j < H; j++) for (let i = -1; i < W; i++) {
        const k = on(i,j) * 8 + on(i + 1,j) * 4 + on(i + 1,j + 1) * 2 + on(i,j + 1);
        if (!cases[k]) continue;
        const e = [[i * 2 + 2,j * 2 + 1],[i * 2 + 3,j * 2 + 2],[i * 2 + 2,j * 2 + 3],[i * 2 + 1,j * 2 + 2]];   // góra, prawo, dół, lewo (w połówkach piksela)
        for (const [a,b] of cases[k]) link(e[a],e[b]);
      }
      const seen = new Set(), loops = [];
      for (const start of adj.keys()) {
        if (seen.has(start)) continue;
        const loop = []; let cur = start, prev = null;
        for (let n = 0; n < 200000 && cur; n++) { seen.add(cur); loop.push(cur.split(',').map(v=>Number(v) / 2)); const next = adj.get(cur).find(v=>v !== prev && !seen.has(v)); prev = cur; cur = next; }
        if (loop.length > 40) loops.push(loop);
      }
      loops.sort((a,b)=>b.length - a.length);
      if (!loops.length) return false;
      // obrys F1 to wstęga z ciemną linią pośrodku (4 pętle): środek toru leży między pętlą 2 a 3
      let pts;
      if (loops.length >= 3 && loops[2].length > loops[0].length * .7) {
        const a = loops[1];
        pts = loops[2].filter((_,i)=>i % 3 === 0).map(p=>{ let best = a[0], bd = Infinity; for (let k = 0; k < a.length; k += 2) { const q = a[k], dd = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (dd < bd) { bd = dd; best = q; } } return [(p[0] + best[0]) / 2,(p[1] + best[1]) / 2]; });
      } else pts = loops[0].filter((_,i)=>i % 3 === 0);
      const rdp = (list,eps) => {
        if (list.length < 3) return list;
        const s0 = list[0], e0 = list.at(-1), dx = e0[0] - s0[0], dy = e0[1] - s0[1], len = Math.hypot(dx,dy);
        let idx = 0, dm = 0;
        for (let i = 1; i < list.length - 1; i++) { const q = list[i], dist = len ? Math.abs(dy * q[0] - dx * q[1] + e0[0] * s0[1] - e0[1] * s0[0]) / len : Math.hypot(q[0] - s0[0],q[1] - s0[1]); if (dist > dm) { dm = dist; idx = i; } }
        return dm > eps ? [...rdp(list.slice(0,idx + 1),eps).slice(0,-1),...rdp(list.slice(idx),eps)] : [s0,e0];
      };
      let far = 0, fd = 0;
      pts.forEach((q,i)=>{ const dd = Math.hypot(q[0] - pts[0][0],q[1] - pts[0][1]); if (dd > fd) { fd = dd; far = i; } });
      const eps = Math.max(W,H) / 500;
      pts = [...rdp(pts.slice(0,far + 1),eps).slice(0,-1),...rdp([...pts.slice(far),pts[0]],eps).slice(0,-1)];
      if (pts.length < 6) return false;
      for (let it = 0; it < 3; it++) { const out = []; pts.forEach((q,i)=>{ const r = pts[(i + 1) % pts.length]; out.push([q[0] * .75 + r[0] * .25,q[1] * .75 + r[1] * .25],[q[0] * .25 + r[0] * .75,q[1] * .25 + r[1] * .75]); }); pts = out; }
      const xs = pts.map(q=>q[0]), ys = pts.map(q=>q[1]), minX = Math.min(...xs), minY = Math.min(...ys);
      const d = `M${pts.map(q=>`${(q[0] - minX).toFixed(1)} ${(q[1] - minY).toFixed(1)}`).join('L')}Z`;
      return {d,w:Math.round(Math.max(...xs) - minX),h:Math.round(Math.max(...ys) - minY)};
    } catch { return false; }
  }
  f1Sessions(A) {
    const now = Date.now();
    const list = F1_SES.map(([k,n,g,dur])=>A[k] ? {k,n:T(n),g,t:Date.parse(A[k]),end:Date.parse(A[k]) + dur * 60e3} : null).filter(s=>s && !Number.isNaN(s.t)).sort((a,b)=>a.t - b.t);
    list.forEach(s=>{ s.st = now >= s.end ? 'done' : now >= s.t ? 'now' : 'todo'; });
    const nx = list.find(s=>s.st !== 'done');
    if (nx) nx.next = true;
    return list;
  }
  f1Live() { const s = this.row(this.f1E().status), v = available(s) ? String(s.state).toLowerCase() : ''; return {live:['live','suspended','started'].includes(v),pre:v === 'pre'}; }
  f1Track() { const s = this.row(this.f1E().track); if (!available(s)) return null; const tr = F1_TRACK[String(s.state).toUpperCase().replace(/\s+/g,'_')]; return tr ? [tr[0],T(tr[1]),T(tr[2])] : ['warn',s.state,T('stan toru')]; }
  f1Until(ms) { if (ms <= 0) return ''; const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5), m = Math.round(ms / 6e4); return d >= 1 ? T('za {x}',{x:plN(d,'dzień','dni','dni')}) : h >= 1 ? T('za {n} godz.',{n:h}) : T('za {n} min',{n:Math.max(1,m)}); }
  f1Day(t,long = false) { return new Date(t).toLocaleDateString(loc(),long ? {weekday:'long',day:'numeric',month:'long',timeZone:this._hass?.config?.time_zone} : {weekday:'short',day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}).replace(/\./g,''); }
  f1SessionName(s) { const k = F1_SNAME[String(s || '').toLowerCase()]; return k ? T(k) : s || T('Sesja'); }
  // krótka informacja na ekran główny: w tygodniu wyścigowym i na żywo
  f1Chip() {
    if (!this.tabVisible('f1')) return null;
    const E = this.f1E(), nr = this.row(E.next), lv = this.f1Live(), wk = this.row(E.week);
    if (!nr || (!lv.live && !lv.pre && wk?.state !== 'on')) return null;
    if (lv.live) return `${T('Na żywo')} · ${this.f1SessionName(this.row(E.session)?.state)}${this.f1Track() ? ` · ${this.f1Track()[1]}` : ''}`;
    const nx = this.f1Sessions(nr.attrs).find(s=>s.next);
    return `${String(nr.attrs.race_name || 'F1').replace(/ Grand Prix$/,' GP')}${nx ? ` · ${nx.st === 'now' ? T('{s} trwa',{s:nx.n}) : `${nx.n} ${this.f1Until(nx.t - Date.now())}`}` : ''}`;
  }

  /* ---------- zakładka Piłka nożna: integracja Team Tracker (ESPN), tabela i terminarz z innej integracji, jeśli jest ---------- */
  footballCfg() { return isObj(this.config?.football) ? this.config.football : {}; }
  footballPrefs() { let v = null; try { v = JSON.parse(localStorage.getItem('aura-domu:football') || 'null'); } catch {} return isObj(v) ? v : {}; }
  setFootballPref(key,val) {
    const p = {...this.footballPrefs()};
    if (val == null) delete p[key]; else p[key] = val;
    try { localStorage.setItem('aura-domu:football',JSON.stringify(p)); } catch {}
    this.queue();
  }
  // czujniki drużyn piłkarskich: Team Tracker (sport „soccer”); bez atrybutu sportu rozpoznajemy integrację po rejestrze
  footballTeams() {
    return this.memo('footballTeams',()=>{
      const reg = this._hass?.entities || {}, want = strList(this.footballCfg().team);
      return this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && (want.includes(r.id) ||
        String(r.attrs.sport || '').toLowerCase() === 'soccer' || reg[r.id]?.platform === 'teamtracker' && r.attrs.sport == null && (r.attrs.team_abbr || r.attrs.team_name)))
        .sort((a,b)=>want.indexOf(b.id) - want.indexOf(a.id) || collator.compare(a.name,b.name));
    });
  }
  footballTeam() { const list = this.footballTeams(), want = this.footballPrefs().team; return list.find(r=>r.id === want) || list[0] || null; }
  fbSide(a,who) {
    const name = String(a[`${who}_name`] || a[`${who}_abbr`] || ''), abbr = String(a[`${who}_abbr`] || fbAbbr(name)).toUpperCase().slice(0,4);
    return {name,abbr,logo:safePic(a[`${who}_logo`])};
  }
  fbMatch(row) {
    const a = row?.attrs || {}, t = Date.parse(a.date), num = v => v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v);
    return {st:String(row?.state || '').toUpperCase(),t:Number.isFinite(t) ? t : null,team:this.fbSide(a,'team'),opp:this.fbSide(a,'opponent'),ts:num(a.team_score),os:num(a.opponent_score),
      clock:typeof a.clock === 'string' ? a.clock : '',venue:String(a.venue || ''),home:a.team_homeaway,league:String(a.league || ''),leagueName:String(a.league_name || a.league || '')};
  }
  // tarcza Aury: kontur w kolorze Aury ze skrótem drużyny (herby klubów są znakami towarowymi, więc ich nie rysujemy);
  // prawdziwe logo z integracji tylko po wybraniu w Ustawieniach
  fbCrest(side,size = 58) {
    if (this.footballPrefs().crest === 'logo' && side.logo) return `<img class="fb-logo" src="${escapeHTML(side.logo)}" alt="" width="${size}" height="${size}" loading="lazy" onerror="this.remove()">`;
    const abbr = escapeHTML(String(side.abbr || fbAbbr(side.name)).slice(0,3));
    return `<svg class="fb-shield" viewBox="0 0 40 46" width="${size}" aria-hidden="true"><path d="M20 3 36 8v14c0 11-8 17-16 21C12 39 4 33 4 22V8z"/><path class="in" d="M20 7.5 32 11.3v10.4c0 7.8-5.6 12.5-12 15.6-6.4-3.1-12-7.8-12-15.6V11.3z"/>${size >= 30 ? '<path class="in" d="M9 17h22"/>' : ''}<text x="20" y="${size >= 30 ? 29 : 28}" text-anchor="middle">${abbr}</text></svg>`;
  }
  fbSpoil() { return this.footballPrefs().spoil === true; }
  fbResult(ts,os) { return ts == null || os == null ? '' : ts > os ? 'w' : ts < os ? 'l' : 'd'; }
  // ostatnie mecze ulubionej drużyny z historii HA (stan POST z wynikiem), odświeżane co godzinę
  async loadFootballHistory(id) {
    if (!this._hass?.callWS || this.fbHistBusy || this.fbHistFor === id && Date.now() - this.fbHistAt < 36e5) return;
    this.fbHistBusy = true;
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now() - 120 * 864e5).toISOString(),entity_ids:[id],minimal_response:false,no_attributes:false,significant_changes_only:false});
      const seen = new Map();
      let attrs = {};
      for (const p of res?.[id] || []) {
        if (isObj(p.a)) attrs = p.a;
        if (String(p.s).toUpperCase() !== 'POST') continue;
        const m = this.fbMatch({state:'POST',attrs});
        if (m.t != null && m.ts != null && m.os != null) seen.set(m.t,m);
      }
      this.fbHist = [...seen.values()].sort((a,b)=>b.t - a.t).slice(0,10);
    } catch { this.fbHist = this.fbHist || []; }
    this.fbHistFor = id; this.fbHistAt = Date.now(); this.fbHistBusy = false;
    this.queue();
  }
  // tabela ligi i terminarz: dowolna encja z listą (`football.standings`, `football.fixtures` albo wykryta po atrybucie)
  fbList(id,keys) {
    const row = this.row(id);
    return row ? keys.map(k=>row.attrs[k]).find(Array.isArray) || [] : [];
  }
  // lista wierszy tabeli z czujnika: `standings` / `table` / `entries` albo `standings_groups[].standings` (Soccer Live)
  fbStandingsOf(row) {
    if (!row) return [];
    const a = row.attrs, direct = ['standings','table','entries'].map(k=>a[k]).find(v=>Array.isArray(v) && v.some(x=>isObj(x) && (x.points ?? x.pts) != null));
    if (direct) return direct;
    return Array.isArray(a.standings_groups) ? a.standings_groups.flatMap(g=>isObj(g) && Array.isArray(g.standings) ? g.standings : []) : [];
  }
  footballTable() {
    const row = this.footballTableRow();
    const txt = v => isObj(v) ? String(v.name ?? v.displayName ?? v.shortDisplayName ?? '') : String(v ?? '');
    return this.fbStandingsOf(row).filter(isObj).map((x,i)=>({rank:Number(x.rank ?? x.position ?? x.pos ?? i + 1),name:txt(x.team_name ?? x.team ?? x.name ?? x.displayName),
      abbr:String(x.abbreviation ?? x.team_abbr ?? x.abbr ?? (isObj(x.team) ? x.team.abbreviation : '') ?? '').toUpperCase(),played:x.played ?? x.gp ?? x.games_played ?? x.gamesPlayed ?? '',points:Number(x.points ?? x.pts)}))
      .filter(x=>x.name && Number.isFinite(x.points)).sort((a,b)=>a.rank - b.rank);
  }
  footballFixtures(team) {
    const sl = this.soccerLiveFor(team);
    if (!this.footballCfg().fixtures && Array.isArray(sl?.attrs.upcoming_matches)) {
      const me = fold(sl.attrs.team_name || '');
      return sl.attrs.upcoming_matches.filter(isObj).map(x=>{ const home = fold(x.home_team || '') === me, w = home ? 'away' : 'home';
        return {t:fbTime(x.date_iso || x.date),opp:String(x[`${w}_team`] || ''),abbr:String(x[`${w}_abbrev`] || '').toUpperCase().slice(0,4),home}; })
        .filter(x=>Number.isFinite(x.t) && x.t > Date.now() && x.opp).sort((a,b)=>a.t - b.t).slice(0,3);
    }
    const cfg = this.footballCfg(), keys = ['fixtures','upcoming','matches','events'];
    const id = cfg.fixtures || this.getModel().rows.find(r=>r.domain === 'sensor' && r.id !== team?.id && keys.some(k=>Array.isArray(r.attrs[k]) && r.attrs[k].some(x=>isObj(x) && (x.date || x.datetime || x.kickoff))))?.id;
    const txt = v => isObj(v) ? String(v.name ?? v.displayName ?? '') : String(v ?? '');
    const me = [team?.attrs.team_name,team?.attrs.team_abbr].filter(Boolean).map(v=>fold(v));
    return this.fbList(id,keys).filter(isObj).map(x=>{
      const t = fbTime(x.date ?? x.datetime ?? x.kickoff), home = txt(x.home ?? x.home_team ?? x.homeTeam), away = txt(x.away ?? x.away_team ?? x.awayTeam);
      const meHome = me.some(n=>fold(home).includes(n)), opp = txt(x.opponent) || (meHome ? away : home);
      // lista meczów całej ligi: tylko mecze tej drużyny
      const mine = Boolean(x.opponent) || !me.length || me.some(n=>fold(home).includes(n) || fold(away).includes(n));
      return {t,opp,mine,abbr:String((meHome ? x.away_abbrev : x.home_abbrev) || '').toUpperCase().slice(0,4),home:x.home_away ? x.home_away === 'home' : meHome};
    }).filter(x=>x.mine && Number.isFinite(x.t) && x.t > Date.now() && x.opp).sort((a,b)=>a.t - b.t).slice(0,3);
  }
  fbCountdown(t) {
    const left = Math.max(0,t - Date.now()), d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4), sec = Math.floor(left % 6e4 / 1e3);
    const cell = (v,l,k) => `<div><b data-k="${k}">${v}</b><small>${T(l)}</small></div>`;
    return `<div class="f1-cd fb-cd" data-t="${t}" aria-label="${escapeHTML(T('Do meczu'))}">${d ? cell(d,d === 1 ? 'dzień' : 'dni','d') + cell(h,'godz.','h') + cell(m,'min','m') : cell(h,'godz.','h') + cell(m,'min','m') + cell(sec,'sek.','s')}</div>`;
  }
  // co sekundę tylko liczby w odliczaniu (bez przebudowy zakładki)
  fbTickStart() {
    if (this.fbTimer) return;
    this.fbTimer = setInterval(()=>{
      if (this.ui?.page !== 'football') return;
      const cd = this.shadowRoot?.querySelector('.fb-cd[data-t]');
      if (!cd) return;
      const left = Math.max(0,Number(cd.dataset.t) - Date.now()), v = {d:Math.floor(left / 864e5),h:Math.floor(left % 864e5 / 36e5),m:Math.floor(left % 36e5 / 6e4),s:Math.floor(left % 6e4 / 1e3)};
      cd.querySelectorAll('b[data-k]').forEach(b=>{ const x = String(v[b.dataset.k]); if (b.textContent !== x) b.textContent = x; });
    },1000);
    this.fbTimer?.unref?.();
  }
  footballChip() {
    const row = this.tabVisible('football') ? this.footballTeam() : null;
    if (!row) return null;
    const m = this.fbMatch(row), vs = `${m.team.abbr} – ${m.opp.abbr}`;
    if (m.st === 'IN') return `${T('Na żywo')} · ${vs}${this.fbSpoil() || m.ts == null ? '' : ` ${m.ts}:${m.os}`}${m.clock ? ` · ${m.clock}` : ''}`;
    if (m.st === 'PRE' && m.t && m.t - Date.now() < 864e5 && m.t > Date.now()) return `${vs} · ${this.time(m.t)}`;
    return null;
  }
  /* ---------- listy zakupów (todo.* z HA): kafelek na Domu i okno z dopisywaniem i odhaczaniem ---------- */
  // listy wybrane w Ustawieniach (konto HA), a bez wyboru wszystkie listy todo z HA
  todoLists() {
    const own = strList(this.uiPrefs().todo_lists).filter(id=>this.row(id));
    if (own.length) return own;
    // bez wyboru: najpierw listy zakupów (po nazwie), a gdy takich nie ma, wszystkie listy todo (np. same „Do zrobienia”)
    const all = this.getModel().rows.filter(r=>r.domain === 'todo' && !r.hidden), shop = all.filter(r=>/shopping|zakup|einkauf|course|boodschap|spesa|nakup|nákup|indkob|indkøb|inkop|inköp|cumpar|bring|ψων|ซื้อ/.test(fold(`${r.id} ${r.name}`)));
    return (shop.length ? shop : all).map(r=>r.id);
  }
  // pozycje listy z HA; odświeżane, gdy zmieni się stan listy (liczba otwartych pozycji) albo po naszej zmianie
  todoItems(id) {
    const row = this.row(id), c = (this.todoCache ||= new Map()).get(id);
    if (row && this._hass?.callWS && (!c || (c.state !== row.state && !c.busy))) void this.loadTodo(id);
    return c?.items || [];
  }
  async loadTodo(id) {
    const cache = (this.todoCache ||= new Map()), row = this.row(id), prev = cache.get(id);
    cache.set(id,{items:prev?.items || [],state:row?.state,busy:true});
    try {
      const res = await this._hass.callWS({type:'todo/item/list',entity_id:id});
      const items = (Array.isArray(res?.items) ? res.items : []).filter(isObj).map(x=>({uid:String(x.uid ?? x.summary),summary:String(x.summary ?? ''),done:x.status === 'completed'})).filter(x=>x.summary);
      cache.set(id,{items,state:this.row(id)?.state ?? row?.state,busy:false});
    } catch { cache.set(id,{items:prev?.items || [],state:row?.state,busy:false}); }
    this.queue();
    if (this.editing?.type === 'todo') { delete this.signatures['.aura-dialog']; this.renderEditor(); }
  }
  todoHomeCard() {
    const lists = this.todoLists();
    if (!lists.length) return '';
    const open = lists.flatMap(id=>this.todoItems(id).filter(x=>!x.done));
    const count = lists.reduce((n,id)=>{ const v = Number(this.row(id)?.state); return n + (Number.isFinite(v) ? v : 0); },0);
    const value = count ? plN(count,'rzecz','rzeczy','rzeczy') : T('Wszystko kupione');
    const note = open.length ? `${open.slice(0,3).map(x=>x.summary).join(', ')}${open.length > 3 ? '…' : ''}` : lists.length > 1 ? T('{n} listy',{n:lists.length}) : this.labelFor(this.row(lists[0]));
    return this.card('shopping',count > 0,`<span class="value">${escapeHTML(value)}</span><small>${escapeHTML(note)}</small>`,drawing('shop'),true);
  }
  openTodo() {
    const lists = this.todoLists();
    if (!lists.length) return;
    if (!lists.includes(this.todoList)) this.todoList = lists[0];
    void this.loadTodo(this.todoList);
    this.openEditor({type:'todo'});
    requestAnimationFrame(()=>this.$('.todo-new')?.focus?.({preventScroll:true}));
  }
  todoDialog() {
    const lists = this.todoLists(), id = this.todoList, row = this.row(id);
    if (!row) return `<h2>${T('Zakupy')}</h2><div class="ed-actions"><button class="mini" data-act="ed-close">${T('Zamknij')}</button></div>`;
    const items = this.todoItems(id), open = items.filter(x=>!x.done), done = items.filter(x=>x.done);
    // funkcje listy z HA: 1 dodawanie, 2 usuwanie, 4 zmiana (odhaczanie)
    const sf = Number(row.attrs.supported_features) || 0, canAdd = (sf & 1) > 0, canTick = (sf & 4) > 0, canClear = (sf & 2) > 0;
    const tabs = lists.length > 1 ? `<div class="modes">${lists.map(l=>`<button class="preset" data-act="todo-list" data-val="${escapeHTML(l)}" aria-pressed="${l === id}">${escapeHTML(this.labelFor(this.row(l)))}</button>`).join('')}</div>` : '';
    const item = x => `<button class="todo-item" data-act="todo-tick" data-val="${escapeHTML(x.uid)}" data-done="${x.done}" aria-pressed="${x.done}" ${canTick ? '' : 'disabled'}><span class="todo-box">${x.done ? icon('check') : ''}</span><span>${escapeHTML(x.summary)}</span></button>`;
    const cache = this.todoCache?.get(id);
    return `<h2>${escapeHTML(this.labelFor(row))}</h2>${tabs}
      ${canAdd ? `<form class="todo-form"><input class="ed-input todo-new" maxlength="200" placeholder="${escapeHTML(T('Dopisz…'))}" autocomplete="off" enterkeyhint="done"></form>` : ''}
      <div class="todo-list">${open.length ? open.map(item).join('') : `<p class="note-line">${T(cache?.busy && !items.length ? 'Chwilę…' : 'Lista jest pusta.')}</p>`}</div>
      ${done.length ? `<p class="note-line">${T('Kupione')}</p><div class="todo-list todo-done">${done.map(item).join('')}</div>` : ''}
      <div class="ed-actions">${done.length && canClear ? `<button class="mini" data-act="todo-clear">${T('Wyczyść kupione')}</button>` : ''}<button class="mini" data-act="ed-close">${T('Zamknij')}</button></div>`;
  }
  async todoDo(service,data) {
    const id = this.todoList;
    if (!id) return;
    const c = this.todoCache?.get(id);
    // od razu na ekranie, potem odświeżenie z HA
    if (c && service === 'update_item') c.items = c.items.map(x=>x.uid === data.item ? {...x,done:data.status === 'completed'} : x);
    if (c && service === 'remove_completed_items') c.items = c.items.filter(x=>!x.done);
    if (this.editing?.type === 'todo') { delete this.signatures['.aura-dialog']; this.renderEditor(); }
    await this.call(`todo:${id}`,'todo',service,{entity_id:id,...data},'Nie udało się zmienić listy.');
    void this.loadTodo(id);
  }
  footballHomeCard() {
    const row = this.footballTeam();
    if (!row) return '';
    const m = this.fbMatch(row), live = m.st === 'IN';
    const value = live ? (this.fbSpoil() || m.ts == null ? T('Na żywo') : `${m.ts} – ${m.os}`) : `${m.team.abbr} – ${m.opp.abbr}`;
    const note = live ? `${m.team.abbr} – ${m.opp.abbr}${m.clock ? ` · ${m.clock}` : ''}` : m.st === 'PRE' && m.t ? `${this.f1Day(m.t)} · ${this.time(m.t)}` : m.st === 'POST' ? T('Mecz zakończony') : T('Brak zaplanowanego meczu');
    return this.card('football',live,`<span class="value">${escapeHTML(value)}</span><small>${escapeHTML(note)}</small>`,drawing('ball'),true);
  }
  // dzień meczu słowami: Dzisiaj / Jutro / data
  fbDay(t) { const d = this.dayDiff(this.dayKey(t)); return d === 0 ? T('Dzisiaj') : d === 1 ? T('Jutro') : this.f1Day(t); }
  renderFootball() {
    const row = this.footballTeam();
    if (!row) { this.setHTML('#football-pills',''); this.setHTML('#football-body',`<p class="empty">${T('Nie widzę integracji Team Tracker z drużyną piłkarską w Home Assistant.')}</p>`); return; }
    void this.loadFootballHistory(row.id);
    this.fbTickStart();
    const m = this.fbMatch(row), spoil = this.fbSpoil(), live = m.st === 'IN', table = this.footballTable(), hist = this.fbPrevious(row) || (this.fbHistFor === row.id ? this.fbHist || [] : []);
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const mine = table.find(x=>[m.team.name,row.attrs.team_long_name,m.team.abbr].some(n=>n && (fold(x.name) === fold(n) || x.abbr === m.team.abbr)));
    const playedNow = Number(mine?.played), round = [row.attrs.round,this.footballTableRow()?.attrs.round,this.soccerLiveFor(row)?.attrs.next_match_week].find(v=>v != null && v !== '' && !isObj(v)) ?? (Number.isFinite(playedNow) && playedNow > 0 && m.st === 'PRE' ? playedNow + 1 : null);
    this.setHTML('#football-pills',[m.leagueName && chip('calendar',m.leagueName),round != null && chip('trophy',T('Kolejka {n}',{n:round})),chip('star',T('Ulubione: {n}',{n:m.team.name}))].filter(Boolean).join(''));
    const tile = (g,title,meta,body,cls = '') => `<article class="tile fb-card${cls ? ` ${cls}` : ''}"><span class="label">${icon(g)}<span class="fb-title-t">${escapeHTML(title)}</span>${meta ? `<small class="fb-meta">${escapeHTML(meta)}</small>` : ''}</span><div class="card-body">${body}</div></article>`;
    const muted = x => `<p class="note-line">${escapeHTML(T(x))}</p>`;
    const team = (s,size) => `<div class="fb-team">${this.fbCrest(s,size)}<span>${escapeHTML(s.name)}</span></div>`;
    // duża karta: najbliższy mecz (godzina i odliczanie), wynik na żywo albo koniec meczu; stadion po prawej
    const [left,right] = m.home === 'away' ? [m.opp,m.team] : [m.team,m.opp];
    const [ls,rs] = m.home === 'away' ? [m.os,m.ts] : [m.ts,m.os];
    let label = T('Najbliższy mecz'), mid, extra = '', badge = '';
    if (live) { badge = `<span class="f1-badge"><i></i>${escapeHTML(T('Na żywo'))}${m.clock ? ` · ${escapeHTML(m.clock)}` : ''}</span>`; label = T('Mecz trwa'); mid = spoil ? `<small>${T('wynik ukryty')}</small><b class="fb-big">–</b>` : `<small>${T('Na żywo')}</small><b class="fb-big">${ls ?? 0} – ${rs ?? 0}</b>`; }
    else if (m.st === 'PRE' && m.t) { mid = `<small>${escapeHTML(this.fbDay(m.t))}</small><b class="fb-big">${escapeHTML(this.time(m.t))}</b>`; extra = this.fbCountdown(m.t); }
    else if (m.st === 'POST') { label = T('Mecz zakończony'); mid = spoil || ls == null ? '<b class="fb-big">–</b>' : `<small>${escapeHTML(this.fbDay(m.t || Date.now()))}</small><b class="fb-big">${ls} – ${rs}</b>`; }
    else { label = T('Brak zaplanowanego meczu'); mid = '<b class="fb-big">–</b>'; }
    const vs = m.opp.name ? `<div class="fb-vs">${team(left,64)}<div class="fb-mid">${mid}</div>${team(right,64)}</div>` : `<div class="fb-vs one">${team(m.team,64)}</div>`;
    const sub = [m.venue,m.home === 'home' ? T('u siebie') : m.home === 'away' ? T('na wyjeździe') : ''].filter(Boolean).join(' · ');
    const top = `<div class="f1-hero sizeable-hero fb-hero"><div class="f1-copy"><span class="label fb-hero-label">${icon('calendar')}${escapeHTML(label)}</span>${badge}<span class="f1-name fb-title">${escapeHTML(m.opp.name ? `${left.name} – ${right.name}` : m.team.name)}</span>${vs}${extra}${sub ? `<span class="f1-sub">${escapeHTML(sub)}</span>` : ''}</div>${(SCENE_IMG.football ? `<div class="f1-art fb-art">${sceneImg('football')}</div>` : footballScene(live))}</div>`;
    // ostatni wynik i kolejny mecz (dwie mniejsze karty)
    const known = new Map();
    const sl = this.soccerLiveFor(row);
    for (const x of [...(sl?.attrs.upcoming_matches || []),...(sl?.attrs.previous_matches || [])].filter(isObj)) for (const w of ['home','away']) if (x[`${w}_team`] && x[`${w}_abbrev`]) known.set(fold(x[`${w}_team`]),String(x[`${w}_abbrev`]).toUpperCase());
    for (const s2 of [m.team,m.opp]) if (s2.name && s2.abbr) { known.set(fold(s2.name),s2.abbr); if (row.attrs[s2 === m.team ? 'team_long_name' : 'opponent_long_name']) known.set(fold(row.attrs[s2 === m.team ? 'team_long_name' : 'opponent_long_name']),s2.abbr); }
    const abbrOf = name => table.find(x=>fold(x.name) === fold(name))?.abbr || known.get(fold(name)) || fbAbbr(name);
    const lastM0 = hist[0] || (m.st === 'POST' && m.ts != null ? m : null);
    const lastM = lastM0 ? {...lastM0,opp:{...lastM0.opp,abbr:table.some(x=>fold(x.name) === fold(lastM0.opp.name)) ? abbrOf(lastM0.opp.name) : lastM0.opp.abbr}} : null;
    const pair = (a,b,mid) => `<div class="fb-pair">${team(a,46)}<b class="fb-pair-mid">${mid}</b>${team(b,46)}</div>`;
    const last = lastM ? tile('bullets',T('Ostatni wynik'),this.f1DayShort(lastM.t),spoil ? muted('Wynik ukryty, bo tryb bez spoilerów jest włączony.')
      : (()=>{ const [a,b,x,y] = lastM.home === 'away' ? [lastM.opp,lastM.team,lastM.os,lastM.ts] : [lastM.team,lastM.opp,lastM.ts,lastM.os]; return pair(a,b,`${x} – ${y}`); })()) : '';
    const fx = this.footballFixtures(row), later = fx.filter(x=>!m.t || x.t > m.t + 3 * 36e5);
    const nextM = later[0];
    const next = nextM ? tile('calendar',T('Kolejny mecz'),this.f1DayShort(nextM.t),(()=>{ const o = {name:nextM.opp,abbr:nextM.abbr || abbrOf(nextM.opp)}; return nextM.home ? pair(m.team,o,'–') : pair(o,m.team,'–'); })()) : '';
    // tabela: ulubiona drużyna i sąsiedzi (całość po rozwinięciu), herby i paski jak w klasyfikacji F1
    let tableTile = '';
    if (table.length) {
      const at = mine ? table.indexOf(mine) : 0, from = Math.max(0,Math.min(at - 1,table.length - 3)), rows = this.fbTableAll ? table : table.slice(from,from + 3), max = table[0].points || 1;
      tableTile = tile('trophy',T('Tabela – {n}',{n:m.leagueName || T('liga')}),'',spoil ? muted('Tabela ukryta, bo tryb bez spoilerów jest włączony.')
        : `<div class="fb-table"><div class="fb-row head"><span></span><span></span><span></span><span></span><span>${T('M')}</span><b>${T('Pkt')}</b></div>${rows.map(x=>`<div class="fb-row${x === mine ? ' me' : ''}"><span class="n">${x.rank}</span>${this.fbCrest({name:x.name,abbr:x.abbr || abbrOf(x.name)},26)}<span class="nm">${escapeHTML(x.name)}</span><span class="bar"><i style="width:${Math.round(x.points / max * 100)}%"></i></span><span class="pl">${escapeHTML(String(x.played))}</span><b>${x.points}</b></div>`).join('')}</div>
        ${table.length > 3 ? `<div class="device-actions"><button class="mini" data-act="fb-table">${T(this.fbTableAll ? 'Pokaż mniej' : 'Cała tabela')}</button></div>` : ''}`,'wide');
    }
    // ostatnie mecze ulubionej drużyny i terminarz
    const res = x => this.fbResult(x.ts,x.os);
    const form = hist.length ? tile('chart',T('Ostatnie mecze – {n}',{n:m.team.name}),'',spoil ? muted('Wyniki ukryte, bo tryb bez spoilerów jest włączony.')
      : `<div class="fb-form">${hist.slice(0,5).map(x=>`<div class="${res(x)}"><b>${T({w:'W',d:'R',l:'P'}[res(x)] || '–')}</b><small>${x.ts}–${x.os}</small></div>`).join('')}</div>`) : '';
    const fixtures = fx.length ? tile('ball',T('Terminarz'),T('następne {n}',{n:fx.length}),fx.map(x=>`<div class="fb-fix"><small>${escapeHTML(this.f1DayShort(x.t))}</small>${this.fbCrest({name:x.opp,abbr:x.abbr || abbrOf(x.opp)},26)}<span>${escapeHTML(x.opp)}</span><span class="fb-where" title="${escapeHTML(T(x.home ? 'u siebie' : 'na wyjeździe'))}" aria-label="${escapeHTML(T(x.home ? 'u siebie' : 'na wyjeździe'))}">${icon(x.home ? 'home' : 'plane')}</span></div>`).join('')) : '';
    const cards = [last,next,tableTile,form,fixtures].filter(Boolean).join('');
    const hint = !table.length && !fx.length ? `<p class="note-line">${escapeHTML(T('Tabela i terminarz pojawią się, gdy w Home Assistant jest integracja, która je podaje (np. Soccer Live), albo po wskazaniu encji w „football”.'))}</p>` : '';
    this.setHTML('#football-body',`${top}${cards ? `<div class="f1-grid fb-grid">${cards}</div>` : ''}${hint}`);
  }
  // Soccer Live (HACS): czujnik meczów tej samej drużyny, z listami `upcoming_matches` i `previous_matches`
  soccerLiveFor(team) {
    const names = [team?.attrs.team_name,team?.attrs.team_long_name,team?.attrs.team_abbr].filter(Boolean).map(v=>fold(v));
    return this.getModel().rows.find(r=>r.domain === 'sensor' && (Array.isArray(r.attrs.upcoming_matches) || Array.isArray(r.attrs.previous_matches)) && names.includes(fold(r.attrs.team_name || '')));
  }
  // ostatnie wyniki z Soccer Live (gotowa lista), zamiast historii HA
  fbPrevious(team) {
    const sl = this.soccerLiveFor(team), me = fold(sl?.attrs.team_name || '');
    if (!sl || !Array.isArray(sl.attrs.previous_matches)) return null;
    const num = v => v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v);
    return sl.attrs.previous_matches.filter(isObj).map(x=>{
      const home = fold(x.home_team || '') === me, t = fbTime(x.date_iso || x.date);
      const side = w => ({name:String(x[`${w}_team`] || ''),abbr:String(x[`${w}_abbrev`] || fbAbbr(x[`${w}_team`])).toUpperCase().slice(0,4),logo:safePic(x[`${w}_logo`])});
      return {t,home:home ? 'home' : 'away',team:side(home ? 'home' : 'away'),opp:side(home ? 'away' : 'home'),ts:num(home ? x.home_score : x.away_score),os:num(home ? x.away_score : x.home_score)};
    }).filter(x=>Number.isFinite(x.t) && x.ts != null && x.os != null).sort((a,b)=>b.t - a.t).slice(0,10);
  }
  // czujnik tabeli: z `football.standings`, a bez tego wykryty; przy kilku ligach ten z ligą ulubionej drużyny
  footballTableRow() {
    const cfg = this.footballCfg();
    if (this.row(cfg.standings)) return this.row(cfg.standings);
    const all = this.getModel().rows.filter(r=>r.domain === 'sensor' && this.fbStandingsOf(r).length), team = this.footballTeam();
    // liga drużyny (np. esp.1 / Spanish LALIGA) musi pasować do tabeli; tabela innej ligi się nie pokazuje
    const league = fold(team?.attrs.league_name || ''), path = String(team?.attrs.league_path || '').toLowerCase().replace(/[^a-z0-9]+/g,'_');
    const fits = r => (league && fold(r.attrs.league_name || '') === league) || (path && r.id.includes(`_${path}_`));
    const known = r => Boolean(r.attrs.league_name || r.attrs.league_abbreviation) || /_[a-z]{3}_d+_/.test(r.id);
    return all.find(fits) || (league || path ? all.find(r=>!known(r)) : all[0]);
  }
  f1DayShort(t) { return new Date(t).toLocaleDateString(loc(),{day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}); }
  // Ustawienia → Sport: co śledzić, ulubiona drużyna, bez spoilerów, herby
  sportTile() {
    const f1 = this.tabAvailable('f1'), fb = this.tabAvailable('football'), hid = this.hiddenTabs(), on = k => !hid.includes(k);
    const now = on('f1') && on('football') ? 'both' : on('f1') ? 'f1' : on('football') ? 'football' : 'none';
    const pre = (act,mode,label,cur,glyph = '') => `<button class="preset" data-act="${act}" data-mode="${escapeHTML(mode)}" aria-pressed="${cur === mode}">${glyph ? icon(glyph) : ''}${escapeHTML(T(label))}</button>`;
    const P = this.footballPrefs(), teams = this.footballTeams(), team = this.footballTeam();
    // liga z drużyn śledzonych w HA (Team Tracker), a w niej ulubiona drużyna
    const leagues = [...new Map(teams.map(r=>{ const m = this.fbMatch(r); return [m.league || m.leagueName,m.leagueName || m.league]; })).entries()].filter(([k])=>k);
    const curLeague = team ? this.fbMatch(team).league || this.fbMatch(team).leagueName : '';
    const leagueBtns = leagues.map(([k,name])=>`<button class="preset" data-act="fb-league" data-val="${escapeHTML(k)}" aria-pressed="${curLeague === k}">${escapeHTML(name)}</button>`).join('');
    const teamBtns = teams.filter(r=>{ const m = this.fbMatch(r); return !curLeague || (m.league || m.leagueName) === curLeague; }).map(r=>{ const m = this.fbMatch(r); return `<button class="preset" data-act="fb-team" data-val="${escapeHTML(r.id)}" aria-pressed="${team?.id === r.id}">${escapeHTML(m.team.name || r.name)}</button>`; }).join('');
    return `<article class="tile wide-tile"><span class="label">${icon('ball')}${T('Sport')}</span><div class="card-body">
      <p class="note-line">${T('Co śledzić')}</p><div class="modes">${pre('sport','f1','Formuła 1',now,'flag')}${pre('sport','football','Piłka nożna',now,'ball')}${pre('sport','both','F1 i piłka nożna',now)}${pre('sport','none','Ukryj sport',now,'power')}</div>
      ${!f1 || !fb ? `<p class="note-line">${escapeHTML([!f1 && T('F1 wymaga integracji F1 Sensor.'),!fb && T('Piłka nożna wymaga integracji Team Tracker (HACS, za darmo) z drużyną piłkarską.')].filter(Boolean).join(' '))}</p>` : ''}
      ${leagues.length > 1 ? `<p class="note-line">${T('Liga')}</p><div class="modes">${leagueBtns}</div>` : ''}
      ${teams.length > 1 ? `<p class="note-line">${T('Ulubiona drużyna')}</p><div class="modes">${teamBtns}</div>` : ''}
      ${this.ttTeamsHTML()}
      ${fb ? `<p class="note-line">${T('Wyniki piłkarskie')}</p><div class="modes">${pre('fb-spoil','show','Pokazuj wyniki',P.spoil === true ? 'hide' : 'show')}${pre('fb-spoil','hide','Bez spoilerów',P.spoil === true ? 'hide' : 'show')}</div>
      <p class="note-line">${T('Herby drużyn')}</p><div class="modes">${pre('fb-crest','aura','Tarcze Aury',P.crest === 'logo' ? 'logo' : 'aura')}${pre('fb-crest','logo','Logo z integracji',P.crest === 'logo' ? 'logo' : 'aura')}</div>` : ''}
      <p class="note-line">${T('Wybór zapamiętuje to urządzenie.')}</p></div></article>`;
  }
  /* ---------- Ustawienia → Sport: dodawanie drużyn kreatorem Team Tracker z HA (tylko administrator) ---------- */
  // Aura prowadzi ten sam kreator, który HA pokazuje w Urządzenia i usługi; kroki i opcje przychodzą z HA,
  // więc zmiany w kreatorze nie psują okna. Wyniki dalej dają czujniki Team Tracker (automatyzacje działają jak dotąd).
  ttAdmin() { return this._hass?.user?.is_admin === true && typeof this._hass?.callApi === 'function'; }
  async ttLoad(force = false) {
    if (!this.ttAdmin() || typeof this._hass.callWS !== 'function' || this.ttLoading || (!force && this.ttEntries && Date.now() - this.ttAt < 60e3)) return;
    this.ttLoading = true;
    try {
      const list = await this._hass.callWS({type:'config_entries/get',domain:'teamtracker'});
      this.ttEntries = (Array.isArray(list) ? list : []).filter(e=>e?.domain === 'teamtracker').map(e=>({id:e.entry_id,title:String(e.title || e.entry_id)}));
    } catch { this.ttEntries = []; }
    this.ttAt = Date.now(); this.ttLoading = false; this.queue();
  }
  async ttStart() {
    if (!this.ttAdmin()) return;
    this.ttFlow = {busy:true}; this.openEditor({type:'teamtracker'});
    try { this.ttShow(await this._hass.callApi('POST','config/config_entries/flow',{handler:'teamtracker',show_advanced_options:false})); }
    catch (e) { this.ttFlow = {type:'abort',reason:/invalid handler|not found|404/i.test(String(e?.message || e?.body?.message || e)) ? 'not_installed' : 'error'}; this.ttRender(); }
  }
  async ttSubmit(data) {
    const fl = this.ttFlow;
    if (!fl?.flow_id || fl.busy) return;
    fl.busy = true; this.ttRender();
    try { this.ttShow(await this._hass.callApi('POST',`config/config_entries/flow/${fl.flow_id}`,data)); }
    catch { this.ttFlow = {type:'abort',reason:'error'}; this.ttRender(); }
  }
  ttShow(res) {
    if (res?.type === 'create_entry') {
      this.ttFlow = null; this.$('.aura-dialog')?.close?.();
      this.toast(T('Dodano: {n}',{n:String(res.title || '')}));
      void this.ttLoad(true);
      return;
    }
    this.ttFlow = res?.type === 'form' ? {...res,busy:false} : {type:'abort',reason:res?.reason || 'error'};
    this.ttRender();
  }
  ttRender() { if (this.editing?.type === 'teamtracker') { delete this.signatures['.aura-dialog']; this.renderEditor(); } }
  ttAbort() {
    const fl = this.ttFlow; this.ttFlow = null;
    if (fl?.flow_id && fl.type === 'form') this._hass?.callApi?.('DELETE',`config/config_entries/flow/${fl.flow_id}`)?.catch?.(()=>{});
  }
  // pola kroku: lista wyboru (jedno pole z opcjami) wysyła się od razu, pola tekstowe przyciskiem „Dalej”
  ttFields(fl) {
    return (Array.isArray(fl?.data_schema) ? fl.data_schema : []).filter(isObj).map(f=>{
      const raw = Array.isArray(f.options) ? f.options : f.selector?.select?.options || (isObj(f.options) ? Object.entries(f.options) : null);
      const options = raw ? raw.map(o=>Array.isArray(o) ? [String(o[0]),String(o[1] ?? o[0])] : isObj(o) ? [String(o.value),String(o.label ?? o.value)] : [String(o),String(o)]) : null;
      return {name:String(f.name),required:f.required === true,options,value:f.default ?? f.description?.suggested_value ?? ''};
    }).filter(f=>f.name);
  }
  ttDialog() {
    const fl = this.ttFlow, close = `<div class="ed-actions"><button class="mini" data-act="ed-close">${T('Zamknij')}</button></div>`;
    if (!fl || fl.busy) return `<h2>${T('Dodaj drużynę')}</h2><p class="note-line">${T('Chwilę…')}</p>${close}`;
    if (fl.type === 'abort') {
      const why = {not_installed:'Najpierw zainstaluj Team Tracker w Marketplace (dawniej HACS) i uruchom ponownie Home Assistant.',already_configured:'Ta drużyna jest już dodana.'}[fl.reason];
      return `<h2>${T('Dodaj drużynę')}</h2><p class="note-line">${escapeHTML(why ? T(why) : T('Nie udało się: {r}',{r:String(fl.reason)}))}</p>${close}`;
    }
    const steps = {user:'Sport',league:'Liga',search:'Znajdź drużynę',select_team:'Wybierz drużynę',manual_team:'Drużyna',custom_api:'Własna liga',manual_athlete:'Zawodnik'};
    const labels = {search_team:'Nazwa drużyny, np. Legia',team_id:'Skrót drużyny (np. LEG)',name:'Nazwa (opcjonalnie)'};
    const errs = {no_teams_found:'Nie znaleziono drużyny. Spróbuj innej nazwy.',cannot_fetch_teams:'Nie udało się pobrać listy drużyn.'};
    const fields = this.ttFields(fl), choice = fields.filter(f=>f.options);
    const err = Object.values(isObj(fl.errors) ? fl.errors : {}).map(k=>T(errs[k] || String(k))).join(' ');
    const where = fl.description_placeholders?.league_name || fl.description_placeholders?.sport_name || (fl.step_id === 'user' ? T('Piłka nożna to „Soccer”. „Football” to futbol amerykański.') : '');
    let body;
    if (choice.length === 1 && fields.length === 1) {
      const f = choice[0];
      body = `<div class="pick-list">${f.options.map(([v,l])=>`<button class="pick-opt" data-act="tt-pick" data-name="${escapeHTML(f.name)}" data-val="${escapeHTML(v)}"><span>${escapeHTML(l)}</span></button>`).join('')}</div>`;
    } else {
      body = `<form class="tt-form">${fields.map(f=>f.options ? `<p class="note-line">${escapeHTML(T(labels[f.name] || f.name))}</p><input type="hidden" name="${escapeHTML(f.name)}" value="${escapeHTML(String(f.value ?? f.options[0]?.[0] ?? ''))}"><div class="modes">${f.options.map(([v,l])=>`<button class="preset" type="button" data-act="tt-opt" data-name="${escapeHTML(f.name)}" data-val="${escapeHTML(v)}" aria-pressed="${String(f.value ?? f.options[0]?.[0]) === v}">${escapeHTML(l)}</button>`).join('')}</div>`
        : `<label class="ed-label">${escapeHTML(T(labels[f.name] || f.name))}<input class="ed-input" name="${escapeHTML(f.name)}" value="${escapeHTML(String(f.value ?? ''))}" autocomplete="off"></label>`).join('')}</form>
        <div class="ed-actions"><button class="mini" data-act="tt-next">${icon('arrow')}${T('Dalej')}</button></div>`;
    }
    return `<h2>${escapeHTML(T(steps[fl.step_id] || 'Dodaj drużynę'))}</h2>${where ? `<p class="ed-sub">${escapeHTML(where)}</p>` : ''}${err ? `<p class="note-line tt-err">${escapeHTML(err)}</p>` : ''}${body}${close}`;
  }
  ttTeamsHTML() {
    if (!this.ttAdmin()) return `<p class="note-line">${T('Drużyny dodaje administrator Home Assistant (Team Tracker).')}</p>`;
    void this.ttLoad();
    const list = this.ttEntries || [];
    const rows = list.map(e=>`<div class="f1-row"><div><b>${escapeHTML(e.title)}</b></div><button class="round${this.lockArm === `tt-del:${e.id}` ? ' arm' : ''}" data-act="tt-del" data-val="${escapeHTML(e.id)}" aria-label="${escapeHTML(this.lockArm === `tt-del:${e.id}` ? T('Stuknij ponownie, aby usunąć') : T('Usuń: {n}',{n:e.title}))}" title="${escapeHTML(this.lockArm === `tt-del:${e.id}` ? T('Stuknij ponownie, aby usunąć') : T('Usuń'))}">×</button></div>`).join('');
    return `<p class="note-line">${T('Śledzone drużyny')}</p>${rows ? `<div class="card-list">${rows}</div>` : ''}<div class="modes"><button class="preset" data-act="tt-add" aria-haspopup="dialog">${icon('ball')}${T('Dodaj drużynę')}</button></div>`;
  }
  async ttDelete(id) {
    const key = `tt-del:${id}`;
    if (this.lockArm !== key) { this.lockArm = key; clearTimeout(this.lockArmTimer); this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000); this.queue(); return; }
    this.lockArm = null; clearTimeout(this.lockArmTimer);
    try { await this._hass.callApi('DELETE',`config/config_entries/entry/${id}`); this.toast(T('Usunięto')); } catch { this.toast(T('Nie udało się: {r}',{r:'delete'})); }
    void this.ttLoad(true);
  }
  setSport(mode) {
    const prefs = this.tabPrefs();
    prefs.f1 = !['f1','both'].includes(mode);
    prefs.football = !['football','both'].includes(mode);
    try { localStorage.setItem('aura-domu:tabs',JSON.stringify(prefs)); } catch {}
    this.queue();
  }

  renderF1() {
    const E = this.f1E(), nr = this.row(E.next), A = nr?.attrs || {}, S = this.f1Sessions(A), lv = this.f1Live(), spoil = this.row(E.nospoil)?.state === 'on';
    const num = x => { const v = parseFloat(x); return Number.isNaN(v) ? null : v; };
    const tile = (g,title,sub,body,cls = '') => `<article class="tile${cls ? ` ${cls}` : ''}"><span class="label">${icon(g)}${escapeHTML(T(title))}${sub ? `<small style="font-weight:400;color:var(--muted);margin-left:4px">${escapeHTML(T(sub))}</small>` : ''}</span><div class="card-body">${body}</div></article>`;
    const muted = x => `<p class="note-line">${escapeHTML(T(x))}</p>`;
    // pigułki u góry
    const season = this.row(E.season), wk = this.row(E.week), ds = this.row(E.drivers), L = ds?.attrs.driver_standings || [];
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const pills = [];
    if (A.round) pills.push(chip('flag',`${T('Runda')} ${A.round}${Array.isArray(season?.attrs.races) ? ` ${T('z')} ${season.attrs.races.length}` : ''}`));
    if (lv.live) pills.push(chip('bolt',`${T('Na żywo')} · ${this.f1SessionName(this.row(E.session)?.state)}`));
    else if (wk?.state === 'on') pills.push(chip('spark',T('Tydzień wyścigowy')));
    else if (S[0]) { const d = Math.floor((S[0].t - Date.now()) / 864e5); pills.push(chip('clock',d <= 0 ? T('Pierwszy trening już blisko') : T('Pierwszy trening za {x}',{x:plN(d,'dzień','dni','dni')}))); }
    if (!spoil && L.length > 1) pills.push(chip('trophy',T('Lider {n} +{p} pkt',{n:L[0].Driver?.familyName || L[0].Driver?.code || '',p:Math.round((num(L[0].points) || 0) - (num(L[1].points) || 0))})));
    this.setHTML('#f1-pills',pills.join(''));
    if (!nr) { this.setHTML('#f1-body',`<p class="empty">${T('Nie widzę integracji F1 Sensor w Home Assistant.')}</p>`); return; }

    // góra: odliczanie albo stan na żywo
    let top;
    if (lv.live) {
      const tk = this.f1Track() || ['ok',T('Brak danych'),T('czekam na stan toru')], col = {ok:'#3fcf7a',warn:'#ffae42',bad:'#ff5a4a'}[tk[0]];
      const lap = this.row(E.laps), tot = lap?.attrs.total_laps, rem = this.row(E.remain);
      const remTxt = available(rem) ? (/^\d+(\.\d+)?$/.test(rem.state) ? (s=>`${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}:` : ''}${String(Math.floor(s % 3600 / 60)).padStart(Math.floor(s / 3600) ? 2 : 1,'0')}:${String(s % 60).padStart(2,'0')}`)(Math.round(+rem.state)) : rem.state) : null;
      const tw = this.row(E.tw), twA = available(tw) ? tw.attrs : null, air = twA ? num(twA.air_temperature ?? twA.air_temp) : null, trk = twA ? num(twA.track_temperature ?? twA.track_temp) : null;
      const asList = x => Array.isArray(x) ? x : x && typeof x === 'object' ? Object.entries(x).map(([k,v])=>v && typeof v === 'object' ? {_k:k,...v} : null).filter(Boolean) : [];
      const D = new Map(asList(this.row(E.list)?.attrs.drivers).map(d=>[String(d.racing_number ?? d._k ?? '').trim(),d]));
      const rows = asList(this.row(E.positions)?.attrs.drivers).map(p=>{ const rn = String(p.racing_number ?? (String(p._k || '').match(/\d+/) || [''])[0]).trim(), d = D.get(rn) || {}; const pos = parseInt(p.current_position ?? p.position ?? d.position,10); const c = String(d.team_color || p.team_color || '').replace(/^#?/,'#');
        return {pos:Number.isNaN(pos) ? null : pos,tla:p.tla || d.tla || rn,name:d.last_name || d.full_name || '',team:d.team || d.team_name || '',col:/^#[0-9a-f]{6}$/i.test(c) ? c : '',gap:pos === 1 ? T('lider') : String(p.gap_to_leader ?? p.interval ?? '').replace('.',decSep())}; }).filter(r=>r.pos != null).sort((a,b)=>a.pos - b.pos);
      const rc = this.row(E.rc), msgs = available(rc) ? (Array.isArray(rc.attrs.history) && rc.attrs.history.length ? rc.attrs.history.slice(-4).reverse() : [{message:rc.attrs.message || rc.state,utc:rc.attrs.utc}]) : [];
      const led = this.row(E.led), tvRoom = this.getModel().roomsCfg.find(r=>listOf(r.media).length);
      top = `<div class="f1-grid">
        ${tile('flag','Stan na torze',A.race_name || '',`<div class="flag-ring" style="--fc:${col}"><svg viewBox="0 0 300 300"><circle class="r0" cx="150" cy="150" r="140"/><circle class="r1" cx="150" cy="150" r="118"/><circle class="r0" cx="150" cy="150" r="98"/></svg><div><small>${T('Stan toru')}</small><b>${escapeHTML(tk[1])}</b><small>${escapeHTML(tk[2])}</small></div></div>
          <div class="device-rows">${available(lap) ? `<div><span>${T('Okrążenie')}</span><b>${escapeHTML(lap.state)}${tot ? ` / ${escapeHTML(tot)}` : ''}</b></div>` : ''}${remTxt ? `<div><span>${T('Do końca')}</span><b>${escapeHTML(remTxt)}</b></div>` : ''}${air != null ? `<div><span>${T('Na torze')}</span><b>${format(air,'°C')}${trk != null ? ` · ${T('tor')} ${format(trk,'°')}` : ''}</b></div>` : ''}</div>`,'active')}
        ${tile('trophy','Pozycje','',rows.length ? `<div class="std">${rows.slice(0,10).map(r=>`<div class="std-row"><span class="p">${r.pos}</span><span class="cd" style="--tc:${r.col || 'var(--hot)'}">${escapeHTML(r.tla)}</span><span class="n">${escapeHTML(r.name)}${r.team ? `<small>${escapeHTML(r.team)}</small>` : ''}</span><span class="pt">${escapeHTML(r.gap)}</span></div>`).join('')}</div>` : muted('Pozycje pojawią się, gdy sesja ruszy.'))}
        ${tile('bell','Dyrekcja wyścigu','',msgs.filter(m=>m?.message).length ? `<div class="rc">${msgs.filter(m=>m?.message).map(m=>`<div><time>${m.utc ? this.time(Date.parse(m.utc)) : ''}</time><span>${escapeHTML(m.message)}</span></div>`).join('')}</div>` : muted('Brak komunikatów.'))}
        ${led || tvRoom ? tile('home','Dom w trakcie wyścigu','tylko podgląd',`${led ? `<div class="f1-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.light}"/></svg><div><b>${escapeHTML(led.attrs.friendly_name || T('Automatyzacja F1'))}</b><small>${T(led.state === 'on' ? 'automatyzacja włączona' : 'automatyzacja wyłączona')}</small></div></div>` : ''}${tvRoom ? `<button class="f1-row" data-room="${escapeHTML(tvRoom.id)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.film}"/></svg><div><b>${escapeHTML(tvRoom.name)}</b><small>${T('otwórz pokój z telewizorem')}</small></div></button>` : ''}`) : ''}</div>`;
    } else {
      const rs = Date.parse(A.race_start), left = rs - Date.now(), nx = S.find(s=>s.next);
      const badge = lv.pre ? `${T('Sesja zaraz się zacznie')}${nx ? ` · ${nx.n}` : ''}` : wk?.state === 'on' && nx ? `${T('Tydzień wyścigowy')} · ${T(nx.st === 'now' ? 'trwa' : 'najbliżej')} ${nx.n}` : '';
      const cd = left > 0 ? `<div class="f1-cd" aria-label="${T('Do wyścigu')}"><div><b>${Math.floor(left / 864e5)}</b><small>${T(Math.floor(left / 864e5) === 1 ? 'dzień' : 'dni')}</small></div><div><b>${Math.floor(left % 864e5 / 36e5)}</b><small>${LANG === 'en' && Math.floor(left % 864e5 / 36e5) === 1 ? 'hr' : T('godz.')}</small></div><div><b>${Math.floor(left % 36e5 / 6e4)}</b><small>min</small></div></div>` : '';
      const sub = [Number.isNaN(rs) ? '' : T('Wyścig {d} o {h}',{d:this.f1Day(rs,true),h:this.time(rs)}),num(A.scheduled_laps) ? T('{n} okrążeń',{n:A.scheduled_laps}) : '',A.sprint_start ? T('weekend ze sprintem') : ''].filter(Boolean).join(' · ');
      top = `<div class="f1-hero sizeable-hero"><div class="f1-copy">${badge ? `<span class="f1-badge"><i></i>${escapeHTML(badge)}</span>` : ''}<span class="f1-eye">${A.country_flag_url ? `<img src="${escapeHTML(A.country_flag_url)}" alt="" onerror="this.remove()">` : ''}${T('Runda')} ${escapeHTML(A.round || '—')} · ${escapeHTML(A.circuit_name || '')}</span>
        <span class="f1-name">${escapeHTML(A.race_name || T('Następny wyścig'))}</span><span class="f1-sub">${escapeHTML(sub)}</span>${cd}</div>${f1Scene()}</div>`;
    }
    // plan weekendu
    const plan = tile('clock','Plan weekendu','Twój czas',S.length ? S.map(s=>{ const rel = s.st === 'now' ? T('trwa') : s.st === 'done' ? T('zakończona') : s.next ? this.f1Until(s.t - Date.now()) : '';
      return `<div class="f1-row ${s.st}${s.next ? ' next' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[s.g]}"/></svg><div><b>${escapeHTML(s.n)}</b><small>${escapeHTML(this.f1Day(s.t))}</small></div><div class="t">${escapeHTML(this.time(s.t))}${rel ? `<small>${escapeHTML(rel)}</small>` : ''}</div></div>`; }).join('') : muted('Brak planu sesji.'));
    // ostatni wyścig
    const last = this.row(E.last), LA = last?.attrs || {}, R = Array.isArray(LA.results) ? LA.results : [];
    const where = `${(LA.circuit_country && country(LA.circuit_country)) || LA.race_name || ''}${LA.round ? ` · ${T('runda')} ${LA.round}` : ''}`;
    const podium = !available(last) ? muted('Brak wyników.') : spoil ? muted('Wyniki ukryte, bo tryb bez spoilerów jest włączony.')
      : `<div class="podium">${[[R[1],'p2'],[R[0],'p1'],[R[2],'p3']].map(([r,c])=>r ? `<div class="${c}"><b>${escapeHTML(r.driver?.code || '')}</b><small>${escapeHTML(r.constructor?.name || '')}</small><em>${escapeHTML(String(r.time || r.status || '').replace('.',decSep()))}</em><span class="step">${escapeHTML(r.position)}</span></div>` : '<div></div>').join('')}</div>`;
    // klasyfikacje
    const standings = kind => {
      const s = this.row(kind === 'd' ? E.drivers : E.teams), title = kind === 'd' ? 'Kierowcy' : 'Zespoły';
      if (!available(s)) return tile('trophy',title,'',muted('Brak klasyfikacji.'));
      const list = (kind === 'd' ? s.attrs.driver_standings : s.attrs.constructor_standings) || [];
      const sub = s.attrs.round ? T('po {x}',{x:plN(+s.attrs.round,'rundzie','rundach','rundach')}) : '';
      if (spoil) return tile('trophy',title,sub,muted('Klasyfikacja ukryta, bo tryb bez spoilerów jest włączony.'));
      const max = num(list[0]?.points) || 1;
      return tile('trophy',title,sub,`<div class="std">${list.slice(0,5).map(r=>{ const pts = num(r.points) || 0, team = kind === 'd' ? r.Constructors?.[0] : r.Constructor;
        const code = kind === 'd' ? r.Driver?.code : F1_TEAM[team?.constructorId] || (team?.name || '').slice(0,3).toUpperCase();
        return `<div class="std-row"><span class="p">${escapeHTML(r.position)}</span><span class="cd" style="--tc:${F1_TEAM_COL[team?.constructorId] || 'var(--hot)'}">${escapeHTML(code || '')}</span><span class="n">${escapeHTML(kind === 'd' ? r.Driver?.familyName || '' : team?.name || '')}${kind === 'd' && team?.name ? `<small>${escapeHTML(team.name)}</small>` : ''}<span class="bar"><i style="width:${Math.max(2,pts / max * 100).toFixed(1)}%"></i></span></span><span class="pt">${escapeHTML(r.points)}</span></div>`; }).join('')}</div>`);
    };
    // o torze
    const facts = [];
    if (A.defending_winner?.driver_name) facts.push(`<div><small>${T('Broni zwycięstwa')}</small><b>${escapeHTML(A.defending_winner.driver_name)}</b> · ${escapeHTML(A.defending_winner.constructor_name || '')}${A.defending_winner.grid ? `, ${T('start z')} P${escapeHTML(A.defending_winner.grid)}` : ''}</div>`);
    if (Array.isArray(A.last_5_winners) && A.last_5_winners.length) facts.push(`<div><small>${T('Ostatni zwycięzcy')}</small><span class="wins">${A.last_5_winners.map(w=>`<span>${escapeHTML(w.season)} ${escapeHTML(w.driver_code || '')}</span>`).join('')}</span></div>`);
    if (num(A.pole_to_win_conversion_last_5) != null) facts.push(`<div><small>${T('Pole position → zwycięstwo')}</small><b>${format(A.pole_to_win_conversion_last_5)}%</b> ${T('w ostatnich wyścigach tutaj')}</div>`);
    if (num(A.dnf_rate_last_5) != null) facts.push(`<div><small>${T('Nie dojeżdża do mety')}</small><b>${format(A.dnf_rate_last_5)}%</b> ${T('kierowców w ostatnich latach')}</div>`);
    const held = num(A.races_held_here);
    const about = tile('flag','O torze',[A.circuit_locality,held ? plN(held,'wyścig','wyścigi','wyścigów') : ''].filter(Boolean).join(' · '),`<div class="track-about">${A.circuit_outline_url ? this.trackArt(A.circuit_outline_url,A.circuit_name,lv.live) : ''}<div class="facts">${facts.join('') || muted('Brak danych o torze.')}</div></div>`,'wide');
    // pogoda na wyścig
    const fw = this.row(E.weather), FW = fw?.attrs || {}, rt = num(FW.race_temperature);
    const wmo = k => { k = +k; return k === 0 ? 'bezchmurnie' : k <= 2 ? 'małe zachmurzenie' : k === 3 ? 'pochmurno' : k === 45 || k === 48 ? 'mgła' : k >= 51 && k <= 57 ? 'mżawka' : k >= 61 && k <= 67 ? 'deszcz' : k >= 71 && k <= 77 ? 'śnieg' : k >= 80 && k <= 82 ? 'przelotny deszcz' : k >= 95 ? 'burza' : ''; };
    const fwGlyph = +FW.race_weather_code >= 51 ? 'rain' : +FW.race_weather_code >= 2 ? 'weather' : 'sun';
    const wx = tile(fwGlyph,'Pogoda na wyścig',FW.circuit_locality || '',rt == null ? muted('Prognoza pojawi się bliżej wyścigu.') : `<span class="big-value">${format(rt,'°C')}</span><small>${escapeHTML([T(wmo(FW.race_weather_code)),FW.race_precipitation_probability != null ? `${T('deszcz')} ${format(FW.race_precipitation_probability)}%` : '',num(FW.race_wind_speed) != null ? `${T('wiatr')} ${format(FW.race_wind_speed)} m/s` : ''].filter(Boolean).join(' · '))}</small>`);
    const rest = `<div class="f1-grid">${lv.live ? plan : ''}${tile('trophy','Ostatni wyścig',where,podium)}${standings('d')}${standings('t')}${wx}${about}</div>`;
    this.setHTML('#f1-body',`${top}<div class="block">${lv.live ? '' : `<div class="f1-grid">${plan}${tile('flag','Szybko',`${A.circuit_country ? country(A.circuit_country) : ''}`,`<div class="device-rows"><div><span>${T('Kwalifikacje')}</span><b>${A.qualifying_start ? `${escapeHTML(this.f1Day(Date.parse(A.qualifying_start)))} ${escapeHTML(this.time(Date.parse(A.qualifying_start)))}` : '—'}</b></div><div><span>${T('Wyścig')}</span><b>${A.race_start ? `${escapeHTML(this.f1Day(Date.parse(A.race_start)))} ${escapeHTML(this.time(Date.parse(A.race_start)))}` : '—'}</b></div><div><span>${T('Okrążenia')}</span><b>${escapeHTML(A.scheduled_laps || '—')}</b></div><div><span>${T('Tryb bez spoilerów')}</span><b>${T(spoil ? 'włączony' : 'wyłączony')}</b></div></div>`)}</div>`}</div><div class="block">${rest}</div>`);
  }

  /* ---------- zakładka Kosze (Waste Collection Schedule, jak w Home Pulse) ---------- */
  binSource() { return this.memo('binSource',()=>this.findBinSource()); }
  findBinSource() {
    const B = this.config?.bins || {}, S = this._hass?.states || {}, R = this._hass?.entities || {};
    const wcs = id => R[id]?.platform === 'waste_collection_schedule' || /waste_collection_schedule/.test(id);
    const calendar = this.uiPrefs().bins_calendar || B.calendar || Object.keys(S).find(id=>id.startsWith('calendar.') && wcs(id)) || '';
    const sensor = B.sensor || (S['sensor.waste_collection_schedule_bin'] ? 'sensor.waste_collection_schedule_bin' : '');
    const manual = Array.isArray(B.schedule) ? B.schedule.filter(x=>x && typeof x === 'object') : [];
    return (calendar && S[calendar]) || (sensor && S[sensor]) || manual.length ? {calendar:S[calendar] ? calendar : '',sensor:S[sensor] ? sensor : '',manual} : null;
  }
  binKind(text) {
    const txt = String(text || '').trim(), src = this.binSource();
    const types = this.config?.bins?.types || BIN_PRESETS.find(([re])=>re.test(src?.calendar || ''))?.[1] || {};
    const k = BIN_KIND.find(([re])=>re.test(txt));
    if (k) return {key:k[1],adj:T(k[1]),name:T('{c} kosz',{c:cap(T(k[1]))}),col:k[2],type:T(types[k[1]] || '')};
    const w = BIN_BY_NAME.find(([re])=>re.test(txt));
    return {key:txt.toLowerCase(),adj:txt,name:txt,col:w ? w[2] : '#8a8a8a',type:w ? T(w[1]) : ''};
  }
  binManual(item,i) {
    const text = String(item.color || item.colour || item.name || '');
    const kind = this.binKind(text), known = BIN_KIND.some(([re])=>re.test(text));
    const hex = /^#[0-9a-f]{3,8}$/i.test(String(item.color || '')) ? item.color : null;
    const named = item.name ? String(item.name) : null;
    return {key:`manual-${i}`,adj:known ? kind.adj : named || kind.adj,name:named || kind.name,col:hex || kind.col,type:item.type != null ? String(item.type) : kind.type};
  }
  // data RRRR-MM-DD w strefie HA; jeden formatter zamiast nowego przy każdym wywołaniu
  dayKey(d) {
    const tz = this._hass?.config?.time_zone;
    if (!this.dayFmt || this.dayFmtTz !== tz) { try { this.dayFmt = new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}); } catch { this.dayFmt = new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit'}); } this.dayFmtTz = tz; }
    return this.dayFmt.format(new Date(d));
  }
  dayDiff(k) { const n = s => { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y,m - 1,d) / 864e5; }; return n(k) - n(this.dayKey(Date.now())); }
  async loadBinCalendar() {
    const src = this.binSource();
    if (!src?.calendar || !this._hass?.callApi || this.binBusy || (this.binCal && this.binCalFor === src.calendar && Date.now() - this.binCalAt < 30 * 60e3)) return;
    this.binBusy = true;
    try {
      const a = new Date(); a.setHours(0,0,0,0);
      const b = new Date(a.getTime() + 70 * 864e5);
      this.binCal = await this._hass.callApi('GET',`calendars/${src.calendar}?start=${encodeURIComponent(a.toISOString())}&end=${encodeURIComponent(b.toISOString())}`);
      this.binCalFor = src.calendar;
    } catch { this.binCal = this.binCal || []; }
    this.binCalAt = Date.now();
    this.binBusy = false;
    this.queue();
  }
  binCollections() {
    const src = this.binSource();
    if (!src) return [];
    void this.loadBinCalendar();
    const by = {};
    const add = (k,txt) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return; String(txt).split(',').map(x=>x.trim()).filter(Boolean).forEach(t=>{ const b = this.binKind(t); (by[k] ||= {})[b.key] = b; }); };
    const s = this.row(src.sensor);
    if (s) Object.entries(s.attrs).forEach(([k,v])=>add(k,v));
    if (Array.isArray(this.binCal) && this.binCalFor === src.calendar) this.binCal.forEach(ev=>{ const st = ev.start?.date || ev.start?.dateTime; if (st) add(String(st).slice(0,10),ev.summary || ''); });
    // własny harmonogram (bins.schedule): kolor, rodzaj, pierwszy odbiór i co ile dni, albo lista dat
    src.manual.forEach((item,i)=>{
      const b = this.binManual(item,i), days = [];
      const ymd = v => { const m = String(v ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? Date.UTC(+m[1],+m[2] - 1,+m[3]) : null; };
      const key = t => new Date(t).toISOString().slice(0,10);
      const step = Math.round(Number(item.every) || Number(item.weeks) * 7 || 0);
      const first = ymd(item.start), today = ymd(this.dayKey(Date.now()));
      if (first != null && step > 0) {
        const skip = Math.max(0,Math.ceil((today - first) / 864e5 / step));
        for (let n = skip; days.length < 12; n++) { const t = first + n * step * 864e5; if (t - today > 70 * 864e5) break; days.push(key(t)); }
      }
      (Array.isArray(item.dates) ? item.dates : []).map(ymd).filter(t=>t != null).forEach(t=>days.push(key(t)));
      days.forEach(k=>{ (by[k] ||= {})[b.key] = b; });
    });
    return Object.keys(by).filter(k=>this.dayDiff(k) >= 0).sort().map(k=>({k,n:this.dayDiff(k),bins:Object.values(by[k])}));
  }
  binRel(n) { return n === 0 ? T('dziś') : n === 1 ? T('jutro') : T('za {n} dni',{n}); }
  binDate(k,opts) { const [y,m,d] = k.split('-').map(Number); return new Date(Date.UTC(y,m - 1,d,12)).toLocaleDateString(loc(),{...opts,timeZone:'UTC'}); }
  binWhat(bins) { return bins.length > 1 ? cap(andList(bins.map(b=>b.adj))) : bins[0].name; }
  binDots(bins) { return `<span class="bin-dots">${bins.map(b=>`<span class="bin-dot" style="--bin:${b.col}">${icon('bin')}</span>`).join('')}</span>`; }

  binHomeCard(next) {
    const artwork = drawing('bins');
    if (!next) {
      const loading = this.binSource()?.calendar && (this.binBusy || !this.binCalAt);
      const status = T(loading ? 'Wczytuję harmonogram odbiorów…' : 'Kalendarz nie ma żadnych przyszłych odbiorów.');
      return this.card('bins',false,`<small>${escapeHTML(status)}</small>`,artwork,true);
    }
    const when = cap(this.binRel(next.n));
    const date = this.binDate(next.k,{day:'numeric',month:'short'});
    const bins = this.binWhat(next.bins);
    const body = `${this.binDots(next.bins)}<span class="value">${escapeHTML(when)}</span><small>${escapeHTML(`${bins} · ${date}`)}</small>`;
    return this.card('bins',next.n <= 1,body,artwork,true);
  }

  renderBins() {
    const src = this.binSource(), list = this.binCollections(), x = list[0];
    const sourceName = !src?.calendar && !src?.sensor ? T('Własny harmonogram') : String(this.row(src?.calendar)?.attrs.friendly_name || 'Waste Collection Schedule').replace(/^Waste Collection Schedule\s*/i,'') || 'Waste Collection Schedule';
    const title = 'Najbliższy odbiór';
    if (!x) this.renderPageScene('bins',title,T(src?.calendar && (this.binBusy || !this.binCalAt) ? 'Wczytuję harmonogram odbiorów…' : 'Brak nadchodzących odbiorów'),sourceName);
    if (!x) { this.setHTML('#bins-body',`<p class="empty">${T(src?.calendar && (this.binBusy || !this.binCalAt) ? 'Wczytuję harmonogram odbiorów…' : 'Kalendarz nie ma żadnych przyszłych odbiorów.')}</p>`); return; }
    const types = bins => cap(andList(bins.map(b=>b.type).filter(Boolean)));
    const [y,m,d] = x.k.split('-').map(Number);
    const eve = new Date(Date.UTC(y,m - 1,d - 1,12)).toLocaleDateString(loc(),{weekday:'long',timeZone:'UTC'});
    const tip = x.n === 0 ? T('Odbiór jest dziś. Kosze powinny już stać przy drodze.') : x.n === 1 ? T('Wystaw dziś wieczorem.') : LANG === 'pl' ? `Wystaw ${W_ACC[eve] || 'dzień wcześniej'} wieczorem.` : T('Wystaw {d} wieczorem.',{d:eve});
    this.renderPageScene('bins',title,cap(this.binRel(x.n)),cap(this.binDate(x.k,{weekday:'long',day:'numeric',month:'long'})),[
      ['bin',this.binWhat(x.bins)]
    ],x.n <= 1);
    const next = `<article class="tile bins-next${x.n <= 1 ? ' active' : ''}"><div class="bin-art">${x.bins.map((b,i)=>binArt(b,i)).join('')}</div><div class="card-body">
      <span class="label">${icon('bin')}${T('Co wystawić jako następne')} · ${escapeHTML(this.binRel(x.n))}</span>
      <span class="big-value">${escapeHTML(this.binWhat(x.bins))}</span>${types(x.bins) ? `<span class="bin-type">${escapeHTML(types(x.bins))}</span>` : ''}
      <small>${escapeHTML(cap(this.binDate(x.k,{weekday:'long',day:'numeric',month:'long'})))}</small><span class="bin-tip">${icon('clock')}${escapeHTML(tip)}</span></div></article>`;
    const kinds = {};
    list.forEach(d=>d.bins.forEach(b=>{ if (!kinds[b.key]) kinds[b.key] = {b,d}; }));
    const per = `<div class="bin-rows">${Object.values(kinds).map(({b,d})=>`<div class="bin-row${d.n <= 1 ? ' soon' : ''}">${this.binDots([b])}<div><b>${escapeHTML(b.name)}</b><small>${escapeHTML([b.type ? cap(b.type) : '',cap(this.binDate(d.k,{weekday:'long',day:'numeric',month:'long'}))].filter(Boolean).join(' · '))}</small></div><span class="when">${escapeHTML(this.binRel(d.n))}</span></div>`).join('')}</div>`;
    const later = list.slice(1,9);
    const upcoming = later.length ? `<div class="bin-rows">${later.map(d=>`<div class="bin-row"><span class="bin-date"><b>${escapeHTML(this.binDate(d.k,{day:'numeric'}))}</b><small>${escapeHTML(this.binDate(d.k,{month:'short'}).replace('.',''))}</small></span>${this.binDots(d.bins)}<div><b>${escapeHTML(this.binWhat(d.bins))}</b><small>${escapeHTML([types(d.bins),cap(this.binDate(d.k,{weekday:'long'})),this.binRel(d.n)].filter(Boolean).join(' · '))}</small></div></div>`).join('')}</div>` : `<p class="empty">${T('Kolejne terminy pojawią się, gdy rada je opublikuje.')}</p>`;
    this.setHTML('#bins-body',`${next}${this.block('Najbliższe terminy dla każdego kosza','bin',per)}${this.block('Nadchodzące odbiory','clock',upcoming)}<p class="note-line">${T('Źródło')}: ${escapeHTML(sourceName)}</p>`);
  }

  /* ---------- zakładka Kalendarz (kalendarze HA: Google, CalDAV, lokalny…) ---------- */
  // `calendar: {entities: [...], days: 14}` albo bez konfiguracji: wszystkie encje calendar.* poza harmonogramem koszy; `calendar: false` wyłącza
  calIds() { return this.memo('calIds',()=>this.findCalIds()); }
  findCalIds() {
    const C = this.config?.calendar;
    if (C === false) return [];
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    const chosen = strList(this.uiPrefs().calendars).map(entity=>({entity}));
    const own = chosen.length ? chosen : listOf(Array.isArray(C) ? C : C?.entities);
    if (own.length) return own.filter(x=>S[x.entity]);
    const bins = this.uiPrefs().bins_calendar || this.config?.bins?.calendar;
    // tryb automatyczny pomija kalendarze niedostępne (np. przywrócone po restarcie integracji) — HA odpowiada dla nich błędem
    return Object.keys(S).filter(id=>id.startsWith('calendar.') && id !== bins && available({state:S[id]?.state}) && R[id]?.platform !== 'waste_collection_schedule' && !/waste_collection_schedule/.test(id) && !R[id]?.hidden && !R[id]?.hidden_by && !R[id]?.disabled_by).sort().map(entity=>({entity}));
  }
  calDays() { return Math.min(60,Math.max(1,Number(this.config?.calendar?.days) || 14)); }
  async loadCalendar() {
    const ids = this.calIds(), key = `${ids.map(x=>x.entity).join(',')}|${this.calDays()}`;
    if (!ids.length || !this._hass?.callApi || this.calBusy || (this.calFor === key && Date.now() - this.calAt < 10 * 60e3)) return;
    this.calBusy = true;
    // doba zapasu z obu stron: dni i godziny liczymy potem w strefie czasowej HA, nie przeglądarki
    const a = new Date(Date.now() - 864e5), b = new Date(Date.now() + (this.calDays() + 1) * 864e5);
    let failed = 0;
    const res = await Promise.all(ids.map((x,i)=>Promise.resolve(this._hass.callApi('GET',`calendars/${x.entity}?start=${encodeURIComponent(a.toISOString())}&end=${encodeURIComponent(b.toISOString())}`))
      .then(list=>(Array.isArray(list) ? list : []).map(ev=>({...ev,cal:x,ci:i}))).catch(()=>{ failed++; return []; })));
    this.calEvents = res.flat(); this.calFailed = failed; this.calFor = key; this.calAt = Date.now(); this.calBusy = false;
    this.queue();
  }
  calEventsSorted() {
    void this.loadCalendar();
    if (this.calFor !== `${this.calIds().map(x=>x.entity).join(',')}|${this.calDays()}`) return null;
    const today = this.dayKey(Date.now()), now = Date.now();
    // słowa z Ustawień: wydarzenia z nimi w nazwie są ukryte (wielkość liter i polskie znaki bez znaczenia)
    const hide = String(this.uiPrefs().cal_hide || '').split(',').map(w=>fold(w)).filter(w=>w.length >= 2);
    return (this.calEvents || []).map(ev=>{
      const allDay = Boolean(ev.start?.date && !ev.start?.dateTime);
      if (allDay) { const k = String(ev.start.date).slice(0,10), ke = String(ev.end?.date || ev.start.date).slice(0,10); return {...ev,allDay,k:k < today ? today : k,ke,t:null}; }
      const t = Date.parse(ev.start?.dateTime), te = Date.parse(ev.end?.dateTime || ev.start?.dateTime);
      return {...ev,allDay,t,te,k:t < now ? today : this.dayKey(t)};
    }).filter(ev=>!hide.some(w=>fold(ev.summary || '').includes(w))).filter(ev=>(ev.allDay ? ev.ke > today || ev.k === ev.ke && ev.k === today : ev.te > now && Number.isFinite(ev.t)) && this.dayDiff(ev.k) < this.calDays())
      .sort((a,b)=>a.k.localeCompare(b.k) || (a.allDay ? -1 : b.allDay ? 1 : a.t - b.t));
  }
  hideCalendarDetails() {
    if (this.calendarDetailsHidden == null) {
      try { this.calendarDetailsHidden = localStorage.getItem('aura-domu:calendar-details-hidden') === 'true'; }
      catch { this.calendarDetailsHidden = false; }
    }
    return this.calendarDetailsHidden;
  }

  renderCalendar() {
    const hidden = this.hideCalendarDetails();
    const list = this.calEventsSorted(), days = this.calDays();
    if (!list) {
      const loading = T('Wczytuję kalendarz.');
      this.renderPageScene('calendar','Następne wydarzenie',loading);
      this.setHTML('#calendar-body',`<p class="empty">${loading}</p>`);
      return;
    }
    const total = this.calIds().length, failed = this.calFailed || 0;
    const warn = failed ? T('Brak odczytu: {n} z {m} kalendarzy',{n:failed,m:total}) : '';
    const first = list.find(ev=>ev.allDay ? this.dayDiff(ev.k) >= 0 : ev.t >= Date.now());
    const day = first ? this.dayDiff(first.k) : null;
    const date = first ? (day === 0 ? T('Dziś') : day === 1 ? T('Jutro') : cap(this.binDate(first.k,{weekday:'short',day:'numeric',month:'short'}))) : '';
    const eventCount = list.length ? T('{x} w najbliższych {d} dniach',{x:plN(list.length,'wydarzenie','wydarzenia','wydarzeń'),d:days}) : '';
    this.renderPageScene('calendar','Następne wydarzenie',first ? (first.allDay ? date : this.time(first.t)) : T(failed && failed === total ? 'Brak odczytu' : 'Brak kolejnych wydarzeń'),
      first?.summary || '',[['calendar',first && !first.allDay ? date : ''],['calendar',eventCount],['clock',warn]],Boolean(first));
    if (!list.length) { this.setHTML('#calendar-body',`<p class="empty">${failed === total ? T('Brak odczytu kalendarza z Home Assistant.') : T('Brak wydarzeń w najbliższych {d} dniach.',{d:days})}</p>`); return; }
    const colors = ['#e68768','#5b8def','#3fae7a','#b07ad6','#d4a13a','#4fb3bf'];
    const by = new Map();
    list.forEach(ev=>{ if (!by.has(ev.k)) by.set(ev.k,[]); by.get(ev.k).push(ev); });
    let html = '';
    for (const [k,evs] of by) {
      const n = this.dayDiff(k);
      const title = n === 0 ? T('Dziś') : n === 1 ? T('Jutro') : cap(this.binDate(k,{weekday:'long',day:'numeric',month:'long'}));
      const rows = evs.map(ev=>{
        const calName = hidden ? '' : this.displayText(ev.cal.name || this.row(ev.cal.entity)?.name || ev.cal.entity);
        const details = [calName,hidden ? '' : ev.location].filter(Boolean).join(' · ');
        const live = !hidden && !ev.allDay && ev.t <= Date.now();
        const time = ev.allDay ? `<b>${escapeHTML(T('cały dzień'))}</b>` : `<b>${escapeHTML(this.time(ev.t))}</b><small>${escapeHTML(this.time(ev.te))}</small>`;
        const color = /^#[0-9a-f]{3,8}$/i.test(String(ev.cal.color || '')) ? ev.cal.color : colors[ev.ci % colors.length];
        return `<div class="bin-row cal-row${live ? ' soon' : ''}"><span class="cal-time">${time}</span>${hidden ? '' : `<i class="cal-dot" style="--c:${color}"></i>`}<div><b>${escapeHTML(ev.summary || '—')}</b>${details ? `<small>${escapeHTML(details)}</small>` : ''}</div>${live ? `<span class="when">${escapeHTML(T('teraz'))}</span>` : ''}</div>`;
      }).join('');
      html += this.block(title,'calendar',`<div class="bin-rows cal-list">${rows}</div>`);
    }
    this.setHTML('#calendar-body',html);
  }

  /* ---------- jakość powietrza (zakładka Pogoda i ekran Dom) ---------- */
  // `air_quality: {entities: [...]}` albo bez konfiguracji: czujniki z integracji stacji pomiarowych (GIOŚ, Airly, NAM…); `air_quality: false` wyłącza
  airRows() {
    const C = this.config?.air_quality;
    if (C === false) return [];
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    // indeks: encja z wartościami very_good…very_bad albo z „aqi / index / indeks” w nazwie. Liczy się tylko indeks OGÓLNY stacji;
    // indeksy pojedynczych zanieczyszczeń (GIOŚ: osobne encje NO₂, SO₂, O₃, PM…) pomijamy, bo „bardzo dobry” ozon nie znaczy dobrego powietrza
    const POLLUTANT = /pm_?10|pm_?2_?5|pm_?1(?!\d)|no2|nitrogen|azot|o3|ozon|so2|sulph|sulfur|siark|(^|[_\s])co([_\s]|$)|carbon|wegl|c6h6|benzen|dust|pyl/;
    const isIndex = (row,id) => Array.isArray(row.attrs.options) && row.attrs.options.includes('very_good') || /(^|_)(aqi|caqi|index|indeks|iaqi)(_|$)/.test(id);
    const keyOf = row => {
      const dc = row.attrs.device_class, id = row.id.split('.')[1];
      if (dc && dc !== 'aqi' && AQ_KEYS.some(([k])=>k === dc)) return dc;
      if (dc === 'aqi' || isIndex(row,id)) return POLLUTANT.test(fold(`${id} ${row.attrs.friendly_name || ''}`)) ? null : 'aqi';
      const m = id.match(/(pm2_?5|pm10|pm1|no2|o3|so2|co)$/);
      return m ? {pm2_5:'pm25',pm25:'pm25',pm10:'pm10',pm1:'pm1',no2:'nitrogen_dioxide',o3:'ozone',so2:'sulphur_dioxide',co:'carbon_monoxide'}[m[1]] : null;
    };
    let rows;
    const own = listOf(Array.isArray(C) ? C : C?.entities);
    if (own.length) rows = own.map(i=>({...i,row:this.row(i.entity)})).filter(x=>x.row);
    else {
      const all = Object.keys(S).filter(id=>id.startsWith('sensor.') && AQ_PLATFORMS.test(R[id]?.platform || '') && !R[id]?.hidden_by && !R[id]?.disabled_by && !R[id]?.entity_category).map(id=>({entity:id,row:this.row(id)})).filter(x=>x.row);
      // jedna stacja (urządzenie HA), a nie cała integracja: dwie lokalizacje Airly to dwie stacje; wygrywa ta z największą
      // liczbą działających czujników powietrza, więc niedostępna integracja nie zasłania działającej
      const by = new Map();
      all.forEach(x=>{ const e = R[x.entity], st = e?.device_id || `${e?.platform}:${e?.config_entry_id || ''}`; if (!by.has(st)) by.set(st,[]); by.get(st).push(x); });
      const score = list => list.filter(x=>available(x.row) && keyOf(x.row)).length;
      rows = [...by.values()].filter(list=>score(list) > 0).sort((a,b)=>score(b) - score(a))[0] || [];
    }
    const overall = x => /(air_quality_index|(^|_)c?aqi$|indeks_jakosci)/.test(fold(x.row.id.split('.')[1])) ? 0 : 1;
    rows = [...rows].sort((a,b)=>overall(a) - overall(b));
    const seen = new Set(), out = [];
    for (const x of rows) {
      const key = x.type || keyOf(x.row);
      if (!key || seen.has(key) || !available(x.row)) continue;
      seen.add(key);
      out.push({key,row:x.row,name:x.name,platform:R[x.row.id]?.platform || ''});
    }
    return out.sort((a,b)=>AQ_KEYS.findIndex(([k])=>k === a.key) - AQ_KEYS.findIndex(([k])=>k === b.key));
  }
  airLevel(item) {
    const v = Number(item.row.state), st = String(item.row.state).toLowerCase();
    if (item.key === 'aqi') {
      if (st in AQ_ENUM) return AQ_ENUM[st];
      if (!Number.isFinite(v)) return null;
      const caqi = item.platform === 'airly' || /caqi/.test(item.row.id);
      return caqi ? (v < 25 ? 0 : v < 50 ? 1 : v < 75 ? 2 : v < 100 ? 4 : 5) : (v <= 50 ? 1 : v <= 100 ? 2 : v <= 150 ? 3 : v <= 200 ? 4 : 5);
    }
    const scale = AQ_SCALE[item.key];
    if (!scale || !Number.isFinite(v)) return null;
    const i = scale.findIndex(t=>v <= t);
    return i < 0 ? 5 : i;
  }
  airSummary() {
    const rows = this.airRows();
    if (!rows.length) return null;
    const levels = rows.map(x=>this.airLevel(x)), idx = rows.find(x=>x.key === 'aqi');
    const level = idx && this.airLevel(idx) != null ? this.airLevel(idx) : Math.max(-1,...levels.filter(l=>l != null));
    return {rows,levels,level:level >= 0 ? level : null};
  }
  airBlock() {
    const a = this.airSummary();
    if (!a) return '';
    const pf = {gios:'GIOŚ',airly:'Airly',nam:'Nettigo Air Monitor',sensor_community:'Sensor.Community',luftdaten:'Sensor.Community',waqi:'WAQI',airvisual:'AirVisual',openweathermap:'OpenWeatherMap',syngeos:'Syngeos',looko2:'LookO2',accuweather:'AccuWeather'};
    const src = a.rows.map(x=>pf[x.platform] || '').find(Boolean) || '';
    const lab = a.level != null ? T(AQ_LEVELS[a.level]) : '—', col = a.level != null ? AQ_COLORS[a.level] : 'var(--muted)';
    const idx = a.rows.find(x=>x.key === 'aqi');
    const sub = [idx && Number.isFinite(Number(idx.row.state)) ? `${/caqi/.test(idx.row.id) || idx.platform === 'airly' ? 'CAQI' : 'AQI'} ${format(idx.row.state)}` : '',src].filter(Boolean).join(' · ');
    const rows = a.rows.filter(x=>x.key !== 'aqi').map(x=>{
      const l = this.airLevel(x), scale = AQ_SCALE[x.key], v = Number(x.row.state);
      const pct = scale && Number.isFinite(v) ? Math.max(4,Math.min(100,v / scale[scale.length - 1] * 100)) : 0;
      const label = x.name ? this.displayText(x.name) : AQ_KEYS.find(([k])=>k === x.key)?.[1] || x.key;
      return `<div class="air-row" style="--aq:${l != null ? AQ_COLORS[l] : 'var(--muted)'}"><b>${escapeHTML(label)}</b><span class="air-bar"><i style="width:${pct.toFixed(0)}%"></i></span><small>${escapeHTML(this.stateText(x.row))}</small></div>`;
    }).join('');
    return this.block('Jakość powietrza','fan',`<div class="air"><article class="tile air-hero" style="--aq:${col}"><span class="label">${icon('fan')}${escapeHTML(T('Na zewnątrz'))}</span><span class="big-value"><i class="air-dot"></i>${escapeHTML(lab)}</span>${sub ? `<small>${escapeHTML(sub)}</small>` : ''}</article>${rows ? `<div class="air-rows">${rows}</div>` : ''}</div>`);
  }

  /* ---------- zakładka Pogoda ---------- */
  weatherRow() {
    const r = this.row(this.config?.weather_entity);
    return r?.domain === 'weather' ? r : this.getModel().rows.find(x=>x.domain === 'weather' && available(x));
  }
  isNight() {
    const sun = this.row('sun.sun');
    if (sun && available(sun)) return sun.state === 'below_horizon';
    const h = this.hour();
    return h < 7 || h >= 19;
  }
  subscribeForecast(w) {
    const conn = this._hass?.connection;
    // subskrypcja należy do pary encja + połączenie: po ponownym połączeniu z HA (nowy obiekt) zakładamy ją od nowa;
    // A successful subscription stays active. An unanswered initial request can retry.
    if (!w || !conn?.subscribeMessage) return;
    const supportedTypes = [Number(w.attrs.supported_features) & 2 && 'hourly',Number(w.attrs.supported_features) & 1 && 'daily'].filter(Boolean);
    if (this.fcFor === w.id && this.fcConn === conn &&
        (supportedTypes.every(type=>Object.hasOwn(this.forecast,type)) || Date.now() - this.fcStarted < 30000)) return;
    if (this.fcFailed === `${w.id}` && this.fcConn === conn && Date.now() - this.fcFailedAt < 30e3) return;
    this.unsubscribeForecast();
    this.fcFor = w.id; this.fcConn = conn;
    this.forecast = {};
    this.fcStarted = Date.now();
    const types = supportedTypes;
    const data = this.forecast;
    this.fcUnsubs = types.map(type=>{
      const fail = ()=>{
        if (this.forecast !== data) return null;
        data[type] = [];
        this.fcFor = null;
        this.fcFailed = w.id;
        this.fcFailedAt = Date.now();
        this.queue();
        return null;
      };
      try {
        return Promise.resolve(conn.subscribeMessage(ev=>{
          if (this.forecast !== data) return;
          data[type] = Array.isArray(ev?.forecast) ? ev.forecast.filter(x=>x && Number.isFinite(Date.parse(x.datetime))) : [];
          this.queue();
        },{type:'weather/subscribe_forecast',entity_id:w.id,forecast_type:type})).catch(()=>fail());
      } catch { return Promise.resolve(fail()); }
    });
    // On an unanswered request, update the loading label and retry on the next weather render.
    if (types.length && this.isConnected) {
      this.fcTimer = setTimeout(()=>this.queue(),15000);
      this.fcRetryTimer = setTimeout(()=>this.queue(),31000);
    }
  }
  unsubscribeForecast() {
    clearTimeout(this.fcTimer);
    clearTimeout(this.fcRetryTimer);
    (this.fcUnsubs || []).forEach(p=>p.then(u=>{ if (typeof u === 'function') u(); }).catch(()=>{}));
    this.fcUnsubs = [];
    this.fcFor = null;
  }

  renderWeather() {
    const w = this.weatherRow();
    if (!w) { this.setHTML('#weather-body',`<p class="empty">${T('Brak encji pogody w Home Assistant.')}</p>`); return; }
    this.subscribeForecast(w);
    const a = w.attrs, unit = a.temperature_unit || this.tempUnit(), night = this.isNight();
    const tz = this._hass?.config?.time_zone;
    const now = Date.now();
    const daily = this.forecast?.daily || [], hourly = (this.forecast?.hourly || []).filter(h=>Date.parse(h.datetime) + 3600e3 > now).slice(0,24);
    // met.no wylicza stan główny inaczej niż prognozę godzinową; gdy ta godzina ma opady, a stan ich nie ma, scena pokazuje opady z prognozy
    const wet = new Set(['rainy','pouring','snowy','snowy-rainy','hail','lightning','lightning-rainy']);
    const hourNow = hourly.find(h=>Date.parse(h.datetime) <= now);
    const fromHour = Boolean(hourNow && wet.has(hourNow.condition) && !wet.has(w.state));
    const base = fromHour ? hourNow.condition : w.state;
    const cond = base === 'sunny' && night ? 'clear-night' : base;
    const label = weatherLabels[cond] ? T(weatherLabels[cond]) : stl(cond);
    const today = daily[0];
    const deg = v => v == null || !Number.isFinite(Number(v)) ? '—' : `${format(v)}°`;
    const dir = Number.isFinite(Number(a.wind_bearing)) ? windNames()[Math.round(Number(a.wind_bearing) / 45) % 8] : '';
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const date = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone:tz}).format(new Date());
    this.$('#weather-intro').textContent = `${label}, ${format(a.temperature,unit)}${a.wind_speed != null ? ` · ${T('wiatr')} ${format(a.wind_speed,a.wind_speed_unit || 'km/h')}${dir ? ` ${T('z kierunku {d}',{d:dir})}` : ''}` : ''}`;
    const hero = `<div class="weather-hero sizeable-hero" data-night="${night}"><div class="wx-copy"><span class="date">${escapeHTML(date)}</span><span class="wx-temp">${deg(a.temperature)}</span><span class="wx-cond">${escapeHTML(label)}</span>${fromHour ? `<small class="note-line">${escapeHTML(`${T('wg prognozy na tę godzinę')}${Number(hourNow.precipitation) > 0 ? ` · ${format(hourNow.precipitation,'mm')}` : ''}`)}</small>` : ''}
      <div class="chips">${today ? chip('thermo',`${deg(today.temperature)} / ${deg(today.templow)}`) : ''}${a.humidity != null ? chip('water',`${format(a.humidity)}%`) : ''}${a.wind_speed != null ? chip('wind',`${format(a.wind_speed,a.wind_speed_unit || 'km/h')}`) : ''}</div></div>
      ${weatherScene(cond,night,Number(a.temperature))}</div>`;
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (g,title,value,rows,extra = '') => `<article class="tile"><span class="label">${icon(g)}${escapeHTML(T(title))}</span>${extra}<div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${rows ? `<div class="device-rows">${rows}</div>` : ''}</div></article>`;
    const sun = this.row('sun.sun'), at = v => v && !Number.isNaN(Date.parse(v)) ? this.time(Date.parse(v)) : '—';
    const compass = Number.isFinite(Number(a.wind_bearing)) ? `<svg class="compass" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" fill="none" stroke="currentColor" stroke-width="1"/><path d="M26 6v4M26 42v4M6 26h4M42 26h4" stroke="currentColor" stroke-width="1"/><path class="needle" style="transform:rotate(${(Number(a.wind_bearing) + 180).toFixed(0)}deg)" d="M26 10l5 16h-10z"/></svg>` : '';
    const stats = `<div class="wx-stats">
      ${tile('wind','Wiatr',a.wind_speed != null ? format(a.wind_speed,a.wind_speed_unit || 'km/h') : '—',dir ? row(T('Kierunek'),`${T('z kierunku {d}',{d:dir})} (${format(a.wind_bearing)}°)`) : '',compass)}
      ${tile('water','Wilgotność',a.humidity != null ? `${format(a.humidity)}%` : '—',a.dew_point != null ? row(T('Punkt rosy'),deg(a.dew_point)) : '')}
      ${tile('sensor','Ciśnienie',a.pressure != null ? format(a.pressure,a.pressure_unit || 'hPa') : '—',[a.cloud_coverage != null && row(T('Zachmurzenie'),`${format(a.cloud_coverage)}%`),a.uv_index != null && row(T('Indeks UV'),format(a.uv_index)),a.visibility != null && row(T('Widoczność'),format(a.visibility,a.visibility_unit || 'km'))].filter(Boolean).join(''))}
      ${tile(night ? 'moon' : 'sun','Słońce',sun ? (night ? `${T('wschód')} ${at(sun.attrs.next_rising)}` : `${T('zachód')} ${at(sun.attrs.next_setting)}`) : '—',sun ? row(T('Wschód'),at(sun.attrs.next_rising)) + row(T('Zachód'),at(sun.attrs.next_setting)) : '')}</div>`;
    let hours = '';
    if (hourly.length) {
      const temps = hourly.map(h=>Number(h.temperature)), min = Math.min(...temps), span = (Math.max(...temps) - min) || 1, step = 84;
      const pts = temps.map((t,i)=>[i * step + 37,52 - (t - min) / span * 40]);
      const d = pts.map(([x,y],i)=>`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
      const fmt = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:tz});
      hours = `<div class="hours"><div class="hours-track" style="width:${hourly.length * step - 10}px"><svg class="temp-curve" width="${hourly.length * step - 10}" viewBox="0 0 ${hourly.length * step - 10} 64"><path class="line" d="${d}"/>${pts.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`).join('')}</svg>
        <div class="hour-row">${hourly.map((h,i)=>`<div class="hour${i === 0 ? ' now' : ''}"><time>${i === 0 ? T('Teraz') : fmt.format(new Date(h.datetime))}</time>${icon(weatherGlyph[h.condition] || 'weather')}<b>${deg(h.temperature)}</b><small>${Number(h.precipitation) > 0 ? format(h.precipitation,'mm') : Number(h.precipitation_probability) > 0 ? `${format(h.precipitation_probability)}%` : ''}</small></div>`).join('')}</div></div></div>`;
    }
    let days = '';
    if (daily.length) {
      const list = daily.slice(0,7), lo = Math.min(...list.map(d=>Number(d.templow ?? d.temperature))), hi = Math.max(...list.map(d=>Number(d.temperature))), span = (hi - lo) || 1;
      const name = (d,i) => i === 0 ? T('Dziś') : i === 1 ? T('Jutro') : new Intl.DateTimeFormat(loc(),{weekday:'long',timeZone:tz}).format(new Date(d.datetime)).replace(/^./,ch=>ch.toUpperCase());
      days = `<div class="days">${list.map((d,i)=>{ const l = Number(d.templow ?? d.temperature), h = Number(d.temperature);
        return `<div class="day"><b>${escapeHTML(name(d,i))}</b>${icon(weatherGlyph[d.condition] || 'weather')}<span class="muted label-col">${escapeHTML(weatherLabels[d.condition] ? T(weatherLabels[d.condition]) : d.condition || '')}</span><span class="rain">${Number(d.precipitation) > 0 ? format(d.precipitation,'mm') : ''}</span><span class="lo">${deg(d.templow)}</span><span class="range"><i style="left:${((l - lo) / span * 100).toFixed(1)}%;right:${(100 - (h - lo) / span * 100).toFixed(1)}%"></i></span><b>${deg(d.temperature)}</b></div>`; }).join('')}</div>`;
    }
    const forecastEmpty = (type, flag) => {
      const pending = (Number(a.supported_features) & flag) && this._hass?.connection?.subscribeMessage &&
        !Object.hasOwn(this.forecast || {},type) && Date.now() - this.fcStarted < 15000;
      return `<p class="empty">${T(pending ? 'Czekam na prognozę z Home Assistant…' : 'Prognoza niedostępna w Home Assistant.')}</p>`;
    };
    this.setHTML('#weather-body',`${hero}<div class="block">${stats}</div>${this.airBlock()}${this.block('Najbliższe godziny','clock',hours || forecastEmpty('hourly',2))}${this.block('Kolejne dni','weather',days || forecastEmpty('daily',1))}<p class="note-line">${escapeHTML(a.attribution || '')}</p>`);
  }

  /* ---------- zakładka Ogrzewanie (jak w Home Pulse: kocioł, obiegi, tryby, czas pracy) ---------- */
  heatCfg() { const p = this.config?.heating_page || (this.getModel() && this.auto?.heating_page); return p && p.source ? p : null; }
  heatRooms() { return Array.isArray(this.heatCfg()?.rooms) ? this.heatCfg().rooms : []; }
  heatBoilerId() { const p = this.heatCfg(); return p.boiler && this.row(p.boiler) ? p.boiler : p.source; }
  // czujnik mocy (W, kW) liczy się jako „grzeje” dopiero od progu (`boiler_on_power`, domyślnie 30 W): kocioł
  // w spoczynku pobiera kilka watów na elektronikę
  heatOnState(domain,state,attrs = {}) {
    if (['unknown','unavailable','',undefined,null].includes(state)) return false;
    if (domain === 'climate' || domain === 'water_heater') return attrs.hvac_action === 'heating';
    if (domain === 'sensor' || domain === 'number') {
      const n = Number(state), unit = fold(attrs.unit_of_measurement || '');
      if (Number.isFinite(n) && unit in POWER_UNIT) { const t = Number(this.heatCfg()?.boiler_on_power); return n * POWER_UNIT[unit] > (Number.isFinite(t) && t >= 0 ? t : 30); }
      return Number.isFinite(n) ? n > 0 : /^(on|heating|burning|true)$/i.test(state);
    }
    return state === 'on';
  }
  heatOn() { const r = this.row(this.heatBoilerId()); return Boolean(r) && this.heatOnState(r.domain,r.state,r.attrs); }
  heatUnknown() { const r = this.row(this.heatBoilerId()); return !available(r); }
  // otwarcie zaworu w % (0–100) albo null: `valve` pokoju z konfiguracji, atrybut termostatu, encja zaworu tego samego
  // urządzenia (np. Shelly BLU TRV: number.…_valve_position), a dla grupy termostatów (climate_group_helper) najbardziej
  // otwarty zawór termostatów w grupie
  heatValve(r,row) {
    const pct = v => { const n = Number(v); return v != null && v !== '' && typeof v !== 'boolean' && Number.isFinite(n) ? Math.max(0,Math.min(100,n)) : null; };
    if (r?.valve) return pct(this.reading(r.valve));
    const own = id => {
      const x = this.row(id), a = x?.attrs || {};
      const attr = pct(a.valve_open_percent ?? a.valve_position ?? a.pi_heating_demand);
      if (attr != null) return attr;
      const reg = this._hass?.entities || {}, dev = reg[id]?.device_id;
      if (!dev) return null;
      const e = Object.values(reg).find(e=>e?.device_id === dev && /^(sensor|number)\./.test(e.entity_id) && /valve|ventil|zawor|heating_demand/.test(fold(`${e.entity_id} ${e.translation_key || ''} ${this.row(e.entity_id)?.name || ''}`)) && /%/.test(this.row(e.entity_id)?.attrs.unit_of_measurement || '') && available(this.row(e.entity_id)));
      return e ? pct(this.row(e.entity_id).state) : null;
    };
    const direct = own(row?.id);
    if (direct != null || !Array.isArray(row?.attrs.entity_id)) return direct;
    const all = row.attrs.entity_id.filter(id=>typeof id === 'string' && id !== row.id).map(own).filter(v=>v != null);
    return all.length ? Math.max(...all) : null;
  }
  heatRoomState(r) {
    const p = this.heatCfg(), row = this.row(r.climate), a = row?.attrs || {}, main = r.climate === p.source;
    const valve = this.heatValve(r,row);
    const wants = Boolean(row) && row.state !== 'off' && (main ? a.hvac_action === 'heating' : a.hvac_action === 'heating' || valve > 0);
    const boiler = this.heatOn(), flow = boiler && (main || wants), v = valve != null ? `${valve}% ` : '';
    const note = !available(row) ? T('brak połączenia') : row.state === 'off' ? T('wyłączone') : main ? T(boiler ? 'grzeje – kocioł pracuje' : 'temperatura osiągnięta')
      : wants && boiler ? T('zawór {v}otwarty – grzeje',{v}) : wants ? T('zawór {v}otwarty – czeka na kocioł',{v}) : T('zawór zamknięty');
    return {row,main,wants,flow,note,valve};
  }
  heatModesCfg() { const p = this.heatCfg(); return {comfort:{main:22,rooms:21,...p.comfort},eco:{main:18,rooms:18,...p.eco},boost:Number(p.boost) || 1}; }
  heatPresets(id) { return this.row(id)?.attrs.preset_modes || []; }
  heatModes() {
    const pr = this.heatPresets(this.heatCfg().source);
    return [['auto','Auto','clock'],['comfort','Komfort','sun'],['eco','Eco','moon'],['boost','Boost','fire']].filter(([k])=>k !== 'auto' || (pr.includes('none') && pr.includes('eco')));
  }
  heatCurrent() {
    const p = this.heatCfg(), M = this.heatModesCfg(), n = this.row(p.source);
    if (!n) return null;
    const near = (a,b) => Math.abs(Number(a) - Number(b)) < .05;
    const others = this.heatRooms().filter(r=>r.climate !== p.source).map(r=>this.row(r.climate)).filter(Boolean);
    const all = t => others.length && others.every(row=>near(row.attrs.temperature,t));
    const pr = this.heatPresets(p.source);
    const ecoMain = pr.includes('eco') ? n.attrs.preset_mode === 'eco' : near(n.attrs.temperature,M.eco.main);
    if (ecoMain && all(M.eco.rooms)) return 'eco';
    if (near(n.attrs.temperature,M.comfort.main) && all(M.comfort.rooms) && n.attrs.preset_mode !== 'eco') return 'comfort';
    if (pr.includes('none') && n.attrs.preset_mode !== 'eco') return 'auto';
    return null;
  }
  heatPlan(k) {
    const p = this.heatCfg(), M = this.heatModesCfg(), src = p.source, srcN = this.displayText(p.source_name || T('termostat główny'));
    const others = this.heatRooms().filter(r=>r.climate !== src), pr = this.heatPresets(src);
    const none = pr.includes('none') ? [['set_preset_mode',{entity_id:src,preset_mode:'none'}]] : [];
    const set = (id,t) => ['set_temperature',{entity_id:id,temperature:t}];
    if (k === 'auto') return [T('Auto: {s} wraca do swojego harmonogramu. Pokoje bez zmian.',{s:srcN}),none];
    if (k === 'comfort') return [T('Komfort: {s} {a}°, pozostałe pokoje {b}°.',{s:srcN,a:M.comfort.main,b:M.comfort.rooms}),[...none,set(src,M.comfort.main),...others.map(r=>set(r.climate,M.comfort.rooms))]];
    if (k === 'eco') return [T('Eco: {s} oszczędnie, pozostałe pokoje {b}°.',{s:srcN,b:M.eco.rooms}),[pr.includes('eco') ? ['set_preset_mode',{entity_id:src,preset_mode:'eco'}] : set(src,M.eco.main),...others.map(r=>set(r.climate,M.eco.rooms))]];
    return [T('Boost: wszystkie pokoje +{b}° od obecnej zadanej, bez automatycznego powrotu.',{b:M.boost}),[...none,...this.heatRooms().map(r=>{ const t = this.row(r.climate)?.attrs.temperature; return t != null ? set(r.climate,Math.round((Number(t) + M.boost) * 2) / 2) : null; }).filter(Boolean)]];
  }
  // tryb zmienia termostaty dopiero po drugim stuknięciu (jak w Home Pulse)
  async heatMode(k) {
    if (this.heatArm !== k) {
      this.heatArm = k;
      clearTimeout(this.heatArmTimer);
      this.heatArmTimer = setTimeout(()=>{ this.heatArm = null; this.queue(); },6000);
      return this.queue();
    }
    this.heatArm = null;
    clearTimeout(this.heatArmTimer);
    const [text,calls] = this.heatPlan(k);
    let ok = true;
    for (const [service,data] of calls) ok = await this.call(`heat:${k}`,'climate',service,data,'Termostat nie przyjął zmiany.') && ok;
    if (ok) this.toast(T('{m} ustawiony',{m:text.split(':')[0]}));
  }
  async heatHistory() {
    if (!this._hass?.callWS || Date.now() - (this.heatHistAt || 0) < 300000) return;
    this.heatHistAt = Date.now();
    const id = this.heatBoilerId(), domain = id.split('.')[0];
    const start = new Date(); start.setHours(0,0,0,0);
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:start.toISOString(),entity_ids:[id],minimal_response:false,no_attributes:false,significant_changes_only:false});
      const list = res?.[id] || [];
      let ms = 0;
      list.forEach((p,i)=>{
        const t0 = Math.max(start.getTime(),(p.lu ?? p.lc) * 1000), t1 = i + 1 < list.length ? (list[i + 1].lu ?? list[i + 1].lc) * 1000 : Date.now();
        if (this.heatOnState(domain,p.s,p.a || {})) ms += Math.max(0,t1 - t0);
      });
      this.heatRunMs = list.length ? ms : null;
      this.queue();
    } catch { this.heatRunMs = null; }
  }

  renderHeating() {
    const unk = this.heatUnknown();
    const p = this.heatCfg(), on = this.heatOn(), src = this.row(p.source), sa = src?.attrs || {}, srcN = this.displayText(p.source_name || src?.name || T('Termostat'));
    void this.heatHistory();
    const unit = this.tempUnit();
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const out = p.outdoor ? this.reading(p.outdoor) : weather ? Number(weather.attrs.temperature) : null;
    const mode = !src ? '—' : T(src.state === 'off' ? 'Wyłączone' : sa.preset_mode === 'eco' ? 'Eco' : 'Ogrzewanie');
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;

    const rooms = this.heatRooms(), states = rooms.map(r=>this.heatRoomState(r)), open = states.filter(x=>x.flow).length;
    this.renderPageScene('heating','Kocioł',T(unk ? 'Brak odczytu' : on ? 'Grzeje' : 'Czuwa'),
      [this.displayText(p.boiler_name),srcN].filter(Boolean).join(' · '),[
        ['fire',rooms.length ? `${T('Aktywne obiegi')} · ${open} / ${rooms.length}` : '']
      ],!unk && on);
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const boiler = `<article class="tile boiler${on ? ' heating active' : ''}"><span class="label">${icon('fire')}${escapeHTML(this.displayText(p.boiler_name || T('Kocioł')))}</span><div class="card-body">
      ${boilerArt}<span class="big-value">${T(unk ? 'Brak odczytu' : on ? 'Grzeje' : 'Czuwa')}</span>${p.boiler && this.row(p.boiler) ? '' : `<small>${escapeHTML(T('stan wg: {s}',{s:srcN}))}</small>`}
      <div class="device-rows">${row(srcN,`${src ? format(sa.current_temperature,'°') : '—'} → ${src && sa.temperature != null ? format(sa.temperature,'°') : '—'}`)}${row(T('Żądanie ciepła'),unk ? '—' : T(on ? 'TAK – grzeje' : 'Nie – czuwa'))}${row(T('Aktywne obiegi'),`${open} / ${rooms.length}`)}${row(T('Pokoje proszą o ciepło'),`${states.filter(x=>x.wants).length} / ${rooms.length}`)}${(()=>{ const pump = this.row(p.pump), pumpName = p.pump_name ? this.displayText(p.pump_name) : T('Pompa obiegowa'); return pump ? row(pumpName,available(pump) ? T(this.heatOnState(pump.domain,pump.state,pump.attrs) ? 'pracuje' : 'stop') : '—') : row(T('Pompa obiegowa'),unk ? '—' : T(on ? 'pracuje' : 'stop')); })()}</div></div></article>`;
    const roomTiles = rooms.map((r,i)=>{
      const x = states[i], fl = this.row(r.floor_climate), flOn = Boolean(fl) && available(fl) && fl.state !== 'off';
      const ft = r.floor ? this.reading(r.floor) : fl?.attrs.current_temperature != null ? Number(fl.attrs.current_temperature) : null;
      const hum = this.reading(r.humidity) ?? (x.row?.attrs.current_humidity != null ? Number(x.row.attrs.current_humidity) : null);
      const sub = this.displayText(r.sub ?? (x.main ? p.source_name || T('termostat główny') : T('grzejnik')));
      const bar = x.valve != null && !x.main ? `<span class="valve-bar" style="--valve:${(x.valve / 100).toFixed(2)}" role="img" aria-label="${escapeHTML(T('Otwarcie zaworu {v}%',{v:Math.round(x.valve)}))}"><i></i></span>` : '';
      return `<article class="tile heat-room${x.flow ? ' flow active' : ''}${x.wants && !x.flow ? ' wait' : ''}${bar ? ' has-valve' : ''}">${bar}<span class="label">${icon(roomIcon(r.name))}${escapeHTML(this.displayText(r.name))}<small>${escapeHTML(sub)}</small></span><div class="card-body">
        ${available(x.row) ? this.climateBody(x.row) : '<span class="value">—</span>'}
        ${this.hvacModes(x.row)}<span class="heat-note">${escapeHTML(x.note)}${hum != null ? ` · ${T('wilgotność')} ${format(hum)}%` : ''}</span>
        ${ft != null || fl ? `<span class="floor${flOn ? ' on' : ''}">${icon('thermo')}${T('Podłogówka')}${ft != null ? ` ${escapeHTML(format(ft,unit))}` : ''} · ${T(flOn ? 'włączona' : 'wył.')}</span>` : ''}</div></article>`;
    }).join('') || `<p class="empty">${T('Dodaj pokoje w „heating_page → rooms”.')}</p>`;
    const gasKwh = this.row(p.gas_kwh || this.config?.energy_page?.gas_today_kwh), gasCost = this.row(p.gas_cost || this.config?.energy_page?.gas_cost);
    const cur = this.heatCurrent();
    const modes = this.heatModes().map(([k,n,g])=>`<button class="preset${this.heatArm === k ? ' arm' : ''}" data-act="heat-mode" data-mode="${k}" aria-pressed="${cur === k}" ${this.pending.has(`heat:${k}`) ? 'disabled' : ''}>${icon(g)}${T(n)}</button>`).join('');
    const note = this.heatArm ? `${this.heatPlan(this.heatArm)[0]} ${T('Stuknij ponownie, aby ustawić.')}` : T('Tryb zmienia termostaty dopiero po drugim stuknięciu.');
    const m = this.heatRunMs != null ? Math.round(this.heatRunMs / 60000) : null;
    const foot = `<div class="heat-foot">
      <article class="tile"><span class="label">${icon('fire')}${T('Gaz dziś')}</span><div class="card-body"><span class="big-value">${gasKwh ? escapeHTML(this.stateText(gasKwh)) : '—'}</span>${gasCost ? `<small>${T('koszt')} ${escapeHTML(money(gasCost))}</small>` : ''}</div></article>
      <article class="tile"><span class="label">${icon('thermo')}${T('Tryb ogrzewania')}</span><div class="card-body"><div class="modes">${modes}</div><p class="note-line">${escapeHTML(note)}</p></div></article>
      <article class="tile"><span class="label">${icon('clock')}${T('Praca kotła dziś')}</span><div class="card-body"><span class="big-value">${m == null ? '—' : `${Math.floor(m / 60)} h ${m % 60} min`}</span><small>${T(p.boiler && this.row(p.boiler) ? 'według kotła' : 'według żądań termostatu')}</small></div></article></div>`;
    const top = `<div class="heat-top">${chip('weather',`${T('Na zewnątrz')} ${out != null && Number.isFinite(out) ? format(out,unit) : '—'}`)}${chip('thermo',`${T('Tryb systemu')}: ${mode}`)}${chip('fire',`${T('Kocioł')}: ${T(unk ? 'brak odczytu' : on ? 'grzeje' : 'czuwa')}`)}</div>`;
    this.setHTML('#heating-body',`${top}<div class="heat-grid">${boiler}<div class="heat-rooms">${roomTiles}</div></div>${foot}`);
  }

  /* ---------- zakładka Ustawienia (jak w Home Pulse: wyjście do HA tylko stąd) ---------- */
  renderSettings(rooms,rows) {
    const user = this._hass?.user;
    const admin = Boolean(user?.is_admin);
    const online = Boolean(this._hass && this._hass.connected !== false);
    const lights = rows.filter(row=>this.isLight(row)).length;
    const devices = rooms.reduce((n,room)=>n + (room.cfg?.devices?.length || 0),0);
    const here = location.pathname;
    const mode = (key,label,glyph) => `<button class="preset" data-act="theme-mode" data-mode="${key}" aria-pressed="${this.themeMode === key}">${icon(glyph)}${T(label)}</button>`;
    const row = (k,v) => `<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (glyph,title,body) => `<article class="tile"><span class="label">${icon(glyph)}${escapeHTML(T(title))}</span><div class="card-body">${body}</div></article>`;
    const navNow = this.navMode();
    const navBtn = (key,label,glyph) => `<button class="preset" data-act="nav-mode" data-mode="${key}" aria-pressed="${navNow === key}">${icon(glyph)}${T(label)}</button>`;
    const animNow = this.animMode();
    this.renderPageScene('settings','Wygląd Aury',T('Ten ekran'),'',[
      ['sun',T({light:'Jasny',dark:'Ciemny',auto:'Jak w systemie'}[this.themeMode] || 'Jak w systemie')],
      ['rooms',T({top:'Górne',side:'Boczne',bottom:'Dolne'}[navNow])]
    ]);
    const anim = (key,label,glyph) => `<button class="preset" data-act="anim-mode" data-mode="${key}" aria-pressed="${animNow === key}">${icon(glyph)}${T(label)}</button>`;
    const headNow = this.headerMode(), scaleNow = Math.round(this.screenScale() * 100);
    const zoomable = typeof CSS === 'undefined' || !CSS.supports || CSS.supports('zoom','0.9');
    const head = (key,label,glyph) => `<button class="preset" data-act="header-mode" data-mode="${key}" aria-pressed="${headNow === key}">${icon(glyph)}${T(label)}</button>`;
    const screen = tile('sun','Ten ekran',`<p class="note-line">${T('Te ustawienia zapamiętuje to urządzenie. Inne ekrany mają własny wybór.')}</p><div class="modes">${mode('light','Jasny','sun')}${mode('dark','Ciemny','moon')}${mode('auto','Jak w systemie','spark')}</div>
      <p class="note-line">${T('Język')}</p>${this.pickButton('lang','lang-pick')}
      <p class="note-line">${T('Zegar')}</p><div class="modes">${[['auto','Jak w Home Assistant'],['24','24 h'],['12','12 h (AM/PM)']].map(([k,l])=>`<button class="preset" data-act="clock-mode" data-mode="${k}" aria-pressed="${this.clockMode() === k}">${icon('clock')}${escapeHTML(T(l))}</button>`).join('')}</div>
      <p class="note-line">${T('Menu')}</p><div class="modes">${navBtn('top','Górne','arrow')}${navBtn('side','Boczne','rooms')}${navBtn('bottom','Dolne','more')}</div>
      <p class="note-line">${T('Animacje')}</p><div class="modes">${anim('on','Zawsze','spark')}${anim('idle',this.idleDelay() < 6e4 ? T('Stop po {n} s bez dotyku',{n:Math.round(this.idleDelay() / 1000)}) : T('Stop po {n} min bez dotyku',{n:Math.round(this.idleDelay() / 6e4 * 10) / 10}),'clock')}${anim('off','Wyłączone','power')}</div>
      <p class="note-line">${T('Szybkie menu w pokojach')}</p><div class="modes">${['off','on'].map(k=>`<button class="preset" data-act="room-menu" data-mode="${k}" aria-pressed="${this.roomMenu() === (k === 'on')}">${icon(k === 'on' ? 'spark' : 'power')}${T(k === 'on' ? 'Włączone' : 'Wyłączone')}</button>`).join('')}</div>
      <p class="note-line">${T('Dodaje ikony na kafelkach pokoi. Stuknij ikonę albo przytrzymaj żarówkę, aby otworzyć menu.')}</p>
      <p class="note-line">${T('Górna część Domu (zegar i kula)')}</p><div class="modes">${head('auto','Dopasuj do ekranu','spark')}${head('full','Duża','sun')}${head('compact','Mała','more')}${head('hidden','Ukryta','power')}</div>
      <p class="note-line">${T('Po ukryciu pokazuje się tylko przy zdarzeniu lub alarmie.')}</p>
      ${zoomable ? `<p class="note-line">${T('Wielkość wszystkiego na ekranie')}</p><div class="modes">${SCALES.map(n=>`<button class="preset" data-act="screen-scale" data-mode="${n}" aria-pressed="${scaleNow === n}">${n}%</button>`).join('')}</div>` : ''}
      <div class="device-actions"><button class="mini${this.lockArm === 'screen-reset' ? ' arm' : ''}" data-act="screen-reset">${icon('arrow')}${T(this.lockArm === 'screen-reset' ? 'Stuknij ponownie' : 'Przywróć domyślne')}</button></div>
      <p class="note-line">${T('Gdy ekran wygląda źle, a Ustawień nie widać: dopisz #reset na końcu adresu pulpitu.')}</p>`);
    const dash = tile('rooms','Pulpit',`<div class="device-rows">${row('Pokoje',String(rooms.length))}${row('Światła',String(lights))}${row('Urządzenia',String(devices))}</div>
      <p class="note-line">${T(admin ? 'Pokoje i urządzenia zmieniasz w konfiguracji karty (lista „rooms”).' : 'Pulpit może zmieniać tylko administrator.')}</p>
      <div class="device-actions">${admin ? `<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km&edit=1">${icon('arrow')}${T('Edytuj pulpit')}</button>` : ''}<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km">${icon('arrow')}${T('Pokaż menu HA')}</button></div>`);
    const ha = tile('settings','Home Assistant',`<div class="device-rows">${row('Konto',`${user?.name || '—'} · ${T(admin ? 'administrator' : 'użytkownik')}`)}${row('Połączenie',T(online ? 'Połączono' : 'Brak połączenia'))}${row('Wersja HA',this._hass?.config?.version || '—')}</div>
      <p class="note-line">${T('Urządzenia, integracje, użytkownicy i pozostałe pulpity ustawia się w Home Assistant.')}</p>
      <div class="device-actions"><button class="mini" data-act="ha-nav" data-to="/config/dashboard">${icon('settings')}${T('Otwórz ustawienia Home Assistant')}</button></div>`);
    const calendarTile = this.calIds().length ? tile('calendar','Kalendarz',`<div class="modes"><button class="preset" data-act="calendar-details" aria-pressed="${this.hideCalendarDetails()}">${icon('settings')}${T('Ukryj szczegóły wydarzeń')}</button></div>`) : '';
    const hidden = this.hiddenTabs();
    const order = this.tabOrder();
    const toggles = order.map((key,i)=>[key,tabNames[key],i]).map(([key,name,i])=>{
      const shown = this.tabLabel(key), renamed = shown !== T(name);
      const avail = this.tabAvailable(key), on = avail && !hidden.includes(key);
      return `<div class="f1-row${on ? '' : ' done'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[{rooms:'rooms',climate:'thermo',heating:'fire',covers:'blinds',media:'film',weather:'weather',calendar:'calendar',energy:'bolt',security:'shield',persons:'person',bins:'bin',f1:'flag',football:'ball'}[key]]}"/></svg><div><b>${escapeHTML(shown)}</b><small>${escapeHTML([renamed && T(name),T(avail ? (on ? 'widoczna w menu' : 'ukryta') : 'brak danych w Home Assistant')].filter(Boolean).join(' · '))}</small></div><button class="round" data-act="tab-rename" data-val="${key}" aria-haspopup="dialog" aria-label="${escapeHTML(T('Zmień nazwę: {n}',{n:shown}))}" title="${escapeHTML(T('Zmień nazwę'))}">${icon('tune')}</button>
        <button class="round" data-act="tab-up" data-val="${key}" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:T(name)}))}" ${i === 0 ? 'disabled' : ''}>▲</button><button class="round" data-act="tab-down" data-val="${key}" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:T(name)}))}" ${i === order.length - 1 ? 'disabled' : ''}>▼</button>
        <button class="toggle" data-act="tab-toggle" data-tab="${key}" aria-pressed="${on}" aria-label="${T(on ? 'Ukryj zakładkę {n}' : 'Pokaż zakładkę {n}',{n:escapeHTML(T(name))})}" ${!avail ? 'disabled' : ''}>${icon('power')}</button></div>`;
    }).join('');
    const tabs = `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Zakładki w menu')}</span><div class="card-body"><p class="note-line">${T('Wybierz, które zakładki mają być widoczne na tym urządzeniu. Wybór zapamiętuje przeglądarka, jak motyw. Dla wszystkich urządzeń ustawisz to w konfiguracji karty (<code>hidden_tabs</code>). Dom i Ustawienia są zawsze widoczne.')}</p><div class="tab-toggles">${toggles}</div></div></article>`;
    const homeList = this.homeCards(), noCovers = !this.coverSummary(), noBins = !this.tabAvailable('bins');
    const homeRows = homeList.map(({key,on},i)=>{
      const [glyph,label] = HOME_CARDS[key], name = escapeHTML(T(label));
      const empty = (key === 'covers' && noCovers) || (key === 'bins' && noBins) || (key === 'shopping' && !this.todoLists().length);
      const note = empty ? T('Brak danych, karta się nie pokaże') : key === 'bins' && this.hiddenTabs().includes('bins') ? T('Pokaż zakładkę {n}',{n:T('Kosze')}) : '';
      const btn = (act,text,sign,off) => `<button class="round" data-act="${act}" data-val="${key}" aria-label="${escapeHTML(T(text,{n:T(label)}))}" ${off ? 'disabled' : ''}>${sign}</button>`;
      return `<div class="f1-row${on ? '' : ' done'}">${icon(glyph)}<div><b>${name}</b>${note ? `<small>${escapeHTML(note)}</small>` : ''}</div>
        ${btn('card-up','Przesuń wyżej: {n}','▲',i === 0)}${btn('card-down','Przesuń niżej: {n}','▼',i === homeList.length - 1)}
        <button class="toggle" data-act="card-toggle" data-val="${key}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Ukryj kartę: {n}' : 'Pokaż kartę: {n}',{n:T(label)}))}">${icon('power')}</button></div>`;
    }).join('');
    const homeTile = `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Karty na Domu')}</span><div class="card-body"><p class="note-line">${T('Wybierz karty w części „Teraz” i ich kolejność. Wybór zapamiętuje to urządzenie.')}</p><div class="card-list">${homeRows}</div></div></article>`;
    // Dom i domownicy: wybory z menu zamiast YAML (konto HA, wszystkie urządzenia)
    const U = this.uiPrefs();
    const pickBtn = (id,text) => `<button class="mini" data-act="pick" data-pick="ui" data-id="${id}" aria-haspopup="dialog">${escapeHTML(text)}</button>`;
    const entLabel = id => { const r = this.row(id); return r ? this.labelFor(r) : id; };
    const iconBtn = v => `<button class="round" data-act="pick" data-pick="ui" data-id="icon:${escapeHTML(v)}" aria-haspopup="dialog" aria-label="${escapeHTML(`${T('Ikona')}: ${entLabel(v)}`)}">${icon(U.quick_icons?.[v] || (['scene','script'].includes(v.split('.')[0]) ? presetIcon(entLabel(v)) : QUICK_GLYPH[v.split('.')[0]]) || 'spark')}</button>`;
    const ordered = (key,label) => strList(U[key]).map((v,i,list)=>`<div class="f1-row">${key === 'quick' ? iconBtn(v) : ''}<div><b>${escapeHTML(label(v))}</b></div>
      <button class="round" data-act="ui-move" data-key="${key}" data-val="${escapeHTML(v)}" data-dir="-1" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:label(v)}))}" ${i === 0 ? 'disabled' : ''}>▲</button><button class="round" data-act="ui-move" data-key="${key}" data-val="${escapeHTML(v)}" data-dir="1" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:label(v)}))}" ${i === list.length - 1 ? 'disabled' : ''}>▼</button>
      <button class="round" data-act="ui-del" data-key="${key}" data-val="${escapeHTML(v)}" aria-label="${escapeHTML(T('Usuń: {n}',{n:label(v)}))}">×</button></div>`).join('');
    const roomLabel = id => { const r = (this.allRooms || []).find(x=>String(x.id) === id); return r ? String(this.displayText(r.name || r.id)) : id; };
    const names = (list,label,none) => list.length ? list.map(label).join(', ') : T(none);
    const single = id => { const p = this.pickOptions('ui',id); return (p.options.find(([v])=>v === p.value) || p.options[0])[1]; };
    const line = (title,note,body) => `<div class="ui-pref"><p>${escapeHTML(T(title))}</p>${note ? `<p class="note-line">${escapeHTML(note)}</p>` : ''}${body}</div>`;
    const homeData = `<article class="tile wide-tile"><span class="label">${icon('home')}${T('Dom i domownicy')}</span><div class="card-body"><p class="note-line">${T('Zamiast YAML. Zapis: Twoje konto HA, wszystkie urządzenia.')}</p>
      ${line('Szybkie akcje',T('Przyciski pod kulą na Domu: sceny, skrypty, światła, przełączniki. Nazwę zmienisz w oknie urządzenia.'),`<div class="card-list">${ordered('quick',entLabel)}</div>${pickBtn('quick',strList(U.quick).length ? T('Edytuj') : `+ ${T('Dodaj')}`)}`)}
      ${line('Pokoje na Domu',strList(U.home_rooms).length ? '' : T('Teraz: wszystkie pokoje. Zakładka Pokoje zawsze pokazuje wszystkie.'),`<div class="card-list">${ordered('home_rooms',roomLabel)}</div>${pickBtn('home_rooms',strList(U.home_rooms).length ? T('Edytuj') : T('Wybierz pokoje'))}`)}
      ${line('Listy zakupów',names(strList(U.todo_lists),entLabel,'Wszystkie listy z Home Assistant'),pickBtn('todo_lists',T('Wybierz listy')))}
      ${line('Domownicy',names(strList(U.people),entLabel,'Wszystkie osoby z Home Assistant'),pickBtn('people',T('Wybierz osoby')))}
      ${line('Adres na zakładce Osoby',T('Ulica i miasto z aplikacji HA na telefonie. Domyślnie ukryte, bo pulpit mogą widzieć goście.'),`<div class="modes">${[[false,'Ukryty'],[true,'Widoczny']].map(([v,l])=>`<button class="preset" data-act="ui-flag" data-key="persons_address" data-val="${v}" aria-pressed="${this.personAddressOn({}) === v}">${escapeHTML(T(l))}</button>`).join('')}</div>`)}
      ${line('Kalendarze',names(strList(U.calendars),entLabel,'Wszystkie kalendarze'),pickBtn('calendars',T('Wybierz kalendarze')))}
      ${line('Ukryj wydarzenia ze słowami',T('Np. urodziny, spotkanie. Oddziel przecinkami. Wydarzenie z którymkolwiek słowem w nazwie nie pokaże się w Aurze.'),`<div class="ui-words"><input class="ed-input cal-hide" value="${escapeHTML(U.cal_hide || '')}" maxlength="200" aria-label="${escapeHTML(T('Ukryj wydarzenia ze słowami'))}"><button class="mini" data-act="cal-hide-save">${T('Zapisz')}</button></div>`)}
      ${line('Kalendarz koszy','',pickBtn('bins_calendar',single('bins_calendar')))}
      ${line('Temperatura na zewnątrz','',pickBtn('outdoor_temp',single('outdoor_temp')))}
      ${line('Powitanie',T('Np. czujnik szablonu z HA, który wita domowników po imieniu. Przydaje się na tablecie z kontem technicznym.'),pickBtn('greeting_entity',single('greeting_entity')))}
      ${line('Duża liczba na kafelku Energia',T('Np. pobór z sieci zamiast poboru domu. Wykres pod liczbą pokazuje ten sam czujnik.'),pickBtn('energy_tile',single('energy_tile')))}</div></article>`;
    // czujniki energii: własne z Ustawień, a bez nich te z panelu Energia HA (do odwrócenia kierunku)
    const E = this.prefs().energy, src = this.energySources() || {grid:[],solar:[],battery:[],home:null};
    const flipped = new Set([...strList(this.config?.energy_page?.invert),...strList(E.invert)]);
    const detected = new Set(Object.values(this.detectedEnergySensors()).filter(Boolean));
    const fromHA = {grid_power:src.grid.map(g=>g.power?.rate),solar_power:src.solar.map(x=>x.power?.rate),battery_power:src.battery.map(b=>b.power?.rate),battery_soc:src.battery.map(b=>b.soc),home_power:[src.home?.power?.rate],usage_energy:this.usageEnergy({auto:true})?.ids || []};
    const energyRows = Object.entries(ENERGY_KEYS).map(([key,def])=>{
      const own = strList(E[key]), list = own.length ? own : fromHA[key].filter(Boolean);
      const items = list.map(id=>{
        const r = this.row(id), name = escapeHTML(r ? this.labelFor(r) : id), val = !available(r) ? T('Brak odczytu') : def.soc ? `${format(r.state)}%` : def.kwh ? this.meterText(r) : fmtW(this.powerOf({rate:id,inv:flipped.has(id)}));
        return `<span class="energy-pick"><span>${name}<small>${escapeHTML(val)}${own.length || detected.has(id) ? '' : ` · ${escapeHTML(T(def.kwh ? 'automatycznie' : 'z panelu Energia HA'))}`}</small></span>${def.soc || def.kwh ? '' : `<button class="round" data-act="energy-flip" data-id="${escapeHTML(id)}" aria-pressed="${flipped.has(id)}" aria-label="${escapeHTML(T('Odwróć kierunek: {n}',{n:r ? this.labelFor(r) : id}))}">⇅</button>`}${own.length ? `<button class="round" data-act="energy-del" data-key="${key}" data-id="${escapeHTML(id)}" aria-label="${escapeHTML(T('Usuń: {n}',{n:r ? this.labelFor(r) : id}))}">×</button>` : ''}</span>`;
      }).join('');
      const sum = def.kwh ? this.usageEnergy() : null;
      const note = def.kwh ? `<small>${escapeHTML(sum ? `${T('Razem')}: ${[format(sum.kwh,'kWh'),sum.label].filter(Boolean).join(' · ')}${sum.skipped ? ` · ${T('pominięte (inny okres albo podwójne liczenie): {n}',{n:sum.skipped})}` : ''}` : own.length ? T('Brak odczytu') : T('Bez wyboru Aura szuka liczników miesięcznych (np. z taryfami) i je sumuje.'))}</small>` : '';
      return `<div class="energy-key">${icon(def.glyph)}<div><b>${escapeHTML(T(def.label))}</b>${items || `<small>—</small>`}${note}</div>${def.multi || own.length < def.max ? `<button class="mini" data-act="energy-add" data-key="${key}" aria-haspopup="dialog">${def.multi && own.length ? T('Edytuj') : `+ ${T('Dodaj')}`}</button>` : ''}</div>`;
    }).join('');
    const rateOptions = ['pln','gbp'].map(currency=>{
      const key = `rate_${currency}`;
      const options = currency === 'pln' ? [['major','PLN/kWh'],['minor','gr/kWh'],['auto',T('Automatycznie')]] : [['major','GBP/kWh'],['minor','p/kWh']];
      return `<div class="chips">${options.map(([mode,label])=>`<button class="preset" data-act="rate-unit" data-key="${key}" data-val="${mode}" aria-pressed="${(E[key] || (currency === 'pln' ? 'auto' : 'minor')) === mode}">${escapeHTML(label)}</button>`).join('')}</div>`;
    }).join('');
    const energyTile = `<article class="tile wide-tile"><span class="label">${icon('bolt')}${T('Czujniki energii')}</span><div class="card-body"><p class="note-line">${T('Wybierz czujniki mocy, gdy panel Energia w HA ich nie ma. Możesz dodać kilka instalacji PV i magazynów. Zapis: Twoje konto HA.')}</p><p class="note-line">${T('Magazyn: plus to rozładowanie. Sieć: plus to pobór. Gdy czujnik liczy odwrotnie, stuknij ⇅.')}</p><div class="card-list">${energyRows}</div><p>${T('Cena prądu')}</p>${rateOptions}<p>${T('Wykres cen prądu')}</p><p class="note-line">${T('Ceny na dziś i jutro z Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber i podobnych integracji. Wykres pojawia się na zakładce Energia.')}</p>${this.pickButton('price','price-pick')}</div></article>`;
    const flat = (this.allRooms || []).map(c=>({id:String(c.id),name:c.name || c.id,cfg:c})).filter(r=>r.id !== '__unassigned');
    const floorKeys = [...new Set(flat.map(r=>String(r.cfg?.floor ?? '')))];
    const roomList = floorKeys.flatMap(f=>flat.filter(r=>String(r.cfg?.floor ?? '') === f));
    const edge = (r,dir) => { const same = roomList.filter(x=>String(x.cfg?.floor ?? '') === String(r.cfg?.floor ?? '')); return same[dir < 0 ? 0 : same.length - 1] === r; };
    const hideBtn = (act,key,off,label) => `<button class="toggle" data-act="${act}" data-val="${escapeHTML(key)}" aria-pressed="${!off}" aria-label="${escapeHTML(T(off ? 'Pokaż: {n}' : 'Ukryj: {n}',{n:label}))}">${icon('power')}</button>`;
    let lastFloor = null;
    const roomRows = roomList.map((r,i)=>{
      const name = escapeHTML(this.displayText(r.name)), rawFloor = r.cfg?.floor != null && r.cfg.floor !== '' ? String(r.cfg.floor) : '', floor = rawFloor ? escapeHTML(this.displayText(rawFloor)) : '';
      const floorOff = rawFloor && this.roomPrefs(`@floor:${rawFloor.slice(0,56)}`).hidden === true, roomOff = this.roomPrefs(r.id).hidden === true;
      const head = rawFloor && rawFloor !== lastFloor ? `<div class="f1-row floor-row${floorOff ? ' done' : ''}">${icon('home')}<div><b>${floor}</b><small>${T('Piętro')}</small></div>${hideBtn('floor-hide',`@floor:${rawFloor.slice(0,56)}`,floorOff,this.displayText(rawFloor))}</div>` : '';
      lastFloor = rawFloor || lastFloor;
      return `${head}<div class="f1-row${roomOff || floorOff ? ' done' : ''}">${icon(roomIcon(r.name))}<div><b>${name}</b>${floor ? `<small>${floor}</small>` : ''}</div>
        <button class="round" data-act="room-up" data-val="${escapeHTML(r.id)}" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:this.displayText(r.name)}))}" ${edge(r,-1) ? 'disabled' : ''}>▲</button><button class="round" data-act="room-down" data-val="${escapeHTML(r.id)}" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:this.displayText(r.name)}))}" ${edge(r,1) ? 'disabled' : ''}>▼</button>${hideBtn('room-hide',r.id,roomOff,this.displayText(r.name))}</div>`;
    }).join('');
    const groupsOn = this.roomPrefs('@options').group_members === true;
    const groupRow = `<div class="f1-row${groupsOn ? '' : ' done'}">${icon('light')}<div><b>${T('Ukryj żarówki z grup świateł')}</b><small>${T('Grupa zostaje, znikają jej pojedyncze żarówki.')}</small></div><button class="toggle" data-act="group-members" aria-pressed="${groupsOn}" aria-label="${escapeHTML(T('Ukryj żarówki z grup świateł'))}">${icon('power')}</button></div>`;
    const roomTile = roomList.length ? `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Pokoje i piętra')}</span><div class="card-body"><p class="note-line">${T('Ustaw kolejność pokoi i ukryj pokoje albo całe piętra, których nie potrzebujesz. Zapis: Twoje konto HA.')}</p><div class="card-list">${roomRows}${groupRow}</div></div></article>` : '';
    // gotowa konfiguracja: to, co karta teraz pokazuje, jako YAML do skopiowania (karta nie zapisuje pulpitu sama)
    const eff = this.effective(), m = this.getModel();
    const yaml = `type: custom:aura-domu\n${toYaml(eff)}`;
    const autoParts = [m.autoRooms && T('pokoje'), !this.config?.security_page && !this.config?.security && eff.security_page && T('ochrona'), !this.config?.heating_page && eff.heating_page && T('ogrzewanie')].filter(Boolean);
    const count = eff.rooms.reduce((n,r)=>n + ['lights','climate','media','sensors','cameras','covers'].reduce((k,key)=>k + listOf(r[key]).length,0),0);
    const gen = `<article class="tile wide-tile"><span class="label">${icon('spark')}${T('Gotowa konfiguracja')}</span><div class="card-body">
      <p class="note-line">${autoParts.length ? T('Karta sama dobrała z obszarów Home Assistanta: {parts} ({rooms}, {ents}). Skopiuj YAML, wklej go w edytorze pulpitu (⋮ → Edytuj pulpit → ⋮ → Edytor kodu) w miejsce tej karty, popraw nazwy i dopisz urządzenia.',{parts:escapeHTML(andList(autoParts)),rooms:plN(eff.rooms.length,'pokój','pokoje','pokoi'),ents:plN(count,'encja','encje','encji')}) : T('Pulpit używa Twojej konfiguracji. Poniżej to, co karta z niej odczytała.')}</p>
      <div class="device-actions"><button class="mini" data-act="gen-toggle" aria-pressed="${Boolean(this.showGen)}">${icon('arrow')}${T(this.showGen ? 'Ukryj YAML' : 'Pokaż YAML')}</button><button class="mini" data-act="gen-copy">${icon('spark')}${T('Kopiuj')}</button></div>
      ${this.showGen ? `<pre class="gen-yaml">${escapeHTML(yaml)}</pre>` : ''}</div></article>`;
    this.genYaml = yaml;
    const store = this.ensureStore(), own = prefsCount(store.user), home = prefsCount(store.system);
    const exportText = JSON.stringify(store.user,null,2);
    this.prefsExport = exportText;
    const aura = `<article class="tile wide-tile"><span class="label">${icon('settings')}${T('Ustawienia Aura domu')}</span><div class="card-body">
      <div class="device-rows">${row('Zapis',T(store.status === 'synced' ? 'Twoje konto HA · wszystkie Twoje urządzenia' : 'Tylko ta przeglądarka'))}${row('Twoje zmiany',String(own))}${home ? row('Domyślne dla domu',String(home)) : ''}</div>
      <p class="note-line">${T('Ukryte, przemianowane i ręcznie wybrane urządzenia zapisują się na Twoim koncie Home Assistanta i działają na każdym Twoim urządzeniu. Kopia przenosi je na inne konto, np. tabletu na ścianie. Karta nie zmienia niczego w Home Assistant.')}</p>
      <p class="note-line">${T('Aktualizacja Aura domu zachowuje ustawienia z tej karty i konfigurację YAML pulpitu. Nadpisuje tylko plik aura-domu.js, więc nie zmieniaj go ręcznie.')}</p>
      <div class="device-actions"><button class="mini" data-act="prefs-export" aria-pressed="${this.prefsPanel === 'export'}">${icon('arrow')}${T('Kopia ustawień')}</button><button class="mini" data-act="prefs-import" aria-pressed="${this.prefsPanel === 'import'}">${icon('arrow')}${T('Wczytaj kopię')}</button>${this.prefsUndo ? `<button class="mini" data-act="prefs-undo">${icon('arrow')}${T('Cofnij wczytanie')}</button>` : ''}</div>
      ${this.prefsPanel === 'export' ? `<pre class="gen-yaml">${escapeHTML(exportText)}</pre>` : ''}
      ${this.prefsPanel === 'import' ? `<textarea class="prefs-in gen-yaml" rows="6" spellcheck="false" aria-label="${escapeHTML(T('Wklej kopię ustawień'))}" placeholder="{ &quot;v&quot;: 1, … }"></textarea><div class="device-actions"><button class="mini" data-act="prefs-apply">${icon('spark')}${T('Wczytaj')}</button></div>` : ''}
    </div></article>`;
    const devMode = this.devFilter || 'changed';
    const devs = `<article class="tile wide-tile"><span class="label">${icon('device')}${T('Urządzenia w Aura')}</span><div class="card-body">
      <p class="note-line">${T('Wyszukaj urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. W pokoju to samo zrobisz przyciskiem „Dostosuj”.')}</p>
      <div class="dev-tools"><input class="ed-input dev-search" type="search" placeholder="${escapeHTML(T('Szukaj urządzenia…'))}" aria-label="${escapeHTML(T('Szukaj urządzenia…'))}">
      <div class="modes">${[['changed','Zmienione'],['hidden','Ukryte'],['check','Do sprawdzenia']].map(([k,l])=>`<button class="preset" data-act="dev-filter" data-mode="${k}" aria-pressed="${devMode === k}">${T(l)}</button>`).join('')}</div></div>
      <div id="dev-list" class="dev-list"></div></div></article>`;
    // tekst wpisany w pola importu i wyszukiwania przeżywa odświeżenie ekranu
    const typed = this.$('.prefs-in')?.value, before = this.signatures['#settings-body'];
    const jump = (key,label,glyph) => `<button class="mini" data-act="settings-jump" data-val="${key}">${icon(glyph)}${escapeHTML(T(label))}</button>`;
    const section = (key,body) => `<section data-settings-section="${key}" tabindex="-1">${body}</section>`;
    this.setHTML('#settings-body',`<div class="cards settings-layout">
      <nav class="settings-links" aria-label="${escapeHTML(T('Ustawienia'))}">
        ${jump('screen','Ten ekran','sun')}${jump('home','Karty na Domu','home')}${jump('tabs','Zakładki w menu','rooms')}${jump('devices','Urządzenia w Aura','device')}
      </nav>
      <div class="settings-top">${section('screen',screen)}<div class="settings-side">${dash}${ha}${calendarTile}</div></div>
      ${section('home',homeTile + homeData)}${section('tabs',tabs)}${this.sportTile()}${roomTile}${this.houseTempTile()}${energyTile}${aura}${section('devices',devs)}${gen}
    </div>`);
    if (typed != null && this.$('.prefs-in') && !this.$('.prefs-in').value) this.$('.prefs-in').value = typed;
    if (this.signatures['#settings-body'] !== before) { delete this.signatures['#dev-list']; const box = this.$('.dev-search'); if (box) box.value = this.devQuery || ''; }
    this.renderDevList();
  }

  async copyText(text,done = 'Skopiowano YAML do schowka',fallback = () => { this.showGen = true; }) {
    try { await navigator.clipboard.writeText(text); this.toast(T(done)); }
    catch {
      // http bez HTTPS: schowek bywa zablokowany, wtedy pokazujemy tekst do zaznaczenia
      fallback(); this.queue();
      this.toast(T('Przeglądarka nie pozwala na schowek. Zaznacz tekst poniżej i skopiuj ręcznie.'));
    }
  }

  /* ---------- ustawienia Aura: konto HA (wszystkie urządzenia użytkownika) + kopia w przeglądarce ---------- */
  // klucz osobny dla każdego pulpitu, żeby dwa pulpity z kartą nie mieszały ustawień
  prefsKey() { return `aura-domu.${String(location.pathname.split('/')[1] || 'lovelace').replace(/[^\w-]/g,'') || 'lovelace'}`; }
  // kopia w przeglądarce osobno dla pulpitu i konta HA (dwa konta w jednej przeglądarce się nie mieszają)
  localKey() { return `${this.prefsKey()}:${String(this._hass?.user?.id || 'anon').replace(/[^\w-]/g,'')}`; }
  localPrefs() {
    try {
      const own = localStorage.getItem(`${this.localKey()}:prefs`);
      // przeniesienie kopii z poprzedniej wersji (klucz bez konta)
      if (own == null && this._hass?.user?.id) { const old = localStorage.getItem(`${this.prefsKey()}:prefs`); if (old != null) { localStorage.removeItem(`${this.prefsKey()}:prefs`); return normPrefs(JSON.parse(old)); } }
      return normPrefs(JSON.parse(own || 'null'));
    } catch { return normPrefs(null); }
  }
  // niezapisane zmiany (sekcja + klucz) też w przeglądarce: po przeładowaniu strony trafią do HA
  mirrorPrefs() {
    try {
      localStorage.setItem(`${this.localKey()}:prefs`,JSON.stringify(this.store.user));
      const d = [...new Map([...(this.prefsInflight || []),...(this.prefsDirty || [])])].map(([k,v])=>[k,v === undefined ? null : v]);
      if (d.length) localStorage.setItem(`${this.localKey()}:dirty`,JSON.stringify(d)); else localStorage.removeItem(`${this.localKey()}:dirty`);
    } catch {}
  }
  ensureStore() {
    if (this.store && this.storeFor !== this.localKey()) { this.store = null; this.prefsDirty = new Map(); this.prefsCache = null; }
    if (!this.store) {
      this.storeFor = this.localKey();
      this.store = {user:this.localPrefs(),system:normPrefs(null),status:'local'};
      try { this.prefsDirty = new Map((JSON.parse(localStorage.getItem(`${this.localKey()}:dirty`) || '[]') || []).filter(x=>Array.isArray(x) && x.length === 2).map(([k,v])=>[String(k),v === null ? undefined : v])); } catch { this.prefsDirty = new Map(); }
    }
    return this.store;
  }
  deviceId() { return this.device ||= Math.random().toString(36).slice(2,10); }
  // czy wersja ustawień zawiera nasze zmiany (sekcja + klucz → wartość; undefined = usunięte)
  hasChanges(value,dirty) { return !this.lostChanges(value,dirty).length; }
  // zmiany (sekcja/id/pole), których brak w danej wersji ustawień
  lostChanges(value,dirty) {
    const lost = [];
    for (const [k,v] of dirty || []) {
      const [sec,id,f] = k.split('\u0000');
      const cur = f ? value?.[sec]?.[id]?.[f] : value?.[sec]?.[id];
      if (JSON.stringify(cur) !== JSON.stringify(v)) lost.push([k,v]);
    }
    return lost;
  }
  scheduleVerify() { clearTimeout(this.prefsVerifyTimer); this.prefsVerifyTimer = setTimeout(()=>void this.verifyWrite(),300); }
  // sprawdzenie po możliwym nadpisaniu: aktualny stan z HA; brak naszych zmian = nakładamy je i zapisujemy jeszcze raz
  async verifyWrite() {
    const last = this.prefsLastWrite;
    if (!last || !this._hass?.callWS) return;
    if (this.prefsSaving || this.prefsTimer) { this.scheduleVerify(); return; }
    let cur;
    try { cur = (await this._hass.callWS({type:'frontend/get_user_data',key:this.prefsKey()}))?.value; } catch { return; }
    if (this.prefsLastWrite !== last) return;
    this.prefsLastWrite = null;
    const lost = this.lostChanges(cur,last.dirty);
    if (!lost.length) return;
    // nasz zapis jest w historii aktualnej wersji: późniejsze zmiany tych pól to świadoma decyzja innego urządzenia —
    // przyjmujemy. Nie ma go w historii: nasz zapis został nadpisany (np. przy spóźnionym potwierdzeniu) — nakładamy
    // nasze zmiany na aktualną wersję, najwyżej 3 razy z rzędu (każda kolejna próba jest już w historii, więc to się kończy)
    const seen = Array.isArray(cur?._log) && cur._log.includes(last.id);
    if (seen || (last.attempt || 0) >= 3) { this.gotPrefs('user',cur); return; }
    this.prefsAttempt = (last.attempt || 0) + 1;
    for (const [k,v] of lost) if (!this.prefsDirty.has(k)) this.prefsDirty.set(k,v);
    const store = this.ensureStore();
    store.user = this.applyDirty(normPrefs(cur),this.prefsDirty);
    this.prefsCache = null; this.mirrorPrefs();
    if (!this.prefsTimer) this.prefsTimer = setTimeout(()=>void this.savePrefs(),300);
    this.invalidate(); this.queue();
  }
  applyDirty(value,dirty) {
    for (const [k,v] of dirty) {
      const [sec,id,f] = k.split('\u0000');
      if (!PREF_SECTIONS.includes(sec)) continue;
      if (!f) { if (v === undefined) delete value[sec][id]; else value[sec][id] = v; continue; }
      const o = isObj(value[sec][id]) ? {...value[sec][id]} : {};
      if (v === undefined) delete o[f]; else o[f] = v;
      if (Object.keys(o).length) value[sec][id] = o; else delete value[sec][id];
    }
    return normPrefs(value);
  }
  startPrefs() {
    this.ensureStore();
    const conn = this._hass?.connection, key = this.prefsKey(), who = this.localKey();
    if (!conn?.subscribeMessage || !this.isConnected || this.prefsConn === conn && this.prefsFor === who) return;
    this.stopPrefs();
    this.prefsConn = conn; this.prefsFor = who;
    const sub = (scope,type) => Promise.resolve(conn.subscribeMessage(msg=>this.gotPrefs(scope,msg?.value),{type,key}))
      .then(unsub=>{ if (this.prefsConn === conn) this.prefsUnsubs.push(unsub); else unsub(); });
    sub('user','frontend/subscribe_user_data').then(()=>{ this.store.status = 'synced'; if (this.prefsDirty?.size && !this.prefsTimer && !this.prefsSaving) { this.prefsFailed = false; void this.savePrefs(); } this.queue(); }).catch(()=>{ this.store.status = 'local'; this.queue(); });
    sub('system','frontend/subscribe_system_data').catch(()=>{});
  }
  stopPrefs() { (this.prefsUnsubs || []).forEach(u=>{ try { u(); } catch {} }); this.prefsUnsubs = []; this.prefsConn = null; }
  gotPrefs(scope,value) {
    const store = this.ensureStore();
    if (scope === 'user') {
      // własny zapis czeka albo trwa: nie nadpisujemy go teraz, ale zapamiętujemy ostatnią wersję z HA — HA rozsyła zmianę
      // subskrybentom przed potwierdzeniem zapisu, więc nadpisanie przez drugie urządzenie może przyjść właśnie teraz
      if (this.prefsTimer || this.prefsSaving) { this.prefsIncoming = value; return; }
      // pierwszy raz na tym koncie, a w przeglądarce są ustawienia (np. zapisane bez połączenia): wysyłamy je do HA
      if (value == null && (prefsCount(store.user) || this.prefsDirty?.size)) { void this.savePrefs(); return; }
      // HA nie ma zapisu warunkowego: dwa urządzenia mogą zapisać tę samą wersję naraz i wygrywa ostatni. Każdy zapis ma
      // numer (_rev) i autora (_by). Gdy przychodzi wersja o naszym numerze, ale od innego urządzenia, to nasz zapis został
      // nadpisany: nakładamy nasze zmiany jeszcze raz i zapisujemy (wersja +1)
      // wersja od innego urządzenia bez naszych ostatnich zmian: może to być nadpisanie, ale też stare zdarzenie sprzed
      // naszego zapisu — rozstrzyga odczyt stanu z HA po chwili (verifyWrite), więc tylko faktycznie przegrany zapisuje ponownie
      const last = this.prefsLastWrite;
      if (last && isObj(value) && value._by !== this.deviceId() && !this.hasChanges(value,last.dirty)) this.scheduleVerify();
      // niezapisane zmiany (np. sprzed przeładowania strony) zostają na wierzchu i idą do HA
      store.user = this.prefsDirty?.size ? this.applyDirty(normPrefs(value),this.prefsDirty) : normPrefs(value);
      this.mirrorPrefs();
      if (this.prefsDirty?.size) this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    } else store.system = normPrefs(value);
    this.prefsCache = null;
    this.invalidate(); this.queue();
  }
  prefs() { const s = this.ensureStore(); return this.prefsCache ||= mergePrefs(s.system,s.user); }
  // zmiana ustawień użytkownika: od razu w karcie i w przeglądarce, do HA z krótkim opóźnieniem (seria kliknięć = jeden zapis)
  setPrefs(change,replace = false) {
    const store = this.ensureStore();
    const before = store.user, next = normPrefs(JSON.parse(JSON.stringify(store.user)));
    store.user = normPrefs(change(next) || next);
    // zmienione klucze (sekcja + encja/pokój) — przy zapisie nakładane na najnowszą wersję z HA, więc zmiany z innego
    // urządzenia zrobione w międzyczasie nie giną; wczytanie kopii zastępuje całość
    this.prefsDirty ||= new Map();
    if (replace) this.prefsReplace = true;
    // starszy zapis może nie mieć nowej sekcji (np. „ui” z 0.18.9): traktujemy ją jak pustą
    for (const sec of PREF_SECTIONS) for (const k of new Set([...Object.keys(before[sec] || {}),...Object.keys(store.user[sec] || {})])) {
      const a = before[sec]?.[k], b = store.user[sec]?.[k];
      if (JSON.stringify(a) === JSON.stringify(b)) continue;
      if (FIELD_SECTIONS.includes(sec) && (isObj(a) || a === undefined) && (isObj(b) || b === undefined)) {
        for (const f of new Set([...Object.keys(a || {}),...Object.keys(b || {})])) if (JSON.stringify(a?.[f]) !== JSON.stringify(b?.[f])) this.prefsDirty.set(`${sec}\u0000${k}\u0000${f}`,b?.[f]);
      } else this.prefsDirty.set(`${sec}\u0000${k}\u0000`,b);
    }
    this.prefsCache = null;
    this.mirrorPrefs();
    clearTimeout(this.prefsTimer);
    this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    this.invalidate(); this.queue();
  }
  async savePrefs() {
    clearTimeout(this.prefsTimer); this.prefsTimer = null;
    const store = this.ensureStore();
    if (!this._hass?.callWS) { store.status = 'local'; return; }
    if (this.prefsSaving) { this.prefsTimer = setTimeout(()=>void this.savePrefs(),300); return; }
    // zapis w toku: odpowiedzi subskrypcji są pomijane aż do potwierdzenia (wtedy przychodzi już nasza wersja)
    this.prefsSaving = true;
    const dirty = new Map(this.prefsDirty || []), replace = Boolean(this.prefsReplace);
    this.prefsDirty = new Map(); this.prefsReplace = false;
    this.prefsInflight = dirty;
    const key = this.prefsKey();
    try {
      // odczyt aktualnej wersji z HA; błąd odczytu przerywa zapis (nie nadpisujemy HA całą lokalną kopią)
      this.prefsIncoming = undefined;
      const remote = (await this._hass.callWS({type:'frontend/get_user_data',key}))?.value;
      let value = replace || remote == null ? normPrefs(JSON.parse(JSON.stringify(store.user))) : this.applyDirty(normPrefs(JSON.parse(JSON.stringify(remote))),dirty);
      const rev = (Number(remote?._rev) || 0) + 1;
      // historia zapisów: każdy zapis ma identyfikator i dopisuje go do listy ostatnich 20 z wersji, na której powstał.
      // Zapis jest „widziany” przez późniejszą wersję tylko wtedy, gdy jego identyfikator jest w jej historii
      const id = `${this.deviceId()}.${rev}.${Math.random().toString(36).slice(2,6)}`;
      const log = (Array.isArray(remote?._log) ? remote._log : []).filter(x=>typeof x === 'string').slice(-19);
      value = {...value,_rev:rev,_by:this.deviceId(),_log:[...log,id]};
      await this._hass.callWS({type:'frontend/set_user_data',key,value});
      this.prefsLastWrite = {rev,id,dirty,at:Date.now(),attempt:this.prefsAttempt || 0};
      this.prefsAttempt = 0;
      this.prefsFailed = false;
      this.prefsInflight = new Map();
      // ostatnia wersja z HA, która przyszła w trakcie zapisu: jeśli to wersja o naszym numerze od innego urządzenia,
      // nasz zapis przegrał — nakładamy nasze zmiany jeszcze raz; jeśli nowsza, bierzemy ją jako podstawę
      const inc = this.prefsIncoming;
      this.prefsIncoming = undefined;
      let base = normPrefs(JSON.parse(JSON.stringify(value)));
      if (isObj(inc) && inc._by !== this.deviceId()) {
        // nowsza wersja innego urządzenia (zapisana po naszej) jest podstawą widoku; brak w niej naszych zmian = sprawdzenie
        if (Number(inc._rev) > rev) base = normPrefs(inc);
        if (!this.hasChanges(inc,dirty)) this.scheduleVerify();
      }
      // zmiany zrobione w trakcie zapisu zostają na wierzchu i pójdą następnym zapisem
      store.user = this.applyDirty(base,this.prefsDirty);
      this.prefsCache = null; this.mirrorPrefs();
      store.status = 'synced';
      this.invalidate();
    } catch {
      // bez automatycznego ponawiania w kółko: zapis wróci przy następnej zmianie albo po ponownym połączeniu z HA
      for (const [k,v] of dirty) if (!this.prefsDirty.has(k)) this.prefsDirty.set(k,v);
      this.prefsInflight = new Map();
      if (replace) this.prefsReplace = true;
      this.prefsFailed = true;
      this.mirrorPrefs();
      store.status = 'local';
      this.toast(T('Nie udało się zapisać ustawień w Home Assistant. Zostały w tej przeglądarce.'));
    } finally {
      this.prefsSaving = false;
      if (this.prefsDirty.size && !this.prefsTimer && !this.prefsFailed) this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    }
    this.queue();
  }
  // wczytanie kopii: najpierw sprawdzenie struktury (każda sekcja musi być obiektem), potem zastąpienie całości;
  // poprzednie ustawienia zostają w przeglądarce do cofnięcia; pusta kopia przy istniejących ustawieniach — po drugim stuknięciu
  importPrefs(text) {
    if (String(text || '').length > 512e3) { this.toast(T('Kopia ustawień jest za duża.')); return false; }
    let parsed;
    try { parsed = JSON.parse(String(text || '')); } catch { parsed = null; }
    if (!isObj(parsed) || !PREF_SECTIONS.some(k=>k in parsed) || PREF_SECTIONS.some(k=>k in parsed && !isObj(parsed[k]))) { this.toast(T('To nie jest kopia ustawień Aura domu.')); return false; }
    const given = PREF_SECTIONS.reduce((n,k)=>n + Object.keys(parsed[k] || {}).length,0), next = normPrefs(parsed), kept = prefsCount(next);
    if (given && !kept) { this.toast(T('Kopia nie zawiera poprawnych ustawień.')); return false; }
    const now = prefsCount(this.ensureStore().user);
    if (!kept && now && !this.armTap('prefs-empty')) { this.toast(T('Kopia jest pusta. Stuknij „Wczytaj” ponownie, aby usunąć {n}.',{n:plN(now,'ustawienie','ustawienia','ustawień')})); return false; }
    try { localStorage.setItem(`${this.localKey()}:backup`,JSON.stringify(this.store.user)); } catch {}
    this.prefsUndo = true;
    this.setPrefs(()=>next,true);
    this.prefsPanel = null;
    this.toast(given > kept ? T('Wczytano {n}, pominięto błędne: {m}.',{n:kept,m:given - kept}) : T('Ustawienia wczytane.'));
    return true;
  }
  undoImport() {
    let prev = null;
    try { prev = JSON.parse(localStorage.getItem(`${this.localKey()}:backup`) || 'null'); } catch {}
    if (!isObj(prev)) return;
    this.setPrefs(()=>normPrefs(prev),true);
    try { localStorage.removeItem(`${this.localKey()}:backup`); } catch {}
    this.prefsUndo = false;
    this.toast(T('Przywrócono ustawienia sprzed wczytania kopii.'));
  }

  // pełne przejście: kiosk-mode zostawia ukryte menu HA po nawigacji bez przeładowania,
  // a po przeładowaniu ustawienia HA otwierają się już z normalnym menu bocznym
  haNav(path) {
    if (path) location.assign(path);
  }

  /* ---------- nawigacja ---------- */
  // ustawienia tego ekranu (motyw, język, menu, animacje, zakładki) wracają do domyślnych; ustawienia konta HA bez zmian
  resetScreen() {
    for (const k of ['theme','lang','nav','anim','tabs','taborder','header','scale','cards','roommenu','mediapins']) try { localStorage.removeItem(`aura-domu:${k}`); } catch {}
    this.pageHeroSizes = undefined;
    for (const page of resizableHeroTabs) {
      try { localStorage.removeItem(`aura-domu:hero-size:${page}`); } catch {}
      this.applyPageHeroSize(page);
    }
    this.themeMode = 'auto';
    this.navOpen = false;
    this.applyLang();
    this.wake();
    this.invalidate(); this.queue();
    this.toast(T('Przywrócono domyślne ustawienia tego ekranu.'));
  }

  fromHash(initial = false) {
    if (this.lockArm) { this.lockArm = null; clearTimeout(this.lockArmTimer); }
    let hash = '';
    try { hash = decodeURIComponent(location.hash.replace(/^#/,'')); } catch { hash = ''; }
    // awaryjny reset z adresu (…/pulpit#reset): działa nawet wtedy, gdy Ustawień nie widać
    if (hash === 'reset' || hash === 'aura-reset') {
      this.resetScreen();
      try { history.replaceState(history.state,'',`${location.pathname}${location.search}`); } catch {}
      hash = '';
      initial = true;
    }
    const [head,sub] = hash.split('/');
    let page = pageOfHash[head] ?? (initial ? 'home' : null);
    if (page == null) return;
    let area = '';
    if (page === 'rooms' && sub) { page = 'room'; area = sub; }
    if (page === this.ui.page && area === this.ui.area) return;
    this.stopSectionEnter();
    this.playEnter = true;
    Object.assign(this.ui,{page,area,event:null});
    if (!initial) this.render();
  }

  navigate(page,area = '') {
    this.resetTileLight();
    if (this.lockArm) { this.lockArm = null; clearTimeout(this.lockArmTimer); }
    if (page !== this.ui.page || area !== this.ui.area) {
      this.stopSectionEnter();
      this.playEnter = true;
    }
    Object.assign(this.ui,{page,area,event:null});
    clearTimeout(this.eventTimer);
    const hash = page === 'room' ? `#pokoje/${encodeURIComponent(area)}` : pages[page] ? `#${pages[page]}` : '';
    if (location.hash !== hash) history.pushState(null,'',hash || location.pathname + location.search);
    this.render();
    this.scrollToCard();
  }

  // po zmianie zakładki pokaż początek karty, ale nie wsuwaj go pod pasek Home Assistanta
  // (bez kiosk-mode pasek HA ma 56 px i zasłaniał menu karty, więc nie dało się wybrać kolejnej zakładki)
  scrollToCard() {
    const head = this.headerOffset();
    if (this.getBoundingClientRect().top >= head) return;
    this.root.style.scrollMarginTop = `${head}px`;
    this.root.scrollIntoView({block:'start',behavior:'instant'});
  }

  click(ev) {
    // kliknięcie po puszczeniu przytrzymanego przycisku nie przełącza świateł
    if (this.ringSkip) { this.ringSkip = false; ev.preventDefault(); return; }
    if (this.navOpen && !ev.target.closest?.('.nav')) { ev.preventDefault(); ev.stopPropagation(); this.navOpen = false; this.queue(); return; }
    // tryb „Dostosuj” w pokoju: stuknięcie w urządzenie otwiera ustawienia Aura zamiast go przełączać
    // cel ustalamy tak samo jak dalej (także przycisk trafiony w trakcie animacji wejścia), dopiero potem blokujemy
    if (this.editMode && this.ui.page === 'room') {
      const btn = ev.target.closest?.('button') || this.hitDuringEnter(ev);
      const hit = (btn?.dataset?.id ? btn : null) || ev.target.closest?.('[data-id]');
      const body = this.$('#room-body');
      if (hit && body.contains(hit) && !['edit','edit-room-sensor'].includes(hit.dataset.act)) { ev.preventDefault(); ev.stopPropagation(); this.openEditor({type:'entity',id:hit.dataset.id}); return; }
      if (btn && body.contains(btn) && !['edit','edit-room-sensor'].includes(btn.dataset.act)) { ev.preventDefault(); ev.stopPropagation(); return; }
    }
    const button = ev.target.closest('button') || this.hitDuringEnter(ev);
    if (button?.dataset.confirm && button.dataset.id) {
      const key = `confirm:${button.dataset.id}`;
      if (this.lockArm !== key) { this.lockArm = key; clearTimeout(this.lockArmTimer); this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000); this.queue(); return; }
      this.lockArm = null; clearTimeout(this.lockArmTimer);
    }
    if (button?.dataset.act === 'nav-scroll') { const nav = this.$('.nav'); nav.scrollBy({left:Number(button.dataset.dir) * nav.clientWidth * .6,behavior:'smooth'}); return; }
    if (button && (button.dataset.go || button.dataset.room)) {
      if (this.navOpen && button.dataset.slot === 'more') requestAnimationFrame(()=>this.$('.nav-more')?.focus({preventScroll:true}));
      this.navOpen = false;
    }
    if (!button) {
      // rysunek Ochrony: okno, drzwi, domownicy, kamery przewijają do swojej sekcji
      const spot = ev.target.closest?.('[data-jump]');
      if (spot && this.ui.page === 'security') { this.secJump(spot.dataset.jump); return; }
      const card = ev.target.closest('[data-card]');
      if (card) this.openGroup(card.dataset.card);
      return;
    }
    const {go,room,group,index,act,id,step} = button.dataset;
    if (go) this.navigate(go);
    if (act === 'calendar-details') {
      this.calendarDetailsHidden = !this.hideCalendarDetails();
      try { localStorage.setItem('aura-domu:calendar-details-hidden',String(this.calendarDetailsHidden)); } catch {}
      button.setAttribute('aria-pressed',String(this.calendarDetailsHidden));
      return;
    }
    if (act === 'settings-jump') {
      const target = this.$(`#settings-body [data-settings-section="${button.dataset.val}"]`);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'start'});
      return;
    }
    if (room) this.navigate('room',room);
    if (group) this.openGroup(group);
    if (index != null && this.events[index]) this.showEvent(this.events[index]);
    if (act === 'theme' || act === 'theme-mode') {
      this.themeMode = act === 'theme' ? (this.theme === 'dark' ? 'light' : 'dark') : button.dataset.mode;
      try { localStorage.setItem('aura-domu:theme',this.themeMode); } catch {}
      this.queue();
    }
    if (act === 'nav-more') { this.navOpen = !this.navOpen; this.queue(); }
    if (act === 'clock-mode') { try { localStorage.setItem('aura-domu:clock',button.dataset.mode); } catch {} this.tick?.(); this.queue(); }
    if (act === 'nav-mode') {
      try { localStorage.setItem('aura-domu:nav',button.dataset.mode); } catch {}
      this.revealedTab = null;
      this.queue();
    }
    if (act === 'screen-reset') { if (this.armTap('screen-reset')) this.resetScreen(); else this.toast(T('Stuknij ponownie, aby przywrócić domyślne ustawienia tego ekranu.')); }
    if (act === 'anim-mode') {
      try { localStorage.setItem('aura-domu:anim',button.dataset.mode); } catch {}
      this.wake();
      this.queue();
    }
    if (act === 'ha-nav') this.haNav(button.dataset.to);
    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);
    if (act === 'gen-toggle') { this.showGen = !this.showGen; this.queue(); }
    if (act === 'gen-copy') void this.copyText(this.genYaml);
    if (act === 'prefs-export') { this.prefsPanel = this.prefsPanel === 'export' ? null : 'export'; if (this.prefsPanel) void this.copyText(this.prefsExport || '{}','Skopiowano kopię ustawień do schowka',()=>{}); this.queue(); }
    if (act === 'prefs-import') { this.prefsPanel = this.prefsPanel === 'import' ? null : 'import'; this.queue(); }
    if (act === 'prefs-apply') this.importPrefs(this.$('.prefs-in')?.value);
    if (act === 'prefs-undo') this.undoImport();
    if (act === 'edit-mode') { this.editMode = !this.editMode; this.queue(); }
    if (act === 'edit') this.openEditor({type:'entity',id:button.dataset.id});
    if (act === 'edit-room-sensor') this.openEditor({type:'room',room:this.ui.area,kind:button.dataset.kind});
    if (act === 'dev-filter') { this.devFilter = button.dataset.mode; this.queue(); }
    if (act === 'ring') this.openRing(button.dataset.ring,id);
    if (act === 'media-quick') this.mediaQuick(id);
    if (act === 'media-pin') this.toggleMediaPin(id);
    if (act === 'media-kind') this.openPicker('media',id);
    if (act === 'media-show') this.mediaShow(id);
    if (act === 'media-hid') { this.mediaHidOpen = !this.mediaHidOpen; this.queue(); }
    if (act === 'ring-run') this.ringRun(button.dataset.val);
    if (act === 'ring-close' && this.ring?.ready) this.closeRing();
    if (act === 'room-menu') { try { localStorage.setItem('aura-domu:roommenu',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'pick') this.openPicker(button.dataset.pick,button.dataset.id);
    if (act === 'pick-set') this.choosePicked(button.dataset.val,button);
    if (act === 'pick-save') this.savePowerSelection();
    if (act === 'pick-close') this.closePicker();
    if (act === 'ed-close') this.$('.aura-dialog').close();
    if (act === 'ed-ha') { const id = button.dataset.val || this.editing?.id; this.$('.aura-dialog').close(); if (id) this.details(id); }
    if (act && act.startsWith('ed-') && this.editing) this.editorAction(act,button.dataset.val);
    if (act === 'tab-toggle') this.toggleTab(button.dataset.tab);
    if (act === 'tab-up' || act === 'tab-down') this.moveTab(act,button.dataset.val);
    if (act === 'header-mode' || act === 'screen-scale') {
      try { localStorage.setItem(act === 'header-mode' ? 'aura-domu:header' : 'aura-domu:scale',button.dataset.mode); } catch {}
      this.queue();
    }
    if (['card-up','card-down','card-toggle'].includes(act)) this.editCards(act,button.dataset.val);
    if (act === 'cal-hide-save') { const v = String(this.$('.cal-hide')?.value || '').trim().slice(0,200); this.setPrefs(q=>{ if (v) q.ui.cal_hide = v; else delete q.ui.cal_hide; }); this.toast(T('Zapisano')); }
    if (act === 'ui-flag' && ['persons_address'].includes(button.dataset.key)) this.setPrefs(q=>{ q.ui[button.dataset.key] = button.dataset.val === 'true'; });
    if (act === 'ui-move' || act === 'ui-del') this.setPrefs(q=>{
      const key = button.dataset.key, list = strList(q.ui[key]), i = list.indexOf(button.dataset.val), j = i + Number(button.dataset.dir || 0);
      if (i < 0) return;
      if (act === 'ui-del') list.splice(i,1); else if (j >= 0 && j < list.length) [list[i],list[j]] = [list[j],list[i]];
      if (list.length) q.ui[key] = list; else delete q.ui[key];
    });
    if (['sec-up','sec-down','sec-toggle'].includes(act)) this.editSec(act,button.dataset.val);
    if (act === 'page-hero-size') {
      this.setPageHeroSize(button.closest('[data-hero-size]')?.id,button.dataset.mode);
      const menu = button.closest('details');
      if (menu) {
        menu.open = false;
        menu.querySelector('summary')?.focus({preventScroll:true});
      }
    }
    if (act === 'sec-edit') { this.secEdit = !this.secEdit; this.queue(); }
    if (act === 'sec-jump') this.secJump(button.dataset.val);
    if (act === 'sport' && ['f1','football','both','none'].includes(button.dataset.mode)) this.setSport(button.dataset.mode);
    if (act === 'fb-team') this.setFootballPref('team',button.dataset.val);
    if (act === 'fb-league') { const first = this.footballTeams().find(r=>{ const m = this.fbMatch(r); return (m.league || m.leagueName) === button.dataset.val; }); if (first) this.setFootballPref('team',first.id); }
    if (act === 'fb-spoil') this.setFootballPref('spoil',button.dataset.mode === 'hide' ? true : null);
    if (act === 'fb-crest') this.setFootballPref('crest',button.dataset.mode === 'logo' ? 'logo' : null);
    if (act === 'fb-table') { this.fbTableAll = !this.fbTableAll; this.queue(); }
    if (act === 'sec-hero') { try { localStorage.setItem('aura-domu:sechero',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'bat-all') { this.batAll = !this.batAll; this.queue(); }
    if (act === 'battery-list') this.openEditor({type:'batteries'});
    if (act === 'tt-add') void this.ttStart();
    if (act === 'todo-list' && this.todoLists().includes(button.dataset.val)) { this.todoList = button.dataset.val; void this.loadTodo(this.todoList); delete this.signatures['.aura-dialog']; this.renderEditor(); }
    if (act === 'todo-tick' && button.dataset.val) void this.todoDo('update_item',{item:button.dataset.val,status:button.dataset.done === 'true' ? 'needs_action' : 'completed'});
    if (act === 'todo-clear') void this.todoDo('remove_completed_items',{});
    if (act === 'tab-rename' && Object.hasOwn(tabNames,button.dataset.val)) this.openEditor({type:'tabname',key:button.dataset.val});
    if (act === 'tt-del' && button.dataset.val) void this.ttDelete(button.dataset.val);
    if (act === 'tt-pick') void this.ttSubmit({[button.dataset.name]:button.dataset.val});
    if (act === 'tt-opt') { const form = this.$('.tt-form'), inp = [...(form?.querySelectorAll('input[type=hidden]') || [])].find(el=>el.name === button.dataset.name); if (inp) inp.value = button.dataset.val; for (const el of form?.querySelectorAll('[data-act=tt-opt]') || []) if (el.dataset.name === button.dataset.name) el.setAttribute('aria-pressed',String(el === button)); }
    if (act === 'tt-next') { const form = this.$('.tt-form'), data = {}; for (const el of form?.querySelectorAll('[name]') || []) data[el.name] = el.value; void this.ttSubmit(data); }
    if (act === 'cam-live') { try { localStorage.setItem('aura-domu:camlive',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'room-up' || act === 'room-down') this.moveRoom(act,button.dataset.val);
    if (act === 'clim-mode' && ['thermostat','room','all','selected'].includes(button.dataset.mode)) this.setPrefs(p=>{ const o = {...(isObj(p.rooms['@climate']) ? p.rooms['@climate'] : {})}; if (button.dataset.mode === 'thermostat') delete o.mode; else o.mode = button.dataset.mode; if (Object.keys(o).length) p.rooms['@climate'] = o; else delete p.rooms['@climate']; });
    if (act === 'clim-room' && button.dataset.val) this.setPrefs(p=>{ p.rooms['@climate'] = {...(isObj(p.rooms['@climate']) ? p.rooms['@climate'] : {}),mode:'room',room:button.dataset.val.slice(0,64)}; });
    if (act === 'clim-avg' && button.dataset.val) this.setPrefs(p=>{ const k = button.dataset.val, o = {...(isObj(p.rooms[k]) ? p.rooms[k] : {})}; if (o.avg === false) delete o.avg; else o.avg = false; if (Object.keys(o).length) p.rooms[k] = o; else delete p.rooms[k]; });
    if (act === 'clim-settings') { this.navigate('settings'); setTimeout(()=>this.shadowRoot.querySelector('#house-temp')?.scrollIntoView({block:'start',behavior:'smooth'}),400); }
    if ((act === 'room-hide' || act === 'floor-hide') && button.dataset.val) this.toggleRoomPref(button.dataset.val);
    if (act === 'group-members') this.toggleRoomPref('@options','group_members');
    if (act === 'cost-stat') this.setCostStat(button.dataset.key,button.dataset.val);
    if (act === 'price-day') { this.priceDay = Number(button.dataset.val) === 1 ? 1 : 0; this.queue(); }
    if (act === 'cost-reset') {
      if (this.lockArm !== 'cost-reset') { this.lockArm = 'cost-reset'; clearTimeout(this.lockArmTimer); this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000); this.queue(); }
      else { this.lockArm = null; clearTimeout(this.lockArmTimer); this.setCostSince(Date.now()); }
    }
    if (act === 'cost-reset-undo') this.setCostSince(null);
    if (act === 'rate-unit' && ['rate_pln','rate_gbp'].includes(button.dataset.key) && ['major','minor','auto'].includes(button.dataset.val)) {
      this.setPrefs(p=>{ p.energy[button.dataset.key] = button.dataset.val; });
    }
    if (act === 'energy-add') this.openPicker('energy',button.dataset.key);
    if (act === 'energy-del') { const key = button.dataset.key, eid = button.dataset.id; this.setPrefs(p=>{ const rest = strList(p.energy[key]).filter(x=>x !== eid); if (rest.length) p.energy[key] = rest; else delete p.energy[key]; }); }
    if (act === 'energy-flip') { const eid = button.dataset.id; this.setPrefs(p=>{ const now = strList(p.energy.invert), on = now.includes(eid); const next = on ? now.filter(x=>x !== eid) : [...now,eid].slice(-10); if (next.length) p.energy.invert = next; else delete p.energy.invert; }); }
    if (act === 'orb') this.ui.event ? this.showEvent(null) : this.showEvent(this.events[0] || {title:T('Stan domu'),text:this.snapshot.brief,kind:'status'});
    if (act === 'power' && this.snapshot.power) this.showEvent({text:T('Chwilowy pobór mocy domu'),kind:'energy',livePower:true});
    if (act === 'close-event') this.showEvent(null);
    if (act === 'details') this.details(id);
    if (act === 'toggle') void this.toggle(id);
    if (act === 'room') void this.toggleRoom(id,ev);
    if (act === 'all-off') void this.allOff();
    if (act === 'temp') this.stepTemp(id,Number(step));
    if (act === 'scene') void this.activateScene(id);
    if (act === 'press') void this.call(id,'button','press',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    if (act === 'hvac') void this.call(`${id}:set_hvac_mode`,'climate','set_hvac_mode',{entity_id:id,hvac_mode:button.dataset.val},'Termostat nie przyjął zmiany.');
    if (act === 'ac') { const data = {entity_id:id}; if (button.dataset.field) data[button.dataset.field] = button.dataset.val; void this.call(`${id}:${button.dataset.cmd}`,'climate',button.dataset.cmd,data,'Klimatyzacja nie przyjęła polecenia.'); }
    if (act === 'cover') {
      // brama, drzwi i nieznane urządzenie: otwarcie zawsze po drugim stuknięciu, także gdy przycisk powstał przed zmianą rodzaju
      const row = this.row(id), cmd = button.dataset.cmd;
      if (cmd === 'open_cover' && this.coverGuarded(row) && !this.armTap(`${id}:open`)) return;
      void this.call(`${id}:${cmd}`,'cover',cmd,{entity_id:id},'Roleta nie przyjęła polecenia.');
    }
    if (act === 'covers') {
      const bit = {open_cover:1,close_cover:2,set_cover_position:4}[button.dataset.cmd] || 0, cmd = button.dataset.cmd;
      const list = this.shadeRows().filter(r=>{ const sf = Number(r.attrs.supported_features); return available(r) && (!bit || !Number.isFinite(sf) || (sf & bit) > 0); });
      if (list.length) void this.call('covers','cover',cmd,{entity_id:list.map(r=>r.id),...(cmd === 'set_cover_position' ? {position:Number(button.dataset.val) || 50} : {})},'Rolety nie przyjęły polecenia.');
    }
    if (act === 'lock') void this.lockCmd(id,button.dataset.cmd);
    if (act === 'gate-open' && this.armTap(`${id}:open`)) void this.call(`${id}:open_cover`,'cover','open_cover',{entity_id:id},'Brama nie przyjęła polecenia.');
    if (act === 'vacuum') void this.call(`${id}:${button.dataset.cmd}`,'vacuum',button.dataset.cmd,{entity_id:id},'Odkurzacz nie przyjął polecenia.');
    if (act === 'media') void this.call(`${id}:${button.dataset.cmd}`,'media_player',button.dataset.cmd,{entity_id:id},'Odtwarzacz nie przyjął polecenia.');
    if (act === 'select') void this.call(id,'select','select_option',{entity_id:id,option:button.dataset.option},'Nie udało się zmienić trybu.');
  }

  // w trakcie animacji kafelek jest przycięty (clip-path), więc kliknięcie trafia w tło: szukamy przycisku pod kursorem
  hitDuringEnter(ev) {
    const section = ev.target.closest?.('.enter') || (ev.target.querySelector?.('.enter') ? ev.target : null);
    if (!section) return null;
    const {clientX:x,clientY:y} = ev;
    const hits = [...section.querySelectorAll('button:not([disabled])')].filter(b=>{ const r = b.getBoundingClientRect(); return r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
    return hits.sort((a,b)=>{ const A = a.getBoundingClientRect(), B = b.getBoundingClientRect(); return A.width * A.height - B.width * B.height; })[0] || null;
  }

  // uzbrojenie drugiego stuknięcia: zamek (id) albo brama (id:open); kasowane po 5 s i po zmianie zakładki
  armTap(key) {
    if (this.lockArm === key) { this.lockArm = null; clearTimeout(this.lockArmTimer); return true; }
    this.lockArm = key;
    clearTimeout(this.lockArmTimer);
    this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000);
    // animacja wejścia wstrzymuje odświeżanie: bez jej przerwania „Stuknij ponownie” pokazałoby się za późno
    this.stopSectionEnter();
    this.queue();
    return false;
  }
  async lockCmd(id,cmd) {
    const key = cmd === 'open' ? `${id}#open` : id;
    if ((cmd === 'unlock' || cmd === 'open') && this.lockArm !== key) {
      this.lockArm = key;
      clearTimeout(this.lockArmTimer);
      this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000);
      this.stopSectionEnter();
      return this.queue();
    }
    this.lockArm = null;
    clearTimeout(this.lockArmTimer);
    await this.call(`${id}:${cmd}`,'lock',cmd,{entity_id:id},'Zamek nie przyjął polecenia.');
  }

  openGroup(group) { if (group === 'shopping') { this.openTodo(); return; } this.navigate({lights:'rooms',climate:'climate',energy:'energy',security:'security',covers:'covers',bins:'bins',football:'football'}[group] || 'home'); }

  details(id) {
    if (this.config?.demo) {
      const row = this.row(id);
      if (!row) return;
      this.$('.demo-dialog h2').textContent = row.name;
      this.$('.demo-dialog p').textContent = `${this.stateText(row)} · ${row.id}`;
      this.$('.demo-dialog').showModal();
      return;
    }
    this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
  }

  async call(key,domain,service,data,error) {
    // tryb „Dostosuj”: żadnych poleceń do urządzeń, niezależnie od ścieżki, którą przyszło kliknięcie
    if (this.editMode && this.ui.page === 'room') return false;
    // encja tylko do podglądu (wybór w oknie urządzenia): Aura nie wysyła do niej poleceń
    if (strList(data?.entity_id).some(id=>this.readOnly(id))) { this.toast(T('To urządzenie jest w Aurze tylko do podglądu.')); return false; }
    this.pending.add(key);
    this.queue();
    try { await this._hass.callService(domain,service,data); return true; }
    catch { this.toast(T(error)); return false; }
    finally { this.pending.delete(key); this.queue(); }
  }

  async toggle(id) {
    const entity = this._hass?.states?.[id];
    const domain = id.split('.')[0];
    if (!toggleDomains.has(domain) || !['on','off'].includes(entity?.state) || this.pending.has(id)) return;
    await this.call(id,domain,entity.state === 'on' ? 'turn_off' : 'turn_on',{entity_id:id},'Home Assistant nie przyjął polecenia.');
  }

  async dim(id,pct) {
    if (!id || !Number.isFinite(pct)) return;
    await this.call(id,'light','turn_on',{entity_id:id,brightness_pct:Math.max(1,Math.min(100,Math.round(pct)))},'Nie udało się zmienić jasności.');
  }

  async toggleRoom(id,ev) {
    const room = this.getModel().rooms.find(item=>item.id === id);
    const key = `room:${id}`;
    if (!room || this.pending.has(key)) return;
    const lights = this.roomLights(room);
    if (!lights.length) return this.navigate('room',id);
    const turnOn = !lights.some(row=>row.state === 'on');
    const ids = (turnOn ? lights : lights.filter(row=>row.state === 'on')).map(row=>row.id);
    const tile = ev?.target.closest('.room');
    if (turnOn && tile) {
      const box = tile.getBoundingClientRect();
      this.igniteAt = {id,x:Math.round((ev.clientX - box.left) / (this.zoomNow || 1)),y:Math.round((ev.clientY - box.top) / (this.zoomNow || 1))};
      setTimeout(()=>{ if (this.igniteAt?.id === id) this.igniteAt = null; },4000);
    }
    await this.call(key,'homeassistant',turnOn ? 'turn_on' : 'turn_off',{entity_id:ids},`${T(turnOn ? 'Nie udało się zapalić świateł' : 'Nie udało się zgasić świateł')}: ${this.displayText(room.name)}.`);
  }

  async allOff() {
    const ids = this.getModel().rows.filter(row=>this.isLight(row) && row.state === 'on').map(row=>row.id);
    if (!ids.length || this.pending.has('all-off')) return;
    if (await this.call('all-off','homeassistant','turn_off',{entity_id:ids},'Nie udało się zgasić świateł.')) this.toast(T('Zgaszono {n}',{n:plN(ids.length,'światło','światła','świateł')}));
  }

  stepTemp(id,dir) {
    const entity = this._hass?.states?.[id];
    if (!entity || !dir || ['off','unavailable','unknown'].includes(entity.state)) return;
    const a = entity.attributes || {};
    const step = a.target_temp_step || (this.tempUnit() === '°F' ? 1 : .5);
    const current = this.targets.get(id)?.value ?? a.temperature;
    if (current == null) return;
    const value = Math.min(a.max_temp ?? 35,Math.max(a.min_temp ?? 7,Math.round((Number(current) + dir * step) / step) * step));
    this.targets.set(id,{value,at:Date.now()});
    this.queue();
    // każdy termostat ma własne odliczanie: szybkie klikanie dwóch termostatów nie gubi pierwszej nastawy
    this.tempTimers ||= new Map();
    clearTimeout(this.tempTimers.get(id));
    this.tempTimers.set(id,setTimeout(async ()=>{
      this.tempTimers.delete(id);
      // termostat mógł się wyłączyć w trakcie odliczania: sprawdź stan tuż przed wysłaniem
      if (['off','unavailable','unknown',undefined].includes(this._hass?.states?.[id]?.state)) { this.targets.delete(id); this.queue(); return; }
      if (!await this.call(`temp:${id}`,'climate','set_temperature',{entity_id:id,temperature:value},'Termostat nie przyjął temperatury.')) { this.targets.delete(id); this.queue(); }
    },650));
  }

  async activateScene(id) {
    if (this.pending.has(id)) return;
    this.lastPreset = {id,at:Date.now()};
    this.queue();
    const domain = id.split('.')[0];
    if (domain === 'scene') await this.call(id,'scene','turn_on',{entity_id:id},'Nie udało się włączyć sceny.');
    else if (domain === 'script') await this.call(id,'script','turn_on',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    else if (['button','input_button'].includes(domain)) await this.call(id,domain,'press',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    else await this.call(id,'homeassistant','toggle',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
  }

  toast(message) {
    const toast = this.$('.toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(()=>{toast.hidden = true;},3200);
  }

  showEvent(event) {
    if (event) this.wake();   // dzwonek, alarm, koniec prania budzą animacje
    this.ui.event = event;
    clearTimeout(this.eventTimer);
    this.queue();
    if (event) this.eventTimer = setTimeout(()=>this.showEvent(null),12000);
  }

  // naciśnięcie dzwonka. Pewne: typ `doorbell` albo zdarzenie `ring` (UniFi Protect, Ring, Nest, DoorBird, Axis, HomeKit).
  // Nazwa („doorbell”, „dzwonek”, „visitor” z Reolinka) wystarcza tylko wtedy, gdy żadna encja w HA nie ma typu `doorbell`.
  // Wykrycia kamery z dzwonkiem (osoba, pojazd, ruch, paczka, dźwięk) nigdy nie są naciśnięciem.
  isDoorbellPress(id,state,current) {
    const a = state.attributes || {}, dc = a.device_class;
    if (dc === 'doorbell' || id.startsWith('event.') && a.event_type === 'ring') return true;
    if (dc && !['occupancy','sound'].includes(dc)) return false;
    const words = new Set(fold(`${id} ${a.friendly_name || ''}`).split(/[^a-z0-9]+/));
    if (!['doorbell','dzwonek','visitor'].some(w=>words.has(w)) || DOORBELL_NOT.some(w=>words.has(w))) return false;
    if (this.bellFor !== current) { this.bellFor = current; this.bellClass = Object.values(current).some(x=>x?.attributes?.device_class === 'doorbell'); }
    return !this.bellClass;
  }

  // rodzaj AGD, którego czujnikiem stanu jest ta encja (pokoje z automatu albo `devices` z YAML)
  applianceKindOf(id) {
    try {
      for (const room of this.getModel().roomsCfg) for (const d of Array.isArray(room.devices) ? room.devices : []) if (d?.status === id && APPLIANCE_KINDS.some(([,k])=>k === d.type)) return d.type;
    } catch {}
    return '';
  }
  observeEvents(previous,current) {
    const next = [];
    for (const [id,state] of Object.entries(current)) {
      const before = previous[id];
      if (!before || before === state || before.state === state.state || !available(state)) continue;
      const domain = id.split('.')[0];
      const {device_class:deviceClass,friendly_name:name = id} = state.attributes || {};
      const custom = this.config?.event_entities?.[id];
      const detected = domain === 'binary_sensor' && state.state === 'on';
      const priority = (detected && criticalClasses.has(deviceClass)) || domain === 'alarm_control_panel' && state.state === 'triggered';
      const doorbell = (domain === 'event' || detected) && this.isDoorbellPress(id,state,current);
      const matched = typeof custom?.to === 'string' && fold(state.state) === fold(custom.to);
      // koniec programu AGD: czujnik stanu urządzenia z pokoju albo nazwa (PL, EN, DE) z wyrazem „stan”
      const ended = /^(finished|complete|completed|program_finished|program_ended|end|ended|zakonczono|koniec|beendet|fertig)$/.test(fold(state.state));
      const appKind = ended && domain === 'sensor' ? this.applianceKindOf(id) || APPLIANCE_KINDS.find(([re])=>re.test(fold(`${id} ${name}`)))?.[1] : '';
      const laundry = Boolean(appKind) && (this.applianceKindOf(id) || /(?:^|[_. ])(?:status|state|stan|phase|faza|job_state|operation_state|betriebszustand|zustand)(?:[_. ]|$)/.test(fold(`${id} ${name}`)));
      if ((!available(before) && !priority && !(domain === 'event' && doorbell)) || (!priority && !doorbell && !matched && !laundry)) continue;
      const at = Date.parse(state.last_changed) || Date.now();
      const laundryTitle = T({dryer:'Suszenie zakończone',dishwasher:'Zmywanie zakończone',coffee:'Kawa gotowa',oven:'Pieczenie zakończone'}[appKind] || 'Pranie zakończone');
      const title = custom?.title || (doorbell ? T('Dzwonek do drzwi') : laundry ? laundryTitle : name);
      const details = priority ? T('Czujnik wykrył zdarzenie alarmowe') : doorbell ? T('Zarejestrowano naciśnięcie dzwonka') : laundry ? T('Program dobiegł końca') : `${name} · ${stl(state.state)}`;
      const kind = priority ? 'alert' : doorbell ? 'bell' : laundry || custom?.kind === 'laundry' ? 'laundry' : custom?.kind === 'energy' ? 'energy' : 'status';
      next.push({title,text:custom?.text || details,at,priority,kind});
    }
    if (!next.length) return;
    next.sort((a,b)=>b.at-a.at);
    this.events = [...next,...this.events].slice(0,24);
    if (next.some(event=>event.priority)) this.closeRing();
    if (this.ui.page === 'home') this.showEvent(next.find(event=>event.priority) || next[0]);
  }
}

console.info('%c AURA-DOMU %c v0.19.7 ','background:#e68768;color:#fff;border-radius:3px 0 0 3px','background:#20252a;color:#fff;border-radius:0 3px 3px 0');
if (!customElements.get('aura-domu')) {
  customElements.define('aura-domu',AuraDomu);
  window.customCards = window.customCards || [];
  window.customCards.push({type:'aura-domu',name:'Aura domu',description:'Full-screen dashboard: rooms, climate, heating, weather, energy, security, bins and F1.'});
}
