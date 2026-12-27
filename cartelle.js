/* Cartelle, preparazione della partita e risultati di fine turno.
   La cartella resta sul dispositivo di chi gioca: a chi ospita arrivano solo "ho scelto", la risposta scritta, "ho indovinato sì/no" e "ho fatto linea".
   Le risposte scritte si vedono tutte insieme, quando non si può più scrivere: 10 secondi dopo la fine del brano o con "Rivela".
   Le risposte di un turno partono verso tutti insieme, quando non manca più nessuno. */
const gara = (() => {
const NAMES = ['verde', 'rosa', 'giallo', 'viola', 'blu'], MANY = {verde:'verdi', rosa:'rosa', giallo:'gialle', viola:'viola', blu:'blu'};
const LINES = [...Array(5).keys()].flatMap(i => [[0,1,2,3,4].map(j => i*5 + j), [0,1,2,3,4].map(j => j*5 + i)]).concat([[0,6,12,18,24], [4,8,12,16,20]]);
const read = k => { try { return JSON.parse(sessionStorage[k]); } catch { return null; } };
const write = (k, v) => { try { sessionStorage[k] = JSON.stringify(v); } catch {} };

document.head.insertAdjacentHTML('beforeend', `<style>
main:has(#lobby:not([hidden])) #crew{display:none}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:6px;border-radius:12px;background:var(--ink)}
.grid>*{aspect-ratio:1;min-height:0;padding:0;border:0;border-radius:5px;box-shadow:none;display:grid;place-items:center;font:900 min(8vw,34px)/1 system-ui,sans-serif;color:var(--ink)}
.grid .x::after{content:"✕"}
#choose{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
#choose button{padding:5px;border-radius:17px;background:none;box-shadow:none;transform:none}#choose .grid{gap:3px}
#choose [aria-checked=true]{background:var(--lamp)}#choose [aria-checked=true]::after{content:"La tua cartella";display:block;padding:5px 0 3px;font-size:15px}
#folks,#scores{list-style:none;padding:0;margin:0 0 20px}#folks li,#scores li{display:flex;justify-content:space-between;gap:12px;margin:0;padding:10px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}
#folks span{opacity:.75;flex:none}#folks .ok{opacity:1;font-weight:700;color:#7fe09b}#scores li{border-color:rgba(28,26,21,.18)}#scores b{flex:none}
#lobby h3,#mine h3{font:400 18px/1.2 var(--show);margin:26px 0 12px}#lobby #sharebox{background:var(--card);color:var(--ink);border-radius:18px;padding:16px;text-align:center}
#sharebox p{margin:0 0 10px}#sharebox .big,#sharebox button{width:100%;margin-top:6px}
#mine{margin:8px 0 22px}#mine .grid{max-width:300px;margin:auto}
#outcome{border:0;border-radius:20px;padding:20px;width:min(400px,calc(100vw - 24px));max-height:94dvh;background:var(--card);color:var(--ink)}#outcome::backdrop{background:rgba(7,38,41,.88)}
#outcome h2{font-size:24px;margin-bottom:12px}#outcome button.link{color:var(--ink)}#outcome .big{margin-top:16px}
#fact{border-left:12px solid var(--cat);padding:2px 0 2px 12px;margin-bottom:16px;overflow-wrap:anywhere}#fact b{display:block}
#yesno{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 16px}#yesno button{background:#fff;box-shadow:0 0 0 2px var(--ink)}#yesno [aria-pressed=true]{background:var(--ink);color:var(--card)}
#pickcell .grid{max-width:310px;margin:0 auto}#pickcell .grid button{opacity:.22}#pickcell .grid .free{opacity:1;outline:3px solid #fff;outline-offset:-1px}#pickcell .grid .x{opacity:.45}#pickcell .grid .sel{opacity:1;outline:4px solid var(--card);box-shadow:0 0 14px 4px #fff}
#winner{background:var(--ink);color:var(--lamp);border-radius:14px;padding:14px;font:400 19px/1.25 var(--show);text-align:center;overflow-wrap:anywhere}
#results{font:400 19px/1.2 var(--show);grid-column:1/-1}.ctrl:has(#results.done){grid-template-columns:1fr 1fr}#results.done{font:inherit;font-weight:800;grid-column:auto}
#outcome:focus{outline:none}#reply{margin:0 0 20px}#reply label{margin-top:0}#reply input:disabled{opacity:.7}#replynote{margin:8px 0 0}#reply.hurry #replynote{color:var(--lamp);font-weight:800}
.ctrl:has(#again[hidden]) #reveal{grid-column:1/-1}#scores i{display:block;opacity:.75;overflow-wrap:anywhere}#scores .none{opacity:.6}
@media (prefers-reduced-motion:no-preference){#pickcell .free:not(.sel){animation:lamp 1.4s ease-in-out infinite}#pickcell:has(.sel) .free{animation:none}}
</style>`);
$('lobby').innerHTML = `<h2 id="lobbytitle">Prepara la partita</h2>
<div id="hostpart"><div id="sharehere"></div><label>Il tuo nome<input class="myname" maxlength="20" autocomplete="nickname" placeholder="Es. Tizio" style="margin-top:6px"></label></div>
<h3>Scegli la tua cartella</h3><p class="small">La vedi solo tu. Vince chi per primo completa una linea: orizzontale, verticale o diagonale.</p>
<div id="choose" role="radiogroup" aria-label="Cartelle"></div><button id="more" class="alt" style="width:100%">Altre cartelle</button>
<h3 id="folkstitle">Giocatori</h3><ul id="folks"></ul>
<button id="go" class="big" style="margin-top:4px"></button><p id="lobbywait" class="small" role="status" style="margin-top:20px"></p><button id="lobbyback" class="link">Cambia playlist o dispositivo</button>`;
$('levels').insertAdjacentHTML('beforebegin', '<div id="mine" hidden><h3>La tua cartella</h3><div id="minegrid"></div></div>');
$('again').insertAdjacentHTML('afterend', '<button id="results" hidden>Risultati</button>');
document.body.insertAdjacentHTML('beforeend', '<dialog id="outcome"><div id="outbox"></div></dialog>');

/* ---------- La mia cartella ---------- */
let mine = {g:0, card:null, marks:[], ans:null, ...read('cartella')};
const save = () => write('cartella', mine);
const mix = () => shuffle([0,1,2,3,4]);
// Ogni riga e ogni colonna ha tutti e cinque i colori, le diagonali almeno tre: nessuna cartella parte avvantaggiata
function newCard(){
  for (;;) {
    const r = mix(), c = mix(), k = mix(), step = 1 + Math.floor(Math.random()*4);
    const card = Array.from({length:25}, (_, i) => k[(r[Math.floor(i/5)]*step + c[i%5]) % 5]);
    if (LINES.slice(10).every(l => new Set(l.map(i => card[i])).size > 2)) return card;
  }
}
const lines = marks => LINES.filter(l => l.every(i => marks.includes(i))).length;
const grid = (card, cell) => `<div class="grid">${card.map((c, i) => cell(NAMES[c], i, mine.marks.includes(i))).join('')}</div>`;
const still = card => grid(card, (c, i, x) => `<i style="background:${COLORS[c]}" class="${x ? 'x' : ''}"></i>`);

/* ---------- Stato: lo tiene chi ospita ---------- */
const HOST = 'host', EXTRA = 10000;        // tempo in più per scrivere dopo la fine del brano
let quizzes = new Map(), due = 0, drawnQuiz = 0, later = null, wrote = 0;
const quiz = () => !$('play').hidden && !$('round').hidden ? quizzes.get(queue[pos]) : null;
let me = HOST, tell = null, g = 0, phase = '', scores = new Map(), net = null, seen = null, offers = [], late = false, ui = {}, opened = '', sent = 0, drawn = '', drawnOut = '';
const ready = new Set();
if (!location.hash) ({g = 0, phase = ''} = read('gara') || {});
const present = () => [HOST, ...story.players.keys()];
const nameOf = id => id === HOST ? story.host() : story.who(id);
const current = () => !$('play').hidden && !$('round').hidden ? scores.get(queue[pos]) : null;
function settle(s, force){
  if (!s || s.list) return;
  const missing = [...s.who].filter(id => !s.ans.has(id) && present().includes(id));
  if (missing.length && !force) return;
  s.list = [...s.who].filter(id => s.ans.has(id) || missing.includes(id)).map(id => ({i:id, n:nameOf(id) || s.names[id], ...(s.ans.get(id) || {ok:null, line:false}), x:s.quiz?.texts.get(id)?.x || ''}));
  for (const r of s.list) if (r.line) story.mark(r.n, 'line');
}
const hostAct = {
  linea(id, x){ linea.act(id, x); },
  pronto(id, x){ if (!phase || x?.g !== g) return; if (!ready.has(id)) { ready.add(id); story.mark(nameOf(id), 'card'); } },
  risultati(id){
    const t = queue[pos];
    if ($('play').hidden || $('round').hidden || spinning || $('card').className !== 'asked' || scores.has(t)) return false;
    const who = new Set(present().filter(i => ready.has(i)));
    scores.set(t, {rid:Date.now(), who, ans:new Map(), names:Object.fromEntries([...who].map(i => [i, nameOf(i)])), list:null, quiz:quizzes.get(t)});
    story.click(nameOf(id), 'Risultati'); settle(scores.get(t)); return true;
  },
  testo(id, x){
    const q = quiz(); if (!q || q.locked || q.id !== x?.id || !(x.k > (q.texts.get(id)?.k || 0))) return;
    q.texts.set(id, {k:x.k, x:String(x.x ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)});
  },
  esito(id, x){
    const s = current();
    if (!s || s.list || s.rid !== x?.rid || !s.who.has(id) || s.ans.has(id)) return;
    s.ans.set(id, {ok:!!x.ok, line:!!x.ok && !!x.line}); story.mark(nameOf(id), 'done'); settle(s);
  }
};
// Quello che tutti possono sapere. I "sì" e i "no" compaiono solo a turno chiuso.
function data(){
  if (lineMode()) return linea.data();
  const s = current(), q = quiz();
  return {g, gp:phase, tleft:q?.lockAt ? Math.max(0, q.lockAt - Date.now()) : null, quiz:q ? {id:q.id, end:!!q.lockAt, list:q.list} : null, folks:present().map(i => ({i, n:nameOf(i), r:ready.has(i), d:!!s?.ans.has(i), k:q?.texts.get(i)?.k || 0})),
    res:s ? {rid:s.rid, who:[...s.who], list:s.list} : null};
}
function act(a, x){ if (tell) tell(a, x); else { hostAct[a](HOST, x); refresh(); } }

/* ---------- Preparazione ---------- */
function deal(){ offers = [...(mine.card ? [mine.card] : []), ...Array.from({length:4}, newCard)].slice(0, 4); drawn = ''; }
$('more').onclick = () => { deal(); refresh(); };
$('choose').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  mine.card = offers[b.dataset.i]; mine.marks = []; save(); drawn = '';
  if (!late) act('pronto', {g:mine.g}); refresh();
};
$('go').onclick = () => {
  if (lineMode()) return linea.go();
  if (tell) { late = false; mine.in = true; save(); act('pronto', {g:mine.g}); return refresh(); }
  phase = 'gioco'; write('gara', {g, phase}); scores = new Map(); quizzes = new Map(); enter(); refresh();
};
$('lobbyback').onclick = () => $('back').onclick();
function lobby(v){
  const host = !tell, all = v.folks, no = all.filter(f => !f.r), key = JSON.stringify([all.map(f => [f.n, f.r]), mine.card, offers, late, host]);
  if (key === drawn) return; drawn = key;
  $('hostpart').hidden = $('lobbyback').hidden = !host; $('lobbytitle').textContent = host ? 'Prepara la partita' : late ? 'Entra in gioco' : 'La partita si prepara';
  $('folkstitle').textContent = 'Giocatori: ' + all.length;
  $('folks').replaceChildren(...all.map(f => {
    const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = f.n + (f.i === me ? ' (tu)' : ''); s.textContent = f.r ? 'Pronto' : 'Sceglie…'; if (f.r) s.className = 'ok'; li.append(b, s); return li;
  }));
  $('choose').innerHTML = offers.map((c, i) => `<button role="radio" aria-checked="${c.join() === mine.card?.join()}" aria-label="Cartella ${i + 1}" data-i="${i}"><div class="grid">${c.map(k => `<i style="background:${COLORS[NAMES[k]]}"></i>`).join('')}</div></button>`).join('');
  const go = $('go'); go.hidden = !host && !late; go.disabled = !mine.card;
  go.className = 'big' + (host && mine.card && no.length ? ' alt' : '');
  go.textContent = !mine.card ? 'Scegli una cartella' : late ? 'Gioca con questa' : no.length ? 'Inizia senza aspettare ' + (no.length === 1 ? no[0].n : no.length + ' giocatori') : 'Inizia la partita';
  $('lobbywait').textContent = host || late ? '' : mine.card ? 'Sei pronto. La partita parte quando chi ospita la avvia.' : 'Tocca una cartella per sceglierla.';
}

/* ---------- Risposta scritta ---------- */
const HINTS = {'Solista?':'Solista o gruppo', 'Prima del 2000?':'Sì o no', 'Decade':'Es. anni ’80', 'Titolo':'Titolo della canzone', 'Nome dell’artista':'Nome dell’artista'};
function sendText(){ clearTimeout(later); later = null; wrote = Date.now(); act('testo', mine.q); }
function reply(){
  const q = seen?.quiz, box = $('reply'), field = $('guess'); box.hidden = !q || !mine.card; if (box.hidden) return;
  if (mine.q?.id !== q.id) { mine.q = {id:q.id, x:'', k:0}; save(); }
  if (drawnQuiz !== q.id) {
    drawnQuiz = q.id; field.value = mine.q.x; const cat = asked.get(queue[pos])[0];
    field.placeholder = HINTS[cat] || 'Es. 1987'; field.inputMode = HINTS[cat] ? 'text' : 'numeric';
  }
  const end = tell ? due : quiz()?.lockAt, left = end ? end - Date.now() : Infinity, shut = !!q.list || left <= 0;
  if (shut && later) sendText();                       // l'ultima lettera scritta in tempo vale
  field.disabled = shut; box.className = !shut && end ? 'hurry' : '';
  const s = Math.ceil(left/1000), note = shut ? 'Tempo scaduto: la risposta non si può più cambiare.' : end ? 'Ancora ' + s + (s === 1 ? ' secondo' : ' secondi') + ' per scrivere.' : 'Puoi scrivere fino a 10 secondi dopo la fine del brano.';
  if ($('replynote').textContent !== note) $('replynote').textContent = note;
  $('answers').hidden = !q.list || !!seen.res;
}
$('guess').oninput = () => { mine.q.x = $('guess').value; mine.q.k++; save(); if (!tell) return sendText(); later ||= setTimeout(sendText, 350); };
$('guess').onkeydown = e => { if (e.key === 'Enter') $('guess').blur(); };
$('answers').onclick = () => { drawnOut = ''; $('outcome').showModal(); refresh(); };
setInterval(() => {
  if ($('play').hidden || $('round').hidden) return;
  const q = tell ? null : quiz();
  if (q?.lockAt && !q.list && Date.now() >= q.lockAt + (story.players.size ? 800 : 0)) {   // un attimo per far arrivare le ultime risposte
    q.list = present().filter(i => ready.has(i)).map(i => ({i, n:nameOf(i), x:q.texts.get(i)?.x || ''})); q.locked = true; refresh();
  }
  reply();
}, 200);

/* ---------- Risultati ---------- */
function buttons(){
  if ($('round').hidden) return;
  if (!tell) seen = data();
  reply();
  const res = seen?.res, up = $('card').className === 'asked', done = !!res?.list, shut = !!seen?.quiz?.list;
  $('reveal').hidden = up; $('again').hidden = (up || shut) && !done; $('again').className = done ? '' : 'alt';
  $('results').hidden = !up; $('results').className = done ? 'alt done' : ''; $('results').textContent = done ? 'Vedi risultati' : 'Risultati';
  $('prev').hidden = pos <= 0 || ((!!res || shut) && !done);
}
$('results').onclick = () => { if (seen?.res) { drawnOut = ''; $('outcome').showModal(); refresh(); } else act('risultati'); };
$('outcome').addEventListener('click', e => {
  const b = e.target.closest('button'), res = seen?.res; if (!b) return;
  if (b.id === 'closeout') return $('outcome').close();
  if (b.id === 'showit') return $('reveal').click();
  if (b.id === 'askres') return act('risultati');
  if (!res) return;
  const cat = NAMES.indexOf(asked.get(queue[pos])[2]), free = mine.card.flatMap((c, i) => c === cat && !mine.marks.includes(i) ? [i] : []);
  if (b.dataset.ok) ui = {rid:res.rid, ok:b.dataset.ok === '1', cell:null};
  else if (b.dataset.cell && free.includes(+b.dataset.cell)) ui.cell = +b.dataset.cell;
  else if (b.id === 'confirm') {
    const before = lines(mine.marks);
    if (ui.ok && ui.cell !== null) mine.marks.push(ui.cell);
    mine.ans = {rid:res.rid, ok:ui.ok, cell:ui.ok ? ui.cell : null, line:lines(mine.marks) > before}; save();
    sent = Date.now(); act('esito', mine.ans);
  }
  else if (b.id === 'force') { settle(current(), true); }
  else if (b.id === 'rematch') { $('outcome').close(); return create(true); }
  drawnOut = ''; refresh();
});
const esc = t => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML; };
const and = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a.at(-1) : a[0];
const rows = (list, side) => `<ul id="scores">${list.map(r => `<li><span>${esc(r.n)}<i${r.x ? '' : ' class="none"'}>${r.x ? esc(r.x) : 'Non ha scritto nulla'}</i></span>${side ? side(r) : ''}</li>`).join('')}</ul>`;
const factOf = (cat, up) => `<div id="fact"><b>${esc(cat[0])}${up && $('answer').textContent ? ': ' + esc($('answer').textContent) : ''}</b>${up ? esc([$('artist').textContent, $('year').textContent, $('title').textContent].join(' · ')) : ''}</div>`;
// Tempo scaduto: le risposte di tutti si aprono da sole, una volta
function replies(box, q){
  if (mine.saw !== q.id) { mine.saw = q.id; save(); drawnOut = ''; if (!box.open && mine.card) box.showModal(); }
  if (!box.open) return;
  const up = $('card').className === 'asked', cat = asked.get(queue[pos]), key = JSON.stringify([q, up]); if (key === drawnOut) return; drawnOut = key;
  box.style.setProperty('--cat', COLORS[cat[2]]);
  $('outbox').innerHTML = `<h2>Le risposte</h2>${factOf(cat, up)}${rows(q.list)}
<button id="${up ? 'askres' : 'showit'}" class="big" autofocus>${up ? 'Risultati' : 'Rivela'}</button><button id="closeout" class="link">Torna alla canzone</button>`;
}
function outcome(v){
  const box = $('outcome'), res = v.res, q = v.quiz;
  if ((!res && !q?.list) || $('play').hidden || !asked.get(queue[pos])) { if (box.open) box.close(); return; }
  if (!res) return replies(box, q);
  if (res.list && mine.ans?.rid === res.rid && mine.ans.cell !== null) {          // turno chiuso senza la mia risposta: la crocetta non vale
    const r = res.list.find(r => r.i === me); if (!r || r.ok === null) { mine.marks = mine.marks.filter(i => i !== mine.ans.cell); mine.ans.cell = null; save(); }
  }
  const step = res.rid + (res.list ? 'b' : 'a');
  if (opened !== step) {
    opened = step;                                   // si apre da sola una volta, e solo a chi gioca questo turno
    if (!box.open && res.who.includes(me) && !(res.list && mine.seen >= res.rid)) box.showModal();
  }
  if (box.open && res.list && !(mine.seen >= res.rid)) { mine.seen = res.rid; save(); }
  if (!box.open) return;
  if (ui.rid !== res.rid) ui = {rid:res.rid, ok:null, cell:null};
  const answered = mine.ans?.rid === res.rid, part = res.who.includes(me), wait = v.folks.filter(f => res.who.includes(f.i) && !f.d).map(f => f.n);
  const key = JSON.stringify([res, ui, answered, wait]); if (key === drawnOut) return; drawnOut = key;
  const cat = asked.get(queue[pos]), color = cat[2], k = NAMES.indexOf(color);
  box.style.setProperty('--cat', COLORS[color]);
  const fact = factOf(cat, true);
  let html;
  if (res.list) {
    const win = res.list.filter(r => r.line).map(r => r.n);
    html = `<h2>Risultati</h2>${win.length ? `<p id="winner">${esc(and(win))} ${win.length > 1 ? 'fanno' : 'fa'} linea!</p>` : ''}${fact}
${rows(res.list, r => `<b>${r.ok === null ? 'Non confermato' : r.ok ? '✓ Indovinato' : '✕ Sbagliato'}</b>`)}
<button id="closeout" class="big" autofocus>Continua</button>${!tell && win.length ? '<button id="rematch" class="big alt">Nuova partita</button>' : ''}`;
  } else if (answered || !part) {
    html = `<h2>${part ? 'Risposta registrata' : 'Risultati'}</h2><p role="status">I risultati escono quando hanno risposto tutti.${wait.length ? ' Manca' + (wait.length > 1 ? 'no' : '') + ' ancora ' + esc(and(wait)) + '.' : ''}</p>${tell ? '' : '<button id="force" class="link">Chiudi il turno senza aspettare</button>'}`;
  } else {
    const free = mine.card.some((c, i) => c === k && !mine.marks.includes(i));
    const ask = !ui.ok ? '' : free ? `<p>Barra una casella ${color}.</p>` + grid(mine.card, (c, i, x) => {
      const can = c === color && !x;
      return `<button data-cell="${i}" ${can ? '' : 'disabled'} class="${x || ui.cell === i ? 'x ' : ''}${can ? 'free ' : ''}${ui.cell === i ? 'sel' : ''}" style="background:${COLORS[c]}" aria-label="Riga ${Math.floor(i/5) + 1}, colonna ${i%5 + 1}, ${c}${x ? ', già barrata' : ''}"></button>`;
    }) : `<p>Hai già barrato tutte le caselle ${MANY[color]}: questo turno non ne aggiungi.</p>`;
    html = `<h2>Hai indovinato?</h2>${fact}<p>La tua risposta: <b>${mine.q?.x.trim() ? esc(mine.q.x.trim()) : 'nessuna'}</b></p><div id="yesno"><button data-ok="1" aria-pressed="${ui.ok === true}">Sì</button><button data-ok="0" aria-pressed="${ui.ok === false}">No</button></div>
<div id="pickcell">${ask}</div><button id="confirm" class="big" ${ui.ok === false || (ui.ok && (!free || ui.cell !== null)) ? '' : 'disabled'}>Conferma</button>`;
  }
  $('outbox').innerHTML = html;
}

/* ---------- Disegno, uguale per chi ospita e per gli invitati ---------- */
let mineKey = '';
function refresh(){
  document.body.classList.toggle('linea', lineMode());
  if (lineMode()) return linea.refresh();
  const v = tell ? seen : (seen = data()); if (!v) return;
  if (!$('lobby').hidden) lobby(v);
  $('mine').hidden = !mine.card || $('play').hidden;
  const key = JSON.stringify([mine.card, mine.marks]);
  if (key !== mineKey && mine.card) { mineKey = key; $('minegrid').innerHTML = still(mine.card); }
  buttons(); outcome(v);
}
function fresh(id){ mine = {g:id, card:null, marks:[], ans:null}; save(); ui = {}; deal(); }

/* ---------- Comandi di chi ospita ---------- */
function create(again){
  if (lineMode()) return linea.create(again, net);
  if (again || !phase) {
    if (again && !$('play').hidden) { halt(); stopWheel(); queue = queue.slice(pos + 1).concat(shuffle(queue.slice(0, pos + 1))); }   // prima i brani non ancora usciti
    g = Date.now(); phase = 'lobby'; ready.clear(); fresh(g); write('gara', {g, phase});
  }
  if (!offers.length) deal();
  if (mine.card) ready.add(HOST);
  scores = new Map(); quizzes = new Map();
  if (phase === 'gioco' && mine.card) { enter(); return refresh(); }
  show('lobby'); drawn = ''; $('hostpart').querySelector('input').value = story.name(); scrollTo(0, 0); refresh(); net?.lobby();
}
function label(){ const p = linea.picked() ? linea.phase() : phase; $('start').textContent = p === 'gioco' ? 'Riprendi la partita' : p ? 'Continua' : 'Crea la partita'; $('fresh').hidden = !p; }
if (!location.hash && mine.g !== g) mine = {g, card:null, marks:[], ans:null};
label();

return {data, refresh, buttons, create, label, act:hostAct,
  busy(){ if (lineMode()) return false; const r = tell ? seen?.res : current(); return !!r && !r.list; },
  again(t){ scores.delete(t); quizzes.set(t, {id:Date.now(), texts:new Map(), lockAt:0, locked:false, list:null}); },
  // Da qui parte il conto degli ultimi secondi per scrivere
  ended(){ if (lineMode()) return linea.ended(); const q = quiz(); if (q && !q.lockAt) q.lockAt = Date.now() + EXTRA; },
  // Con "Rivela" si smette subito di scrivere
  shut(){ const q = tell ? null : quiz(); if (q && !q.list) q.lockAt = Math.min(q.lockAt || Infinity, Date.now()); },
  gone(id){ ready.delete(id); for (const s of scores.values()) settle(s); },
  connect(n){ net = n; },
  /* invitati */
  guest(id, send){ linea.guest(id, send); me = id; tell = send; if (!mine.card) mine.g = 0; },
  // Vero se in questo momento tocca alla schermata di preparazione
  receive(v){
    if (v.films) return linea.receive(v);
    seen = v; due = v.tleft === null || v.tleft === undefined ? 0 : Date.now() + v.tleft;
    if (v.g && v.g !== mine.g) fresh(v.g);
    const f = v.folks?.find(f => f.i === me), old = Date.now() - sent > 1200;
    late = v.gp === 'gioco' && !mine.in && !f?.r;
    if (v.gp === 'lobby' && mine.in) { mine.in = false; save(); }
    if (f?.r && v.gp === 'gioco' && !mine.in) { mine.in = true; save(); }
    if (old && f && !f.r && mine.card && !late && v.g) { sent = Date.now(); tell('pronto', {g:mine.g}); }           // messaggi persi: li rimando
    if (old && f && !f.d && v.res && !v.res.list && mine.ans?.rid === v.res.rid) { sent = Date.now(); tell('esito', mine.ans); }
    if (f && v.quiz && !v.quiz.list && mine.q?.id === v.quiz.id && f.k < mine.q.k && !later && Date.now() - wrote > 1200) sendText();
    if (v.phase !== 'lobby' && !(late && (v.phase === 'wheel' || v.phase === 'round'))) return false;
    if (!offers.length) deal();
    if ($('lobby').hidden) { show('lobby'); drawn = ''; scrollTo(0, 0); }
    return true;
  }};
})();
