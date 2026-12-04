// Télécommande (côté téléphone) : page telecommande.html, ouverte par le code QR du téléviseur.
// L'adresse contient (après #) l'identifiant de session du téléviseur et la clé d'appairage à usage unique.
import { Peer } from 'peerjs';

const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const hash = new URLSearchParams(location.hash.slice(1));
const target = hash.get('p');
const key = hash.get('k');
// clé de reconnexion remise par le téléviseur une fois l'appareil accepté (gardée pendant la session)
const SKEY = 'rc-session:' + target;
let session = sessionStorage.getItem(SKEY);
const code = String(1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 9000));
let peer = null, conn = null, ok = false, retry = 0, wake = null;

function state(txt, cls) {
  const s = $('#rc-state');
  s.className = 'rc-state ' + (cls || '');
  s.querySelector('span').textContent = txt;
}

function pairMsg(t, showCode) {
  $('#rc-pair').hidden = false;
  $('#rc-main').hidden = true;
  $('#rc-pair-msg').textContent = t;
  $('#rc-code').hidden = !showCode;
  $('#rc-pair-note').hidden = !showCode;
  if (showCode) $('#rc-code').textContent = code;
}

function send(m) { if (conn && conn.open && ok) conn.send(m); }

function connect() {
  if (!target || !/^pda-chariot-[a-z0-9]+$/.test(target)) { pairMsg('Adresse incomplète. Balayez de nouveau le code QR affiché sur le téléviseur (Outils de l\'animateur, Télécommande).'); state('Non connecté', 'bad'); return; }
  if (!peer || peer.destroyed) {
    peer = new Peer({ debug: 0, ...(window.PEER_CONFIG || {}) });
    peer.on('open', open);
    peer.on('error', (e) => {
      if (e.type === 'peer-unavailable') { pairMsg('Le téléviseur ne répond pas. Le code QR n\'est peut-être plus valide : sur le téléviseur, touchez « Nouveau code » et balayez-le de nouveau.'); state('Non connecté', 'bad'); return; }
      state('Connexion perdue', 'bad');
      later();
    });
    peer.on('disconnected', () => { if (!peer.destroyed) peer.reconnect(); });
  } else open();
}

function open() {
  state('Connexion…');
  // le code s'affiche tout de suite : c'est lui que le téléviseur montre à l'animateur
  if (!session) pairMsg('Votre code :', true);
  const meta = session ? { s: session } : { k: key, code };
  const c = peer.connect(target, { metadata: meta, reliable: true, serialization: 'json' });
  conn = c;
  // la liaison directe ne s'ouvre pas : message clair plutôt qu'une attente sans fin
  const stuck = setTimeout(() => {
    if (conn !== c || c.open) return;
    state('Liaison impossible', 'bad');
    if (!ok) pairMsg('La liaison directe avec le téléviseur ne s\'ouvre pas. Le réseau bloque peut-être ce type de liaison. Essayez avec le Wi-Fi de l\'école (ou les données cellulaires), puis rechargez cette page.');
  }, 25000);
  c.on('open', () => clearTimeout(stuck));
  const pc = c.peerConnection;
  if (pc) pc.addEventListener('iceconnectionstatechange', () => { if (pc.iceConnectionState === 'checking' && !session) state('Liaison en cours…'); });
  c.on('data', (d) => {
    if (!d || typeof d !== 'object') return;
    if (d.t === 'ok') {
      ok = true; retry = 0; session = d.s; sessionStorage.setItem(SKEY, session);
      $('#rc-pair').hidden = true; $('#rc-main').hidden = false;
      state('Connecté', 'on');
      keepAwake();
    } else if (d.t === 'no') {
      ok = false;
      if (d.why === 'refused') pairMsg('Le téléviseur a refusé la connexion.');
      else if (d.why === 'busy') pairMsg('Une autre télécommande est déjà connectée. Sur le téléviseur, déconnectez-la d\'abord.');
      else { sessionStorage.removeItem(SKEY); session = null; pairMsg('Ce code QR a déjà servi. Sur le téléviseur, touchez « Nouveau code » et balayez-le de nouveau.'); }
      state('Non connecté', 'bad');
      c.close();
    } else if (d.t === 'bye') {
      ok = false; sessionStorage.removeItem(SKEY); session = null;
      pairMsg('Le téléviseur a déconnecté la télécommande. Pour la reconnecter, balayez un nouveau code QR.');
      state('Déconnecté', 'bad');
    } else if (d.t === 'state') render(d);
  });
  c.on('close', () => {
    if (conn !== c) return;
    const was = ok; ok = false;
    if (was && session) { state('Reconnexion…', 'bad'); later(); }
  });
  c.on('error', () => { state('Connexion perdue', 'bad'); later(); });
}

function later() {
  if (!session) return;
  clearTimeout(later.t);
  later.t = setTimeout(connect, Math.min(8000, 800 * 2 ** retry++));
}

// l'écran du téléphone reste allumé pendant la présentation (si le navigateur le permet)
async function keepAwake() {
  try { if ('wakeLock' in navigator && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } } catch (e) { /* refusé */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (ok) keepAwake(); else if (session && (!conn || !conn.open)) connect(); } });

let tabsKey = '';
function render(s) {
  $('#rc-where').textContent = s.where ? '· ' + s.where : '';
  const n = s.narr || {};
  $('#rc-play').classList.toggle('playing', !!(n.speaking && !n.paused));
  $('#rc-narr-st').textContent = !n.on ? '(coupée)' : n.speaking ? (n.paused ? '(en pause)' : '(en lecture)') : '(prête)';
  if (document.activeElement !== $('#rc-vol')) $('#rc-vol').value = s.vol;
  $('#rc-vol-v').textContent = s.vol + ' %';
  $('#rc-scale').textContent = s.scale ? `(${s.scale} %)` : '';
  const k = JSON.stringify(s.tabs || []);
  if (k !== tabsKey) {
    tabsKey = k;
    $('#rc-tabs').innerHTML = '';
    for (const t of s.tabs || []) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.tab = t.id; b.textContent = t.t;
      $('#rc-tabs').appendChild(b);
    }
  }
  all('#rc-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === s.tab && s.mode === 'menu'));
}

// ---- commandes ----
const haptic = () => { if (navigator.vibrate) navigator.vibrate(12); };
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.step) { send({ t: 'step', d: +b.dataset.step }); haptic(); }
  else if (b.dataset.narr) { send({ t: 'narr', c: b.dataset.narr }); haptic(); }
  else if (b.dataset.font) { send({ t: 'font', d: +b.dataset.font }); haptic(); }
  else if (b.dataset.tab) { send({ t: 'tab', id: b.dataset.tab }); haptic(); }
  else if (b.dataset.vol) { const v = Math.max(0, Math.min(100, +$('#rc-vol').value + +b.dataset.vol)); $('#rc-vol').value = v; $('#rc-vol-v').textContent = v + ' %'; send({ t: 'vol', v }); haptic(); }
  else if (b.dataset.scroll) { send({ t: 'scroll', dy: +b.dataset.scroll * 160 }); }
  else if (b.id === 'rc-click') { send({ t: 'click' }); haptic(); }
});
$('#rc-vol').addEventListener('input', (e) => { $('#rc-vol-v').textContent = e.target.value + ' %'; send({ t: 'vol', v: +e.target.value }); });

// ---- pavé tactile : glisser = déplacer le pointeur, toucher = cliquer, deux doigts = défiler ----
const pad = $('#rc-pad');
let last = null, moved = 0, t0 = 0, two = false, acc = { dx: 0, dy: 0 }, raf = 0;
const flush = () => {
  raf = 0;
  if (acc.dx || acc.dy) { send(two ? { t: 'scroll', dy: acc.dy } : { t: 'move', dx: acc.dx, dy: acc.dy }); acc = { dx: 0, dy: 0 }; }
};
const mid = (ts) => { let x = 0, y = 0; for (const t of ts) { x += t.clientX; y += t.clientY; } return { x: x / ts.length, y: y / ts.length }; };
pad.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (e.touches.length === 1) { moved = 0; t0 = performance.now(); two = false; }
  if (e.touches.length >= 2) two = true;
  last = mid(e.touches);
}, { passive: false });
pad.addEventListener('touchmove', (e) => {
  e.preventDefault();
  const p = mid(e.touches);
  if (!last) { last = p; return; }
  let dx = p.x - last.x, dy = p.y - last.y;
  last = p;
  moved += Math.abs(dx) + Math.abs(dy);
  // accélération : un geste rapide traverse l'écran, un geste lent vise avec précision
  const sp = Math.hypot(dx, dy), g = two ? -1.6 : 1.4 + Math.min(2.2, sp / 9);
  acc.dx += dx * g; acc.dy += dy * g;
  if (!raf) raf = requestAnimationFrame(flush);
}, { passive: false });
pad.addEventListener('touchend', (e) => {
  e.preventDefault();
  if (e.touches.length === 0) {
    if (!two && moved < 8 && performance.now() - t0 < 350) { send({ t: 'click' }); haptic(); pad.classList.remove('tap'); void pad.offsetWidth; pad.classList.add('tap'); }
    last = null; two = false;
  } else last = mid(e.touches);
}, { passive: false });
// souris (essai sur ordinateur)
let md = null;
pad.addEventListener('mousedown', (e) => { md = { x: e.clientX, y: e.clientY, m: 0 }; });
window.addEventListener('mousemove', (e) => { if (!md) return; const dx = e.clientX - md.x, dy = e.clientY - md.y; md.x = e.clientX; md.y = e.clientY; md.m += Math.abs(dx) + Math.abs(dy); send({ t: 'move', dx: dx * 1.6, dy: dy * 1.6 }); });
window.addEventListener('mouseup', () => { if (md && md.m < 6) send({ t: 'click' }); md = null; });

connect();
