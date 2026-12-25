// Moteur des pratiques et de la vue 3D des pièces : un seul rendu et un seul monde, réutilisés d'un module à l'autre.
// Aucune note ni vitesse affichée (décision du propriétaire). Les pratiques elles-mêmes sont dans pratiques.js.
import { creerScene, placer, THREE } from './scene.js';
import { Commandes, klaxon } from './commandes.js';
import { PRATIQUES, vuePiece } from './pratiques.js';
import { POSE_PIECE, eclairer } from './pieces.js';
import { equilibre } from './equilibre.js';

const PAS = 1 / 120;
// L'aide se propose d'elle-même après 10 s sans action, ou quand une étape dure : la personne ne reste jamais bloquée.
const HESITE = 10, LONGUE = 30;

export function ouvrir(canvas) {
  const tactile = matchMedia('(pointer: coarse)').matches;
  const ratio = Math.min(devicePixelRatio || 1, tactile ? 1.5 : 1.75);
  const { rendu, scene, camera, monde, chariot } = creerScene(canvas, { ombres: tactile ? 1024 : 2048, ratio });
  const commandes = new Commandes();
  const fond = scene.background, brume = scene.fog, aide = new THREE.Group();
  scene.add(aide);

  let c = null, def = null, piece = null, balance = null, eteindre = null;
  let boucle = 0, dernier = 0, reste = 0, lent = 0, qualite = ratio, son = true;
  const cam = { pos: new THREE.Vector3(), vers: new THREE.Vector3(), angle: 0, tour: 0, haut: 0 };

  // ---------------------------------------------------------------- Caméra et rendu
  const voulue = () => {
    if (balance) return balance.vue(cam.tour, cam.haut, camera.aspect < 1.1);
    if (piece) return vuePiece(chariot, piece, { tour: cam.tour, haut: cam.haut });
    if (!def) return null;
    return def.inspection ? def.vue(c, def.points[c.point]) : def.camera(c);
  };
  const angleDe = (v) => (v.angle ? v.angle + (camera.aspect < 1 ? 14 : 0) : camera.aspect > 1.2 ? 55 : 68);
  function cadrer(dt) {
    const v = voulue();
    if (!v) return;
    const k = dt === null || piece || balance ? 1 : 1 - Math.exp(-3.2 * dt);
    const vers = new THREE.Vector3(...v.vers), pos = new THREE.Vector3(...v.pos);
    if (def?.inspection) pos.sub(vers).applyAxisAngle(new THREE.Vector3(0, 1, 0), cam.tour * Math.PI / 180).add(vers);
    // la caméra reste dans le bâtiment
    pos.x = Math.max(-29.4, Math.min(29.4, pos.x)); if (pos.z > -19 || chariot.z > -19) pos.z = Math.max(-19.4, pos.z);
    cam.pos.lerp(pos, k);
    cam.vers.lerp(vers, k);
    const a = angleDe(v);
    cam.angle = k === 1 ? a : cam.angle + (a - cam.angle) * k;
    camera.position.copy(cam.pos);
    camera.lookAt(cam.vers);
    if (Math.abs(camera.fov - cam.angle) > 0.01) { camera.fov = cam.angle; camera.updateProjectionMatrix(); }
  }
  function taille() {
    const l = canvas.clientWidth, h = canvas.clientHeight;
    if (!l || !h) return;
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    // téléphone à l'horizontale : le sujet se place au-dessus des boutons et à gauche des pédales
    if (tactile && h <= 500 && l > h && !piece && !balance) camera.setViewOffset(l, h, def?.inspection ? 0 : l * 0.05, h * (def?.inspection ? 0.14 : 0.08), l, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    cadrer(boucle ? 0 : null);
    rendu.render(scene, camera);
  }
  const observateur = new ResizeObserver(taille);
  observateur.observe(canvas);

  // ---------------------------------------------------------------- Essai
  function finir(cause) {
    if (!c || c.fini) return;
    c.fini = true;
    commandes.actif = false;
    commandes.vider();
    klaxon(false);
    c.surFin?.({ cause, gestes: [...new Set(def.gestes(c, cause))].slice(0, 3) });
  }
  function etapes() {
    while (c.i < def.etapes.length && def.etapes[c.i].fait(c)) c.i++;
    const e = def.etapes[Math.min(c.i, def.etapes.length - 1)];
    if (e && c.etape !== e.id) { c.etape = e.id; c.inactif = c.duree = 0; c.surEtape?.(e.id, e.action); }
  }
  function pas(entree) {
    if (entree.klaxon !== undefined && entree.klaxon !== chariot.horn) { chariot.horn = entree.klaxon; if (son || !entree.klaxon) klaxon(entree.klaxon); }
    if (chariot.horn) chariot.lastHorn = chariot.time;
    chariot.update(PAS, entree, monde);
    c.t += PAS;
    if (++c.n % 2 === 0) monde.update(PAS * 2, chariot);
    if (c.boucle !== undefined) { c.boucle = Math.min(1, c.boucle + PAS / 0.9); chariot.beltReach = c.boucle; if (c.boucle >= 1) c.boucle = undefined; }
    def.suivre?.(c, entree, PAS);
    if (c.fini) return;
    etapes();
    const agit = entree.throttle || entree.brake || entree.steer || entree.lift || entree.tilt || entree.klaxon;
    c.inactif = agit ? 0 : c.inactif + PAS;
    c.duree += PAS;
    if (c.hesite !== c.etape && (c.inactif > HESITE || c.duree > LONGUE)) { c.hesite = c.etape; c.surHesite?.(); }
    // une erreur en cours de route montre le bon geste, une fois
    const g = def.erreur?.(c);
    if (g && !c.erreurs.has(g)) { c.erreurs.add(g); c.surErreur?.(g); }
    if (c.arret !== undefined) { c.arret -= PAS; if (c.arret <= 0) finir(c.cause); }
    else if (chariot.tipping || chariot.pitch > 0.2) { c.chute += PAS; if (c.chute > 1.6) finir('renverse'); }
    else if (def.arrivee(c)) finir('arrivee');
    else if (def.hors?.(c)) finir('obstacle');
  }
  const bientot = (cause, dans) => { if (c.arret === undefined && !def.libre) { c.cause = cause; c.arret = dans; } };

  chariot.on((type, d) => {
    if (!c || c.fini || def.inspection) return;
    def.evenement?.(c, type, d);
    if (type === 'cone') c.m.cone = true;
    if (type === 'pedestrian_hit') bientot('heurt', 1.6);
    if (type === 'dock_fall') bientot('danger', 1.6);
    if (type === 'load_fall') bientot('obstacle', 1.4);
    // une palette frôlée à basse allure se reprend ; un mur ou un palettier heurté termine l'essai
    if (type === 'collision' && d.speed > 0.35 && d.obs?.kind !== 'pallet') bientot('obstacle', 0.7);
  });

  commandes.surAppui = (nom) => {
    if (!c || c.fini) return;
    c.inactif = 0;
    if (nom === 'ceinture') { chariot.belt = !chariot.belt; if (chariot.belt) c.boucle = 0; else { c.boucle = undefined; chariot.beltReach = 0; } }
    if (nom === 'moteur') chariot.engineOn = !chariot.engineOn;
    if (nom === 'frein') chariot.parkBrake = !chariot.parkBrake;
    if (nom === 'retenue') monde.dockToggleLock();
    if (nom === 'niveleur') monde.dockToggleLeveler();
    api.surEtat?.();
  };

  function image(maintenant) {
    boucle = requestAnimationFrame(image);
    // l'heure de l'image peut précéder celle de la mise en route : jamais de temps négatif
    const dt = Math.max(0, Math.min(0.1, (maintenant - dernier) / 1000));
    dernier = maintenant;
    const entree = commandes.lire();
    reste += dt;
    balance?.avancer(dt);
    while (reste >= PAS) { reste -= PAS; if (c && !c.fini && !def.inspection) pas(entree); }
    cadrer(dt);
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

  function nettoyer() {
    eteindre?.(); eteindre = null; piece = null;
    balance?.retirer(); balance = null;
    c?.retirer?.();
    c = def = null;
    monde.clearExercise();
    monde.dockReset({});
    for (const m of [...aide.children]) { aide.remove(m); m.traverse((o) => o.geometry?.dispose()); }
    chariot.driver.visible = true;
    chariot.noFwd = false; chariot.horn = false;
    monde.root.visible = true;
    scene.background = fond; scene.fog = brume;
    cam.tour = cam.haut = 0;
  }

  const api = {
    commandes, chariot, monde,
    set son(x) { son = x; if (!x) klaxon(false); },
    liste: (id) => PRATIQUES[id].commandes || [],
    // Met la pratique en place, sans la faire démarrer
    preparer(id) {
      nettoyer();
      def = PRATIQUES[id];
      c = { chariot, monde, scene, m: {}, t: 0, n: 0, i: 0, chute: 0, inactif: 0, duree: 0, erreurs: new Set(), point: 0, etape: null, fini: true, finir };
      commandes.permises = new Set(def.commandes || []);
      def.depart(c);
      chariot.syncMesh();
      monde.update(0, chariot);
      taille();
      cadrer(null);
      rendu.render(scene, camera);
    },
    demarrer(id, { surEtape, surHesite, surErreur, surFin } = {}) {
      api.preparer(id);
      Object.assign(c, { fini: false, surEtape, surHesite, surErreur, surFin });
      if (!def.inspection) etapes();
      api.reprendre();
    },
    // repères au sol, posés au premier besoin d'aide
    aider() { if (c && !aide.children.length) for (const m of def.aide?.(c) || []) aide.add(m); },
    // Inspection : point regardé, puis réponse du participant (true = à signaler)
    point(i) { c.point = i; cam.tour = 0; return def.points[i]; },
    points: (id) => PRATIQUES[id].points,
    juste: (signaler) => def.defauts.includes(def.points[c.point]) === signaler,
    // Vue 3D d'une pièce
    piece(id) {
      nettoyer();
      placer(chariot, POSE_PIECE);
      Object.assign(chariot, { belt: id === 'ceinture', forkY: 0.1, tilt: 0 });
      chariot.syncMesh();
      chariot.driver.visible = false;
      monde.root.visible = false;
      scene.background = new THREE.Color(0xdfe5ea); scene.fog = null;
      piece = id;
      eteindre = eclairer(chariot, id);
      taille();
    },
    // Équilibre du chariot : une situation à la fois ; le poids se déplace dans le triangle
    equilibre(id) {
      nettoyer();
      balance = equilibre({ scene, monde, chariot });
      balance.montrer(id, true);
      taille();
      dernier = performance.now(); reste = 0;
      boucle ||= requestAnimationFrame(image);
    },
    situation(id, net) { balance.montrer(id, net); },
    stable: () => balance.dedans(),
    tourner(degres, haut = 0) {
      const max = def?.inspection ? 35 : 360;
      cam.tour = max === 360 ? (cam.tour + degres) % 360 : Math.max(-max, Math.min(max, cam.tour + degres));
      cam.haut = Math.max(-30, Math.min(40, cam.haut + haut));
      if (!boucle) { cadrer(null); rendu.render(scene, camera); }
    },
    pause() { cancelAnimationFrame(boucle); boucle = 0; commandes.actif = false; commandes.vider(); klaxon(false); },
    reprendre() {
      if (boucle || !c) return;
      commandes.actif = !c.fini && !def.inspection;
      dernier = performance.now(); reste = 0;
      boucle = requestAnimationFrame(image);
    },
    arreter() { api.pause(); nettoyer(); },
    // état des commandes à deux positions, pour leurs boutons
    actives: () => ({ ceinture: chariot.belt, moteur: chariot.engineOn, frein: chariot.parkBrake, retenue: monde.dock.locked, niveleur: !!monde.dock.levTarget }),
    // pour les essais automatiques : la physique sans attendre le rendu
    essaiPas(n, entree) { for (let i = 0; i < n && c && !c.fini; i++) pas({ klaxon: false, ...(entree || commandes.lire()) }); },
    rendre() { cadrer(null); rendu.render(scene, camera); },
    essai: () => c,
    etat: () => ({ x: chariot.x, z: chariot.z, h: chariot.h, v: chariot.v, volant: chariot.steer, fourches: chariot.forkY, etape: c?.etape, fini: c?.fini }),
  };
  api.preparer('virage');
  rendu.compile(scene, camera);
  return api;
}
window.Pratique = { ouvrir };
