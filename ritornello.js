/* Da dove far partire l'estratto: l'inizio del ritornello.
   LRCLIB (lrclib.net) ha i testi con i tempi: il ritornello è il tratto di 25 secondi con più versi ripetuti nel brano.
   Il testo serve solo a questo calcolo e non viene né mostrato né salvato. Senza testo si parte a un terzo del brano. */
const ritornello = (() => {
const flat = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[([].*?[)\]]/g, '').replace(/[^\p{L}\p{N}]/gu, '');
function parse(lrc){
  const out = [];
  for (const row of lrc.split('\n')) {
    const text = flat(row.replace(/\[[\d:.]+\]/g, ''));
    for (const [, m, s] of row.matchAll(/\[(\d+):([\d.]+)\]/g)) out.push({t:(m*60 + +s)*1000, text});
  }
  return out.sort((a, b) => a.t - b.t);
}
// Inizio in millisecondi, oppure null se nel testo non si ripete nulla
function find(lrc, len, dur, title){
  const all = parse(lrc), rows = all.filter(r => r.text), name = flat(title), count = {};
  for (const r of rows) count[r.text] = (count[r.text] || 0) + 1;
  // Un verso pesa se torna insieme al vicino: un "yeah" ripetuto qua e là non fa ritornello
  const near = {};
  rows.forEach((r, i) => { const k = r.text + '|' + (rows[i + 1]?.text || ''); near[k] = (near[k] || 0) + 1; });
  const weight = rows.map((r, i) => {
    const after = near[r.text + '|' + (rows[i + 1]?.text || '')] || 0, before = i ? near[rows[i - 1].text + '|' + r.text] : 0;
    const times = Math.min(count[r.text], Math.max(after, before)) - 1;
    return times < 1 ? 0 : Math.min(times, 4) + (name.length > 2 && r.text.includes(name) ? 1.5 : 0);
  });
  const sums = [];
  rows.forEach((r, i) => {
    if (!weight[i] || r.t > dur - len) return sums.push(0);
    let sum = 0;
    for (let j = i; j < rows.length && rows[j].t < r.t + len; j++) {
      const next = all.find(a => a.t > rows[j].t)?.t ?? dur;
      sum += weight[j]*Math.min(next - rows[j].t, 7000, r.t + len - rows[j].t);
    }
    if (!i || weight[i] > weight[i - 1]) sum *= 1.2;            // qui comincia un tratto ripetuto
    sums.push(sum);
  });
  const top = Math.max(0, ...sums), first = top ? sums.findIndex(x => x >= top*.8) : -1;   // il primo ritornello, non l'ultimo
  return first < 0 ? null : Math.max(0, Math.round(rows[first].t - 400));
}
const ask = async (path, q) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch('https://lrclib.net/api/' + path + '?' + new URLSearchParams(q), {signal:AbortSignal.timeout(6000)});
    if (r.ok) return r.json();
    if (r.status === 404) return null;
    await new Promise(ok => setTimeout(ok, 700*(i + 1)));        // servizio occupato: si riprova
  }
  return null;
};
async function look(title, artist, dur, len){
  const track_name = title, artist_name = artist, s = Math.round(dur/1000);
  let hit = await ask('get', {track_name, artist_name, duration:s}).catch(() => null);
  if (!hit?.syncedLyrics) {
    const list = await ask('search', {track_name, artist_name}).catch(() => null) || [];
    hit = list.filter(x => x.syncedLyrics && Math.abs(x.duration - s) <= 3).sort((a, b) => Math.abs(a.duration - s) - Math.abs(b.duration - s))[0];
  }
  return hit?.syncedLyrics ? find(hit.syncedLyrics, len, dur, title) : null;
}
const cache = new Map();
return {
  find, look,
  fallback:(dur, len) => Math.max(0, Math.min(Math.round(dur/3), dur - len)),
  of(t, len){
    if (!cache.has(t.uri)) cache.set(t.uri, look(cleanTitle(t.name), t.artists?.[0]?.name || '', t.duration_ms, len).catch(() => null));
    return cache.get(t.uri);
  }
};
})();
