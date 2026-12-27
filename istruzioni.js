/* Istruzioni: le regole di Hitster Bingo, adattate a questa pagina */
(() => {
const rule = (level, texts) => `<ul class="cats">${WHEELS[level].map((c, i) => `<li style="--c:${COLORS[c[2]]}"><b>${c[0]}</b> ${texts[i]}</li>`).join('')}</ul>`;
document.head.insertAdjacentHTML('beforeend', `<style>
#help{border:0;border-radius:20px;padding:0 22px 22px;width:min(440px,calc(100vw - 24px));max-height:92dvh;overflow:auto;overscroll-behavior:contain;background:var(--card);color:var(--ink)}#help::backdrop{background:rgba(7,38,41,.88)}
#helptop{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 -22px 14px;padding:10px 12px 10px 22px;background:var(--card);border-bottom:1px solid rgba(28,26,21,.18)}
#help h2{font-size:24px;margin:0}#help h3{font:400 18px/1.2 var(--show);margin:24px 0 8px}#help .icon{color:var(--ink)}#help p{margin:0 0 10px}#help li::marker{color:var(--ink)}#help ol{margin-bottom:0}
.cats{list-style:none;padding:0;margin:0}.cats li{border-left:12px solid var(--c);padding:1px 0 1px 12px}.cats b{display:block}
</style>`);
document.body.insertAdjacentHTML('beforeend', `<dialog id="help" aria-labelledby="helptitle"><div id="helptop"><h2 id="helptitle">Come si gioca</h2><button id="closehelp" class="icon" aria-label="Chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
<p>Le regole sono quelle di Hitster Bingo. Vince chi per primo mette in fila 5 caselle barrate sulla propria cartella: in orizzontale, in verticale o in diagonale.</p>
<h3>Prima di iniziare</h3>
<p>Potete giocare da soli o a squadre, con una cartella per squadra. Ognuno sceglie la sua e la vede solo lui. Poi decidete la ruota: Principianti o Esperti.</p>
<h3>Il turno</h3>
<ol><li><b>Girate la ruota.</b> La freccia indica la categoria, uguale per tutti.</li>
<li><b>Fate partire la canzone.</b> Si ascoltano 25 secondi, come il timer di Hitster, a partire dal ritornello.</li>
<li><b>Scrivete la risposta.</b> Avete tutta la durata dell’ascolto più 10 secondi. Poi la casella si blocca e compaiono le risposte di tutti.</li>
<li><b>Premete Rivela.</b> La carta mostra artista, anno e titolo, e si accende la risposta richiesta.</li>
<li><b>Premete Risultati.</b> Ognuno dice se ha indovinato. Se sì, barra una casella del colore della categoria.</li></ol>
<h3>Ruota Principianti</h3>
${rule('A', ['Scrivi se canta un solista o più artisti. Duetti e featuring contano come più artisti.', 'Scrivi sì o no. Il 2000 vale no.', 'Scrivi un anno: vale se sbagli di 4 al massimo.', 'Scrivi il decennio, per esempio anni ’80.', 'Scrivi un anno: vale se sbagli di 2 al massimo.'])}
<h3>Ruota Esperti</h3>
${rule('B', ['Scrivi il titolo. Se è quasi giusto, decidono gli altri giocatori.', 'Conta l’anno di pubblicazione, senza margine.', 'Se cantano in più persone basta l’artista principale.', 'Scrivi il decennio, per esempio anni ’80.', 'Scrivi un anno: vale se sbagli di 3 al massimo.'])}
<h3>Playlist Film &amp; Serie TV</h3>
<p>Sotto il titolo, tra parentesi, c’è il film o la serie. Quando la ruota chiede l’artista vale anche il film o la serie, pure se diverso da quello sulla carta, purché la canzone ci sia davvero. L’anno è sempre quello della canzone.</p>
<h3>In caso di pareggio</h3>
<p>Se più giocatori fanno linea nello stesso turno, continuano solo loro: chi sbaglia per primo perde.</p>
<p>Una differenza dal gioco in scatola: lì, con ± 4 e ± 2, chi indovina l’anno esatto può cancellare una X a un avversario. Qui no.</p></dialog>`);
$('info').onclick = () => { $('help').showModal(); $('help').scrollTop = 0; };
$('closehelp').onclick = () => $('help').close();
$('help').onclick = e => { if (e.target === $('help')) $('help').close(); };      // tocco fuori dal riquadro
})();
