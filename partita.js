/* Partita condivisa. Chi ha Spotify ospita: la sua pagina comanda il gioco e manda lo stato agli altri.
   Gli invitati mandano solo i comandi. I messaggi passano da un server MQTT pubblico, cifrati con la
   chiave che sta nel link: dopo il # non arriva a nessun server. */
(() => {
const SERVERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const LIBS = {
  mqtt: ['https://cdn.jsdelivr.net/npm/mqtt@5.18.1/dist/mqtt.min.js', 'sha384-gf4djWDygxMaQPbjYqXMQ5debULwSwvKASjpxbwePfeJXOWp/h4naSWT4LEX5FwM'],
  qrcode: ['https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js', 'sha384-e9EFD6BGC90bkW9aDV5xbbBfzwN7G8YImHao2lfLVKV/hPB0E0go+H3I64h7oHtA']
};
const lib = name => window[name] ? Promise.resolve() : new Promise((ok, no) => {
  const s = document.createElement('script');
  [s.src, s.integrity] = LIBS[name]; s.crossOrigin = 'anonymous';
  s.onload = ok; s.onerror = () => { s.remove(); no(new Error('Non riesco a caricare la partita condivisa. Controlla la rete e riprova.')); };
  document.head.append(s);
});
const code = n => b64(crypto.getRandomValues(new Uint8Array(n)));
const bytes = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

/* ---------- Canale cifrato ---------- */
let client = null, topic = '', key = null, sending = Promise.resolve(), reading = Promise.resolve();
async function open(server, room, secret){
  key = await crypto.subtle.importKey('raw', bytes(secret), 'AES-GCM', false, ['encrypt', 'decrypt']);
  topic = 'unofficial-hitster/' + room + '/';
  await lib('mqtt');
  return new Promise((ok, no) => {
    const c = mqtt.connect(SERVERS[server], {clean:true, keepalive:20, connectTimeout:7000, reconnectPeriod:2000});
    const late = setTimeout(() => { c.end(true); no(new Error('Il server della partita non risponde. Riprova tra poco.')); }, 8000);
    c.once('connect', () => { clearTimeout(late); client = c; ok(c); });
    c.on('error', () => {});
  });
}
function send(to, data){
  const c = client;
  if (!c) return;
  sending = sending.then(async () => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const box = new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, new TextEncoder().encode(JSON.stringify(data))));
    if (c.connected) c.publish(topic + to, b64(iv) + '.' + b64(box));
  }).catch(console.error);
}
function listen(from, use){
  client.subscribe(topic + from);
  client.on('message', (_, raw) => {
    reading = reading.then(async () => {
      const [iv, box] = String(raw).split('.').map(bytes);
      use(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, box))));
    }).catch(console.error);        // messaggi non nostri o rovinati
  });
}

const css = document.createElement('style');
css.textContent = `#share{border:0;border-radius:20px;padding:22px;width:min(360px,calc(100vw - 32px));background:var(--card);color:var(--ink);text-align:center}
#share::backdrop{background:rgba(7,38,41,.85)}#share h2{font-size:23px}#share button{width:100%;margin-top:12px}#share .link{color:var(--ink)}
#qr{width:210px;margin:0 auto 14px}#qr svg{display:block;width:100%;height:auto}#share button:not(.alt):not(.link){box-shadow:0 5px 0 #b27a06}#share .alt{background:#fff}`;
document.head.append(css);

const guest = /^#([0-2])([\w-]{12,40})\.([\w-]{22})$/.exec(location.hash);
guest ? join(...guest.slice(1)) : host();
addEventListener('hashchange', () => { if (location.hash.length > 30) location.reload(); });
if (!guest && location.hash.length > 30) $('joining').textContent = 'Questo invito non è completo. Fattelo rimandare o inquadra di nuovo il QR.';

/* ---------- Chi ospita ---------- */
function host(){
  const players = story.players = new Map();
  let room = null, loop = null, last = '', beat = 0, seq = 0, started = 0;
  try { room = JSON.parse(sessionStorage.room || 'null'); } catch {}

  $('back').insertAdjacentHTML('beforebegin', '<button id="invite" class="link">Invita giocatori</button>');
  document.body.insertAdjacentHTML('beforeend', `<dialog id="share"><h2>Giocate insieme</h2><div id="sharedlg"><div id="sharebox"><div id="qr"></div>
<p>Inquadrate il codice o aprite il link. A chi entra non serve Spotify.</p>
<p class="small"><b id="players"></b><br>Tieni aperta questa pagina: la partita vive qui.</p>
<button id="sendlink">Manda il link</button></div></div>
${story.field}<button id="closeshare" class="alt">Torna al gioco</button><button id="endshare" class="link">Chiudi la partita condivisa</button></dialog>`);

  const link = () => REDIRECT + '#' + room.server + room.id + '.' + room.key;
  // Presente = si è fatto sentire negli ultimi 30 secondi
  function sweep(){
    for (const [id, seen] of players) if (Date.now() - seen > 30000) { players.delete(id); story.leave(id); gara.gone(id); count(); }
  }
  function count(){
    const n = players.size;
    $('players').textContent = n ? 'Siete in ' + (n + 1) + ', chi ospita compreso' : 'Per ora ci sei solo tu';
    $('invite').textContent = room && client ? 'Giocatori: ' + (n + 1) : 'Invita giocatori';
  }

  // Tutto ciò che gli altri vedono. La risposta parte solo dopo "Rivela".
  function snapshot(){
    const v = {turn, level, films:lineMode(), msg:$('msg').textContent, ...story.data(), ...gara.data()};
    if (!$('lobby').hidden) return {...v, phase:'lobby'};
    if ($('play').hidden) return {...v, phase:'wait'};
    if ($('round').hidden) return {...v, phase:'wheel', pos, angle, spin:spinning ? Math.max(1, spinEnd - Date.now()) : 0};
    const t = queue[pos], cat = asked.get(t), l = WHEELS.A.includes(cat) ? 'A' : 'B';
    return {...v, phase:'round', pos, total:queue.length, cat:[l, WHEELS[l].indexOf(cat)], clip, dur:t.duration_ms, playing, waiting,
      left:Math.round(playing && !waiting ? Math.max(0, endAt - Date.now()) : remaining),
      song:$('card').className === 'asked' ? {id:t.id, card:cardOf(t), album:{name:t.album?.name, images:(t.album?.images || []).slice(0, 1)}} : null};
  }
  function tick(force){
    sweep(); gara.refresh();
    const v = snapshot(), mark = JSON.stringify({...v, left:0, tleft:0, sleft:0, spin:!!v.spin});
    if (!force && mark === last && Date.now() - beat < 4000) return;
    last = mark; beat = Date.now(); seq = Math.max(seq + 1, beat);
    send('stato', {...v, n:seq}); count();
  }
  function obey(m){
    if (typeof m?.id === 'string') { const isNew = !players.has(m.id); players.set(m.id, Date.now()); if (isNew) count(); if (m.a !== 'esco') story.meet(m.id, m.name); }
    if (m.a === 'ciao') return tick(true);
    if (m.a === 'esco') return players.set(m.id, Date.now() - 27500);      // 2,5 secondi di margine: magari ha solo ricaricato la pagina
    if (m.a === 'testo') return gara.act.testo(m.id, m.x);        // lo conferma il prossimo stato
    if (m.a === 'pronto' || m.a === 'esito') { gara.act[m.a](m.id, m.x); return tick(); }
    if (m.turn !== turn || $('play').hidden || spinning || gara.busy()) return;      // comando arrivato tardi: la partita è già andata avanti
    if (m.a === 'linea') { gara.act.linea(m.id, m.x); return tick(); }
    if (lineMode() && m.a !== 'play' && m.a !== 'pause') return;
    if (m.a === 'risultati') return gara.act.risultati(m.id) && tick();
    const inRound = !$('round').hidden, label = {spin:'Gira la ruota', level:m.x === 'A' ? 'Principianti' : 'Esperti', play:$('toggle').textContent, pause:'Pausa', reveal:'Rivela', prev:'Precedente'}[m.a];
    if (m.a === 'spin' && !(inRound && $('again').hidden)) spin();
    else if (m.a === 'level' && !inRound && WHEELS[m.x]) { level = store.level = m.x; drawWheel(); }
    else if (m.a === 'play' && inRound && !playing) { started = Date.now(); play(); }
    else if (m.a === 'pause' && inRound && playing && Date.now() - started > 1200) pause();   // due persone hanno premuto Riproduci insieme
    else if (m.a === 'reveal' && inRound && $('card').className !== 'asked') reveal();
    else if (m.a === 'prev' && inRound && !$('prev').hidden) load(pos - 1);
    else return;
    gara.refresh(); story.note(story.who(m.id), label);
    tick();
  }
  async function begin(){
    if (client) return;
    if (room) await open(room.server, room.id, room.key);
    else {
      const id = code(12), secret = code(16);
      for (let server = 0; ; server++) {
        try { await open(server, id, secret); room = {server, id, key:secret}; break; }
        catch (e) { if (server === SERVERS.length - 1) throw e; }
      }
      try { sessionStorage.room = JSON.stringify(room); } catch {}
    }
    listen('comandi', obey);
    client.on('connect', () => tick(true));
    story.start(); loop = setInterval(tick, 150); tick(true);
  }
  function end(){
    clearInterval(loop); send('stato', {phase:'end', n:Math.max(seq + 1, Date.now())});
    const c = client; sending = sending.then(() => c.end()); client = null; room = null; for (const id of [...players.keys()]) { players.delete(id); gara.gone(id); } story.stop();
    try { sessionStorage.removeItem('room'); } catch {}
    count(); $('share').close();
  }

  async function prepare(){
    await begin(); await lib('qrcode');
    const q = qrcode(0, 'M'); q.addData(link()); q.make();
    $('qr').innerHTML = q.createSvgTag({cellSize:4, margin:8, scalable:true});
    $('sendlink').textContent = navigator.share ? 'Manda il link' : 'Copia il link';
  }
  // In preparazione l'invito sta nella pagina, a gioco iniziato nella finestra "Giocatori"
  gara.connect({async lobby(){
    $('sharehere').append($('sharebox')); $('sendlink').disabled = true; $('players').textContent = 'Preparo l’invito…';
    try { await prepare(); $('sendlink').disabled = false; $('sendlink').onclick = share; count(); }
    catch (e) { $('players').textContent = e.message + ' Intanto puoi giocare da solo.'; $('sendlink').textContent = 'Riprova'; $('sendlink').disabled = false; $('sendlink').onclick = () => this.lobby(); }
  }});
  $('invite').onclick = async () => {
    $('invite').disabled = true; $('invite').textContent = 'Preparo l’invito…'; msg();
    try {
      await prepare(); $('sharedlg').append($('sharebox')); $('sendlink').onclick = share; $('share').showModal();
    } catch (e) { msg(e.message); }
    $('invite').disabled = false; count();
  };
  async function share(){
    try {
      if (navigator.share) await navigator.share({title:document.title, text:'Entra nella partita!', url:link()});
      else { await navigator.clipboard.writeText(link()); $('sendlink').textContent = 'Copiato'; }
    } catch (e) { if (e.name !== 'AbortError') prompt('Copia il link:', link()); }
  }
  $('closeshare').onclick = () => $('share').close();
  $('endshare').onclick = end;
  if (room) begin().catch(console.error).finally(count);     // pagina ricaricata: stesso invito
  document.addEventListener('visibilitychange', () => { if (!document.hidden && client) tick(true); });
}

/* ---------- Invitati ---------- */
async function join(server, room, secret){
  const me = story.me();
  let seq = 0, heard = 0, now = null, shown = '', clock = null, stale = false;
  show('join'); $('back').hidden = true; $('logout').hidden = false;
  const tell = (a, x) => send('comandi', {id:me, name:story.name(), a, x, turn:now?.turn});
  gara.guest(me, tell);
  const leave = () => { tell('esco'); setTimeout(() => { history.replaceState(null, '', REDIRECT); location.reload(); }, 300); };
  const wait = t => { clearInterval(clock); playing = waiting = false; document.body.classList.remove('on'); show('join'); $('joining').textContent = t; };

  $('logout').onclick = leave;
  $('spin').onclick = $('again').onclick = () => { $('spin').disabled = true; tell('spin'); setTimeout(() => { if (!now?.spin) $('spin').disabled = false; }, 1500); };
  $('toggle').onclick = () => tell(playing ? 'pause' : 'play');
  $('reveal').onclick = () => tell('reveal');
  $('prev').onclick = () => tell('prev');
  for (const b of document.querySelectorAll('#levels button')) b.onclick = () => tell('level', b.dataset.level);

  function apply(v){
    if (!v || v.n <= seq) return;
    seq = v.n; heard = Date.now(); now = v; story.receive(v); list = LISTS.find(l => !!l.films === !!v.films);
    if (v.phase === 'end') { $('logout').hidden = true; seq = Infinity; story.empty(); wait('La partita è finita. Grazie per aver giocato!'); return gara.refresh(); }
    if (gara.receive(v)) { clearInterval(clock); playing = waiting = false; document.body.classList.remove('on'); shown = ''; if (stale) { stale = false; msg(); } return gara.refresh(); }
    if (v.phase === 'wait') { stale = false; msg(); shown = ''; wait('Sei dentro! Aspettiamo che chi ospita prepari la partita.'); return gara.refresh(); }
    if ($('play').hidden) { show('play'); keepAwake(); shown = ''; }
    if (stale || v.msg !== $('msg').textContent) { stale = false; msg(v.msg); }
    clearInterval(clock);
    level = v.level === 'A' ? 'A' : 'B'; pos = v.pos;
    if (v.phase === 'wheel') {
      playing = waiting = false; document.body.classList.remove('on');
      if (shown !== 'wheel' + level) drawWheel();
      shown = 'wheel' + level;
      wheelView(true); lockWheel(!!v.spin);
      if (v.angle !== angle) {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ms = calm ? 0 : Math.max(0, v.spin - 900);
        if (ms) scrollTo(0, 0);
        angle = v.angle; $('wheel').getBoundingClientRect();
        $('wheel').style.transition = `transform ${ms}ms cubic-bezier(.12,.7,.12,1)`;
        $('wheel').style.transform = `rotate(${angle}deg)`;
      }
      return gara.refresh();
    }
    const t = {...v.song, duration_ms:v.dur}, face = [v.turn, v.pos, !!v.song].join();
    playing = v.playing; waiting = v.waiting; clip = v.clip; remaining = v.left; endAt = Date.now() + v.left;
    queue.length = v.total; queue[pos] = t; asked = new Map([[t, WHEELS[v.cat[0]][v.cat[1]] || LINEA]]);
    if (shown !== face) { lockWheel(false); draw(); if (v.song) reveal(); }
    shown = face; drawTime(); gara.refresh();
    if (playing && !waiting) clock = setInterval(drawTime, 100);
  }

  try {
    await story.ask(); await open(+server, room, secret);
    listen('stato', apply);
    client.on('connect', () => tell('ciao'));
    tell('ciao'); heard = Date.now();
    $('joining').textContent = 'Collegato. Aspetto la risposta di chi ospita…';
    setInterval(() => {
      if (seq === Infinity) return;
      tell(now ? 'qui' : 'ciao');
      if (Date.now() - heard < 14000) return;
      const t = 'Chi ospita non risponde. Sul suo dispositivo la pagina deve restare aperta e in primo piano.';
      if (!$('join').hidden) $('joining').textContent = t; else { stale = true; msg(t); }
    }, 5000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { tell('ciao'); if (!$('play').hidden) keepAwake(); } });
    addEventListener('pagehide', () => tell('esco'));
  } catch (e) { $('joining').textContent = e.message; }
}
})();
