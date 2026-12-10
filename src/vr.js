// Réalité virtuelle (WebXR, ex. Meta Quest 3 dans son navigateur) pour la conduite.
// - Le casque est la caméra : on est assis dans la cabine, on regarde librement autour de soi.
//   La vue suit le cap du chariot (pas son tangage ni son roulis : moins de mal des transports).
// - Un panneau d'information flotte au-dessus du tableau de bord (vitesse, sens, fourches, consigne,
//   score, alertes) : l'interface HTML n'est pas visible dans le casque.
// - Les manettes Touch remplacent le clavier (voir readPad).
// - En fin de parcours (bilan) ou en quittant la conduite, on sort de la RV automatiquement.
import * as THREE from 'three';

const dz = (v) => (Math.abs(v) < 0.15 ? 0 : (v - Math.sign(v) * 0.15) / 0.85);

export class VR {
  constructor(app) {
    this.app = app;
    this.supported = false;
    this.active = false;
    this.session = null;
    this.prev = {};
    const r = app.renderer;
    r.xr.enabled = true;
    r.xr.setReferenceSpaceType('local');   // assis : l'origine est la position de la tête au départ
    // caméra du casque, portée par un « gréement » placé à la tête du cariste
    this.rig = new THREE.Group();
    this.cam = new THREE.PerspectiveCamera(75, 1, 0.05, 200);
    this.rig.add(this.cam);
    app.scene.add(this.rig);
    // panneau d'information (texture dessinée sur un canevas)
    this.canvas = document.createElement('canvas');
    this.canvas.width = 1024; this.canvas.height = 420;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.panel = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.254), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthTest: false }));
    this.panel.renderOrder = 10;
    this.panel.position.set(0, -0.36, -0.78);   // devant et un peu sous le regard, au-dessus du tableau de bord
    this.panel.rotation.x = -0.35;
    this.panel.visible = false;
    this.rig.add(this.panel);
    this.lastDraw = 0;
    if (navigator.xr && navigator.xr.isSessionSupported) {
      navigator.xr.isSessionSupported('immersive-vr').then((ok) => { this.supported = !!ok; this.onSupport && this.onSupport(this.supported); }).catch(() => {});
    }
  }

  async start() {
    if (this.active || !navigator.xr) return;
    try {
      const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
      this.session = session;
      await this.app.renderer.xr.setSession(session);
      this.active = true;
      this.panel.visible = true;
      this.prev = {};
      session.addEventListener('end', () => this.onEnd());
      // la boucle du casque remplace celle de la page
      this.app.renderer.setAnimationLoop(() => this.app.frame());
    } catch (e) {
      this.app.flash && this.app.flash('Impossible de démarrer la réalité virtuelle sur cet appareil.');
    }
  }

  stop() { if (this.session) this.session.end().catch(() => {}); }

  onEnd() {
    this.active = false;
    this.session = null;
    this.panel.visible = false;
    this.app.input.xrPad = null;
    this.app.renderer.setAnimationLoop(null);
    this.app.loop();   // reprend la boucle normale de la page
  }

  // À chaque image (en RV) : la tête à la place du cariste, cap du chariot ; manettes ; panneau
  update() {
    const app = this.app, fl = app.fl;
    if (app.mode !== 'play') { this.stop(); return; }
    fl.root.updateMatrixWorld(true);
    const p = new THREE.Vector3();
    fl.cabAnchor.getWorldPosition(p);
    this.rig.position.set(p.x, p.y - 0.05, p.z);
    this.rig.rotation.set(0, fl.h + Math.PI, 0);   // la caméra regarde vers -z : on la tourne vers l'avant du chariot
    fl.driver.visible = false;
    app.input.xrPad = this.readPad();
    const now = performance.now();
    if (now - this.lastDraw > 150) { this.lastDraw = now; this.drawPanel(); }
  }

  // Manettes Meta Quest (profil « xr-standard ») :
  //  gauche : manche = avancer / reculer et diriger, gâchette = freiner, poignée = frein de stationnement,
  //           X = ceinture, Y = moteur, clic du manche = retenue de remorque
  //  droite : manche haut / bas = lever / descendre (vers soi = lever), droite / gauche = incliner vers l'arrière / l'avant,
  //           gâchette ou A = klaxon, poignée = mode précis, clic du manche = niveleur de quai,
  //           B maintenu + manche à gauche / à droite = écarter / rapprocher les fourches
  readPad() {
    const s = this.session;
    if (!s) return null;
    let L = null, R = null;
    for (const src of s.inputSources) {
      if (!src.gamepad) continue;
      if (src.handedness === 'left') L = src.gamepad; else if (src.handedness === 'right') R = src.gamepad;
    }
    const btn = (g, i) => !!(g && g.buttons[i] && g.buttons[i].pressed);
    const val = (g, i) => (g && g.buttons[i] ? g.buttons[i].value : 0);
    const ax = (g, i) => (g && g.axes.length > i ? g.axes[i] : 0);
    const edge = (key, on, act) => { if (on && !this.prev[key]) this.app.input.fire(act); this.prev[key] = on; };
    edge('x', btn(L, 4), 'belt');
    edge('y', btn(L, 5), 'engine');
    edge('lg', btn(L, 1), 'park');
    edge('ls', btn(L, 3), 'dock-lock');    // clic du manche gauche : retenue de remorque
    edge('rs', btn(R, 3), 'dock-level');   // clic du manche droit : niveleur de quai
    return {
      steer: -dz(ax(L, 2)),
      throttle: -dz(ax(L, 3)),
      brake: val(L, 0),
      lift: dz(ax(R, 3)),
      // comme la manette : manche à droite = incliner vers l'arrière, à gauche = vers l'avant ;
      // bouton B maintenu : manche à gauche = écarter les fourches, à droite = rapprocher (pavé ← / →)
      tilt: btn(R, 5) ? 0 : dz(ax(R, 2)),
      spread: btn(R, 5) ? -dz(ax(R, 2)) : 0,
      horn: btn(R, 0) || btn(R, 4),
      fine: btn(R, 1),
      lookBack: false,     // en RV, on tourne simplement la tête
    };
  }

  drawPanel() {
    const app = this.app, fl = app.fl, g = this.canvas.getContext('2d'), W = 1024, H = 420;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(10,15,22,0.82)';
    const r = 28;
    g.beginPath(); g.moveTo(r, 0); g.arcTo(W, 0, W, H, r); g.arcTo(W, H, 0, H, r); g.arcTo(0, H, 0, 0, r); g.arcTo(0, 0, W, 0, r); g.fill();
    g.fillStyle = '#f5b800'; g.fillRect(0, 0, W, 6);
    const kmh = Math.abs(fl.speedKmh || 0);
    // vitesse
    g.fillStyle = kmh > 8 ? '#ff6b5e' : '#ffffff';
    g.font = 'bold 120px sans-serif'; g.textBaseline = 'alphabetic';
    g.fillText(kmh.toFixed(1), 40, 150);
    g.fillStyle = '#9aa7b4'; g.font = 'bold 34px sans-serif'; g.fillText('km/h', 44, 196);
    const dir = fl.v > 0.05 ? 'AV' : fl.v < -0.05 ? 'AR' : 'N';
    g.fillStyle = dir === 'AV' ? '#34d07a' : dir === 'AR' ? '#ffd35c' : '#c3cdd7';
    g.font = 'bold 72px sans-serif'; g.fillText(dir, 290, 150);
    // fourches, ceinture, moteur, frein
    g.font = '30px sans-serif'; g.fillStyle = '#c3cdd7';
    g.fillText(`Fourches ${fl.forkY.toFixed(2)} m · Inclinaison ${(fl.tilt * 180 / Math.PI).toFixed(0)}°`, 430, 70);
    const lamp = (x, on, txt) => { g.fillStyle = on ? '#34d07a' : '#ff5a4e'; g.beginPath(); g.arc(x, 112, 11, 0, 7); g.fill(); g.fillStyle = '#e8edf2'; g.fillText(txt, x + 20, 122); };
    lamp(440, fl.belt, 'Ceinture'); lamp(640, fl.engineOn, 'Moteur'); lamp(820, !fl.parkBrake, fl.parkBrake ? 'Frein P serré' : 'Frein P libre');
    // score et temps
    if (app.safety) { g.fillStyle = '#f5b800'; g.font = 'bold 40px sans-serif'; g.fillText(`Pointage ${app.safety.score}`, 440, 186); g.fillStyle = '#c3cdd7'; g.font = '34px sans-serif'; g.fillText(fmt(app.elapsed || 0), 700, 186); }
    // consigne en cours (et indice)
    const st = app.steps && app.steps[app.stepIdx];
    const text = st ? vrKeys(st.text) : 'Activité terminée';
    g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif';
    wrap(g, text, 40, 262, W - 80, 46, 2);
    const hint = app.data && app.data.hint;
    if (hint) { g.fillStyle = '#ffd35c'; g.font = '30px sans-serif'; wrap(g, vrKeys(hint), 40, 360, W - 80, 34, 1); }
    // alerte
    const w = app.safety && app.safety.warn;
    if (w) { g.fillStyle = 'rgba(220,50,40,0.95)'; g.fillRect(0, H - 54, W, 54); g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.fillText('⚠ ' + w, 40, H - 16); }
    this.tex.needsUpdate = true;
  }
}

// Consignes écrites pour le clavier : on remplace la touche par le geste équivalent sur les manettes
const VR_KEYS = {
  B: 'bouton X', E: 'bouton Y', P: 'poignée gauche', H: 'gâchette droite', V: 'tournez la tête',
  R: 'manche droit vers vous', F: 'manche droit vers l\'avant', T: 'manche droit à gauche', G: 'manche droit à droite',
  Espace: 'gâchette gauche', C: 'caméra', Q: 'clic du manche gauche', N: 'clic du manche droit',
  Y: 'B + manche droit à droite', U: 'B + manche droit à gauche',
};
function vrKeys(t) { return String(t).replace(/\((B|E|P|H|V|R|F|T|G|C|Q|N|Y|U|Espace)\)/g, (m, k) => `(${VR_KEYS[k]})`); }

function fmt(t) { const m = Math.floor(t / 60), s = Math.floor(t % 60); return `${m}:${String(s).padStart(2, '0')}`; }

function wrap(g, text, x, y, maxW, lh, maxLines) {
  const words = String(text).split(/\s+/);
  let line = '', n = 0;
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (g.measureText(t).width > maxW && line) {
      g.fillText(line, x, y + n * lh); n++; line = w;
      if (n >= maxLines) return;
    } else line = t;
  }
  if (line && n < maxLines) g.fillText(line, x, y + n * lh);
}
