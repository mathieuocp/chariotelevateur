// Télécommande (côté téléviseur) : un téléphone pilote la présentation.
// Liaison directe WebRTC (PeerJS) ; seul le premier contact passe par le serveur public de PeerJS,
// qui ne reçoit que des identifiants tirés au hasard.
// Sécurité :
//  - le code QR contient un identifiant de session et une clé d'appairage aléatoires (dans le # de l'adresse,
//    jamais envoyé à un serveur web) ;
//  - à la connexion, l'animateur doit accepter sur le téléviseur, en comparant le code à 4 chiffres
//    affiché sur le téléphone ;
//  - la clé ne sert qu'une fois : une fois acceptée, aucun autre appareil ne peut se connecter
//    (un seul téléphone à la fois) ; « Nouveau code » change l'identifiant et la clé.
import { Peer } from 'peerjs';
import qrcode from 'qrcode-generator';

const $ = (s) => document.querySelector(s);
const rnd = (n) => {
  const a = new Uint8Array(n), abc = 'abcdefghijkmnpqrstuvwxyz23456789';
  crypto.getRandomValues(a);
  return [...a].map((x) => abc[x % abc.length]).join('');
};
const label = (b) => [...b.childNodes].map((n) => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' ');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

class RemoteHost {
  constructor(app) {
    this.app = app;
    this.peer = null;
    this.conn = null;        // téléphone accepté
    this.session = null;     // clé de reconnexion du téléphone accepté
    this.key = null;         // clé d'appairage (une seule utilisation)
    this.cursor = { x: innerWidth / 2, y: innerHeight / 2 };
    this.ui();
    // état tenu à jour sur le téléphone (envoyé seulement s'il change)
    setInterval(() => this.pushState(), 700);
  }

  ui() {
    // pointeur piloté par le pavé tactile du téléphone
    const c = document.createElement('div');
    c.id = 'remote-cursor';
    c.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11-6.5 1.2L16 21l-3 1.3-3.4-6.8L4 20z" fill="#16191c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.body.appendChild(c);
    this.cursorEl = c;
    // demande d'acceptation d'un téléphone
    const ask = document.createElement('div');
    ask.id = 'remote-ask';
    ask.className = 'hidden';
    ask.setAttribute('role', 'alertdialog');
    ask.innerHTML = `<div class="ra-box"><h3>Télécommande : un téléphone veut se connecter</h3>
      <p>Comparez le code avec le code affiché sur votre téléphone. Acceptez seulement si les deux codes sont identiques.</p>
      <div class="ra-code" id="ra-code"></div>
      <div class="ra-btns"><button type="button" id="ra-no">Refuser</button><button type="button" class="primary" id="ra-yes">Accepter</button></div></div>`;
    document.body.appendChild(ask);
  }

  // affiche le code QR dans la section des outils (nouvelle session)
  open() {
    this.disconnect(true);
    if (this.peer) { try { this.peer.destroy(); } catch (e) { /* déjà fermé */ } }
    this.key = rnd(16);
    const ob = document.querySelector('[data-act="remote-open"]');
    if (ob) ob.textContent = 'Nouveau code';
    const id = 'pda-chariot-' + rnd(20);
    this.status('Préparation du code…');
    const peer = this.peer = new Peer(id, { debug: 0, ...(window.PEER_CONFIG || {}) });
    peer.on('open', () => {
      if (peer !== this.peer) return;
      const url = new URL('telecommande.html', location.href);
      url.search = '';
      url.hash = `p=${id}&k=${this.key}`;
      this.url = url.href;
      this.showQR(url.href);
      this.status('Balayez le code QR avec l\'appareil photo de votre téléphone.');
    });
    peer.on('connection', (conn) => this.incoming(conn));
    peer.on('disconnected', () => { if (peer === this.peer && !peer.destroyed) peer.reconnect(); });
    peer.on('error', (e) => {
      if (peer !== this.peer) return;
      const net = /network|server|socket|browser-incompatible/i.test(e.type || '');
      this.status(net ? 'Connexion impossible au service de télécommande. Vérifiez la connexion Internet, puis touchez « Nouveau code ».' : `Erreur de la télécommande : ${e.type || e.message}.`, true);
    });
    this.sync();
  }

  showQR(text) {
    const q = qrcode(0, 'M');
    q.addData(text);
    q.make();
    $('#remote-qr').innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    $('#remote-qr').classList.remove('hidden');
  }

  status(t, bad) {
    const s = $('#remote-status');
    if (s) { s.textContent = t; s.classList.toggle('bad', !!bad); }
  }

  incoming(conn) {
    const m = conn.metadata || {};
    const refuse = (why) => {
      const say = () => { try { conn.send({ t: 'no', why }); } catch (e) { /* fermé */ } setTimeout(() => conn.close(), 400); };
      if (conn.open) say(); else { conn.on('open', say); setTimeout(() => { if (!conn.open) conn.close(); }, 20000); }
    };
    // reconnexion du téléphone déjà accepté (même clé de session)
    if (this.session && m.s === this.session) {
      if (this.conn && this.conn !== conn) { try { this.conn.close(); } catch (e) { /* fermé */ } }
      this.accept(conn, false);
      return;
    }
    if (this.conn) { refuse('busy'); return; }
    if (!this.key || m.k !== this.key) { refuse('key'); return; }
    if (this.asking) { refuse('busy'); return; }
    // l'animateur accepte sur le téléviseur
    this.asking = conn;
    $('#ra-code').textContent = String(m.code || '????').slice(0, 4);
    $('#remote-ask').classList.remove('hidden');
    const done = (ok) => {
      $('#remote-ask').classList.add('hidden');
      $('#ra-yes').onclick = $('#ra-no').onclick = null;
      this.asking = null;
      if (ok) this.accept(conn, true);
      else refuse('refused');
    };
    $('#ra-yes').onclick = () => done(true);
    $('#ra-no').onclick = () => done(false);
    conn.on('close', () => { if (this.asking === conn) { $('#remote-ask').classList.add('hidden'); this.asking = null; } });
  }

  accept(conn, first) {
    this.conn = conn;
    const oldKey = this.key;
    if (first) { this.key = null; this.session = rnd(24); }
    let opened = false;
    // liaison directe pas encore ouverte : on l'attend ; si elle échoue, le même code QR resservira
    const fail = (why) => {
      if (opened || this.conn !== conn) return;
      this.conn = null;
      if (first) { this.key = oldKey; this.session = null; }
      try { conn.close(); } catch (e) { /* fermé */ }
      this.status(why || 'La liaison avec le téléphone n\'a pas pu s\'ouvrir. Le réseau bloque peut-être les liaisons directes. Essayez de nouveau : rechargez la page du téléphone ou touchez « Nouveau code ».', true);
      this.sync();
    };
    if (!conn.open) {
      this.status('Téléphone accepté. Ouverture de la liaison…');
      setTimeout(() => fail(), 25000);
      const pc = conn.peerConnection;
      if (pc) pc.addEventListener('iceconnectionstatechange', () => { if (pc.iceConnectionState === 'failed') fail(); });
    }
    const go = () => {
      opened = true;
      conn.send({ t: 'ok', s: this.session });
      this.pushState();
      $('#remote-qr').classList.add('hidden');
      this.status('Télécommande connectée. Le code QR ne fonctionne plus : pour connecter un autre téléphone, déconnectez d\'abord celui-ci.');
      document.body.classList.add('remote-on');
      if (first) this.app.flash('Télécommande connectée');
      this.sync();
    };
    if (conn.open) go(); else conn.on('open', go);
    conn.on('data', (d) => { if (this.conn === conn) this.command(d); });
    conn.on('close', () => {
      if (this.conn !== conn) return;
      if (!opened) { fail(); return; }
      this.conn = null;
      document.body.classList.remove('remote-on');
      this.hideCursor();
      this.status('Télécommande déconnectée. Elle peut se reconnecter tant que cette page reste ouverte.');
      this.sync();
    });
  }

  // « Déconnecter » : ferme la liaison et oublie le téléphone (il faudra un nouveau code)
  disconnect(silent) {
    this.session = null;
    if (this.conn) { try { this.conn.send({ t: 'bye' }); } catch (e) { /* fermé */ } const c = this.conn; this.conn = null; setTimeout(() => c.close(), 200); }
    document.body.classList.remove('remote-on');
    this.hideCursor();
    if (!silent) {
      if (this.peer) { try { this.peer.destroy(); } catch (e) { /* fermé */ } this.peer = null; }
      $('#remote-qr').classList.add('hidden');
      this.status('Télécommande déconnectée.');
    }
    this.sync();
  }

  sync() {
    const on = !!this.conn;
    const b = $('#remote-off');
    if (b) b.hidden = !on && !this.session;
  }

  // état envoyé au téléphone (section affichée, narration, volume)
  pushState() {
    if (!this.conn || !this.conn.open) return;
    const a = this.app, n = a.narrator;
    const tabs = [...document.querySelectorAll('.tabs button[data-tab]')].map((b) => ({ id: b.dataset.tab, t: label(b) }));
    let where = a.mode === 'explore' ? 'Le chariot' : a.mode === 'demo' ? 'Démonstration' : a.mode === 'play' ? 'Conduite' : a.mode === 'proc' ? 'Procédure' : '';
    if (!where) { const act = document.querySelector('.tabs button.active'); where = act ? label(act) : ''; }
    const st = {
      t: 'state', where, tab: a.currentTab, mode: a.mode, tabs,
      narr: { on: !!(a.settings.narrSlides || a.mode === 'demo'), speaking: !!n.current, paused: !!n.paused },
      vol: Math.round((a.settings.narrVol ?? 1) * 100),
      scale: Math.round((a.uiScale || 1) * 100),
    };
    const k = JSON.stringify(st);
    if (k === this.lastState) return;
    this.lastState = k;
    this.conn.send(st);
  }

  command(d) {
    const a = this.app;
    if (!d || typeof d !== 'object') return;
    switch (d.t) {
      case 'step': a.remoteStep(d.d > 0 ? 1 : -1); break;
      case 'narr':
        if (d.c === 'toggle') a.narrToggle();
        else if (d.c === 'prev') a.narrStep(-1);
        else if (d.c === 'next') a.narrStep(1);
        else if (d.c === 'off') a.narrOff();
        break;
      case 'vol': a.setNarrVol(Math.max(0, Math.min(100, +d.v || 0)) / 100); break;
      case 'font': a.stepScale(d.d > 0 ? 1 : d.d < 0 ? -1 : 0); break;
      case 'tab': if (typeof d.id === 'string' && document.querySelector(`.tabs button[data-tab="${CSS.escape(d.id)}"]`)) a.selectTab(d.id); break;
      case 'move': this.move(+d.dx || 0, +d.dy || 0); break;
      case 'click': this.click(); break;
      case 'scroll': this.scroll(+d.dy || 0); break;
      default: return;
    }
    setTimeout(() => this.pushState(), 120);
  }

  // ---- pointeur ----
  showCursor() {
    const c = this.cursorEl;
    c.style.transform = `translate(${this.cursor.x}px, ${this.cursor.y}px)`;
    c.classList.add('on');
    clearTimeout(this.hideT);
    this.hideT = setTimeout(() => this.hideCursor(), 6000);
  }

  hideCursor() { if (this.cursorEl) this.cursorEl.classList.remove('on'); }

  move(dx, dy) {
    const k = Math.max(1, innerWidth / 1100); // même geste = même part de l'écran, quelle que soit sa taille
    this.cursor.x = Math.max(0, Math.min(innerWidth - 2, this.cursor.x + dx * k));
    this.cursor.y = Math.max(0, Math.min(innerHeight - 2, this.cursor.y + dy * k));
    this.showCursor();
    const el = document.elementFromPoint(this.cursor.x, this.cursor.y);
    if (el !== this.hover) {
      if (this.hover) this.hover.classList.remove('remote-hover');
      this.hover = el && el.closest('button, a, [role="tab"], label, input, select, .xp-item');
      if (this.hover) this.hover.classList.add('remote-hover');
    }
  }

  click() {
    const { x, y } = this.cursor;
    this.showCursor();
    this.cursorEl.classList.remove('tap'); void this.cursorEl.offsetWidth; this.cursorEl.classList.add('tap');
    const el = document.elementFromPoint(x, y);
    if (!el) return;
    const o = { clientX: x, clientY: y, screenX: x, screenY: y, bubbles: true, cancelable: true, composed: true, view: window, button: 0, buttons: 1, pointerId: 77, pointerType: 'mouse', isPrimary: true };
    el.dispatchEvent(new PointerEvent('pointerdown', o));
    el.dispatchEvent(new MouseEvent('mousedown', o));
    const up = { ...o, buttons: 0 };
    el.dispatchEvent(new PointerEvent('pointerup', up));
    el.dispatchEvent(new MouseEvent('mouseup', up));
    el.dispatchEvent(new MouseEvent('click', up));
    if (el.matches('input, textarea, select')) el.focus();
  }

  scroll(dy) {
    const { x, y } = this.cursor;
    let el = document.elementFromPoint(x, y);
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2) { n.scrollBy({ top: dy * 2.2 }); return; }
    }
    // rien à faire défiler : molette (zoom de la vue 3D)
    if (el) el.dispatchEvent(new WheelEvent('wheel', { clientX: x, clientY: y, deltaY: dy * 2.2, bubbles: true, cancelable: true }));
  }
}

window.startRemoteHost = (app) => {
  if (!window.remoteHost) window.remoteHost = new RemoteHost(app);
  return window.remoteHost;
};
