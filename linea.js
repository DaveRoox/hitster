/* Linea del tempo: il gioco della playlist Film & Serie TV (regole di Hitster Original).
   A turno si mette la canzone nella propria linea; gli altri possono rubarla puntando una moneta. Vince chi arriva a 10 carte.
   Lo stato lo tiene chi ospita; gli invitati mandano solo le mosse. */
const linea = (() => {
const GOAL = 10, FIRST = 2, MAX = 5, PRICE = 3;       // carte per vincere; monete iniziali, massime e prezzo di una carta
const WAIT = 15000, EXTRA = 10000;                    // tempo per dire HITSTER; tempo per scrivere dopo la fine del brano
const HOST = 'host';
const esc = t => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML.replace(/"/g, '&quot;'); };
const coin = n => n + (n === 1 ? ' moneta' : ' monete');

document.head.insertAdjacentHTML('beforeend', `<style>
.linea :is(#spinner,#levels,#reply,.ctrl,#mine,#prev,#count,#choose,#more){display:none!important}
.linea #lobby :is(#hostpart+h3,#hostpart+h3+p){display:none}body:not(.linea) :is(#line,#tlintro){display:none}
/* Da coperta la carta è bassa, così la linea resta a portata di dito */
.linea #card.off{height:140px;min-height:0;margin-bottom:14px}.linea #card.off::after{font-size:84px}
#line h3,#tlintro h3{font:400 18px/1.2 var(--show);margin:0 0 10px}
#tlnote{margin:0 0 12px}#tlnote.good,#tlnote.bad{padding:12px 14px;border-radius:12px;color:var(--ink);font-weight:700;background:#5fd07f}#tlnote.bad{background:#ff9d8c}
#strip{display:flex;align-items:stretch;gap:4px;overflow-x:auto;overscroll-behavior-x:contain;margin:0 -20px 14px;padding:4px 20px 10px}
#strip::before,#strip::after{content:"";margin:auto}
.tc{flex:none;width:86px;min-height:104px;padding:9px 6px;border-radius:12px;background:var(--card);color:var(--ink);text-align:center;font-size:12px;line-height:1.2;overflow-wrap:anywhere}
.tc b{display:block;font:400 23px/1.2 var(--show)}.tc span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.tc.new{background:var(--lamp);display:grid;place-content:center}.tc.new b{font-size:40px}.tc.ok{background:#5fd07f}.tc.no{background:#ff9d8c}.tc.no b{text-decoration:line-through}
.gap{flex:none;width:44px;min-height:104px;padding:0;border-radius:12px;box-shadow:none;background:none;border:2px dashed var(--lamp);color:var(--lamp);font-size:24px}.gap:active:not(:disabled){transform:none;box-shadow:none}
.bet{flex:none;align-self:center;width:62px;text-align:center;font-size:12px;line-height:1.2;font-weight:700;overflow-wrap:anywhere}.bet::before,.coins i{content:"";display:block;width:34px;height:34px;margin:0 auto 4px;border-radius:50%;background:var(--hot);border:4px double var(--card)}
.bet.mine::before{background:var(--lamp);border-color:var(--ink)}
#tlbtns{display:grid;gap:14px;margin:0 0 20px}#tlbtns .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}#tlbtns .main{font:400 19px/1.2 var(--show);min-height:58px}
#tlans{margin:0 0 20px}#tlans label:first-child{margin-top:0}#tlans p{margin:8px 0 0}#tlans.hurry p{color:var(--lamp);font-weight:800}#tlans input:disabled{opacity:.7}
#tlall{list-style:none;padding:0;margin:0 0 20px}#tlall li{margin:0;padding:10px 0;border-bottom:1px solid var(--line)}#tlall .top{display:flex;justify-content:space-between;gap:12px;font-weight:700;overflow-wrap:anywhere}#tlall .off{opacity:.55}
.coins{display:flex;gap:3px;flex:none;align-items:center}.coins i{width:18px;height:18px;margin:0;border-width:3px}#tlall small{display:block;font-size:15px;font-variant-numeric:tabular-nums;opacity:.85}
#tlintro{margin:0 0 20px}#tlintro fieldset{border:0;padding:0;margin:14px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:var(--deep)}#tlintro button{background:none;box-shadow:none;transform:none;color:var(--card);font-weight:600;padding:8px}#tlintro [aria-pressed=true]{background:var(--card);color:var(--ink);font-weight:800}
</style>`);
$('reply').insertAdjacentHTML('beforebegin', `<div id="line"><p id="tlnote" role="status"></p><h3 id="tlname"></h3><div id="strip" role="group" aria-label="Linea del tempo"></div><div id="tlbtns"></div>
<div id="tlans" hidden><label for="tltitle">Titolo della canzone</label><input id="tltitle" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><label for="tlartist">Artista, film o serie</label><input id="tlartist" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><p class="small"></p></div>
<h3>Giocatori</h3><ul id="tlall"></ul></div>`);

const read = () => { try { return JSON.parse(sessionStorage.linea); } catch { return null; } };
const save = () => { try { S ? sessionStorage.linea = JSON.stringify(S) : sessionStorage.removeItem('linea'); } catch {} };

/* ---------- Stato: lo tiene chi ospita ---------- */
let S = location.hash ? null : read(), lockAt = 0, openAt = 0;
const here = () => [HOST, ...story.players.keys()];
const nameOf = id => id === HOST ? story.host() : here().includes(id) ? story.who(id) : S.p[id]?.n || 'Un giocatore';
const live = () => S?.phase === 'gioco' && !$('play').hidden;
const locked = () => !!lockAt && Date.now() >= lockAt;
const byYear = (a, b) => a.year - b.year;
const fits = (line, gap, year) => (!gap || line[gap - 1].year <= year) && (gap === line.length || year <= line[gap].year);
const toCard = t => { const c = cardOf(t); return {year:+c.year, title:c.title, artist:c.artist, film:c.film || '', uri:t.uri}; };
const dated = t => /^\d{4}$/.test(cardOf(t).year);
function take(){
  if (!queue[pos + 1]) { const old = queue.splice(0, pos); pos = 0; queue.push(...shuffle(old)); }     // mazzo finito: tornano le canzoni già uscite
  return toCard(queue.splice(pos + 1, 1)[0]);
}
// Chi entra a partita iniziata riceve la sua prima carta e gioca per ultimo
function enroll(){
  for (const id of here()) {
    if (!S.p[id]) { S.p[id] = {n:'', cards:[take()], coins:S.coins ? FIRST : 0}; S.order.push(id); save(); }
    S.p[id].n = nameOf(id);
  }
}
// Chi può ancora puntare: è in partita, ha una moneta, non ha già deciso e c'è un posto libero
const undecided = () => {
  const free = S.p[S.who].cards.length - S.bets.length;       // i punti sono uno più delle carte, e uno è già preso
  return !S.coins || free < 1 ? [] : here().filter(i => i !== S.who && S.p[i]?.coins > 0 && !S.pass.includes(i) && !S.bets.some(b => b.i === i));
};
const ready = () => S.stage === 'sfida' && (Date.now() >= openAt || !undecided().length);
const asking = () => S.stage === 'scoperta' && S.ask && S.yes === null && here().includes(S.who);
function song(){ S.gap = null; S.words = {a:'', b:'', k:0}; lockAt = 0; load(pos + 1, LINEA); save(); }
function newTurn(){ Object.assign(S, {stage:'ascolto', bets:[], pass:[], res:null, ask:false, yes:null}); song(); }
function next(){
  const at = S.order.indexOf(S.who), on = here();
  S.who = [...S.order.slice(at + 1), ...S.order.slice(0, at + 1)].find(i => on.includes(i)) || HOST; newTurn();
}
function add(id, card){
  if (card) S.p[id].cards = [...S.p[id].cards, card].sort(byYear);
  if (S.p[id].cards.length >= GOAL && S.phase === 'gioco') { S.phase = 'fine'; S.win = id; halt(); mark(nameOf(id), 'win'); }
}
function uncover(){
  const p = S.p[S.who], card = toCard(queue[pos]), ok = fits(p.cards, S.gap, card.year);
  const good = ok ? [] : S.bets.filter(b => fits(p.cards, b.gap, card.year)), thief = good[0]?.i || null;
  S.res = {ok, thief, year:card.year, title:card.title, line:p.cards.slice()}; S.stage = 'scoperta';
  for (const b of good) S.p[b.i].coins++;                      // chi ha visto giusto riprende la moneta, chi sbaglia la perde
  S.ask = S.coins && !!S.words.a && !!S.words.b; lockAt = Date.now();
  if (ok) { p.cards.splice(S.gap, 0, card); mark(nameOf(S.who), 'got'); add(S.who); }
  else if (thief) { mark(nameOf(thief), 'stole'); add(thief, card); }
  reveal();
  if (queue[pos + 1]) ritornello.of(queue[pos + 1], Math.min(CLIP, queue[pos + 1].duration_ms));   // intanto cerca il prossimo ritornello
}
const LABEL = {metti:'Conferma posizione', cambia:'Cambia canzone', compra:'Compra una carta', punta:'HITSTER!', passo:'Passo', rivela:'Rivela', avanti:'Prossimo turno', passa:'Passa il turno'};
const MOVES = {
  gap(id, x, p){ if (id !== S.who || S.stage !== 'ascolto' || !(x.gap >= 0 && x.gap <= p.cards.length)) return false; S.gap = Math.floor(x.gap); },
  metti(id){ if (id !== S.who || S.stage !== 'ascolto' || S.gap === null) return false; S.stage = 'sfida'; openAt = Date.now() + WAIT; },
  cambia(id, x, p){ if (id !== S.who || S.stage !== 'ascolto' || p.coins < 1) return false; p.coins--; song(); },
  compra(id, x, p){
    if (S.stage === 'sfida' || p.coins < PRICE) return false;
    p.coins -= PRICE; if (id === S.who && S.stage === 'ascolto') S.gap = null; add(id, take());
  },
  punta(id, x, p){
    const gap = Math.floor(x.gap);
    if (S.stage !== 'sfida' || !undecided().includes(id) || !(gap >= 0 && gap <= S.p[S.who].cards.length) || gap === S.gap || S.bets.some(b => b.gap === gap)) return false;
    p.coins--; S.bets.push({i:id, gap});
  },
  passo(id){ if (S.stage !== 'sfida' || !undecided().includes(id)) return false; S.pass.push(id); },
  rivela(){ if (!ready()) return false; uncover(); },
  testo(id, x){ if (id !== S.who || S.stage === 'scoperta' || locked() || !(x.k > S.words.k)) return false; const c = t => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, 80); S.words = {a:c(x.a), b:c(x.b), k:x.k}; },
  esito(id, x, p){ if (id !== S.who || !asking()) return false; S.yes = !!x.ok; if (x.ok) p.coins = Math.min(MAX, p.coins + 1); mark(nameOf(id), x.ok ? 'coin' : 'done'); },
  avanti(id){ if (S.stage !== 'scoperta' || (asking() && id !== HOST)) return false; next(); },
  passa(){ if (here().includes(S.who) || S.stage === 'scoperta') return false; for (const b of S.bets) S.p[b.i].coins++; next(); }
};
let marks = [];
const mark = (n, k) => marks.push([n, k]);          // gli esiti si annunciano dopo il pulsante che li ha causati
function act(id, x){
  if (!live() || !x || x.t !== turn || !S.p[id] || !Object.hasOwn(MOVES, x.do)) return;
  marks = []; if (MOVES[x.do](id, x, S.p[id]) === false) return;
  if (LABEL[x.do]) story.click(nameOf(id), LABEL[x.do]);
  for (const m of marks) story.mark(...m);
  save();
}
// Quello che tutti possono sapere: mai la canzone in ascolto, e le parole scritte solo quando non si possono più cambiare
function data(){
  if (!S) return {gp:''};
  if (live()) enroll();
  const on = here(), base = {gp:S.phase, folks:on.map(i => ({i, n:nameOf(i)})), tl:{coins:S.coins}};
  if (S.phase === 'lobby') return base;
  const shut = locked() || S.stage === 'scoperta';
  return {...base, tleft:lockAt ? Math.max(0, lockAt - Date.now()) : null, sleft:S.stage === 'sfida' ? Math.max(0, openAt - Date.now()) : null,
    tl:{coins:S.coins, who:S.who, stage:S.stage, gap:S.gap, bets:S.bets, res:S.res, can:ready(), todo:S.stage === 'sfida' ? undecided() : [], ask:asking(), yes:S.yes, shut, k:S.words.k, words:shut ? S.words : null, win:S.win || null,
      ps:S.order.map(i => ({i, n:nameOf(i), c:S.p[i].coins, l:S.p[i].cards.map(({year, title}) => ({year, title})), on:on.includes(i)}))}};
}

/* ---------- Preparazione ---------- */
let me = HOST, tell = null, seen = null, drawn = '', drawnStrip = '', due = 0, openEnd = 0, steal = null, mine = {t:-1, a:'', b:'', k:0}, sent = 0, later = null, party = '', face = '';
function lobby(v){
  const host = !tell, key = JSON.stringify([v.folks, v.tl.coins, host]); if (key === drawn) return; drawn = key;
  if (!$('tlintro')) $('folkstitle').insertAdjacentHTML('beforebegin', '<div id="tlintro"></div>');
  $('tlintro').innerHTML = `<h3>Linea del tempo</h3><p class="small">Con questa playlist si gioca senza ruota e senza cartelle. Ognuno parte con una canzone e a turno mette le altre in ordine di anno. Vince chi arriva per primo a ${GOAL} carte.</p>
${host ? `<fieldset aria-label="Monete"><button data-coins="1" aria-pressed="${v.tl.coins}">Con monete</button><button data-coins="0" aria-pressed="${!v.tl.coins}">Senza monete</button></fieldset>` : ''}
<p class="small" style="margin:10px 0 0">${v.tl.coins ? `Con le monete si rubano, si cambiano e si comprano canzoni. Se ne hanno ${FIRST} all’inizio, ${MAX} al massimo.` : 'Senza monete è più semplice: si mettono solo le canzoni in ordine.'}</p>`;
  $('hostpart').hidden = $('lobbyback').hidden = !host; $('lobbytitle').textContent = host ? 'Prepara la partita' : 'La partita si prepara';
  $('folkstitle').textContent = 'Giocatori: ' + v.folks.length;
  $('folks').innerHTML = v.folks.map(f => `<li><b>${esc(f.n)}${f.i === me ? ' (tu)' : ''}</b><span class="ok">Pronto</span></li>`).join('');
  $('go').hidden = !host; $('go').disabled = false; $('go').className = 'big'; $('go').textContent = 'Inizia la partita';
  $('lobbywait').textContent = host ? '' : 'La partita parte quando chi ospita la avvia.';
}
document.addEventListener('click', e => {
  const c = e.target.closest?.('[data-coins]');
  if (c && S?.phase === 'lobby') { S.coins = c.dataset.coins === '1'; save(); refresh(); }
  if (e.target.id === 'tlagain') { $('outcome').close(); create(true); }
});
let net = null;
function create(again, n){
  net = n || net;
  if (again && !$('play').hidden) { halt(); queue = queue.slice(pos + 1).concat(shuffle(queue.slice(0, pos + 1))); }
  queue = queue.filter(dated);
  if (S?.phase === 'gioco' && !again) return resume();
  if (again || S?.phase !== 'lobby') S = {phase:'lobby', coins:S?.coins ?? true, order:[], p:{}, who:HOST, stage:'', gap:null, bets:[], pass:[], res:null, ask:false, yes:null, words:{a:'', b:'', k:0}, win:null};
  save(); show('lobby'); drawn = ''; $('hostpart').querySelector('input').value = story.name(); scrollTo(0, 0); refresh(); net?.lobby();
}
function open(){ show('play'); keepAwake(); stopWheel(); pos = -1; asked = new Map(); drawn = drawnStrip = ''; scrollTo(0, 0); }
function go(){
  open(); S.phase = 'gioco'; enroll();
  S.who = S.order.reduce((a, b) => S.p[b].cards[0].year < S.p[a].cards[0].year ? b : a);      // comincia chi ha la canzone più vecchia
  newTurn(); refresh();
}
// Pagina ricaricata o playlist riaperta: stesse linee, stesso turno, canzone nuova
function resume(){
  const used = new Set(Object.values(S.p).flatMap(p => p.cards.map(c => c.uri))); queue = queue.filter(t => !used.has(t.uri));
  open(); if (S.stage === 'scoperta') next(); else { for (const b of S.bets) S.p[b.i].coins++; newTurn(); }
  refresh();
}

/* ---------- Schermata di gioco, uguale per chi ospita e per gli invitati ---------- */
const send = x => { x = {...x, t:tell ? seen.turn : turn}; if (tell) tell('linea', x); else { act(HOST, x); refresh(); } };
const place = (l, i) => !i ? 'Prima del ' + l[0].year : i === l.length ? 'Dopo il ' + l[i - 1].year : `Tra ${l[i - 1].year} e ${l[i].year}`;
function strip(v, t, my, picking){
  const p = t.ps.find(q => q.i === t.who), shown = t.stage === 'scoperta', line = shown ? t.res.line : p.l, pick = steal ? steal.gap : t.gap;
  const key = JSON.stringify([line, t.gap, t.bets, t.res, picking, steal, my, p.n]); if (key === drawnStrip) return; drawnStrip = key;
  const names = Object.fromEntries(t.ps.map(q => [q.i, q.n])), free = i => i !== t.gap && !t.bets.some(b => b.gap === i);
  let html = '';
  for (let i = 0; i <= line.length; i++) {
    const bet = t.bets.find(b => b.gap === i);
    if (t.gap === i) html += shown ? `<div class="tc ${t.res.ok ? 'ok' : 'no'}"><b>${t.res.year}</b><span>${esc(t.res.title)}</span></div>` : `<div class="tc new" aria-label="La canzone va qui"><b>?</b></div>`;
    else if (bet) html += `<div class="bet">${esc(names[bet.i])}</div>`;
    else if (steal && steal.gap === i) html += '<div class="bet mine">La tua moneta</div>';
    else if (picking && (picking === 'own' || free(i))) html += `<button class="gap" data-gap="${i}" aria-label="${place(line, i)}">+</button>`;
    if (line[i]) html += `<div class="tc"><b>${line[i].year}</b><span>${esc(line[i].title)}</span></div>`;
  }
  const box = $('strip'), was = box.scrollLeft, focus = box.contains(document.activeElement);
  $('tlname').textContent = my ? 'La tua linea' : 'La linea di ' + p.n; box.innerHTML = html; box.scrollLeft = was;
  const at = box.querySelector('.new,.mine,.ok,.no');
  if (at && pick !== null) { const r = at.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.left < b.left + 40 || r.right > b.right - 40) box.scrollLeft += r.left + r.width/2 - b.left - b.width/2; }
  if (focus) box.querySelector('.gap')?.focus({preventScroll:true});
}
$('strip').onclick = e => {
  const b = e.target.closest('.gap'); if (!b) return; const gap = +b.dataset.gap;
  if (steal) { steal.gap = gap; refresh(); } else send({do:'gap', gap});
};
$('tlbtns').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset.do;
  if (d === 'hitster') { steal = {t:tell ? seen.turn : turn, gap:null}; refresh(); }
  else if (d === 'annulla') { steal = null; refresh(); }
  else if (d === 'punta') { const gap = steal?.gap; steal = null; send({do:'punta', gap}); }
  else if (d === 'si' || d === 'no') send({do:'esito', ok:d === 'si'});
  else { if (tell) { b.disabled = true; setTimeout(() => { b.disabled = false; }, 1500); } send({do:d}); }
};
const btn = (d, text, cls = '', off) => `<button data-do="${d}" class="${cls}"${off ? ' disabled' : ''}>${text}</button>`;
function paint(v){
  const t = v.tl, id = tell ? v.turn : turn, my = t.who === me, p = t.ps.find(q => q.i === t.who), i = t.ps.find(q => q.i === me), who = esc(p.n), over = v.gp === 'fine';
  if (steal && (steal.t !== id || t.stage !== 'sfida' || !t.todo.includes(me) || steal.gap === t.gap || t.bets.some(b => b.gap === steal.gap))) steal = steal.t === id && t.todo.includes(me) && t.stage === 'sfida' ? {t:id, gap:null} : null;
  const step = id + (t.stage === 'scoperta' ? 'b' : 'a'); if (step !== face) { face = step; scrollTo(0, 0); }     // turno nuovo o carta scoperta: si torna alla carta
  $('question').textContent = my ? 'Tocca a te' : 'Turno di ' + p.n;
  $('answer').textContent = t.stage === 'scoperta' ? (t.res.ok ? 'Giusto' : 'Sbagliato') : '';
  const wait = t.todo.filter(x => x !== me).map(x => t.ps.find(q => q.i === x).n), left = Math.ceil((openEnd - Date.now())/1000);
  let note = '', cls = '', html = '';
  if (!p.on && t.stage !== 'scoperta' && !over) { note = `${who} non è più in partita.`; html = btn('passa', 'Passa il turno', 'main'); }
  else if (t.stage === 'ascolto') {
    note = over ? '' : my ? (t.gap === null ? 'Ascolta e tocca <b>+</b> nel punto dove va la canzone.' : 'Puoi ancora cambiare punto, poi conferma.') : `${who} ascolta e sceglie dove mettere la canzone.`;
    if (my && !over) html = btn('metti', 'Conferma posizione', 'main', t.gap === null) + (t.coins && i.c ? btn('cambia', 'Cambia canzone (1 moneta)', 'alt') : '');
  } else if (t.stage === 'sfida') {
    if (steal) { note = 'Tocca <b>+</b> nel punto giusto secondo te. Se hai ragione rubi la carta, se sbagli perdi la moneta.'; html = btn('punta', 'Punta la moneta', 'main', steal.gap === null) + btn('annulla', 'Annulla', 'link'); }
    else if (t.todo.includes(me)) { note = `${who} ha messo la canzone. Secondo te è nel posto sbagliato?`; html = `<div class="two">${btn('hitster', 'HITSTER!', 'main')}${btn('passo', 'Passo', 'alt')}</div>` + (t.can ? btn('rivela', 'Rivela', 'alt') : ''); }
    else { note = t.can ? 'Tutto pronto: scoprite la carta.' : `Può ancora dire HITSTER: ${wait.map(esc).join(', ')}.${left > 0 ? ` Rivela si sblocca tra ${left} s.` : ''}`; html = btn('rivela', 'Rivela', 'main', !t.can); }
  } else if (t.stage === 'scoperta') {
    const thief = t.ps.find(q => q.i === t.res.thief);
    cls = t.res.ok ? 'good' : 'bad';
    note = t.res.ok ? (my ? 'Posizione giusta: la carta è tua.' : `Posizione giusta: la carta resta a ${who}.`) : thief ? `Posizione sbagliata: ${thief.i === me ? 'rubi tu la carta!' : esc(thief.n) + ' ruba la carta!'}` : 'Posizione sbagliata: la carta si scarta.';
    if (over) ;
    else if (t.ask && my) html = `<p style="margin:0">Hai indovinato sia il titolo sia l’artista (o il film)?<br>Hai scritto: <b>${esc(t.words.a)}</b> · <b>${esc(t.words.b)}</b></p><div class="two">${btn('si', 'Sì')}${btn('no', 'No')}</div>`;
    else if (t.ask) html = `<p style="margin:0">Aspettiamo che ${who} dica se ha indovinato titolo e artista.</p>${tell ? '' : btn('avanti', 'Vai avanti senza aspettare', 'link')}`;
    else html = (t.yes ? `<p style="margin:0">${my ? 'Guadagni' : who + ' guadagna'} una moneta per titolo e artista${p.c === MAX ? ` (${MAX} è il massimo)` : ''}.</p>` : '') + btn('avanti', 'Prossimo turno', 'main');
  }
  if (t.shut && t.words && (t.words.a || t.words.b) && !(t.ask && my)) note += `${note ? '<br>' : ''}${my ? 'Hai' : who + ' ha'} scritto: <b>${esc(t.words.a || '–')}</b> · <b>${esc(t.words.b || '–')}</b>`;
  if (!over && t.coins && t.stage !== 'sfida' && i?.c >= PRICE) html += btn('compra', `Compra una carta (${PRICE} monete)`, 'alt');
  if (over && !tell) html = '<button id="tlagain" class="main">Nuova partita</button>';
  strip(v, t, my, over ? '' : steal ? 'steal' : my && t.stage === 'ascolto' ? 'own' : '');
  const all = t.ps.map(q => `<li class="${q.on ? '' : 'off'}"><div class="top"><span>${esc(q.n)}${q.i === me ? ' (tu)' : ''}${q.on ? '' : ' · assente'}</span><span class="coins" ${t.coins ? `role="img" aria-label="${coin(q.c)}"` : ''}>${'<i></i>'.repeat(q.c)}</span></div><small>${q.l.length} di ${GOAL}: ${q.l.map(c => c.year).join(' · ')}</small></li>`).join('');
  const key = JSON.stringify([note, cls, html, all]);
  if (key !== drawn) { drawn = key; $('tlnote').innerHTML = note; $('tlnote').className = cls; $('tlnote').hidden = !note; $('tlbtns').innerHTML = html; $('tlbtns').hidden = !html; $('tlall').innerHTML = all; }
  words(t, id, my && !over);
  if (over && party !== t.win + id) {
    party = t.win + id; const w = t.ps.find(q => q.i === t.win);
    $('outcome').style.setProperty('--cat', 'var(--lamp)');
    $('outbox').innerHTML = `<h2>Fine partita</h2><p id="winner">${t.win === me ? 'Hai vinto!' : esc(w.n) + ' vince!'}</p><p>Linea completa: ${w.l.map(c => c.year).join(' · ')}</p><button id="closeout" class="big" autofocus>Guarda le linee</button>${tell ? '' : '<button id="tlagain" class="big alt">Nuova partita</button>'}`;
    if (!$('outcome').open) $('outcome').showModal();
  }
  if (!over && $('outcome').open) $('outcome').close();
}
// Titolo e artista li scrive solo chi è di turno, fino a 10 secondi dopo la fine del brano
function words(t, id, on){
  const box = $('tlans'); box.hidden = !on || !t.coins || t.stage === 'scoperta'; if (box.hidden) return;
  if (mine.t !== id) { mine = {t:id, a:'', b:'', k:0}; $('tltitle').value = $('tlartist').value = ''; }
  const left = due ? due - Date.now() : Infinity, shut = t.shut || left <= 0;
  if (shut && later) push();
  $('tltitle').disabled = $('tlartist').disabled = shut; box.className = due && !shut ? 'hurry' : '';
  const s = Math.ceil(left/1000), text = shut ? 'Tempo scaduto: la risposta non si può più cambiare.' : due ? 'Ancora ' + s + (s === 1 ? ' secondo' : ' secondi') + ' per scrivere.' : 'Indovina tutti e due e guadagni una moneta. Puoi scrivere fino a 10 secondi dopo la fine del brano.';
  if (box.lastElementChild.textContent !== text) box.lastElementChild.textContent = text;
  if (tell && !shut && !later && t.k < mine.k && Date.now() - sent > 1200) push();       // messaggio perso: lo rimando
}
function push(){ clearTimeout(later); later = null; sent = Date.now(); send({do:'testo', a:mine.a, b:mine.b, k:mine.k}); }
for (const [id, k] of [['tltitle', 'a'], ['tlartist', 'b']]) {
  $(id).oninput = () => { mine[k] = $(id).value; mine.k++; if (tell) later ||= setTimeout(push, 350); else push(); };
  $(id).onkeydown = e => { if (e.key === 'Enter') $(id).blur(); };
}
function refresh(){
  if (!lineMode()) return;
  const v = tell ? seen : data(); if (!v?.tl) return;
  if (!tell) { due = v.tleft === null || v.tleft === undefined ? 0 : Date.now() + v.tleft; openEnd = Date.now() + (v.sleft || 0); }
  if (!$('lobby').hidden) return lobby(v);
  if (!$('play').hidden && !$('round').hidden && v.tl.ps && (!tell || v.phase === 'round')) paint(v);
}
setInterval(refresh, 250);
$('list').addEventListener('change', () => gara.label());

return {data, refresh, create, go, act,
  picked: () => !!LISTS.find(l => l.id === $('list').value)?.films,
  phase: () => S?.phase === 'fine' ? '' : S?.phase || '',
  ended(){ if (live() && !lockAt) { lockAt = Date.now() + EXTRA; refresh(); } },
  guest(id, f){ me = id; tell = f; },
  receive(v){
    seen = v; due = v.tleft === null || v.tleft === undefined ? 0 : Date.now() + v.tleft; openEnd = Date.now() + (v.sleft || 0);
    if (v.phase !== 'lobby') return false;
    if ($('outcome').open) $('outcome').close();
    if ($('lobby').hidden) { show('lobby'); drawn = drawnStrip = ''; scrollTo(0, 0); }
    return true;
  }};
})();
