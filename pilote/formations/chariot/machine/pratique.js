// Pratique au simulateur : même endroit que le film. Aucune note ni vitesse affichée (décision du propriétaire).
import { creerScene, placer, THREE } from './scene.js';
import { VOIE_Z, ALLEE_X, DEPART, DEBUT_VIRAGE_X, ARRIVEE_Z, PORTES, DEMI_PORTE, ZONE_FREINAGE, TRAJET } from './trajet.js';

const PAS = 1 / 120;
// Seuils internes, à valider par le formateur. La charge du virage est la force latérale du chariot divisée par
// celle qui soulève une roue (1 = une roue se soulève) : la limite vient de la physique, pas d'une vitesse choisie.
const CHARGE_MAX = 0.5;
const RAYON_ENTREE = 2.5;
const FREIN_EN_VIRAGE = 0.3;

// Aide au sol : chevrons jaunes « ralentissez ici », puis flèche du virage
function zoneAide() {
  const groupe = new THREE.Group();
  const jaune = new THREE.MeshBasicMaterial({ color: 0xf2c200, transparent: true, opacity: 0.55, depthWrite: false });
  const long = ZONE_FREINAGE.x1 - ZONE_FREINAGE.x0;
  const n = 4;
  for (let i = 0; i < n; i++) {
    // chevrons dans le sens de la marche (vers +x)
    const f = new THREE.Shape();
    const e = 0.42, l = 1.15;
    f.moveTo(0, -l); f.lineTo(e, -l); f.lineTo(e + 0.55, 0); f.lineTo(e, l); f.lineTo(0, l); f.lineTo(0.55, 0);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(f), jaune);
    m.rotation.x = -Math.PI / 2;
    m.position.set(ZONE_FREINAGE.x0 + (long * i) / n, 0.015, VOIE_Z);
    m.renderOrder = 2;
    groupe.add(m);
  }
  // flèche bleue : le virage à suivre, entre les cônes
  const bleu = new THREE.MeshBasicMaterial({ color: 0x4590b7, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide });
  const trajet = [[ZONE_FREINAGE.x1 + 0.4, VOIE_Z], ...TRAJET.slice(1, -1), [ALLEE_X, 3.2]];
  const L = 0.16, points = [], faces = [];
  trajet.forEach(([x, z], i) => {
    const a = trajet[Math.max(0, i - 1)], b = trajet[Math.min(trajet.length - 1, i + 1)];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d * L, nz = (b[0] - a[0]) / d * L;
    points.push(x + nx, 0.014, z + nz, x - nx, 0.014, z - nz);
    if (i) { const k = 2 * i; faces.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  });
  const k = points.length / 3;
  points.push(ALLEE_X - 0.45, 0.014, 3.2, ALLEE_X + 0.45, 0.014, 3.2, ALLEE_X, 0.014, 4.1);
  faces.push(k, k + 1, k + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setIndex(faces);
  const fleche = new THREE.Mesh(g, bleu);
  fleche.renderOrder = 2;
  groupe.add(fleche);
  return groupe;
}

// Clavier et commandes tactiles : une seule entrée pour la physique du chariot
export class Commandes {
  constructor() {
    this.touches = new Set();
    this.volant = null;      // -1 à 1 (positif = gauche) quand le volant à l'écran est tenu
    this.avancer = 0;
    this.freiner = 0;
    this.actif = false;
    this.bas = (e) => {
      if (!this.actif || !TOUCHES[e.code]) return;
      e.preventDefault();
      this.touches.add(TOUCHES[e.code]);
    };
    this.haut = (e) => { if (TOUCHES[e.code]) this.touches.delete(TOUCHES[e.code]); };
    this.vider = () => { this.touches.clear(); this.volant = null; this.avancer = this.freiner = 0; };
    addEventListener('keydown', this.bas);
    addEventListener('keyup', this.haut);
    addEventListener('blur', this.vider);
  }

  lire() {
    const t = this.touches;
    const clavier = (t.has('gauche') ? 1 : 0) - (t.has('droite') ? 1 : 0);
    const brake = Math.max(t.has('freiner') ? 1 : 0, this.freiner);
    const commun = { throttle: brake > 0.1 ? 0 : Math.max(t.has('avancer') ? 1 : 0, this.avancer), brake, lift: 0, tilt: 0 };
    return this.volant === null || clavier
      ? { ...commun, steer: clavier, rateSteer: true, easy: true }
      : { ...commun, steer: this.volant, rateSteer: false, analogSteer: true };
  }

  fermer() {
    removeEventListener('keydown', this.bas);
    removeEventListener('keyup', this.haut);
    removeEventListener('blur', this.vider);
  }
}
const TOUCHES = { ArrowUp: 'avancer', KeyW: 'avancer', ArrowLeft: 'gauche', KeyA: 'gauche', ArrowRight: 'droite', KeyD: 'droite', Space: 'freiner' };

export function ouvrir(canvas) {
  const tactile = matchMedia('(pointer: coarse)').matches;
  const ratio = Math.min(devicePixelRatio || 1, tactile ? 1.5 : 1.75);
  const s = creerScene(canvas, { ombres: tactile ? 1024 : 2048, ratio });
  const { rendu, scene, camera, monde, chariot } = s;
  const commandes = new Commandes();
  const aide = zoneAide();
  scene.add(aide);

  let essai = null, boucle = 0, dernier = 0, reste = 0, lent = 0, qualite = ratio;
  const cam = { pos: new THREE.Vector3(), vers: new THREE.Vector3(), cap: 0 };

  const cadrer = (dt) => {
    const k = dt === null ? 1 : 1 - Math.exp(-3.2 * dt);
    cam.cap += (chariot.h - cam.cap) * k;
    const sin = Math.sin(cam.cap), cos = Math.cos(cam.cap);
    // derrière le chariot, un peu à gauche du cariste, pour voir l'entrée du virage à droite
    cam.pos.set(Math.max(-29.4, chariot.x - sin * 5.6 + cos * 1.3), 4, chariot.z - cos * 5.6 - sin * 1.3);
    cam.vers.set(chariot.x + sin * 3.2, 0.3, chariot.z + cos * 3.2);
    camera.position.copy(cam.pos);
    camera.lookAt(cam.vers);
  };
  const taille = () => {
    const l = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    camera.fov = camera.aspect > 1.2 ? 55 : 68;
    camera.updateProjectionMatrix();
    rendu.render(scene, camera);
  };
  const observateur = new ResizeObserver(taille);
  observateur.observe(canvas);

  function finir(cause) {
    const e = essai;
    if (!e || e.fini) return;
    e.fini = true;
    commandes.actif = false;
    commandes.vider();
    // au plus trois gestes, dans l'ordre du trajet
    const gestes = [];
    if (e.entree > CHARGE_MAX) gestes.push('ralentir');
    if (e.frein > FREIN_EN_VIRAGE) gestes.push('freiner');
    if (e.entree <= CHARGE_MAX && e.charge > CHARGE_MAX) gestes.push('tourner');
    if (e.cones || cause === 'obstacle') gestes.push('cones');
    if (cause === 'renverse' && !gestes.length) gestes.push('ralentir');
    e.surFin({ gestes: gestes.slice(0, 3), cause });
  }

  function pas(entree) {
    const e = essai;
    chariot.update(PAS, entree, monde);
    const v = Math.abs(chariot.v), avant = e.x;
    e.x = chariot.x;
    // entrée du virage : force latérale que la vitesse donnerait sur le trajet prévu
    if (avant < DEBUT_VIRAGE_X - 0.8 && chariot.x >= DEBUT_VIRAGE_X - 0.8) e.entree = v * v / RAYON_ENTREE / chariot.aLatLimit;
    const enVirage = chariot.x > DEBUT_VIRAGE_X - 0.8 && Math.abs(chariot.yawRate) > 0.2;
    if (enVirage) {
      e.charge = Math.max(e.charge, chariot.liftRatio || 0);
      if (entree.brake > 0.2 && v > 1.2) e.frein += PAS;
    }
    if (chariot.tipping) { e.chute += PAS; if (e.chute > 1.6) finir('renverse'); }
    else if (chariot.z > ARRIVEE_Z && Math.abs(chariot.x - ALLEE_X) < 3) finir('arrivee');
    else if (chariot.x > -5 || chariot.z < -6 || chariot.z > 9) finir('obstacle');
  }

  chariot.on((type) => {
    if (!essai || essai.fini) return;
    if (type === 'cone') essai.cones = true;
    if (type === 'collision') setTimeout(() => finir('obstacle'), 700);
  });

  function image(maintenant) {
    boucle = requestAnimationFrame(image);
    const dt = Math.min(0.1, (maintenant - dernier) / 1000);
    dernier = maintenant;
    avancer(dt);
    // appareil lent : l'image perd de la finesse avant de perdre sa fluidité
    lent = dt > 1 / 28 ? lent + dt : Math.max(0, lent - dt * 2);
    if (lent > 2 && qualite > 0.75) {
      qualite = Math.max(0.75, qualite - 0.25); lent = 0;
      if (qualite <= 1 && rendu.shadowMap.type !== THREE.BasicShadowMap) rendu.shadowMap.type = THREE.BasicShadowMap;
      rendu.setPixelRatio(qualite);
      taille();
    }
    rendu.render(scene, camera);
  }
  function avancer(dt) {
    const entree = commandes.lire();
    reste += dt;
    while (reste >= PAS) { reste -= PAS; if (essai && !essai.fini) pas(entree); }
    monde.update(dt, chariot);
    cadrer(dt);
  }

  const api = {
    commandes,
    preparer(avecAide) {
      monde.clearExercise();
      for (const p of PORTES) {
        for (const c of [-DEMI_PORTE, DEMI_PORTE]) monde.addCone(p.x + (p.axe === 'x' ? c : 0), p.z + (p.axe === 'z' ? c : 0));
      }
      aide.visible = avecAide;
      placer(chariot, DEPART);
      cam.cap = chariot.h;
      cadrer(null);
      taille();
    },
    demarrer(avecAide, surFin) {
      api.preparer(avecAide);
      essai = { surFin, x: chariot.x, entree: 0, charge: 0, frein: 0, chute: 0, cones: false, fini: false };
      api.reprendre();
    },
    pause() { cancelAnimationFrame(boucle); boucle = 0; commandes.actif = false; commandes.vider(); },
    reprendre() {
      if (boucle) return;
      commandes.actif = !!essai && !essai.fini;
      dernier = performance.now(); reste = 0;
      boucle = requestAnimationFrame(image);
    },
    arreter() { api.pause(); essai = null; },
    fermer() { api.arreter(); commandes.fermer(); observateur.disconnect(); rendu.dispose(); },
    // pour les essais automatiques : la physique sans attendre le rendu
    essaiPas(n, entree) { for (let i = 0; i < n && essai && !essai.fini; i++) pas(entree || commandes.lire()); cadrer(null); },
    etat: () => ({ x: chariot.x, z: chariot.z, h: chariot.h, v: chariot.v, volant: chariot.steer, essai: essai && { ...essai, surFin: undefined } }),
    chariot,
  };
  // les textures et les programmes se préparent avant l'ouverture de la pratique
  api.preparer(true);
  rendu.compile(scene, camera);
  return api;
}
window.Pratique = { ouvrir };
