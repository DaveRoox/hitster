/* Nomi, presenti, cronologia condivisa e avvisi in basso. Chi ospita tiene l'elenco, gli altri lo ricevono con lo stato. */
const story = (() => {
const MAX = 30;
const clean = t => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, 20);
const field = `<label class="who">Il tuo nome<input class="myname" maxlength="20" autocomplete="nickname" placeholder="Es. Tizio"></label>`;
let log = [], names = {}, others = [], live = false, first = true;
try { ({log, names} = JSON.parse(sessionStorage.story) ); } catch {}

const css = document.createElement('style');
css.textContent = `#crew{display:flex;flex-wrap:wrap;gap:6px;margin:-6px 0 14px;padding:0;list-style:none}#crew li{margin:0;padding:3px 11px;border-radius:99px;background:var(--deep);font-size:14px;font-weight:700;overflow-wrap:anywhere}#crew li::before{content:"";display:inline-block;width:8px;height:8px;margin-right:7px;border-radius:50%;background:#5fd07f}
#toasts{position:fixed;inset:auto 0 max(14px,env(safe-area-inset-bottom)) 0;margin:0 auto;padding:0 16px;width:100%;max-width:460px;border:0;background:none;overflow:visible;pointer-events:none;height:auto;max-height:none;display:flex;flex-direction:column;justify-content:flex-end;gap:8px}
#toasts:not(:popover-open){display:none}#toasts p{flex:none;margin:0;padding:12px 16px;border-radius:14px;background:var(--card);color:var(--ink);border-left:8px solid var(--lamp);box-shadow:0 6px 20px rgba(0,0,0,.45);overflow-wrap:anywhere;animation:toast .25s ease-out}
@keyframes toast{from{transform:translateY(24px);opacity:0}}@media (prefers-reduced-motion:reduce){#toasts p{animation:none}}
#story{border:0;border-radius:20px;padding:22px;width:min(400px,calc(100vw - 32px));max-height:86dvh;background:var(--card);color:var(--ink)}#story::backdrop{background:rgba(7,38,41,.85)}
#story h2{font-size:23px}#story ol{list-style:none;padding:0;margin:0 0 14px;max-height:42dvh;overflow:auto;border-top:1px solid rgba(28,26,21,.18)}
#story li{display:flex;gap:12px;margin:0;padding:9px 0;border-bottom:1px solid rgba(28,26,21,.18);line-height:1.35;overflow-wrap:anywhere}#story time{flex:none;font-variant-numeric:tabular-nums;opacity:.7}
#story button{width:100%;margin-top:16px}.who{color:inherit;text-align:left;margin:0 0 12px}.who input{display:block;margin-top:6px;background:#fff;border:2px solid var(--ink)}`;
document.head.append(css);
document.body.insertAdjacentHTML('beforeend', `<div id="toasts" popover="manual" role="status"></div>
<dialog id="story"><h2>Cronologia</h2><ol id="events" tabindex="0" aria-label="Ultimi 30 eventi"></ol>${field}<button id="closestory">Torna al gioco</button></dialog>`);
$('msg').insertAdjacentHTML('beforebegin', '<ul id="crew" aria-label="Giocatori in partita" hidden></ul>');
$('back').insertAdjacentHTML('beforebegin', '<button id="openstory" class="link" hidden>Cronologia</button>');

const name = () => clean(store.nome);
function rename(t){ store.nome = clean(t); for (const i of document.querySelectorAll('.myname')) i.value = name(); }
document.addEventListener('change', e => { if (e.target.matches?.('.myname')) rename(e.target.value); });
document.addEventListener('focusin', e => { if (e.target.matches?.('.myname') && !e.target.value) e.target.value = name(); });

function line(ev, box){
  const who = document.createElement('b'), what = document.createElement('b');
  who.textContent = ev.who; what.textContent = ev.what;
  ev.k ? box.append(who, {in:' entra in partita', out:' esce dalla partita', card:' ha scelto la cartella', done:' ha dato la risposta', line:' fa linea!', got:' mette la carta al posto giusto', stole:' ruba la carta!', coin:' guadagna una moneta', win:' vince la partita!'}[ev.k] || '') : box.append(who, ' ha cliccato su ', what);
  return box;
}
function toast(ev){
  const box = $('toasts'), p = line(ev, document.createElement('p'));
  while (box.children.length > ($('outcome').open ? 0 : 2)) box.firstChild.remove();
  box.append(p);
  if (box.showPopover) { if (box.matches(':popover-open')) box.hidePopover(); box.showPopover(); }   // sempre sopra a tutto
  setTimeout(() => { p.remove(); if (!box.children.length && box.hidePopover && box.matches(':popover-open')) box.hidePopover(); }, 3200);
}
function crew(list){
  if (list.join('\n') === others.join('\n') && !$('crew').hidden) return;
  others = list; $('crew').hidden = !list.length;
  $('crew').replaceChildren(...list.map(n => { const li = document.createElement('li'); li.textContent = n; return li; }));
}
function paint(){
  $('events').replaceChildren(...log.slice().reverse().map(ev => {
    const li = document.createElement('li'), t = document.createElement('time');
    t.textContent = new Date(ev.t).toLocaleTimeString('it-IT', {hour:'2-digit', minute:'2-digit'});
    li.append(t, line(ev, document.createElement('span'))); return li;
  }));
  if (!log.length) $('events').innerHTML = '<li>Ancora nessuna mossa.</li>';
}
$('openstory').onclick = () => { paint(); rename(name()); $('story').showModal(); };
$('closestory').onclick = () => $('story').close();

const api = {
  field, name, players:new Map(),
  me(){ try { return sessionStorage.me ||= b64(crypto.getRandomValues(new Uint8Array(6))); } catch { return b64(crypto.getRandomValues(new Uint8Array(6))); } },
  /* chi ospita */
  start(){ live = true; $('openstory').hidden = false; for (const id in names) api.players.set(id, Date.now()); },
  stop(){ live = false; log = []; names = {}; crew([]); $('openstory').hidden = true; try { sessionStorage.removeItem('story'); } catch {} },
  host: () => name() || 'Chi ospita',
  who: id => names[id] || 'Un giocatore',
  meet(id, wanted){
    const isNew = !(id in names), base = clean(wanted) || 'Un giocatore';
    const taken = [api.host(), ...[...api.players.keys()].filter(k => k !== id).map(api.who)];
    let n = base; for (let i = 2; taken.includes(n); i++) n = base + ' ' + i;
    names[id] = n;
    if (isNew) api.note(n, '', 'in');
  },
  leave(id){ if (!(id in names)) return; const n = names[id]; delete names[id]; api.note(n, '', 'out'); },
  note(who, what, k){
    const ev = {e:Math.max((log.at(-1)?.e || 0) + 1, Date.now()), t:Date.now(), who, what, ...(k && {k})};
    log = [...log, ev].slice(-MAX); if (k !== 'line' && k !== 'win') toast(ev); if ($('story').open) paint();
    try { sessionStorage.story = JSON.stringify({log, names}); } catch {}
  },
  mark(who, k){ if (live) api.note(who, '', k); },
  click(who, what){ if (live) api.note(who, what); },
  data(){ crew([api.host(), ...[...api.players.keys()].map(api.who)]); return {log, others}; },
  empty: () => crew([]),
  /* invitati */
  async ask(){
    let back = false; try { back = sessionStorage.dentro === '1'; } catch {}
    if (back && name()) return;                        // pagina ricaricata: ti conosciamo già
    $('joining').textContent = 'Come ti chiami? Gli altri vedranno il nome accanto alle tue mosse.';
    $('joining').insertAdjacentHTML('afterend', `<form id="hello">${field}<button class="big">Entra</button></form>`);
    const f = $('hello'), i = f.querySelector('input'); i.required = true; i.value = name();
    await new Promise(ok => f.onsubmit = e => { e.preventDefault(); if (!clean(i.value)) return i.focus(); rename(i.value); ok(); });
    f.remove(); $('joining').textContent = 'Mi collego…';
    try { sessionStorage.dentro = '1'; } catch {}
  },
  receive(v){
    if (!Array.isArray(v.log)) return;
    const seen = log.at(-1)?.e || 0;
    log = v.log.slice(-MAX); crew((v.others || []).map(clean)); $('openstory').hidden = false;
    if (!first) for (const ev of log) if (ev.e > seen && ev.k !== 'line' && ev.k !== 'win') toast(ev);   // la vittoria la annuncia già il popup dei risultati
    first = false; if ($('story').open) paint();
  }
};
// Le mosse di chi ospita; quelle degli invitati le annota partita.js quando le esegue
document.addEventListener('click', e => {
  const b = live && e.target.closest?.('#spin,#again,#toggle,#reveal,#prev,#back,#levels button');
  if (b && !b.disabled) api.note(api.host(), b.textContent === 'Carico…' ? 'Pausa' : b.textContent);
}, true);
return api;
})();
