import { icon } from './icons.js';
import * as THREE from 'three';
import { FLOORS, FLOOR_LIST } from './floors.js';
import { addEnvironment } from './materials.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { World, ZONES, RACK, START_POSE, DOCK, RAMP, PLATFORM, PALLET } from './world.js';
import { FloorGuide } from './guide.js';
import { PROCEDURES } from './procedures.js';
import { Forklift, capacityAt, SPEC, DRIVE } from './forklift.js';
import { Safety, RULES } from './rules.js';
import { EXERCISES, startPedestrians } from './exercises.js';
import { DEMOS } from './demos.js';
// Démonstrations : éléments de l'interface que les arrêts sur image entourent (src/demos.js, « target »)
const DEMO_HUD = { belt: '#dv-belt', speed: '#hud-dash .dd-speed', steer: '#hud-dash .dd-wheel', equilibre: '#g-meter', forks: '#mast-view', mast: '#mast-view', plate: '#hud-bl .st-plate', load: '#mast-view' };
import { Input, KB_SPEEDS } from './input.js';
import { Sfx } from './audio.js';
import { PadNav } from './padnav.js';
import { GuidedTour } from './tour.js';
import { Pilot, hasDemo } from './pilote.js';
import { Explorer, clampExplore } from './explore.js';
import { PARTS, PART_CATS, INTRO } from './parts.js';
import { VERSION } from './version.js';
import { PHYS, massProps, forwardTipRatio } from './physics.js';
import { HomeTurntable } from './home3d.js';
import { StopBand, updateRadar, LANE, LOT, fig8Points, SLALOM, UTURN, LOADPAD, PARK, BASE_RACK, BASE_TRUCK } from './terrain.js';
import { PupitreUI } from './pupitre-ui.js';
import { CHECKLIST, QUIZ, THEORY, DEMO_QUIZ, SAFETY_GROUPS } from './data.js';
import { inspectionArt, inspectionViews } from './inspection-art.js';
import { THEORY_ILLUS } from './illustrations.js';
import { Narrator, NARR_RATES } from './narrator.js';
import { padCardHTML, padIconsSVG, guideStep, deviceText, fnIcon } from './manette.js';
import { controlsArt } from './commandes-art.js';
import { padMap, PAD_BUTTONS, PAD_ACTIONS, setPadButton, setSwapSticks, resetPadMap, stickOf, buttonOf, actionOf, padFamily, setPadFamily, onPadFamily } from './padmap.js';
import { padFamily as familyOf } from './gamepad.js';
import { CabMouse } from './cab-mouse.js';
import { startTypo } from './typo.js';
import { VR } from './vr.js';
import { CamDirector } from './camera.js';
import { Rumble } from './rumble.js';
import { slideVoiceParts } from './course.js';
import { clean as cleanVoice } from './voice-text.js';
import { HOME_VOICE, HOME_MARKS, STEPS, THEORY_STEPS, QUIZ_INVITE, stepOf, slideVoice, VOICE_LINES, lessonVoice, demoOpenVoice, DEMO_VOICE, GOLDEN_RULES, READY, NEXT_PATH, COURSE_CODE, LEVELS, levelOf, DUREES, dureeTxt } from './course.js';

// Regard par défaut en cabine : un peu vers le bas, pour voir devant ET le tableau de bord, le klaxon,
// la clé et les leviers (cliquables à la souris)
const CAB_PITCH = -0.22;   // regard vers l'avant, légèrement vers le bas (≈ 13°) : la route, le volant et les leviers, comme un cariste assis
import { localToWorld, worldToLocal, angleDiffMod180, clamp, lerp } from './geom.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtTime = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ----------------------------------------------------------- Stockage local
const store = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};

// Rendu 3D : au plus l'équivalent de 1920 × 1080 pixels (règle R10, docs/regles-presentation.md)
const MAX_RENDER_PX = 1920 * 1080;
// Conduite sur ordinateur : largeur des colonnes de panneaux (règle R2) : 280 px à 100 %, au plus 22 % de l'écran
// Conduite sur ordinateur : deux colonnes de même largeur (demande 75), 380 px à 100 %, au plus 30 % de l'écran
// (la Stabilité y montre ses deux vues, demande 62)
const COL_MAX = 342, COL_PCT = 0.27;   // demande 121 : colonnes 10 % plus étroites (380 px et 30 % avant)
// Caméras de conduite, dans l'ordre du bouton Vue (C, bouton du haut Y). Quatre vues (src/camera.js) :
// - Vue poursuite (par défaut) : derrière le chariot, en hauteur, à l'épaule du cariste ; stable (demande 84) ;
// - Vue cabine : les yeux du cariste (angles morts du mât et des palettiers) ;
// - Vue fourches : de côté, rasante, à la hauteur des fourches (pointe, lisse, sol) (demande 86) ;
// - Vue cinéma : caméra automatique qui tourne autour du chariot et se rapproche au travail (demande 85).
// « Où suis-je ? » et « Faire le tour » restent des plans de situation. Les vues d'observateur (ensemble,
// côtés) et la vue Accompagnée (chase) restent dans src/camera.js, hors de la liste.
const CAMS = [
  { id: 'pursuit', label: 'Vue poursuite', short: 'Poursuite' },
  { id: 'cab', label: 'Vue cabine', short: 'Cabine' },
  { id: 'fork', label: 'Vue fourches', short: 'Fourches' },
  { id: 'operator', label: 'Vue cinéma', short: 'Cinéma' },
];
const OBSERVER = new Set(['over', 'left', 'right']);
const DIRECTED = new Set(['chase', 'operator', 'pursuit', 'fork', ...OBSERVER]);   // vues calculées par CamDirector (src/camera.js)
// 8 coins d'une boîte (Box3)
// Boîte des seules pièces visibles d'un objet (sans les aides invisibles), dans le repère de l'objet
// lui-même : 8 coins en coordonnées du monde (boîte serrée même si l'objet est tourné ou couché)
const visPts = (o) => {
  const b = new THREE.Box3(), g = new THREE.Box3(), inv = new THREE.Matrix4(), m = new THREE.Matrix4();
  o.updateMatrixWorld(true);
  inv.copy(o.matrixWorld).invert();
  const walk = (x) => {
    if (!x.visible) return;
    if (x.isMesh && x.geometry) {
      if (!x.geometry.boundingBox) x.geometry.computeBoundingBox();
      b.union(g.copy(x.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, x.matrixWorld)));
    }
    for (const c of x.children) walk(c);
  };
  walk(o);
  if (b.isEmpty()) return boxPts(new THREE.Box3().setFromObject(o));
  return boxPts(b).map((v) => v.applyMatrix4(o.matrixWorld));
};
const boxPts = (b) => { const o = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) o.push(new THREE.Vector3(x, y, z)); return o; };

// texte des diapositives : **passage important** → en gras (le reste est échappé)
const strong = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// nombre décimal à la québécoise (virgule) : 2,6 km/h, 0,85 m
const dec = (x, n) => x.toFixed(n).replace('.', ',');
// paliers de taille de l'interface (boutons A− / A+)
// Points d'une fiche de la section Sécurité (demande 117) : l'introduction, puis les alinéas a), b), c)…
const theoryPoints = (s) => [...(s.d ? [s.d] : []), ...(s.p || [])];
// Texte d'une fiche : titre, introduction, alinéas ; data-pt = numéro du point (navigation du bas)
const theoryTextHtml = (s) => `<h3>${esc(s.t)}</h3>${s.d ? `<p class="th-lead" data-pt="0">${strong(s.d)}</p>` : ''}<ul>${s.p.map((p, i) => `<li data-pt="${i + (s.d ? 1 : 0)}">${strong(p)}</li>`).join('')}</ul>`;
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // 150 % au plus (175 % : trop zoomé)
const NAV_BIG = 1.15;   // taille du menu de gauche à 130 % et 150 % (la même pour les deux)

// événements qui terminent la préparation de la 3D avant d'être traités (voir step3D)
const EV_3D = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel'];

// fenêtres qui couvrent la scène : une image, puis plus de rendu tant que rien ne change
const FROZEN_MODES = new Set(['quiz', 'inspection', 'brief', 'report', 'pause', 'demo-end']);

class App {
  constructor() {
    this.settings = Object.assign({ inspection: true, autoLook: false, invertY: false, stillIllus: false, engineVol: 0.6, sound: true, quality: 'high', touch: false, readFocus: true, steerTurns: 1.25, steerSens: 'normal', vMax: 10, scale: 'auto', narration: true, narrSlides: false, narrRate: 1, narrVol: 1, voix: 'homme', student: false, level: null, look: 'nuit', floorGuide: false, approach: true, arrows: true }, store.get('settings', {}));
    delete this.settings.hand;   // ancien choix de la main qui conduit (retiré, demande 92) : ignoré
    // vue Cabine fixe par défaut (le propriétaire : « la tête bouge trop ») ; une seule fois pour les réglages
    // déjà enregistrés. Le regard automatique reste offert dans les Réglages.
    if (!store.get('fixedCab', false)) { this.settings.autoLook = false; store.set('fixedCab', true); }
    if (!store.get('mapPath', false)) { this.settings.floorGuide = false; store.set('mapPath', true); }
    // Apparence Nuit par défaut (demande 90). Les réglages enregistrés gardaient « classique » même sans choix
    // (ancienne valeur par défaut) : seule une apparence choisie dans les réglages (lookChosen) est gardée.
    if (!this.settings.lookChosen && this.settings.look !== 'clair') this.settings.look = 'nuit';
    this.settings.narrSlides = false;   // narration des pages coupée à l'ouverture : l'enseignant l'active au besoin
    this.settings.narration = this.settings.narrSlides;   // un seul réglage de narration (menu et démonstrations)
    this.mode = 'menu';
    this.camIdx = 0;
    this.camYaw = 0; this.camPitch = CAB_PITCH;
    this.orbit = { yaw: 0.6, pitch: 0.9, dist: 16 };
    this.director = new CamDirector(this);   // vue Accompagnée, plans « Où suis-je ? » et « Faire le tour »
    this.elapsed = 0;
    this.lastHud = 0;
    // Démarrage en deux temps : d'abord l'interface (l'accueil s'affiche tout de suite), puis la 3D
    // (moteur, entrepôt, chariot) juste après le premier affichage. Toute action de l'utilisateur
    // (clic, touche, toucher) termine d'abord la préparation de la 3D si elle n'est pas encore faite.
    this.sfx = new Sfx();
    this.sfx.setMuted(!this.settings.sound);
    this.narrator = new Narrator();
    this.narrator.setEnabled(true); // chaque narration est réglée à part : pages (narrSlides) et démonstrations (narration)
    this.narrator.setRate(this.settings.narrRate || 1);
    this.narrator.setVolume(this.settings.narrVol ?? 1);
    // voix par défaut : homme, vitesse 1× (demande 259, les quatre formations) ; un choix fait dans les Réglages est gardé
    if (!this.settings.voixChosen) this.settings.voix = 'homme';
    this.narrator.setVoice(this.settings.voix);
    try { this.progress = store.get('progress', {}) || {}; } catch (e) { this.progress = {}; }
    this.input = new Input();
    this.applySteer();
    this.input.vehicle = () => this.fl;
    this.input.driving = () => this.mode === 'play';
    this.input.onAction((a) => this.action(a));
    // tableau de bord du bas : ceinture, moteur, frein de stationnement, retenue et niveleur aussi à la souris
    // (clic ou Entrée) ; le klaxon sonne tant que le bouton est enfoncé
    document.querySelectorAll('#hud-dash [data-dv]').forEach((el) => {
      if (el.dataset.dv === 'horn') {
        const hold = (on) => { this.input.hold.horn = on; el.classList.toggle('on', on); };
        el.addEventListener('pointerdown', (e) => { e.preventDefault(); this.sfx.init(); hold(true); });
        for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(ev, () => hold(false));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); hold(true); } });
        el.addEventListener('keyup', () => hold(false));
        el.addEventListener('blur', () => hold(false));
        return;
      }
      el.addEventListener('click', () => this.action(el.dataset.dv));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); this.action(el.dataset.dv); } });
    });
    // inverseur du tableau de bord (demande 57) : avant, neutre ou arrière au clic (ou Entrée)
    document.querySelectorAll('#dd-dir [data-g]').forEach((el) => {
      el.addEventListener('click', () => this.setGear(el.dataset.g));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); this.setGear(el.dataset.g); } });
    });
    this.padnav = new PadNav(this);
    this.tour = new GuidedTour(this, store);
    this.store = store;
    this.explorer = new Explorer(this);
    this.home3d = new HomeTurntable(this);
    this.cabMouse = new CabMouse(this);
    this.pupUI = new PupitreUI(this);
    // carte « chariot en haut » par défaut : elle tourne avec le chariot (le bouton permet le plan fixe)
    this.mapMode = store.get('mapView', 'heading');
    this.bindUI();
    this.applyTouch();
    this.applyLook();
    requestAnimationFrame(() => this.fitHome());
    this.initDrawers();
    this.initBlSettings();
    document.addEventListener('fullscreenchange', () => { this.syncFullscreenBtn(); this.fitHome(); });
    document.addEventListener('pleinecran', () => this.syncFullscreenBtn());   // app/plein-ecran.js (iPhone, écran d'accueil)
    this.syncFullscreenBtn();
    // onglet en arrière-plan : la démonstration se met en pause et aucun son du chariot ne continue
    // (sans images, le moteur garderait son dernier régime) ; le son reprend au retour
    document.addEventListener('visibilitychange', () => {
      const c = this.sfx && this.sfx.ctx;
      if (document.hidden) {
        if (this.mode === 'demo' && !this.demoPaused && !this.demoArmed) this.setDemoPaused(true);
        if (c && c.state === 'running') { this.sfxHidden = true; c.suspend().catch(() => {}); }
      } else if (this.sfxHidden) { this.sfxHidden = false; this.sfx.init(); }
    });
    window.addEventListener('resize', () => { if (this.mode === 'inspection') this.fitInsp(); if (this.mode === 'brief') this.fitBrief(); if (!$('#pad-help').classList.contains('hidden')) this.fitPadHelp(); this.applyPhoneUI(); this.placeNarr(); if (this.settings.scale === 'auto') this.applyLook(); this.fitHome(); this.fitSlideText(); this.fitNav(); this.demoPageCheck(); });
    // téléphone : l'objectif d'une section tient sur une ligne ; le toucher l'affiche au complet (app/mobile.css)
    document.addEventListener('click', (e) => {
      const l = e.target.closest && e.target.closest('.sec-head .lead');
      if (l && document.body.classList.contains('phone-ui') && !e.target.closest('button, a')) l.classList.toggle('open');
    });
    // noms du menu : après le chargement des polices (leur largeur change)
    if (document.fonts) document.fonts.ready.then(() => this.fitNav());
    requestAnimationFrame(() => this.fitNav());
    // avertissement affiché, masqué ou changé : il se place aussitôt sous la consigne, les messages dessous
    // la consigne d'étape change de hauteur (texte sur 1 ou 2 lignes) : replacer l'avertissement dessous
    if (window.ResizeObserver && $('#hud-steps')) new ResizeObserver(() => this.placeToasts()).observe($('#hud-steps'));
    if (window.MutationObserver && $('#warn')) new MutationObserver(() => this.placeToasts()).observe($('#warn'), { attributes: true, attributeFilter: ['class'], childList: true, characterData: true, subtree: true });
    this.buildMenu();
    this.clock = new THREE.Clock();
    $('#loading').classList.add('hidden');
    // 3D : préparée en quelques étapes après le premier affichage de l'accueil (la page reste fluide),
    // ou d'un seul coup à la première action de l'utilisateur
    this.need3D = () => this.init3D();
    for (const ev of EV_3D) window.addEventListener(ev, this.need3D, { capture: true, passive: true });
    const tick = () => { if (this.step3D()) setTimeout(tick, 0); };
    requestAnimationFrame(() => setTimeout(tick, 0));
    setTimeout(() => { if (!this.steps3D) tick(); }, 250);   // onglet en arrière-plan (aucune image) : la 3D se prépare quand même
    this.initHistory();
  }

  // Moteur 3D, entrepôt, chariot, règles notées, réalité virtuelle, puis la boucle d'animation.
  // step3D fait une étape (renvoie vrai s'il en reste) ; init3D termine tout de suite ce qui reste.
  step3D() {
    if (this.ready3D || this.busy3D) return false;
    const steps = this.steps3D || (this.steps3D = [
      () => this.initRenderer(),
      () => {
        this.world = new World(this.scene);
        this.floorGuide = new FloorGuide(this.scene);   // trajectoire au sol vers la prochaine destination
      },
      () => {
        this.fl = new Forklift(this.scene);
        this.fl.reset(START_POSE);
        this.safety = new Safety(this.world, this.fl, (t, lvl, why) => this.toast(t, lvl, why));
        this.fl.on((type, d) => this.onFlEvent(type, d));
        this.world.onImpact = (s) => this.thud(Math.min(1, 0.25 + s / 5));
        this.world.onDockEvent = (type) => {
          if (type === 'trailer_moved' && this.mode === 'play') this.safety.penalty('trailer_moved');
        };
        // réalité virtuelle (casque WebXR) : bouton affiché seulement si le navigateur la prend en charge
        this.vr = new VR(this);
        this.vr.onSupport = (ok) => { const b = $('#brief-vr'); if (b) b.hidden = !ok; };
        // accueil : la première image 3D du chariot attend que ses programmes soient prêts (image fixe d'ici là)
        this.home3d.prepare();
        this.clock.getDelta();
        this.loop();
      },
    ]);
    this.busy3D = true;
    try { steps.shift()(); } catch (e) {
      console.error(e);
      steps.length = 0;
      const l = $('#loading');
      l.textContent = 'Erreur : impossible de démarrer le simulateur. Le simulateur exige WebGL. ' + e.message;
      this.home3d.fallback();
      l.classList.remove('hidden');
    } finally { this.busy3D = false; }
    if (!steps.length) {
      this.ready3D = true;
      for (const ev of EV_3D) window.removeEventListener(ev, this.need3D, { capture: true });
    }
    return !this.ready3D;
  }

  init3D() { while (this.step3D()); }

  ensure3D() { if (!this.ready3D) this.init3D(); }

  // Où trouver l'étape suivante : menu de gauche (ordinateur, tablette) ou onglet Cours (téléphone)
  nextStepHint() {
    return document.body.classList.contains('phone-ui')
      ? 'Ouvrez la section suivante avec l\'onglet Cours, en bas de l\'écran.'
      : 'Passez à la section suivante dans le menu de gauche.';
  }

  // ------------------------------------------------------------- Historique du navigateur
  // Chaque section, et chaque fenêtre qui couvre la page (quiz, démonstration, procédure, conduite,
  // quiz des pièces, feuilles du téléphone), ajoute une entrée d'historique : le bouton Précédent du
  // navigateur (ou le geste de retour de l'iPhone) ferme la fenêtre ou revient à la section précédente,
  // au lieu de quitter la formation. La section est aussi dans l'adresse (#theory…) : un rechargement y revient.
  histState() {
    const b = document.body.classList, m = this.mode;
    let ov = '';
    if (m === 'quiz') ov = 'quiz';
    else if (m === 'demo-end' || (m === 'demo' && !this.demoPageOn())) ov = 'demo';   // grand écran : la démonstration est la page Prévention
    else if (m === 'proc') ov = 'proc';
    else if (['inspection', 'brief', 'play', 'pause', 'report'].includes(m)) ov = 'drive';
    else if (m === 'explore' && b.contains('xp-quiz')) ov = 'xq';
    else if (b.contains('phone-ui') && b.contains('nav-open')) ov = 'nav';
    else if (b.contains('sheet-open')) ov = 'more';
    const tab = m === 'explore' ? 'discover' : (this.currentTab || 'home');
    return { tab, ov };
  }

  initHistory() {
    this.hist = null;
    this.histBusy = false;
    const want = (location.hash || '').slice(1);
    if (want && want !== 'home' && $('#tab-' + want) && this.unlocked(want)) {
      this.quietIntro = true;
      this.selectTab(want);
      this.quietIntro = false;
    }
    this.hist = this.histState();
    try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* adresse non modifiable */ }
    window.addEventListener('popstate', (e) => this.histPop(e.state));
  }

  histSync() {
    if (!this.hist || this.histBusy) return;
    const w = this.histState(), h = this.hist;
    if (w.tab === h.tab && w.ov === h.ov) return;
    try {
      if (h.ov && !w.ov) {
        // fenêtre fermée par son propre bouton : on retire son entrée (sinon Précédent ne ferait rien)
        this.histBusy = true;
        history.back();
        setTimeout(() => { if (this.histBusy) { this.histBusy = false; this.hist = this.histState(); history.replaceState(this.hist, '', '#' + this.hist.tab); } }, 600);
        return;
      }
      if ((h.ov && w.ov) || (w.ov && w.tab !== h.tab && h.ov)) history.replaceState(w, '', '#' + w.tab);
      else history.pushState(w, '', '#' + w.tab);
    } catch (e) { /* historique indisponible */ }
    this.hist = w;
  }

  histPop(st) {
    if (this.histBusy) {
      // retour lancé par histSync : la section a peut-être changé en même temps (ex. quiz → section)
      this.histBusy = false;
      this.hist = st || { tab: 'home', ov: '' };
      this.histSync();
      return;
    }
    const to = st || { tab: 'home', ov: '' }, cur = this.histState();
    this.hist = to;   // pendant les changements ci-dessous, aucune nouvelle entrée
    this.histBusy = true;
    try {
      if (cur.ov && cur.ov !== to.ov) {
        if (cur.ov === 'drive' && this.mode === 'play') {
          // pendant la conduite : Précédent met en pause (le parcours n'est pas perdu)
          this.pause();
          this.histBusy = false;
          this.hist = to;
          try { history.pushState(cur, '', '#' + cur.tab); } catch (e) { /* */ }
          this.hist = cur;
          return;
        }
        this.closeOverlay(cur.ov);
      }
      if (this.mode === 'menu' || this.mode === 'explore') {
        const t = to.tab || 'home';
        if (t !== this.histState().tab && $('#tab-' + t) && this.unlocked(t)) this.selectTab(t);
      }
    } finally {
      this.histBusy = false;
      this.hist = this.histState();
      try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* */ }
    }
  }

  closeOverlay(ov) {
    if (ov === 'nav') this.setNavOpen(false);
    else if (ov === 'more') this.setSheetOpen(false);
    else if (ov === 'quiz') { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(this.quizFrom || this.quizHome()); }
    else if (ov === 'demo') this.quitDemo();
    else if (ov === 'proc') { this.closeProcedure(); this.selectTab(this.currentTab || 'synth'); }
    else if (ov === 'xq') this.explorer.start(null);
    else if (ov === 'drive') { if (this.mode === 'pause') this.narrator.stop(); this.mode = 'menu'; this.resetIdle(); this.showScreen('#menu'); }
  }

  // ------------------------------------------------------------- Rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(this.pixelRatio());
    r.setSize(window.innerWidth, window.innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;   // entrepôt bien éclairé, avec assez de contraste pour lire les volumes
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 50, 120);
    addEnvironment(r, s, 0.8);   // reflets : peinture et acier crédibles, surtout vus de la cabine
    s.add(new THREE.HemisphereLight(0xffffff, 0x7a8088, 1.0));
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(14, 30, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -34; sc.right = 34; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 80;
    sun.shadow.bias = -0.0005;
    // carte graphique intégrée : ombres plus légères (carte d'ombre 1024, filtrage simple)
    if (this.weakGPU()) { sun.shadow.mapSize.set(1024, 1024); r.shadowMap.type = THREE.PCFShadowMap; }
    s.add(sun);
    this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.05, 200);
    this.camera.position.set(-10, 14, -24);
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      r.setPixelRatio(this.pixelRatio());
      r.setSize(window.innerWidth, window.innerHeight);
      if (this.composer) { this.composer.setPixelRatio(r.getPixelRatio()); this.composer.setSize(window.innerWidth, window.innerHeight); }
    });
    // Regard à la souris
    const el = r.domElement;
    let drag = null;
    let downAt = null;
    const touches = new Map();   // doigts posés sur la vue 3D (deux doigts : pincer pour le zoom)
    let pinch = 0;
    el.addEventListener('pointerdown', (e) => {
      // en conduite : clic sur une commande du chariot (clé, leviers, klaxon…) plutôt que regarder autour
      if (this.cabMouse.down(e)) { el.setPointerCapture?.(e.pointerId); return; }
      if (e.pointerType === 'touch') {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drag = null; return; }
        if (touches.size > 2) return;
      }
      drag = { x: e.clientX, y: e.clientY }; downAt = { x: e.clientX, y: e.clientY };
    });
    const lift = (e) => { touches.delete(e.pointerId); if (touches.size < 2) pinch = 0; };
    el.addEventListener('pointerup', lift);
    el.addEventListener('pointercancel', lift);
    // levier tenu à la souris : relâché aussi si le pointeur est perdu (fenêtre quittée, geste annulé)
    for (const ev of ['pointercancel', 'blur']) window.addEventListener(ev, () => this.cabMouse.up());
    el.addEventListener('lostpointercapture', () => this.cabMouse.up());
    window.addEventListener('pointerup', (e) => {
      this.cabMouse.up();
      if (downAt && this.mode === 'explore' && e.target === el && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 6) this.explorer.pick(e.clientX, e.clientY);
      drag = null; downAt = null;
    });
    el.addEventListener('pointermove', (e) => {
      this.cabMouse.move(e);
      if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && touches.size === 2) {
        const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 10) this.zoomCam(pinch / d);
        pinch = d;
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x;
      // option « Inverser le haut et le bas » (réglages) : inverse l'axe vertical dans toutes les vues
      const dy = (e.clientY - drag.y) * (this.settings.invertY ? -1 : 1);
      drag = { x: e.clientX, y: e.clientY };
      const cam = CAMS[this.camIdx].id;
      if (this.mode === 'explore') {
        this.orbit.yaw -= dx * 0.004;
        this.orbit.pitch += dy * 0.003;
        clampExplore(this.orbit, this.explorer.lim);
      } else if (DIRECTED.has(cam) && this.mode === 'play') {
        this.director.drag(dx, dy);
      } else if (cam === 'chase') {
        this.orbit.yaw -= dx * 0.003;
        this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.002, 0.15, 1.45);
      } else {
        // on « attrape » la scène, dans les deux axes : glisser à gauche = regarder à droite,
        // glisser vers le bas = regarder vers le haut (comme la vue 3D du chariot)
        // sensibilité réduite : un grand geste de la souris pour un quart de tour environ
        this.camYaw = clamp(this.camYaw + dx * 0.0022, -2.6, 2.6);
        this.camPitch = clamp(this.camPitch + dy * 0.0018, -1.0, 0.8);
      }
    });
    el.addEventListener('dblclick', () => { this.camYaw = 0; this.camPitch = CAB_PITCH; });
    el.addEventListener('wheel', (e) => {
      if (this.cabMouse.wheel(e)) return;
      if (this.mode === 'explore') { this.orbit.dist *= e.deltaY > 0 ? 1.1 : 0.9; clampExplore(this.orbit, this.explorer.lim); return; }
      this.zoomCam(e.deltaY > 0 ? 1.12 : 1 / 1.12);
    }, { passive: true });
    const skipIntro = () => { if (this.intro && this.intro.t > 0.4) this.intro.t = Math.max(this.intro.t, this.intro.dur - 0.6); };
    window.addEventListener('pointerdown', skipIntro);
    window.addEventListener('keydown', (e) => {
      if (this.intro && this.mode === 'play' && e.code !== 'Escape') { skipIntro(); return; }
      if (this.mode === 'demo' && e.code === 'Space' && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') && !(e.target && e.target.closest && e.target.closest('button, a') && !e.target.closest('#demo-cap'))) { e.preventDefault(); this.setDemoPaused(!this.demoPaused); return; }
      if (this.mode === 'demo' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) { e.preventDefault(); this.seekGlobal(this.demoPos() + (e.code === 'ArrowLeft' ? -5 : 5)); return; }
      // Sécurité (demande 117) : flèches gauche / droite = point précédent / suivant de la fiche
      if (this.mode === 'menu' && this.currentTab === 'theory' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey
        && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') && !$('#menu').classList.contains('hidden')) { e.preventDefault(); this.theoryStep(e.code === 'ArrowLeft' ? -1 : 1); return; }
      if (this.mode !== 'explore') return;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.explorer.step(1);
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.explorer.step(-1);
      if (e.code === 'Escape') this.explorer.exit();
    });
  }

  // Caméra de l'image. Film de Prévention : caméra du segment (updateCameraBase), puis gros plan éventuel par-dessus
  // (applyDemoShot). La caméra du segment repart de sa propre pose (pas de celle du gros plan) : ses lissages restent justes.
  updateCamera(dt, lookBack) {
    const S = this.mode === 'demo' ? this.dShot : null;
    if (S && S.base) { const c = this.camera; c.position.copy(S.base.pos); c.quaternion.copy(S.base.q); c.fov = S.base.fov; }
    this.updateCameraBase(dt, lookBack);
    if (this.mode === 'demo') this.applyDemoShot(dt); else this.dShot = null;
  }

  updateCameraBase(dt, lookBack) {
    const cam = this.camera, fl = this.fl;
    this.camOffsetOn = false;
    if (this.mode !== 'play') this.director.fadeFrame(dt, false);   // transparence du décor : conduite seulement
    if (this.mode === 'explore') { this.explorer.updateCamera(dt); return; }
    let mode = this.mode === 'demo' ? 'cab' : CAMS[this.camIdx].id;   // démonstrations : vue de la cabine sauf caméra prévue
    let back = lookBack;
    if (this.mode === 'menu' || this.mode === 'inspection' || this.mode === 'brief') {
      const t = performance.now() / 1000 * 0.05;
      cam.position.set(Math.cos(t) * 30, 16, -3 + Math.sin(t) * 22);
      cam.lookAt(0, 0, -2);
      cam.fov = 55; cam.updateProjectionMatrix();
      fl.driver.visible = true;
      return;
    }
    if (this.mode === 'proc' && this.proc) {
      const c = this.proc.cam, k = Math.min(1, dt * 2.5);
      cam.position.lerp(new THREE.Vector3(...c.pos), k);
      this.procLook = (this.procLook || new THREE.Vector3(...c.look)).lerp(new THREE.Vector3(...c.look), k);
      cam.lookAt(this.procLook);
      cam.fov = 55;
      // la scène est décalée vers la gauche pour rester visible à côté du panneau
      const W = innerWidth, H = innerHeight;
      const panel = $('#proc .proc-panel');
      const right = panel && W > 760 ? panel.getBoundingClientRect().left : W;
      const off = W > 760 ? W / 2 - (this.navWidth() + right) / 2 : 0;
      if (off) cam.setViewOffset(W, H, off, 0, W, H); else cam.clearViewOffset();
      cam.updateProjectionMatrix();
      fl.driver.visible = false;
      return;
    }
    if (this.mode === 'demo' && this.demoCam) {
      const c = this.demoCam;
      const k = this.camSnap ? 1 : Math.min(1, dt * 3), snap = this.camSnap;
      // position prévue par la démonstration (le cadrage peut l'avoir reculée : voir demoFraming)
      if (this.dcPos && c.mode !== 'cab') cam.position.copy(this.dcPos);
      if (c.mode === 'cab') this.camSnap = false;
      if (c.mode === 'orbit') {
        // balayage lent autour du chariot, toujours du côté intérieur du bâtiment (jamais dans un mur)
        if (this.orbitBase === undefined) this.orbitBase = Math.atan2(0 - fl.x, -3 - fl.z);
        const yaw = this.orbitBase + Math.sin(this.demoT * (c.speed ?? 0.3)) * 0.8;
        const r = c.r || 8;
        const px = clamp(fl.x + Math.sin(yaw) * r, -29, 29), pz = clamp(fl.z + Math.cos(yaw) * r, -19.3, 13.3);
        cam.position.lerp(new THREE.Vector3(px, c.h || 4, pz), k);
        cam.lookAt(fl.x, 1.1, fl.z);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        this.camSnap = false;
        this.demoFraming(dt, snap);
        return;
      }
      if (c.mode === 'fixed') {
        cam.position.lerp(new THREE.Vector3(...c.pos), k);
        // écran vertical : le cadre est étroit ; viser entre le point prévu et le chariot pour le garder visible
        const want = new THREE.Vector3(...c.look);
        if (cam.aspect < 1) want.lerp(new THREE.Vector3(fl.x, 1, fl.z), 0.5);
        if (!this.fixedLook || k === 1) this.fixedLook = want.clone(); else this.fixedLook.lerp(want, Math.min(1, dt * 3));
        this.camSnap = false;
        cam.lookAt(this.fixedLook);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        this.demoFraming(dt, snap);
        return;
      }
      if (c.mode === 'follow') {
        const p = localToWorld(fl.x, fl.z, this.demoHeading, c.offset[0], c.offset[2]);
        // toujours à l'intérieur du bâtiment (sinon on ne voit que le mur)
        const px = clamp(p.x, -29, 29), pz = clamp(p.z, -19.3, 13.3);
        cam.position.lerp(new THREE.Vector3(px, c.offset[1], pz), this.camSnap ? 1 : Math.min(1, dt * 2.5));
        this.camSnap = false;
        cam.lookAt(fl.x, 1.2, fl.z);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        this.demoFraming(dt, snap);
        return;
      }
      mode = 'cab';
      back = !!c.back;
    }
    const glimpse = this.mode === 'play' ? this.updateGlimpse(dt) : null;
    fl.driver.visible = !!glimpse || mode !== 'cab';
    this.cabPanels(mode === 'cab' && this.mode === 'play');
    if (this.mode === 'play') this.freeArea(dt);   // zone libre de l'écran, amortie (vues extérieures)
    if (glimpse) {
      // coup d'œil de côté (demande 159) : du côté de l'obstacle, en hauteur, un peu en retrait de la pointe,
      // regard vers le bas sur la pointe de la fourche et l'espace qui la sépare de l'objet (voir updateGlimpse)
      this.setCeiling(true);
      const gy = fl.y || 0, s = glimpse.side;
      const tip = this.forkTipWorld(fl, s), tipY = gy + fl.forkY;
      // point visé : entre la pointe de la fourche et l'objet, à la hauteur des fourches
      const lat = localToWorld(0, 0, fl.h, s * 0.3, 0);
      const T = new THREE.Vector3(tip.x + lat.x, tipY, tip.z + lat.z);
      // caméra : hors du mât, du côté de l'objet, 1,1 m sur le côté, 2,3 m derrière la pointe, 2,3 m au-dessus des fourches
      const off = localToWorld(0, 0, fl.h, s * 1.1, -2.3);
      const [bx0, bx1, bz0, bz1] = this.camBounds();
      const ex = clamp(T.x + off.x, bx0, bx1), ez = clamp(T.z + off.z, bz0, bz1);
      const ey = Math.max(gy + 3.0, tipY + 2.3);
      cam.position.set(ex, ey, ez);
      cam.fov = 50;
      cam.lookAt(T);
      // décor entre la caméra et la pointe : semi-transparent (rangée de palettier, mur)
      this.director.fadeTo(T, 0.9, 0.35);
    } else if (mode === 'cab') {
      this.setCeiling(true);
      const p = new THREE.Vector3();
      fl.cabAnchor.getWorldPosition(p);
      const g = this.cabGaze(fl, p, dt, back);
      const yawTarget = back ? Math.PI * 0.92 : this.camYaw + g.yaw;
      this.curYaw = lerp(this.curYaw ?? 0, yawTarget, 1 - Math.exp(-dt * 8));
      // posture du cariste (src/camera.js) : s'avancer vers la palette, se caler pour regarder en hauteur
      const P = this.director.cabPosture(dt);
      const yaw = fl.h + this.curYaw + (back ? 0 : (fl.headYaw || 0) + P.yaw);
      const pitch = back ? -0.15 : clamp(lerp(this.camPitch + g.pitch + P.pitch, Math.max(this.camPitch + g.pitch, P.pitchTo), P.wH), -1.1, 1.1);
      // la tête tourne autour du cou : les yeux (≈ 9 cm devant l'axe) se déplacent un peu avec le regard,
      // et les épaules suivent légèrement vers le côté regardé (léger déplacement, comme un vrai cariste)
      const hy = back ? 0 : fl.headYaw || 0;
      if (hy) {
        const e = 0.09, sh = 0.05 * Math.sin(hy);
        p.x += e * (Math.sin(fl.h + hy) - Math.sin(fl.h)) + sh * Math.cos(fl.h);
        p.z += e * (Math.cos(fl.h + hy) - Math.cos(fl.h)) - sh * Math.sin(fl.h);
      }
      cam.position.copy(p);
      // penché vers la fourche (regard automatique seulement ; par défaut, la tête reste fixe, au centre)
      // tête penchée vers l'arrière (regard vers le haut) : les yeux reculent un peu, autour du cou
      const up = clamp((pitch - 0.25) / 0.8, 0, 1);
      if (up > 0) { const s = localToWorld(0, 0, fl.h, 0, -0.07 * up); cam.position.x += s.x; cam.position.z += s.z; cam.position.y -= 0.02 * up; }
      const lean = g.lean + (back ? 0 : P.x), fwd = (g.fwd || 0) + (back ? 0 : P.z);
      if (lean || fwd) { const s = localToWorld(0, 0, fl.h, lean, fwd); cam.position.x += s.x; cam.position.z += s.z; }
      if (!back) cam.position.y += P.y;
      // choc : courte secousse de la cabine, qui s'amortit en ≈ 0,4 s
      if (fl.impact > 0.01) {
        const k = fl.impact * 0.045;
        cam.position.x += (Math.random() - 0.5) * k; cam.position.y += (Math.random() - 0.5) * k; cam.position.z += (Math.random() - 0.5) * k;
        fl.impact *= Math.exp(-dt * 8);
      }
      const d = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
      if (fl.tipping) cam.position.y = Math.max(0.6, p.y);
      else this.director.cabClamp(cam.position);   // la tête reste dans le poste de conduite
      cam.lookAt(cam.position.clone().add(d));
      cam.fov = this.demoWide(65);   // proche du champ de l'oeil : plus large, tout paraît loin et le cariste se sent « au fond »
    } else if (mode === 'chase') {
      // Vue Accompagnée : voir src/camera.js
      this.director.chase(dt, back);
    } else if (mode === 'pursuit') {
      // Vue poursuite : derrière le chariot, à l'épaule du cariste (src/camera.js)
      this.setCeiling(true);
      this.director.pursuit(dt);
    } else if (mode === 'fork') {
      // Vue fourches : de côté, rasante, à la hauteur des fourches (src/camera.js)
      this.setCeiling(true);
      this.director.forkView(dt);
    } else if (mode === 'operator') {
      // Vue cinéma : caméra automatique qui tourne autour du chariot (src/camera.js)
      this.director.operator(dt);
    } else if (OBSERVER.has(mode)) {
      // Vues d'observateur : voir src/camera.js
      this.setCeiling(true);
      this.director.observe(dt, mode, this.freeArea(0));
    } else {
      const o = this.orbit;
      this.setCeiling(true);
      cam.position.set(fl.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, Math.sin(o.pitch) * o.dist, fl.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist);
      cam.lookAt(fl.x, 0.8, fl.z);
      cam.fov = 55;
    }
    // plan de situation par-dessus la caméra choisie : présentation, « Où suis-je ? », « Faire le tour »
    const shot = this.mode === 'play' && !glimpse && this.director.applyShot(dt);
    // décor entre la caméra et le chariot : semi-transparent (vues poursuite, fourches et cinéma, plans de situation)
    if (this.mode === 'play') this.director.fadeFrame(dt, !!glimpse || mode === 'operator' || mode === 'pursuit' || mode === 'fork' || !!shot);
    // poutres et luminaires masqués quand la caméra passe au-dessus (vue d'ensemble dégagée)
    if (shot || DIRECTED.has(mode)) this.setCeiling(cam.position.y < 5.6);
    // vues extérieures : centre optique au centre de la zone libre (entre les panneaux) ; cabine : écran entier
    this.applyViewOffset(mode !== 'cab' && this.mode === 'play');
    if (mode === 'chase' && !shot && !glimpse && this.mode === 'play') this.director.lowerChase(this.freeArea(0));
    cam.updateProjectionMatrix();
  }

  camList() { return CAMS.map((c) => c.id); }

  // Zone libre de la vue 3D, entre les panneaux : à gauche (Communication, État du chariot, aide à l'approche),
  // à droite (Évaluation, Commandes, Plan), en haut et en bas (tableau de bord, boutons de situation).
  // Mesurée 4 fois par seconde, amortie (pas de saut quand un panneau s'ouvre). Renvoie le centre (cx, cy,
  // en pixels), les demi-tailles en unités de l'écran normalisé (fw, fh) et l'ordonnée normalisée du centre (cy0).
  freeArea(dt) {
    const W = innerWidth, H = innerHeight;
    this.faT = (this.faT || 0) - dt;
    if (this.faT <= 0 || !this.faRaw || this.faW !== W || this.faH !== H) {
      this.faT = 0.25; this.faW = W; this.faH = H;
      const boxes = [];
      for (const sel of ['#hud-steps', '#hud-bl', '#hud-tl', '#approach', '#hud-tr', '#ctrl-card', '#map-panel', '#msg-box', '#hud-dash', '#ctx-acts', '#fork-big', '#touch .tw', '#touch .tc']) {
        document.querySelectorAll(sel).forEach((e) => {
          const cs = getComputedStyle(e);
          if (cs.display === 'none' || cs.visibility === 'hidden' || e.classList.contains('hidden') || e.offsetParent === null && cs.position !== 'fixed') return;
          const r = e.getBoundingClientRect();
          if (r.width > 2 && r.height > 2) boxes.push(r);
        });
      }
      let l = this.navWidth() || 0, r = W, t = 0, b = H;
      // colonnes : panneaux qui couvrent la bande du milieu de l'écran (hauteur)
      for (const q of boxes) {
        const midBand = q.top < H * 0.72 && q.bottom > H * 0.3;
        if (!midBand) continue;
        if (q.right < W * 0.42) l = Math.max(l, q.right);
        else if (q.left > W * 0.58) r = Math.min(r, q.left);
      }
      if (r - l < W * 0.4) { l = 0; r = W; }
      // haut et bas : panneaux au-dessus ou au-dessous de la zone, dans sa largeur
      for (const q of boxes) {
        if (q.right <= l + 20 || q.left >= r - 20) continue;
        if (q.bottom < H * 0.4) t = Math.max(t, q.bottom);
        else if (q.top > H * 0.6) b = Math.min(b, q.top);
      }
      this.faRaw = { l: l + 6, r: r - 6, t: t + 6, b: b - 6 };
    }
    const R = this.faRaw, S = this.faS || (this.faS = { ...R });
    const k = dt > 0 ? Math.min(1, dt * 3) : 0;
    for (const key of ['l', 'r', 't', 'b']) S[key] += (R[key] - S[key]) * (this.camSnap ? 1 : k);
    const cx = (S.l + S.r) / 2, cy = (S.t + S.b) / 2;
    return { cx, cy, fw: (S.r - S.l) / W, fh: (S.b - S.t) / H, cy0: 1 - 2 * cy / H };
  }

  // Zone où le plan « Objectif » cadre la charge et la destination (demande 277) : autour du centre optique (centre de la
  // zone libre, freeArea), la plus grande zone qu'AUCUN élément affiché ne cache : panneaux du HUD, tableau de bord,
  // messages, alerte, carte de la visite guidée, aide à l'approche. Mesurée sur les rectangles réels des éléments
  // visibles (getBoundingClientRect). Demi-tailles autour du centre optique, en unités de l'écran normalisé.
  objZone() {
    const W = innerWidth, H = innerHeight, A = this.freeArea(0);
    let l = this.navWidth() || 0, r = W, t = 0, b = H;
    const boxes = [];
    for (const sel of ['#hud-steps', '#hud-bl', '#hud-tl', '#approach', '#hud-tr', '#ctrl-card', '#map-panel', '#msg-box', '#hud-dash', '#ctx-acts', '#fork-big',
      '#touch .tw', '#touch .tc', '#touch .tk-left', '#toasts > *', '#warn', '#flash.on', '#tour .tour-card']) {
      document.querySelectorAll(sel).forEach((e) => {
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || e.hidden || e.classList.contains('hidden') || e.offsetParent === null && cs.position !== 'fixed') return;
        const q = e.getBoundingClientRect();
        if (q.width > 2 && q.height > 2) boxes.push(q);
      });
    }
    // chaque élément qui empiète sur la zone : on retire le côté qui coûte le moins de place (le centre reste dedans)
    for (const q of boxes) {
      if (q.right <= l || q.left >= r || q.bottom <= t || q.top >= b) continue;
      const cut = [[q.left > A.cx ? Infinity : q.right - l, 'l'], [q.right < A.cx ? Infinity : r - q.left, 'r'],
        [q.top > A.cy ? Infinity : q.bottom - t, 't'], [q.bottom < A.cy ? Infinity : b - q.top, 'b']]
        .map(([c, k]) => [k === 'l' || k === 'r' ? c * (b - t) : c * (r - l), k]).sort((x, y) => x[0] - y[0])[0][1];
      if (cut === 'l') l = q.right + 6; else if (cut === 'r') r = q.left - 6; else if (cut === 't') t = q.bottom + 6; else b = q.top - 6;
    }
    // centre de la zone (ox, oy) et demi-tailles (hw, hh), en unités de l'écran normalisé, par rapport au centre optique
    const hw = Math.max(40, (r - l) / 2), hh = Math.max(40, (b - t) / 2);
    return { ox: ((l + r) / 2 - A.cx) / (W / 2), oy: -((t + b) / 2 - A.cy) / (H / 2), hw: 2 * hw / W, hh: 2 * hh / H, px: { l, r, t, b } };
  }

  // Ce que le plan « Objectif » montre : la charge à déplacer et sa destination (les deux prochaines destinations
  // distinctes des étapes, et les charges marquées d'une flèche). Points au sol, avec leur hauteur.
  objGoals() {
    const out = [], ctx = this.ctx(), add = (x, z, y, h) => { if (!out.some((g) => Math.hypot(g.x - x, g.z - z) < 1.5)) out.push({ x, z, y, h }); };
    for (const a of this.targetArrows().slice(0, 3)) add(a.x, a.z, Math.max(0, a.y - 1.6), 1.8);
    let n = 0;
    for (let k = this.stepIdx; k < this.steps.length && n < 2; k++) {
      const st = this.steps[k], d = st && st.dest ? st.dest(ctx) : null;
      if (!d) continue;
      const before = out.length;
      add(d.x, d.z, d.y ?? 0, 1.8);
      if (out.length > before) n++;
    }
    return out;
  }

  applyViewOffset(on) {
    const cam = this.camera;
    this.camOffsetOn = on;
    if (!on) return;
    const A = this.freeArea(0), W = innerWidth, H = innerHeight;
    cam.setViewOffset(W, H, W / 2 - A.cx, H / 2 - A.cy, W, H);
  }

  camId() { return CAMS[this.camIdx].id; }

  // Molette, pincer, croix ↑ ↓ : caméra plus proche (f < 1) ou plus loin (f > 1)
  zoomCam(f) {
    if (this.mode === 'explore') { this.orbit.dist *= f; clampExplore(this.orbit, this.explorer.lim); return; }
    const id = CAMS[this.camIdx].id;
    if (DIRECTED.has(id)) this.director.zoomBy(f);
    else this.orbit.dist = clamp(this.orbit.dist * f, 5, 45);
  }

  // Poutres et luminaires du plafond : masqués quand la caméra est au-dessus (vue d'ensemble dégagée)
  setCeiling(on) {
    if (this.ceilingOn === on) return;
    this.ceilingOn = on;
    for (const m of this.world.ceilingMats || []) m.visible = on;
  }

  // Pointe des fourches (milieu, ou fourche de gauche / droite : sx = ±1), en coordonnées du monde
  forkTipWorld(fl, sx) {
    const car = fl.forkCamAnchor.parent;
    car.updateMatrixWorld(true);
    return car.localToWorld(new THREE.Vector3(sx * (fl.forkX || 0.3), 0.05, 1.0));
  }

  // Regard du cariste en cabine (s'ajoute à l'orientation choisie à la souris). Au neutre, à l'arrêt : tête
  // immobile, regard devant. Il ne bouge que pour une raison visible :
  // - le chariot passe près d'un objet en roulant : coup d'œil d'environ 1 s de ce côté (updateGlance) ;
  // - fourches ou charge au-dessus des yeux : il lève la tête pour les suivre ;
  // - en virage, en roulant : la tête tourne vers l'intérieur du virage ;
  // - approche lente d'une palette : il s'avance un peu pour voir les fourches entrer ;
  // - regard automatique (Réglages, coupé par défaut) : en manœuvre lente, les yeux suivent la pointe des fourches.
  // Si l'apprenant oriente la vue lui-même, le regard automatique s'efface pendant 3 s.
  cabGaze(fl, eye, dt, back) {
    const manual = this.camYaw !== this.gzYaw || this.camPitch !== this.gzPitch;
    this.gzYaw = this.camYaw; this.gzPitch = this.camPitch;
    this.gzHold = manual ? 3 : Math.max(0, (this.gzHold || 0) - dt);
    const on = this.settings.autoLook !== false && !back && !fl.tipping && !this.intro && this.mode === 'play' && !this.gzHold && !(this.vr && this.vr.active);
    this.gzK = lerp(this.gzK ?? 0, on ? 1 : 0, Math.min(1, dt * (on ? 1.2 : 6)));
    // gestes naturels du cariste, même sans le regard automatique : s'avancer vers la palette, suivre la levée
    const on2 = !back && !fl.tipping && !this.intro && this.mode === 'play' && !this.gzHold && !(this.vr && this.vr.active);
    this.gzL = lerp(this.gzL ?? 0, on2 ? 1 : 0, Math.min(1, dt * (on2 ? 1.2 : 6)));
    const spd = Math.abs(fl.v), act = this.headAct || 0;
    // suivi des fourches à basse vitesse (seulement en manœuvre : rien au neutre, à l'arrêt)
    const wf = 1 - clamp((spd - 0.5) / 1.0, 0, 1);
    let fy = 0, fp = 0, upK = 0;
    if (wf > 0.01) {
      const side = this.gzFork || (this.gzFork = 1);
      const tip = this.forkTipWorld(fl, side * 1.4);
      // levée d'une charge : le cariste suit des yeux la palette qui monte (centre de la charge)
      const ld = fl.carried;
      if (ld && ld.mesh) {
        tip.y = Math.max(tip.y, ld.mesh.position.y + Math.min(1, (ld.height || 0.15) / 2));
      }
      // fourches ou charge au-dessus des yeux : le cariste penche la tête vers l'arrière pour les suivre
      upK = clamp((tip.y - eye.y) / 0.4, 0, 1);
      const dx = tip.x - eye.x, dz = tip.z - eye.z, dy = tip.y - eye.y;
      fy = Math.atan2(Math.sin(Math.atan2(dx, dz) - fl.h), Math.cos(Math.atan2(dx, dz) - fl.h));
      fy = clamp(fy, -0.4, 0.4);
      // pas plus bas que le bord du tableau de bord (sinon on ne voit que le volant)
      // charge en hauteur : on lève la tête plus haut (jusqu'à la limite du regard manuel)
      fp = clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.4, upK > 0 ? 1.05 : 0.45) - CAB_PITCH;
    }
    // approche d'une palette, fourches vides et à basse vitesse : le cariste s'avance un peu pour voir les
    // fourches entrer (la ceinture laisse ≈ 3,5 cm de jeu, un pouce et demi) ; pendant une levée, il reste
    // un peu avancé pour suivre la charge. Mouvement lent et calme, sans à-coup.
    let near = 0;
    if (wf > 0.01 && !fl.carried && this.world && this.world.pallets) {
      for (const q of this.world.pallets) {
        if (q.carried) continue;
        const l = worldToLocal(fl.x, fl.z, fl.h, q.x, q.z);
        if (l.z > 0 && Math.abs(l.x) < 1.5) near = Math.max(near, 1 - clamp((l.z - 1.8) / 2.2, 0, 1));
      }
    }
    const fwd = 0.035 * this.gzL * Math.max(near * wf * act, fl.lifting ? 0.6 : 0, fl.carried && fl.forkY > 0.5 ? 0.4 : 0);
    // coup d'œil vers un objet qui passe près du chariot (updateGlance) : déjà adouci, presque sans retard ;
    // il se penche un peu de ce côté et s'avance pour voir le coin
    const gl = back || fl.tipping ? 0 : (fl.glance || 0) * this.gzL, ag = Math.abs(gl);
    this.gzF = lerp(this.gzF ?? 0, Math.max(fwd, 0.035 * ag), Math.min(1, dt * 1.2));
    const tYaw = fy * wf * this.gzK * act;
    const tPitch = fp * wf * Math.max(this.gzK * act, upK * this.gzL);
    // les yeux suivent avec un léger retard (pas de saccade)
    this.gzY = lerp(this.gzY ?? 0, tYaw, Math.min(1, dt * 3));
    // virage, en roulant : le cariste tourne la tête vers l'intérieur du virage, en même temps que le chariot
    // (volant + vitesse de rotation, un peu en avance sur la trajectoire). Presque sans retard :
    // un regard qui traîne derrière la rotation donne le mal des transports. À l'arrêt, volant tourné : rien.
    const fwdK = clamp((fl.v - 0.05) / 0.3, 0, 1);
    const turnWant = back || fl.tipping ? 0 : this.gzL * fwdK * clamp(0.35 * (fl.steer || 0) + 0.9 * (fl.yawRate || 0), -0.8, 0.8) * (1 - ag);
    this.gzT = lerp(this.gzT ?? 0, turnWant, Math.min(1, dt * 10));
    this.gzP = lerp(this.gzP ?? 0, tPitch * (1 - ag) - 0.08 * ag, Math.min(1, dt * 2.5));
    const lean = 0.16 * wf * this.gzK * act * (this.gzFork || 1) * (1 - ag) + 0.15 * gl;   // le torse se penche (la ceinture le permet)
    return { yaw: this.gzY * (1 - ag) + 0.55 * gl + this.gzT, pitch: this.gzP, lean, fwd: this.gzF };
  }

  // Coup d'œil motivé : le chariot roule (plus de 1 km/h) et passe à moins de 70 cm d'un objet (palettier, mur,
  // palette, piéton, cône…) sur un côté. Le cariste se penche de ce côté environ 1 s (0,3 s pour y aller,
  // 0,45 s de regard, 0,3 s pour revenir), puis regarde devant. Seulement quand un objet APPARAÎT près d'un côté
  // (pas de répétition le long d'un palettier), 2,5 s au moins entre deux coups d'œil. Au neutre, à l'arrêt : rien.
  // Donne aussi headAct (0 à 1) : 1 en manœuvre (roule, lève, incline), retombe à 0 en ≈ 1 s une fois immobile.
  updateGlance(dt, inp) {
    const fl = this.fl, G = this.glc || (this.glc = { t: 0, side: 0, cd: 0, chk: 0, near: {} });
    const busy = Math.abs(fl.v) > 0.08 || !!fl.lifting || Math.abs(inp.tilt || 0) > 0.05 || Math.abs(inp.spread || 0) > 0.05;
    this.headAct = busy ? Math.min(1, (this.headAct || 0) + dt * 2) : Math.max(0, (this.headAct || 0) - dt);
    G.cd -= dt; G.chk -= dt;
    const rolling = Math.abs(fl.v) > 0.3 && !inp.lookBack && !fl.tipping && !this.intro;
    if (G.chk <= 0) {
      G.chk = 0.1;
      const s = rolling ? this.sideNear(fl) : {};
      for (const k of [1, -1]) {
        if (s[k] && !G.near[k] && !G.t && G.cd <= 0) { G.side = k; G.t = 1e-6; }
        G.near[k] = !!s[k];
      }
    }
    let g = 0;
    if (G.t) {
      G.t += dt;
      const e = (u) => u * u * (3 - 2 * u), T = G.t;
      g = G.side * (T < 0.3 ? e(T / 0.3) : T < 0.75 ? 1 : T < 1.05 ? 1 - e((T - 0.75) / 0.3) : 0);
      if (T >= 1.05) { G.t = 0; G.cd = 2.5; }
    }
    fl.glance = g;
  }

  // Objets à moins de 70 cm d'un côté du chariot (fourches et charge comprises), à côté et non devant :
  // { 1: vrai si à gauche, -1: vrai si à droite }. La palette qu'on prend ou qu'on porte ne compte pas.
  sideNear(fl) {
    const w = this.world, out = {};
    if (!w || !w.getObstacles) return out;
    const gy = fl.y || 0, ld = fl.carried;
    const hw = Math.max(0.55, ld ? (ld.w || 1.0) / 2 : 0);
    const pts = [];
    for (const sx of [1, -1]) for (const z of [1.6, 0.6, -0.4, -1.3]) pts.push({ sx, x: sx * hw, z, p: localToWorld(fl.x, fl.z, fl.h, sx * hw, z) });
    for (const o of w.getObstacles(ld)) {
      if (o.ref && (o.ref === ld || (fl.engaged && fl.engaged.has(o.ref)))) continue;
      if (o.y1 < gy + 0.05 || o.y0 > gy + 2.2) continue;
      const B = o.obb;
      if (Math.hypot(B.cx - fl.x, B.cz - fl.z) > Math.hypot(B.hx, B.hz) + 3.5) continue;
      for (const t of pts) {
        if (out[t.sx]) continue;
        const l = worldToLocal(B.cx, B.cz, B.h || 0, t.p.x, t.p.z);
        const cx = clamp(l.x, -B.hx, B.hx), cz = clamp(l.z, -B.hz, B.hz);
        if (Math.hypot(l.x - cx, l.z - cz) > 0.7) continue;
        // point le plus proche de l'objet, dans le repère du chariot : sur le côté (pas droit devant ni derrière)
        const q = localToWorld(B.cx, B.cz, B.h || 0, cx, cz), c = worldToLocal(fl.x, fl.z, fl.h, q.x, q.z);
        if (c.x * t.sx > hw - 0.1) out[t.sx] = true;
      }
    }
    return out;
  }

  // Coup d'œil automatique : un obstacle passe à moins de 60 cm (2 pi) des fourches pendant que le chariot
  // roule. Pendant ≈ 1,3 s, vue du côté de l'obstacle (demande 159) : en hauteur, derrière la pointe de la
  // fourche, regard vers le bas sur la pointe et l'espace qui la sépare de l'objet. Ensuite,
  // retour à la vue choisie ; pas de nouveau coup d'œil avant 7 s. Désactivable dans Réglages.
  updateGlimpse(dt) {
    const fl = this.fl, G = this.glim || (this.glim = { t: 0, cd: 0, chk: 0, side: 0 });
    G.cd -= dt;
    if (G.t > 0) { G.t -= dt; return G.t > 0 ? G : null; }
    if (this.settings.glimpse === false || this.intro || this.director.shot || (this.vr && this.vr.active)) return null;
    G.chk -= dt;
    if (G.cd > 0 || G.chk > 0 || fl.v < 0.08 || fl.v > 2.5) return null;   // en avançant, au pas (pas en reculant)
    G.chk = 0.2;
    const s = this.forkNear(fl, true);
    if (!s) return null;
    G.side = s; G.t = 1.3; G.cd = 7;
    return G;
  }

  // Côté de l'obstacle le plus proche des pointes des fourches (à moins de 60 cm, à leur hauteur) :
  // 1 ou -1 (même signe que forkTipWorld), 0 s'il n'y en a pas. La palette qu'on prend ou qu'on porte ne compte pas.
  forkNear(fl, cones = false) {
    const w = this.world;
    if (!w || !w.getObstacles) return 0;
    const y = (fl.y || 0) + fl.forkY;
    const tips = [-1, 1].map((sx) => ({ sx, p: this.forkTipWorld(fl, sx) }));
    let best = 0, bd = 0.6;
    for (const o of w.getObstacles(fl.carried)) {
      if ((o.kind === 'cone' && !cones) || (o.ref && (o.ref === fl.carried || (fl.engaged && fl.engaged.has(o.ref))))) continue;
      if (o.y1 < y - 0.3 || o.y0 > y + 0.6) continue;
      const B = o.obb;
      if (Math.hypot(B.cx - fl.x, B.cz - fl.z) > Math.hypot(B.hx, B.hz) + 4) continue;
      for (const t of tips) {
        const l = worldToLocal(B.cx, B.cz, B.h || 0, t.p.x, t.p.z);
        const d = Math.hypot(Math.max(Math.abs(l.x) - B.hx, 0), Math.max(Math.abs(l.z) - B.hz, 0));
        if (d < bd) { bd = d; best = t.sx; }
      }
    }
    return best;
  }

  // limites de la caméra Accompagnée [x min, x max, z min, z max] : murs de l'entrepôt ou terrain d'essai
  camBounds() { return this.world.open ? [-45, 45, -38, 38] : [-29, 29, -19.3, 13.3]; }

  // Aides du niveau Initiation, caméra des fourches automatique, boutons de situation, hauteur des fourches
  updateAssists(dt) {
    const fl = this.fl, easy = !!this.easy;
    // arrêt automatique quand les fourches sont engagées à fond (Initiation) : plus d'avance, recul permis
    let full = null;
    if (easy && !fl.carried) for (const p of fl.engaged) if (fl.insertion(fl, p) > 0.9) full = p;
    if (full && !fl.noFwd) {
      if (fl.v > 0) { fl.v = 0; fl.thrEff = 0; }
      this.toast('Les fourches sont engagées à fond. Levez la palette.', 'good');
    }
    fl.noFwd = !!full;
    // index de hauteur (Initiation) : la levée ralentit aux ouvertures de la palette visée et au-dessus des lisses
    const T = this.approachTarget();
    const dest = this.nextDest();
    const hs = [];
    if (T) hs.push(T.p.baseY - (fl.y || 0) + 0.035);
    let beam = null;
    if (fl.carried && dest && (dest.y || 0) > 0.3 && Math.hypot(dest.x - fl.x, dest.z - fl.z) < 4.5) {
      beam = dest.y;
      hs.push(dest.y + 0.08 - (fl.carried.baseY - fl.forkY));
    }
    fl.liftTargets = easy ? hs : null;
    this.updateAutoCam(dt, T, beam);
    this.updateCtxActs();
    this.updateForkBig(T, beam);
  }

  // Caméra des fourches automatique près de la palette à prendre ou de l'emplacement en hauteur
  // (niveau Initiation, et toujours sur écran tactile) ; retour à la vue précédente quand c'est fini.
  // Un changement de caméra par l'apprenant l'arrête jusqu'à la cible suivante.
  updateAutoCam(dt, T, beam) {
    const fl = this.fl;
    const on = (this.easy || document.body.classList.contains('touch')) && this.settings.autoForkCam !== false
      && !(this.vr && this.vr.active) && !this.director.shot && !this.intro && !['operator', 'pursuit'].includes(CAMS[this.camIdx].id);
    let want = false;
    if (on) {
      if (T && T.gap < 2.2 && Math.abs(fl.v) < 1.5 && Math.abs(T.l.x) < 0.6) want = true;
      if (!fl.carried && fl.engaged.size) want = true;
      // manettes de la fourche (levée, inclinaison, écartement) : on regarde les fourches
      const I = this.lastInp;
      if (I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05 || Math.abs(I.spread || 0) > 0.05)) want = true;
      if (beam != null) {
        const d = this.nextDest();
        if (d && Math.hypot(d.x - fl.x, d.z - fl.z) < 3.4) want = true;
      }
    }
    const A = this.autoCam || (this.autoCam = { on: false, t: 0, prev: null, userOff: false });
    A.t = want ? 0 : A.t + dt;
    const fi = CAMS.findIndex((c) => c.id === 'fork');
    if (want && !A.on && !A.userOff && this.camIdx !== fi) { A.prev = this.camIdx; A.on = true; this.setCam(fi); }
    else if (A.on && !want && A.t > 1.2) { A.on = false; if (this.camIdx === fi) this.setCam(A.prev ?? 0); }
    if (!want && A.t > 1.2) A.userOff = false;
  }

  // Boutons de situation (au centre, en bas) : ils s'affichent seulement quand ils servent
  updateCtxActs() {
    const box = $('#ctx-acts');
    if (!box) return;
    const fl = this.fl, touch = document.body.classList.contains('touch');
    const stopped = Math.abs(fl.v) < 0.1 && !this.intro;
    const kb = this.inputDevice() === 'kb';
    const k = (key) => (kb ? ` <kbd>${key}</kbd>` : '');
    const acts = [];
    const P = DOCK.panel;
    const atDock = !this.world.open && Math.hypot(fl.x - P.x, fl.z - (P.z + 2)) <= 6;
    if (touch && stopped && !fl.tipping && !(atDock && fl.belt && fl.engineOn && !fl.parkBrake)) {
      const ready = fl.belt && fl.engineOn && !fl.parkBrake;
      // pas prêt : une seule touche (ceinture, moteur, frein desserré) ; prêt et arrêté : frein P et moteur
      // (stationnement) ; ceinture seulement pour la détacher, frein P serré
      if (!ready) acts.push(['ready', 'key', 'Prêt à rouler', 'big']);
      if (fl.engineOn || !fl.parkBrake) acts.push(['park', 'park', 'Frein P', fl.parkBrake ? 'ok' : '']);
      if (fl.engineOn) acts.push(['engine', 'key', 'Moteur', 'ok']);
      if (fl.belt && fl.parkBrake && !fl.engineOn) acts.push(['belt', 'belt', 'Ceinture', 'ok']);
    }
    // ordinateur : la retenue et le niveleur sont des boutons du tableau de bord
    if (atDock && stopped && touch) {
      const w = this.world;
      acts.push(['dock-lock', 'lock', 'Retenue' + k('Q'), w.dock.locked ? 'ok' : 'dock']);
      acts.push(['dock-level', 'leveler', 'Niveleur' + k('N'), w.dock.levTarget ? 'ok' : 'dock']);
    }
    const key = acts.map((a) => a.join('|')).join('/');
    if (key === this.ctxKey) return;
    this.ctxKey = key;
    box.classList.toggle('hidden', !acts.length);
    box.innerHTML = acts.map(([a, ic, t, c]) => `<button type="button" class="ctx-btn ${c}" data-a="${a}">${icon(ic)}<span>${t}</span></button>`).join('');
    if (!box.dataset.bound) {
      box.dataset.bound = '1';
      box.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; e.preventDefault(); this.action(b.dataset.a); this.ctxKey = null; });
    }
  }

  // Hauteur des fourches en grand (tablette et téléphone) avec le repère « hauteur OK » devant la palette
  // visée ou au-dessus des lisses de l'emplacement
  updateForkBig(T, beam) {
    const box = $('#fork-big');
    if (!box) return;
    const fl = this.fl, bc = document.body.classList;
    const show = (bc.contains('touch') || bc.contains('mobile')) && (fl.forkY > 0.03 || !!T || beam != null);
    let ok = '', cls = '';
    const cm = (m) => Math.max(1, Math.round(Math.abs(m) * 100));
    if (T) {
      const base = (fl.y || 0) + fl.forkY, rel0 = base - T.p.baseY, rel1 = base + SPEC.forkThick - T.p.baseY;
      if (rel1 > PALLET.POCKET_TOP + 0.005) { ok = `↓ Descendez de ${cm(rel1 - PALLET.POCKET_TOP)} cm`; cls = 'bad'; }
      else if (rel0 < -0.02) { ok = `↑ Levez de ${cm(rel0)} cm`; cls = 'bad'; }
      else { ok = '✓ Hauteur OK'; cls = 'ok'; }
    } else if (beam != null && fl.carried) {
      const lb = fl.carried.baseY - beam;
      if (lb < 0.03) { ok = `↑ Levez de ${cm(0.06 - lb)} cm`; cls = 'bad'; }
      else if (lb > 0.3) { ok = '✓ Au-dessus des lisses'; cls = 'warn'; }
      else { ok = '✓ Au-dessus des lisses'; cls = 'ok'; }
    }
    // téléphone : petit encadré rangé sous le panneau du score, à droite (jamais au milieu de la vue,
    // par-dessus le chariot) ; tablette et ordinateur : place inchangée (feuille de style)
    let dock = '';
    if (show && bc.contains('phone-ui')) {
      const tr = $('#hud-tr'), hud = $('#hud');
      if (tr && tr.offsetParent !== null) {
        const a = tr.getBoundingClientRect(), h0 = hud.getBoundingClientRect();
        dock = `${Math.round(a.left - h0.left)}|${Math.round(a.bottom + 6 - h0.top)}|${Math.round(a.width)}`;
      }
    }
    if (dock !== (this.forkDock || '')) {
      this.forkDock = dock;
      box.classList.toggle('docked', !!dock);
      const [l, t, w] = dock ? dock.split('|') : [];
      Object.assign(box.style, dock ? { left: `${l}px`, top: `${t}px`, width: `${w}px`, right: 'auto', bottom: 'auto' } : { left: '', top: '', width: '', right: '', bottom: '' });
    }
    const key = `${show}|${dec(fl.forkY, 2)}|${ok}`;
    if (key === this.forkBigKey) return;
    this.forkBigKey = key;
    box.classList.toggle('hidden', !show);
    $('#fb-h').textContent = `${dec(fl.forkY, 2)} m`;
    const o = $('#fb-ok');
    o.textContent = ok; o.className = cls; o.hidden = !ok;
  }

  // Terrain d'essai : afficheur de vitesse, distance d'arrêt projetée au sol, mesure du freinage
  updateTerrain(dt) {
    const fl = this.fl;
    if (!this.stopBand) this.stopBand = this.world.stopBand = new StopBand(this.scene);
    if (!this.world.open) { this.stopBand.update(false); return; }
    const v = fl.v || 0, av = Math.abs(v);
    updateRadar(this.world.terrain && this.world.terrain.radar, av * 3.6);
    // réaction (1 s) puis freinage à fond : décélération limitée par le frein et par l'adhérence
    const m = (fl.mp && fl.mp.m) || 4000;
    const a = Math.min(DRIVE.brake / m, 0.6 * 9.81);
    const dr = av * 1.0, db = av * av / (2 * a);
    const fwd = v >= 0;
    const tipZ = SPEC.forkHeelZ + SPEC.forkLen;
    const p0 = localToWorld(fl.x, fl.z, fl.h, 0, fwd ? tipZ : -SPEC.wheelbase - 0.9);
    this.stopBand.update(false);   // bande verte au sol retirée (pas comprise) ; la mesure du freinage reste
    // distance d'arrêt près de la vitesse (tableau de bord), arrondie au demi-mètre, au plus 2 fois par seconde
    const gs = $('#g-stop');
    if (gs) {
      const txt = av > 0.25 ? `Arrêt en ${dec(Math.round((dr + db) * 2) / 2, 1)} m (réaction ${dec(Math.round(dr * 2) / 2, 1)} m)` : '';
      this.stopAcc = (this.stopAcc || 0) + dt;
      if (txt !== this.stopTxt && (this.stopAcc > 0.5 || !txt)) { this.stopTxt = txt; this.stopAcc = 0; gs.textContent = txt; gs.hidden = !txt; }
    }
    // atelier freinage : vitesse au passage de la ligne rouge, puis distance jusqu'à l'arrêt complet
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, tipZ);
    const inLane = tip.x > LANE.x0 - 0.5 && tip.x < LANE.x1 + 0.5;
    const bt = this.brakeTest;
    if (!bt && inLane && v > 0.4 && Math.abs(Math.sin(fl.h)) < 0.5 && Math.cos(fl.h) > 0 && tip.z >= LANE.brakeZ && (this.prevTipZ ?? 99) < LANE.brakeZ) {
      this.brakeTest = { v0: v, t: 0 };
    } else if (bt) {
      bt.t += dt;
      if (v < 0.03 || bt.t > 15 || !inLane) {
        const d = tip.z - LANE.brakeZ;
        if (bt.t <= 15 && inLane) {
          const kmh = Math.round(bt.v0 * 3.6);
          const brakeOnly = bt.v0 * bt.v0 / (2 * a);
          const lvl = d < 2 ? 'good' : d < 4 ? 'warn' : 'bad';
          this.toast(`Freinage : ${kmh} km/h à la ligne rouge, arrêt après ${d.toFixed(1).replace('.', ',')} m`, lvl,
            `Freinage seul, sans temps de réaction : ${brakeOnly.toFixed(1).replace('.', ',')} m. La distance d'arrêt augmente avec le carré de la vitesse : 2 fois plus vite, 4 fois plus loin.`);
        }
        this.brakeTest = null;
      }
    }
    this.prevTipZ = tip.z;
  }

  // ------------------------------------------------------------- Boucle
  loop() {
    if (this.vr && this.vr.active) return;   // en RV, c'est le casque qui cadence les images
    requestAnimationFrame(() => this.loop());
    this.frame();
  }

  frame() {
    const dt = Math.min(0.05, this.clock.getDelta());
    this.clockDt = dt;
    const inVR = !!(this.vr && this.vr.active);
    if (this.navMode !== this.mode) { this.navMode = this.mode; this.syncNav(); }
    this.histSync();
    let lookBack = false;
    this.padnav.poll(dt);
    if (this.mode !== 'play' && this.world.guide) this.world.guide.visible = false;
    if (this.mode !== 'play') this.floorGuide.hide();
    if (this.mode === 'play' && this.intro) {
      // présentation : le chariot est immobile, la scène vit (piétons) ; toute commande abrège l'animation
      this.intro.t += dt;
      const inp = this.input.get();
      const pads = navigator.getGamepads ? [...navigator.getGamepads()] : [];
      const press = pads.some((p) => p && p.buttons.some((b) => b.pressed)) || Math.abs(inp.throttle) > 0.2 || Math.abs(inp.steer) > 0.3;
      if (press && this.intro.t > 0.4) this.intro.t = Math.max(this.intro.t, this.intro.dur - 0.6);
      this.world.update(dt, this.fl);
      if (this.intro.t >= this.intro.dur) { this.intro = null; document.body.classList.remove('intro'); }
    } else if (this.mode === 'play') {
      this.cabMouse.update();
      const inp = this.auto ? this.auto.input(dt) : this.input.get();
      this.lastInp = inp;
      this.updateHead(dt, inp.look || 0);
      this.updateGlance(dt, inp);
      lookBack = inp.lookBack;
      // une commande de conduite termine le plan de situation (la caméra revient à la vue choisie)
      if (this.director.shot && (Math.abs(inp.throttle) > 0.1 || Math.abs(inp.steer) > 0.25 || inp.lift || inp.tilt || inp.spread)) this.director.endShot();
      if (this.objCue && !this.auto) this.playObjectif();
      this.applyPupitreStates(inp);
      this.fl.horn = inp.horn;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      for (let i = 0; i < steps; i++) {
        if (inp.horn) this.fl.lastHorn = this.fl.time;
        this.fl.demoPhys = false;
        this.fl.update(dt / steps, inp, this.world);
      }
      // guidage au sol (bande vers la destination) ; s'il est coupé, ou en RV, seuls les chevrons devant le chariot restent
      // trajet vers la prochaine destination : toujours calculé (tracé sur le plan) ; bande au sol seulement
      // si l'option est cochée ; plus de chevrons au sol
      this.world.updateGuide(this.fl, null);
      if (!inVR) { this.floorGuide.onFloor = this.settings.floorGuide === true; this.floorGuide.update(dt, this.fl, this.nextDest(), this.world); }
      else this.floorGuide.hide();
      this.world.updateTargetArrows(this.targetArrows());
      this.updateAssists(dt);
      this.world.update(dt, this.fl);
      (this.rumble || (this.rumble = new Rumble())).update(dt, this.fl, this.world);
      this.safety.update(dt);
      this.elapsed += dt;
      this.updateSteps();
      if (this.auto) this.autoEndCheck(dt);
      this.updateTerrain(dt);
      if (this.safety.failed && !this.failT) this.failT = this.elapsed;
      if (this.failT && this.elapsed - this.failT > 3.5) this.finish();
      if (this.safety.warn && this.fl.stability > 0.6 && Math.floor(this.elapsed * 4) % 2 === 0) {
        if (!this.alarmT || this.elapsed - this.alarmT > 0.5) { this.alarmT = this.elapsed; this.sfx.alarm(); }
      }
    } else if (this.mode === 'demo') {
      this.updateDemo(dt);
    } else if (this.mode === 'explore') {
      this.explorer.update(dt);
    } else if (this.mode === 'menu') {
      this.world.update(dt, null);
      if ((this.tabHelpEl || (this.tabHelpEl = $('#tab-help'))).classList.contains('active')) this.pupUI.update();
    }
    // démonstration arrêtée (pause, arrêt sur image, fin, situation pas encore lancée) : aucun son du chariot
    // (en attente de la fin d'une phrase : le moteur tourne au ralenti, mais le mât ne monte plus)
    const demoStill = this.mode === 'demo-end' || (this.mode === 'demo' && (this.demoPaused || (this.demoHold && this.demoHold.type === 'stop')));
    const demoWaitV = this.mode === 'demo' && this.demoHold && this.demoHold.type === 'voice';
    this.sfx.update({ engineOn: this.fl.engineOn && !demoStill && (this.mode === 'play' || this.mode === 'demo'), v: demoStill || demoWaitV ? 0 : this.fl.v, lifting: this.fl.lifting && !demoStill && !demoWaitV && (this.mode === 'play' || this.mode === 'demo'), demo: this.mode === 'demo', speaking: !!this.narrator.speaking, horn: this.fl.horn && (this.mode === 'play' || this.mode === 'demo' || this.mode === 'explore') }, performance.now() / 1000);
    if (inVR) {
      this.vr.update();
      if (this.mode === 'play') this.updateHud();
      this.renderer.render(this.scene, this.vr.cam);
      return;
    }
    // accueil : le chariot seul, en 3D, qui tourne (dessiné dans le cadre de l'image de l'accueil)
    this.home3d.update(dt);
    // page de menu opaque qui couvre tout l'écran : la 3D est cachée, on ne la dessine pas
    // (le portable ne chauffe pas et garde ses ressources pour la conduite)
    if (this.mode === 'menu' && this.menuCovers()) return;
    // fenêtre qui couvre la scène (quiz, consignes, inspection, bilan, pause, fin de démonstration) :
    // le décor flou derrière ne bouge pas ; on dessine une image, puis plus rien tant que rien ne change
    // (économise la batterie de l'iPhone et de l'iPad)
    if (FROZEN_MODES.has(this.mode)) {
      const key = this.mode + innerWidth + 'x' + innerHeight + (this.uiScale || 1);
      if (this.frozenKey === key) return;
      this.frozenKey = key;
    } else this.frozenKey = null;
    // démonstration en pause : encore ~1 s d'images (cadrage amorti), puis plus rien tant que rien ne change
    if (this.mode === 'demo' && this.demoPaused && !this.tlDrag) {
      const key = `${this.runIdx}|${this.segIdx}|${(this.demoT || 0).toFixed(3)}|${innerWidth}x${innerHeight}|${this.uiScale || 1}|${this.demoLayoutKey}|${this.demo && this.demo.id}`;
      if (key !== this.demoFrzKey) { this.demoFrzKey = key; this.demoFrzT = 1.2; }
      else if ((this.demoFrzT -= dt) < 0) return;
    } else this.demoFrzKey = null;
    // démonstration : le film est dessiné dans son cadre, à droite de la description (proportions du cadre)
    const demoF = this.mode === 'demo' ? this.demoFrame() : null;
    this.updateCamera(dt, lookBack);
    this.updateApproach();
    if (this.mode === 'play' || this.mode === 'demo') this.updateHud();
    if (this.mode !== 'explore' && this.mode !== 'proc' && !demoF && !this.camOffsetOn) {
      const nav = this.navWidth();
      if (nav) this.camera.setViewOffset(innerWidth, innerHeight, -nav / 2, 0, innerWidth, innerHeight);
      else this.camera.clearViewOffset();
      this.camera.updateProjectionMatrix();
    }
    this.director.updateTags();
    if (this.mode === 'explore' && document.body.classList.contains('xp-catalog')) this.renderFramed($('#xp-view'));
    else if (demoF) { this.renderDemoFrame(demoF); this.placeDemoMark(demoF); }
    else {
      // écran en hauteur (téléphone à la verticale) : élargir le champ vertical pour garder le champ horizontal
      // d'un écran carré, sinon le chariot sort du cadre sur les côtés
      const cam = this.camera, base = cam.fov, narrow = this.mode !== 'explore' && cam.aspect < 0.8;
      if (narrow) { cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(base) / 2) * 0.8 / cam.aspect)); cam.updateProjectionMatrix(); }
      if (this.useAO()) this.composer.render(dt); else this.renderer.render(this.scene, this.camera);
      if (narrow) { cam.fov = base; cam.updateProjectionMatrix(); }
      if (this.aidOn) this.renderApproach();
    }
    if (this.mode === 'play' || this.mode === 'demo' || this.mode === 'explore') this.watchFps(dt);
    if (!this.shadowsPruned && this.fl) this.pruneShadows();
  }

  // Rendu limité à un cadre de la page (catalogue des pièces) : le reste de l'image est effacé
  renderFramed(el) {
    const r = this.renderer, b = el.getBoundingClientRect(), H = innerHeight;
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
    const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
    r.setClearColor(document.body.classList.contains('theme-nuit') ? 0x12161c : 0xf6f5f1, 1);   // marges du catalogue : papier beige, comme les autres pages (Nuit : fond foncé)
    r.clear();
    r.setClearColor(cc, ca);
    const x = Math.round(b.left), y = Math.round(H - b.bottom), w = Math.round(b.width), h = Math.round(b.height);
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    r.render(this.scene, this.camera);
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
    this.camera.aspect = innerWidth / H;
    this.camera.updateProjectionMatrix();
  }

  // Occlusion ambiante (GTAO) : assombrit les recoins, les jonctions et l'intérieur de la cabine, ce qui
  // donne du volume aux pièces métalliques. Qualité élevée, sur ordinateur seulement ; désactivée
  // automatiquement si l'image devient saccadée.
  useAO() {
    if (this.settings.quality !== 'high' || this.aoOff || document.body.classList.contains('mobile') || document.body.classList.contains('touch')) return false;
    if (this.softGL === undefined) {
      // rendu logiciel (SwiftShader, llvmpipe : machine sans carte graphique) : l'occlusion est trop lente
      try {
        const gl = this.renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
        this.softGL = /swiftshader|llvmpipe|software/i.test(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '');
      } catch { this.softGL = false; }
    }
    if (this.softGL || this.weakGPU()) return false;
    if (!this.composer) {
      try {
        const r = this.renderer, W = innerWidth, H = innerHeight;
        const c = this.composer = new EffectComposer(r);
        c.addPass(new RenderPass(this.scene, this.camera));
        const ao = this.aoPass = new GTAOPass(this.scene, this.camera, W, H);
        ao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1, thickness: 1, scale: 1.2, samples: 12 });
        ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, rings: 2, samples: 12 });
        ao.blendIntensity = 1;
        // surfaces translucides sans profondeur (bande de guidage au sol, flèches, repères) : exclues de la
        // passe de profondeur de l'occlusion ; sinon, la bande posée sur le sol devenait une trace noire
        const ov = ao.overrideVisibility.bind(ao);
        ao.overrideVisibility = () => { ov(); this.scene.traverse((o) => { if (o.isMesh && o.material && o.material.transparent && o.material.depthWrite === false) o.visible = false; }); };
        c.addPass(ao);
        c.addPass(new OutputPass());
        c.setSize(W, H);
      } catch (e) { this.aoOff = true; return false; }
    }
    return true;
  }

  // La page de menu cache-t-elle toute la scène 3D ? (vérifié 4 fois par seconde)
  menuCovers() {
    const now = performance.now();
    if (this.coverT && now - this.coverT < 250) return this.coverV;
    this.coverT = now;
    const m = $('#menu');
    let v = false;
    if (m && !m.classList.contains('hidden') && m.offsetParent !== null) {
      const r = m.getBoundingClientRect(), bg = getComputedStyle(m).backgroundColor;
      const opaque = /^rgb\(/.test(bg) || /,\s*1\)$/.test(bg);
      v = opaque && r.left <= 1 && r.top <= 1 && r.right >= innerWidth - 1 && r.bottom >= innerHeight - 1;
    }
    this.coverV = v;
    return v;
  }

  // Carte graphique intégrée (Intel, AMD APU…) ou rendu logiciel : portable de bureau aux ressources limitées
  weakGPU() {
    if (this.weak !== undefined) return this.weak;
    let s = '';
    try { const gl = this.renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info'); s = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''; } catch { /* */ }
    const dedicated = /nvidia|geforce|quadro|rtx|radeon\s*(rx|pro)|apple m\d\s*(pro|max|ultra)/i.test(s);
    const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 8;
    this.weak = !dedicated && (/intel|iris|uhd|hd graphics|radeon\(tm\) graphics|vega|mali|adreno|swiftshader|llvmpipe|software/i.test(s) || cores <= 4 || mem <= 4);
    return this.weak;
  }

  // Résolution du rendu 3D (règle R10) : jamais plus de pixels qu'un écran 1920 × 1080. Un téléviseur 4K
  // ou un iPad ne dessinent pas 8 millions de pixels par image ; les textes HTML, eux, restent nets.
  // Le régulateur de qualité la réduit encore si l'image saccade (prScale).
  pixelRatio() {
    const dpr = window.devicePixelRatio || 1, W = window.innerWidth, H = window.innerHeight;
    const budget = Math.sqrt(MAX_RENDER_PX / Math.max(1, W * H));
    const cap = this.settings.quality === 'low' ? 1 : this.renderer && this.weakGPU() ? 1.25 : 2;
    return Math.max(0.6, Math.min(dpr, cap, budget) * (this.prScale || 1));
  }

  // Régulateur de qualité : si l'image tombe sous 40 images/s pendant 4 s de conduite, on réduit d'un cran
  // (occlusion ambiante, résolution, ombres plus grossières, plus d'ombres). Jamais de retour en arrière
  // pendant la séance : pas d'effet de pompage.
  watchFps(dt) {
    const w = this.fpsWatch ||= { t: 0, n: 0, lvl: 0 };
    w.t += dt; w.n++;
    if (w.t < 2) return;
    const fps = w.n / w.t;
    w.t = 0; w.n = 0;
    if (fps >= 45 || w.lvl >= 4) return;
    const r = this.renderer;
    w.lvl++;
    if (w.lvl === 1 && !this.aoOff && this.useAO()) { this.aoOff = true; }
    else if (w.lvl <= 2) { w.lvl = 2; this.prScale = 0.75; r.setPixelRatio(this.pixelRatio()); r.setSize(innerWidth, innerHeight); }
    else if (w.lvl === 3 && this.sun) { this.sun.shadow.mapSize.set(1024, 1024); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } }
    else if (w.lvl === 4) { r.shadowMap.enabled = false; this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
    console.info(`Qualité réduite (niveau ${w.lvl}) : ${fps.toFixed(0)} images/s`);
  }

  // Les très petites pièces (boulons, sangles, feux, capuchons…) ne projettent pas d'ombre visible :
  // les retirer de la passe d'ombre économise une centaine d'appels de dessin par image
  pruneShadows() {
    this.shadowsPruned = true;
    const b = new THREE.Box3(), s = new THREE.Vector3();
    this.scene.updateMatrixWorld(true);
    this.scene.traverse((o) => {
      if (!o.isMesh || !o.castShadow) return;
      b.setFromObject(o); b.getSize(s);
      if (Math.max(s.x, s.y, s.z) < 0.15) o.castShadow = false;
    });
  }

  // ------------------------------------------------------------- Actions
  action(a) {
    this.sfx.init();
    const fl = this.fl;
    if (a === 'mute') { this.setSound(!this.settings.sound); return; }
    if (this.mode === 'pause' && a === 'pause') { this.resume(); return; }
    if (a === 'controls') { if (this.mode === 'play') this.toggleControls(); return; }
    if (this.mode !== 'play') return;
    // démonstration d'une mission : le pilote conduit seul (demande 119). Clavier, manette, pupitre, souris,
    // tactile, RV et tableau de bord : seules la vue, la pause et le son restent ; le reste est ignoré.
    if (this.auto && !this.autoActing && !['camera', 'overview', 'tour', 'pause'].includes(a)) return;
    switch (a) {
      case 'belt':
        // une fois bouclée, la ceinture reste bouclée : on ne la détache qu'à l'arrêt, frein de stationnement serré
        // (une touche ou un bouton pressé par erreur ne la détache pas pendant la conduite)
        if (fl.belt && (!fl.parkBrake || Math.abs(fl.v) > 0.05)) { this.toast('La ceinture est bouclée. Pour la détacher, arrêtez le chariot et serrez le frein de stationnement.', 'info'); break; }
        fl.belt = !fl.belt; this.toast(fl.belt ? 'Ceinture attachée' : 'Ceinture détachée', fl.belt ? 'good' : 'info'); break;
      case 'engine':
        if (!fl.engineOn && !fl.parkBrake) this.toast('Avant de démarrer, serrez le frein de stationnement.', 'info');
        fl.engineOn = !fl.engineOn;
        if (!fl.engineOn) fl.v = Math.sign(fl.v) * Math.min(Math.abs(fl.v), 0.5);
        break;
      case 'park':
        if (!fl.parkBrake && Math.abs(fl.v) > 0.5) { this.toast('Avant de serrer le frein de stationnement, arrêtez le chariot.', 'info'); break; }
        fl.parkBrake = !fl.parkBrake; break;
      case 'ready':
        // une seule touche : ceinture, moteur (frein de stationnement serré au démarrage), frein desserré
        if (Math.abs(fl.v) > 0.1) break;
        if (!fl.belt) fl.belt = true;
        if (!fl.engineOn) { fl.parkBrake = true; fl.engineOn = true; }
        fl.parkBrake = false;
        if (this.input.touch && this.easy && this.input.touch.setGear) this.input.touch.setGear(1);
        this.toast('Prêt à rouler : ceinture attachée, moteur en marche, frein de stationnement desserré.', 'good');
        break;
      case 'camera':
        this.pickCam(CAMS[(this.camIdx + 1) % CAMS.length].id);
        break;
      case 'overview': this.director.startShot('overview'); break;
      case 'tour': this.director.startShot('tour'); break;
      case 'pause': this.pause(); break;
      case 'dpad-up':
      case 'dpad-down': {
        // croix ↑ ↓ : près du poste de commande du quai, niveleur (↑) et retenue (↓) ; ailleurs, caméra plus
        // proche (↑) ou plus loin (↓) dans les vues extérieures
        const P = DOCK.panel;
        if (Math.hypot(fl.x - P.x, fl.z - (P.z + 2)) <= 6) { this.action(a === 'dpad-up' ? 'dock-level' : 'dock-lock'); break; }
        // fonction attribuée à la croix ↑ ou ↓ (par défaut : moteur ↑, frein de stationnement ↓)
        const fn = actionOf(a === 'dpad-up' ? 'up' : 'down');
        if (fn) { this.action(fn); break; }
        const cid = CAMS[this.camIdx].id;
        if (cid !== 'cab') this.zoomCam(a === 'dpad-up' ? 0.85 : 1.18);
        else this.toast('Pavé directionnel ↑ ↓ : rapprochez ou éloignez la caméra dans les vues poursuite, fourches et cinéma (bouton du haut, Y).', 'info');
        break;
      }
      case 'dock-lock':
      case 'dock-level': {
        const w = this.world, P = DOCK.panel;
        if (Math.hypot(fl.x - P.x, fl.z - (P.z + 2)) > 6) { this.toast('Approchez-vous du poste de commande du quai 1.', 'info'); break; }
        if (Math.abs(fl.v) > 0.1) { this.toast('Avant d\'utiliser le poste de commande, arrêtez le chariot.', 'info'); break; }
        if (a === 'dock-lock') this.toast(w.dockToggleLock() ? 'Retenue de remorque engagée : le voyant vert autorise l\'entrée.' : 'Retenue de remorque libérée : le voyant passe au rouge.', 'good');
        else if (!w.dock.trailer) this.toast('Aucune remorque n\'est à quai.', 'info');
        else this.toast(w.dockToggleLeveler() ? 'Niveleur de quai : la lèvre se déploie sur la remorque.' : 'Niveleur de quai : la lèvre se replie.', 'good');
        break;
      }
    }
  }

  // Choix d'une caméra (menu Caméra, touche C, bouton du haut Y) ; la vue choisie reste pour les prochains exercices
  pickCam(id) {
    const i = CAMS.findIndex((c) => c.id === id);
    if (i < 0) return;
    if (this.autoCam && this.autoCam.on) { this.autoCam.on = false; this.autoCam.userOff = true; }   // choix de l'apprenant : la caméra automatique s'efface
    this.setCam(i);
    store.set('camera4', id);   // camera4 : la Vue poursuite devient la vue par défaut pour tous (demande 84)
  }

  // Tête du cariste (cabine) : bouton supérieur gauche ou droit maintenu = tourner la tête, 75° au plus.
  // Modèle d'un geste humain calme (pas un jeu de tir) : l'intention suit le bouton avec un délai (départ doux),
  // puis la tête suit l'intention comme un ressort amorti (amortissement critique : aucun rebond). La vitesse
  // reste continue, même si on relâche ou change de côté au milieu du geste (pas d'à-coup). Profil obtenu :
  // vitesse la plus grande ≈ 75°/s vers 25°, 90 % du geste en ≈ 1,2 s, arrêt en douceur à 75° ; retour au
  // centre par le même mouvement.
  updateHead(dt, want) {
    const H = this.head || (this.head = { tgt: 0, a: 0, v: 0 });
    const MAX = 75 * Math.PI / 180, W = 4, VMAX = 1.5;
    H.tgt += (want * MAX - H.tgt) * (1 - Math.exp(-dt / 0.3));
    for (let i = 0; i < 4; i++) {
      const h = dt / 4;
      H.v = clamp(H.v + (W * W * (H.tgt - H.a) - 2 * W * H.v) * h, -VMAX, VMAX);
      H.a += H.v * h;
    }
    if (!want && Math.abs(H.a) < 1e-3 && Math.abs(H.v) < 1e-3) { H.a = 0; H.v = 0; H.tgt = 0; }
    this.fl.headYaw = H.a;
  }


  // Changer de caméra : Poursuite, Cabine, Fourches, Cinéma (CAMS)
  setCam(i) {
    this.camIdx = i;
    this.camYaw = 0; this.camPitch = CAB_PITCH; this.curYaw = 0;
    if (CAMS[i].id === 'chase') this.director.s = {};   // la vue Accompagnée part de sa place (coupe franche)
    if (CAMS[i].id === 'operator') this.director.op = null;
    if (CAMS[i].id === 'pursuit') this.director.pu = null;
    if (CAMS[i].id === 'fork') this.director.fv = null;
    this.director.o = {}; this.director.user.yaw = 0; this.director.user.pitch = 0; this.director.zoom = this.director.zoomT = 1;   // coupe franche
    // barre du score (demande 76) : le bouton montre la vue active (mot court sous l'icône) ; un clic, ou la touche C,
    // passe à la vue suivante
    $('#cam-label').textContent = CAMS[i].short;
    const cb = $('#hud-tr [data-act="camera"]');
    if (cb) { cb.setAttribute('aria-label', `${CAMS[i].label}. Vue suivante`); cb.title = `${CAMS[i].label}. Cliquez pour la vue suivante (C).`; }
    document.body.classList.toggle('cam-fork', CAMS[i].id === 'fork');
  }

  // Le pupitre a des commandes à position fixe (clé, boucle de ceinture, levier de frein) :
  // on recopie leur état quand il change (le clavier reste utilisable entre-temps).
  applyPupitreStates(inp) {
    const fl = this.fl;
    if (!inp.abs) { this.pupAbs = null; return; }
    const p = this.pupAbs || {};
    const a = inp.abs;
    if (a.belt !== p.belt) { fl.belt = a.belt; if (p.belt !== undefined) this.toast(a.belt ? 'Ceinture attachée' : 'Ceinture détachée', a.belt ? 'good' : 'info'); }
    if (a.engine !== p.engine) { if (a.engine && !fl.engineOn && !fl.parkBrake && p.engine !== undefined) this.toast('Avant de démarrer, serrez le frein de stationnement.', 'info'); fl.engineOn = a.engine; }
    if (a.park !== p.park) {
      if (a.park && Math.abs(fl.v) > 0.5) this.toast('Arrêtez d\'abord le chariot, puis serrez le frein de stationnement.', 'bad');
      fl.parkBrake = a.park;
    }
    if (inp.gear === 'N' && inp.accelPedal > 0.3 && fl.engineOn && !this.gearHintT) {
      this.toast('Inverseur au neutre : choisissez la marche avant ou la marche arrière.', 'info');
      this.gearHintT = setTimeout(() => { this.gearHintT = null; }, 4000);
    }
    this.gear = inp.gear;
    this.pupAbs = { ...a };
  }

  // Bruit d'impact : jamais pendant la préparation silencieuse d'une démonstration (repères du lecteur,
  // situation armée à l'ouverture de Prévention) ni hors conduite ou démonstration en cours (demande 94)
  thud(v) {
    if (this.demoSilent || this.demoArmed) return;
    if (this.mode !== 'play' && !(this.mode === 'demo' && !this.demoPaused)) return;
    this.sfx.thud(v);
  }

  onFlEvent(type, d) {
    if (type === 'impact') this.thud(Math.min(1, 0.3 + d.speed / 4));
    if (this.mode === 'demo') {
      const ph = this.demoPhase;
      if (ph && ph.onEvent) ph.onEvent(this.demoCtx, type, d);
      return;
    }
    if (this.mode !== 'play') return;
    if (type === 'collision' || type === 'cone' || type === 'pedestrian_hit') this.thud(Math.min(1, (d.speed || 0.4) / 2 + 0.3));
    if (type === 'tip' || type === 'ejected') this.thud(1);
    if (type === 'floor' && !(this.floorSeen || (this.floorSeen = new Set())).has(d.floor.label)) {
      this.floorSeen.add(d.floor.label);   // une fois par type de sol et par parcours
      this.toast(`Sol : ${d.floor.label}. ${d.floor.note}`, 'info');
    }
    if (type === 'skid') this.toast('Les roues glissent : relâchez un peu le frein. Sur ce sol, freinez plus tôt et plus progressivement.', 'warn');
  }

  // Un seul emplacement de message (deux au bureau). Priorité : faute éliminatoire > faute grave >
  // avertissement > réussite > conseil. Un message moins important ne remplace pas un message plus
  // important encore affiché : il est abandonné (pas de file d'attente). Écran tactile : pas de touche
  // du clavier dans le texte ; l'explication (« pourquoi ») seulement pour les fautes éliminatoires.
  toast(text, level = 'info', why, ico) {
    if (this.mode !== 'play') return;
    if (level === 'bad' || level === 'critical') this.sfx.buzz();
    const box = $('#toasts');
    const bc = document.body.classList;
    const desk = !bc.contains('mobile') && !bc.contains('touch');
    const touch = document.body.classList.contains('touch') || document.body.classList.contains('mobile');
    const tdev = this.inputDevice();
    if (touch && tdev === 'touch') text = this.keyless(text);
    else if (tdev === 'pad' || tdev === 'pupitre' || tdev === 'kb') text = deviceText(text, tdev);
    const rank = { critical: 4, bad: 3, warn: 2, good: 1, info: 0 }[level] ?? 0;
    const now = performance.now();
    const max = desk ? 2 : 1;
    const live = [...box.children].filter((c) => c.dataset.until > now);
    if (live.length >= max && live.every((c) => +c.dataset.rank > rank)) return;
    if (live.some((c) => c.dataset.text === text)) return;
    const el = document.createElement('div');
    el.className = 'toast ' + level;
    el.dataset.rank = rank; el.dataset.text = text;
    const dur = level === 'info' || level === 'good' ? 3500 : level === 'critical' ? 9000 : 6000;
    el.dataset.until = now + dur;
    const showWhy = why && (desk || level === 'critical');
    // ico : pictogramme (symbole i-… de index.html) devant le texte, jamais un nom de touche (demande 281)
    el.innerHTML = (ico ? icon(ico, 'toast-ico') + ' ' : '') + esc(text) + (showWhy ? `<small>${esc(why)}</small>` : '');
    box.appendChild(el);   // du plus ancien au plus récent, comme la liste de « À faire maintenant »
    while (box.children.length > max) box.firstChild.remove();
    this.placeToasts();
    // message échu : il passe dans l'historique du bloc Communication
    setTimeout(() => { if (el.parentNode) { el.parentNode.removeChild(el); this.logPast(text, level); } }, dur);
  }

  // Liste de « À faire maintenant » (demande 74) : l'objectif en première ligne, puis les actions faites et les
  // messages échus, du plus ancien au plus récent. Elle défile à la molette ; le plus récent reste visible
  // (sauf si la personne a remonté la liste pour relire).
  logPast(text, level) {
    const ol = $('#comm-log');
    if (!ol || this.mode !== 'play') return;
    if (ol.lastElementChild && ol.lastElementChild.dataset.text === text) return;
    const li = document.createElement('li');
    li.className = 'cl-' + level;
    li.dataset.text = text;
    li.innerHTML = (level === 'done' ? icon('check') + ' ' : '') + esc(text);
    ol.appendChild(li);
    while (ol.children.length > 41) ol.children[1].remove();   // l'objectif reste ; 40 lignes au plus
    this.logBottom();
  }

  // ramène la liste au plus récent (si la personne ne relit pas plus haut)
  logBottom(force) {
    const ol = $('#comm-log');
    if (!ol) return;
    if (!ol.dataset.watch) {
      ol.dataset.watch = '1';
      ol.addEventListener('scroll', () => { this.logPinned = ol.scrollTop + ol.clientHeight >= ol.scrollHeight - 6; ol.classList.toggle('cut', ol.scrollTop > 1); }, { passive: true });
      // la molette vers le haut : la personne relit, la liste ne redescend pas d'elle-même
      ol.addEventListener('wheel', (e) => { if (e.deltaY < 0) this.logPinned = false; }, { passive: true });
      ol.addEventListener('touchstart', () => { this.logPinned = false; }, { passive: true });
      // la liste rapetisse (un message arrive dessous) : le plus récent reste visible
      if (window.ResizeObserver) new ResizeObserver(() => { if (this.logPinned !== false) this.logBottom(); }).observe(ol);
    }
    if (force) this.logPinned = true;
    // l'objectif seul : son début ; sinon la ligne la plus récente
    if (this.logPinned !== false) ol.scrollTop = ol.children.length > 1 ? ol.scrollHeight : 0;
    ol.classList.toggle('cut', ol.scrollTop > 1);   // ligne coupée en haut : elle s'estompe
  }

  // liste vidée au début d'une activité : seulement l'objectif
  logReset() {
    const ol = $('#comm-log');
    if (!ol) return;
    [...ol.children].forEach((li) => { if (!li.classList.contains('cl-goal')) li.parentNode.removeChild(li); });
    this.logBottom(true);
  }

  // Texte d'une consigne pour le périphérique actif (touche, bouton de la manette, sans touche au tactile)
  devText(t) {
    const d = this.inputDevice();
    return d === 'touch' ? this.keyless(t) : deviceText(t, d);
  }

  // Texte sans nom de touche du clavier (écran tactile) : « (B) », « (Échap) », « touche V »…
  keyless(t) {
    return String(t)
      .replace(/la commande « Derrière » \(V\)/g, 'le bouton Derrière (œil), à côté du volant')
      .replace(/ dans le menu pause \(Échap\)/g, ' dans le menu pause (bouton Pause, en haut à droite)')
      .replace(/Échap, puis/g, 'Touchez Pause, puis')
      .replace(/\s*\((?:[A-Z]|Échap|Entrée|Maj|Tab|[A-Z] ou [A-Z]|[A-Z], [A-Z])\)/g, '')
      .replace(/\s*\(V\)/g, '');
  }

  // ------------------------------------------------------------- Exercices
  // Ouverture d'un défi depuis sa carte : une erreur ne doit pas laisser l'apprenant devant une page figée.
  // Le message s'affiche avec sa cause, pour que l'enseignant puisse la signaler.
  openExercise(ex) {
    try { this.prepareExercise(ex); } catch (e) {
      console.error(e);
      this.mode = 'menu';
      this.showScreen('#menu');
      const l = $('#loading');
      l.textContent = `Le simulateur n'a pas pu démarrer sur cet appareil. Rechargez la page (Ctrl+Maj+R). Si le problème continue, signalez ce message : ${e && e.message}`;
      l.classList.remove('hidden');
      l.onclick = () => l.classList.add('hidden');
    }
  }

  prepareExercise(ex) {
    this.ensure3D();
    this.ex = ex;
    if (this.settings.inspection) this.showInspection();
    else { this.insp = null; this.showBrief(); }
  }

  // Inspection avant utilisation, en pages : importance → tour visuel → essais au poste → résultat
  showInspection() {
    this.mode = 'inspection';
    this.showScreen('#inspection');
    const defect = Math.random() < 0.55 ? CHECKLIST[Math.floor(Math.random() * CHECKLIST.length)].id : null;
    const cats = [...new Set(CHECKLIST.map((c) => c.cat))];
    // dessin de chaque carte : une des vérifications qu'elle réunit, tirée au hasard (conforme ou non)
    const view = Object.fromEntries(CHECKLIST.map((c) => [c.id, Math.floor(Math.random() * inspectionViews(c.id))]));
    this.insp = { defect, view, answers: {}, page: 0, cats, done: false, penalties: [] };
    this.renderInspection();
  }

  inspPages() { return ['Pourquoi inspecter ?', ...this.insp.cats, 'Résultat']; }

  renderInspection() {
    const I = this.insp, pages = this.inspPages(), last = pages.length - 1;
    $('#insp-steps').innerHTML = pages.map((t, k) => `<li class="${k === I.page ? 'on' : k < I.page ? 'done' : ''}"><span>${k + 1}</span>${esc(t)}</li>`).join('');
    const r = $('#insp-result');
    r.classList.add('hidden');
    let html = '';
    if (I.page === 0) {
      html = `<div class="insp-why">
        <p class="insp-lead">Avant chaque quart de travail, <b>inspectez le chariot</b>.</p>
        <ul>
          <li>D'abord le <b>tour visuel</b>, moteur arrêté. Ensuite, les <b>essais au poste de conduite</b>.</li>
          <li>Remplissez la <b>liste de vérification</b> de l'employeur ; avisez le responsable de toute défectuosité.</li>
          <li>Un point <b>non conforme</b> : le chariot reste <b>hors service</b> jusqu'à sa réparation.</li>
        </ul>
        <div class="insp-how"><b>Comment faire</b>
          <ol>
            <li>Regardez le <b>dessin</b> de chaque carte.</li>
            <li>Choisissez <b class="good">${icon('check')} Conforme</b> ou <b class="bad">${icon('x')} Non conforme</b>.</li>
            <li>Pas clair? <b>Cliquez sur la carte</b> pour lire la description.</li>
          </ol>
        </div>
        <p class="note insp-src">Sources : CNESST, DC200-16148, p. 7 ; DC600-202, p. 8.</p>
      </div>`;
    } else if (I.page < last) {
      const cat = I.cats[I.page - 1];
      html = `<p class="insp-lead">${I.page === 1 ? 'Faites le tour du chariot, moteur arrêté.' : 'Au poste de conduite, puis moteur en marche : essayez chaque commande.'} Regardez chaque dessin. Ensuite, choisissez <b>Conforme</b> ou <b>Non conforme</b>.</p>
        <p class="flip-hint"><svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 21v-5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Cliquez sur une carte pour la retourner.</b> Le verso donne la description du point à vérifier.</span></p><div class="ic-grid${this.inspFlipped ? '' : ' hint'}" style="--ic-cols:${icCols(CHECKLIST.filter((c) => c.cat === cat).length)}">`;
      // cartes : dessin au recto (défectuosité dessinée, non nommée), description au verso
      for (const it of CHECKLIST.filter((c) => c.cat === cat)) {
        const a = I.answers[it.id], bad = it.id === I.defect;
        html += `<div class="ic${a ? ' answered' : ''}" data-id="${it.id}">
          <div class="ic-flip" role="button" tabindex="0" title="Cliquez pour retourner la carte"><div class="ic-in">
            <div class="ic-face ic-front">${inspectionArt(it.id, bad, I.view[it.id])}<b>${esc(it.label)}</b><span class="ic-turn"><svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 21v-5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Retourner</span></div>
            <div class="ic-face ic-back"><b>${esc(it.label)}</b><p>${esc(bad ? this.inspBad(it) : it.ok)}</p><span class="ic-turn"><svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 21v-5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Voir le dessin</span></div>
          </div></div>
          <div class="choice"><button data-v="ok" class="${a === 'ok' ? 'sel-ok' : ''}">${icon('check')} Conforme</button><button data-v="bad" class="${a === 'bad' ? 'sel-bad' : ''}">${icon('x')} Non conforme</button></div></div>`;
      }
      html += '</div>';
    } else {
      html = this.inspResultHtml();
    }
    $('#insp-list').innerHTML = html;
    $$('#insp-list .ic').forEach((row) => {
      row.querySelectorAll('.choice button').forEach((b) => b.addEventListener('click', () => {
        if (I.done) return;
        I.answers[row.dataset.id] = b.dataset.v;
        row.classList.add('answered');
        row.querySelectorAll('.choice button').forEach((x) => x.classList.remove('sel-ok', 'sel-bad'));
        b.classList.add(b.dataset.v === 'ok' ? 'sel-ok' : 'sel-bad');
      }));
      const flip = row.querySelector('.ic-flip');
      const turn = () => { row.classList.toggle('flipped'); this.inspFlipped = true; $$('#insp-list .ic-grid.hint').forEach((g) => g.classList.remove('hint')); };
      flip.addEventListener('click', turn);
      flip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    });
    $('#inspection .insp-modal').classList.toggle('insp-intro', I.page === 0 || I.page === last);   // pages de lecture : moins larges
    $('#insp-submit').innerHTML = `${I.page === 0 ? 'Commencer l\'inspection' : I.page === last ? 'Continuer vers l\'activité' : I.page === last - 1 ? 'Voir le résultat' : 'Suivant'} ${icon('forward')}`;
    $('#insp-cancel').innerHTML = I.page === 0 || I.page === last ? 'Menu' : `${icon('back')} Retour`;
    const list = $('#insp-list');
    if (list) list.scrollTop = 0;
    this.fitInsp();
    requestAnimationFrame(() => this.fitInsp());   // après la mise en page finale (résultat, polices)
  }

  // Inspection : chaque page tient dans la fenêtre, sans ascenseur (texte agrandi, fenêtre de navigateur basse) :
  // le contenu de la page (cartes, texte) est réduit juste assez, au plus 15 % ; sinon la fenêtre défile.
  fitInsp() {
    const m = $('#inspection .insp-modal'), list = $('#insp-list'), res = $('#insp-result');
    if (!m || !list) return;
    list.style.zoom = ''; if (res) res.style.zoom = '';
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    // apparence Claire : taille de lecture gardée, la fenêtre défile
    if (document.body.classList.contains('theme-clair')) return;
    // contenu affiché : la liste des points, ou le résultat (page 4) ; il se réduit juste assez pour que
    // la fenêtre tienne sans ascenseur (les boutons restent visibles)
    const box = res && !res.classList.contains('hidden') ? res : list;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    // plancher : le texte ne devient jamais plus petit que celui du menu ; s'il manque de place, la fenêtre défile
    const FLOOR = 0.85;
    let lo = FLOOR, hi = 1;
    box.style.zoom = String(FLOOR);
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; box.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    box.style.zoom = String(lo);
  }

  // Bouton principal : page suivante (si tous les points de la page sont vérifiés), puis résultat, puis consignes
  submitInspection() {
    const I = this.insp, last = this.inspPages().length - 1;
    if (I.page === last) { this.showBrief(); return; }
    if (I.page > 0) {
      const cat = I.cats[I.page - 1];
      const missing = CHECKLIST.filter((c) => c.cat === cat && !I.answers[c.id]);
      // présentation en classe : on continue même si des points ne sont pas vérifiés (pas d'obligation) ;
      // le résultat indique les points « non vérifiés »
      if (missing.length) I.skipped = (I.skipped || 0) + missing.length;
    }
    I.page++;
    if (I.page === last) this.gradeInspection();
    this.renderInspection();
  }

  backInspection() {
    const I = this.insp;
    if (!I || I.page === 0 || I.page === this.inspPages().length - 1) { this.mode = 'menu'; this.showScreen('#menu'); return; }
    I.page--;
    this.renderInspection();
  }

  gradeInspection() {
    const I = this.insp;
    I.done = true;
    I.penalties = [];
    for (const c of CHECKLIST) {
      const isBad = c.id === I.defect, said = I.answers[c.id];
      if (isBad && said !== 'bad') I.penalties.push({ code: 'inspection_missed', detail: c.label });
      else if (!isBad && said === 'bad') I.penalties.push({ code: 'inspection_false', detail: c.label });
    }
  }

  // texte de la défectuosité tirée : celle du dessin affiché
  inspBad(it) { const b = [].concat(it.bad); return b[(this.insp.view[it.id] || 0) % b.length]; }

  inspResultHtml() {
    const I = this.insp;
    const def = CHECKLIST.find((c) => c.id === I.defect);
    let msg;
    if (def && I.answers[def.id] === 'bad') {
      msg = `<div class="insp-verdict good"><b>${icon('check')} Bonne détection :</b> « ${esc(this.inspBad(def))} » ${esc(def.why)}<br>Le cariste <b>retire le chariot du service</b>, met l'étiquette « HORS SERVICE » et signale la défectuosité au superviseur. Pour l'activité, vous utilisez un autre chariot, conforme.</div>`;
    } else if (def) {
      msg = `<div class="insp-verdict bad"><b>${icon('x')} Défectuosité non détectée :</b> « ${esc(this.inspBad(def))} » ${esc(def.why)}<br>Ce chariot doit être retiré du service. Pour l'activité, vous utilisez un chariot conforme.</div>`;
    } else {
      msg = '<div class="insp-verdict good"><b>✔ Aucune défectuosité aujourd\'hui.</b> Vous pouvez utiliser le chariot.</div>';
    }
    const fp = I.penalties.filter((p) => p.code === 'inspection_false').length;
    if (fp) msg += `<p class="note">${fp} ${fp > 1 ? 'éléments conformes signalés' : 'élément conforme signalé'} à tort.</p>`;
    // récapitulatif : chaque point, la réponse donnée et si elle était juste
    let recap = '';
    for (const cat of I.cats) {
      recap += `<div class="insp-cat">${esc(cat)}</div><ul class="insp-recap">`;
      for (const c of CHECKLIST.filter((x) => x.cat === cat)) {
        const isBad = c.id === I.defect, said = I.answers[c.id];
        const right = (isBad && said === 'bad') || (!isBad && said === 'ok');
        recap += `<li class="${right ? 'ok' : 'ko'}"><span>${icon(right ? 'check' : 'x')}</span>${esc(c.label)}<em>${said === 'bad' ? 'non conforme' : said === 'ok' ? 'conforme' : 'non vérifié'}${isBad ? ' · défectuosité' : ''}</em></li>`;
      }
      recap += '</ul>';
    }
    return msg + recap;
  }

  showBrief() {
    const ex = this.ex;
    this.mode = 'brief';
    this.showScreen('#brief');
    $('#brief-title').textContent = ex.title;
    $('#brief-meta').textContent = `Niveau : ${ex.level} · Durée : ${ex.duration}`;
    // texte adapté au périphérique : noms des commandes de la manette, sans nom de touche sur l'écran tactile
    const dev = this.inputDevice();
    $('#brief-text').textContent = dev === 'touch' ? this.keyless(deviceText(ex.brief, dev)) : deviceText(ex.brief, dev);
    $('#brief-goals').innerHTML = ex.goals.map((g) => `<li>${esc(dev === 'touch' ? this.keyless(deviceText(g, dev)) : deviceText(g, dev))}</li>`).join('');
    // commandes dessinées : chaque touche porte le dessin de sa fonction, seulement les commandes de l'exercice (demande 290)
    const keys = $('#brief-keys');
    const ca = controlsArt(dev, { spread: this.exUses('spread'), dock: this.exUses('dock') || (!!ex.free && !ex.open) }), leg = $('#brief-leg');
    if (keys) { keys.innerHTML = ca.art; keys.hidden = !ca.art; }
    if (leg) { leg.innerHTML = ca.leg; leg.hidden = !ca.leg; }
    this.renderDriveLevel(true);
    $('#brief-demo').hidden = !hasDemo(ex);
    // Pratique libre : l'élève (ou l'enseignant) choisit la situation
    const sit = $('#brief-sit');
    sit.classList.toggle('hidden', !ex.free || !!ex.open);
    if (ex.free && !ex.open) {
      const S = this.situation = Object.assign({ dock: 'locked', loads: 'std', peds: 'yes', floor: 'beton' }, this.situation || {});
      const sel = (id, label, opts) => `<label>${label}<select data-sit="${id}">${opts.map(([v, t]) => `<option value="${v}" ${S[id] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
      sit.innerHTML = `<h3>Situation</h3><div class="sit-grid">
        ${sel('dock', 'Quai 1', [['locked', 'Remorque à quai, retenue engagée'], ['unlocked', 'Remorque à quai, NON retenue'], ['none', 'Aucune remorque, bord de quai']])}
        ${sel('loads', 'Charges', [['std', 'Palettes standards'], ['long', '+ charge longue (4,2 m)'], ['unstable', '+ charge instable'], ['all', '+ longue et instable']])}
        ${sel('peds', 'Piétons', [['yes', 'Oui'], ['no', 'Non']])}
        ${sel('floor', 'Plancher', FLOOR_LIST.map((k) => [k, FLOORS[k].label]))}</div>`;
      sit.querySelectorAll('[data-sit]').forEach((s) => s.addEventListener('change', () => { S[s.dataset.sit] = s.value; }));
    }
    requestAnimationFrame(() => this.fitBrief());
  }

  // Consignes de l'activité : tout tient dans la fenêtre, sans ascenseur (deux colonnes, puis réduction
  // légère du contenu si nécessaire ; les boutons restent toujours visibles)
  fitBrief() {
    const m = $('#brief .modal');
    if (!m) return;
    m.style.zoom = '';
    const KB = ['kb-s1', 'kb-s2', 'kb-short', 'kb-tiny'];
    m.classList.remove(...KB);
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    // clavier dessiné (demande 290) : d'abord le dessin rapetisse (2 paliers), puis la légende se réduit à la couleur
    // des tâches (le nom de la fonction reste au survol de la touche), puis se retire ; le texte ne change pas de taille
    const steps = [['kb-s1'], ['kb-s1', 'kb-s2'], ['kb-s1', 'kb-short'], ['kb-s1', 'kb-s2', 'kb-short'], KB];
    for (const st of steps) { m.classList.remove(...KB); m.classList.add(...st); if (fits()) return; }
    let lo = 0.65, hi = 1;
    for (let k = 0; k < 7; k++) { const z = (lo + hi) / 2; m.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    m.style.zoom = String(lo);
    // la réduction ne suffit pas : taille normale, clavier et légende entiers ; la fenêtre défile (les boutons restent
    // en bas, visibles)
    if (!fits()) { m.style.zoom = ''; m.classList.remove(...KB); }
  }

  // Périphérique actif : 'pupitre', 'pad' (manette), 'touch' (écran tactile) ou 'kb' (clavier)
  inputDevice() {
    const pad = this.padConnected();
    return pad === 'pupitre' ? 'pupitre' : pad ? 'pad' : document.body.classList.contains('touch') ? 'touch' : 'kb';
  }

  // Niveau de conduite : Initiation (aides, vitesse limitée, tolérances larges) ou Normal. Par défaut :
  // Initiation pour le Parcours de base et les activités de niveau Débutant ; Normal ensuite.
  renderDriveLevel(fresh) {
    const ex = this.ex, box = $('#brief-drive');
    if (!box || !ex) return;
    if (fresh || !this.driveLevel) this.driveLevel = ex.basic || (!ex.open && ex.level === 'Débutant') ? 'initiation' : 'normal';
    const L = [['initiation', 'Initiation', 'La vitesse est limitée à 5 km/h et les tolérances sont plus larges. Des aides arrêtent le chariot quand les fourches sont engagées à fond, ralentissent la levée et passent en Vue fourches.'],
      ['normal', 'Normal', 'Sans aide. Vitesse du chariot et tolérances habituelles.']];
    box.innerHTML = `<h4>Niveau de conduite</h4><div class="bd-row">${L.map(([id, t, d]) => `<button type="button" role="radio" aria-checked="${this.driveLevel === id}" class="bd-btn${this.driveLevel === id ? ' on' : ''}" data-drive="${id}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
      <p class="note">Certains employeurs programment ces aides pour les nouveaux caristes. Les écarts importants comptent aux deux niveaux.</p>`;
    box.querySelectorAll('[data-drive]').forEach((b) => b.addEventListener('click', () => { this.driveLevel = b.dataset.drive; this.renderDriveLevel(false); }));
  }

  // auto : démonstration de la mission (pilote automatique, arrêts sur image)
  startExercise(auto = false) {
    this.discovery = false;
    this.ensure3D();
    this.autoEndHide();
    this.input.resetThrottle();
    const ex = this.ex;
    this.sfx.init();
    this.world.clearExercise();
    // filet de sécurité : le décor de l'entrepôt est toujours visible en conduite
    this.world.root.visible = true; this.world.exGroup.visible = true;
    this.world.setOpen(!!ex.open);
    this.fl.reset(ex.start || START_POSE);
    this.brakeTest = null;
    this.data = { hint: '' };
    this.fx = { state: {}, sfx: this.sfx };
    this.pupAbs = null;
    this.world.dockReset();
    const situation = ex.free ? (this.situation || {}) : {};
    ex.setup({ world: this.world, fl: this.fl, data: this.data, situation });
    if (ex.pedestrians && situation.peds !== 'no') startPedestrians(this.world);
    this.steps = ex.steps();
    this.stepIdx = 0;
    this.autoStepsDone = false; this.autoEndT = 0;
    this.auto = null; this.autoCaptionHide();   // efface la phrase d'une démonstration précédente
    this.auto = auto && hasDemo(ex) ? new Pilot(this) : null;
    document.body.classList.toggle('auto-demo', !!this.auto);
    this.autoPanel();   // panneau « À faire maintenant » : titre « Démonstration » et phrase dite, ou titre et consigne du défi
    this.stepStartT = 0;
    this.safety.reset();
    this.safety.active = true;
    this.safety.noScore = !!ex.noScore;
    // niveau de conduite (Initiation : aides et tolérances)
    const easy = this.easy = (this.driveLevel || (ex.basic ? 'initiation' : 'normal')) === 'initiation';
    this.fl.vLimit = easy ? 5 / 3.6 : null;
    this.input.easy = easy;
    this.safety.easy = easy;
    document.body.classList.toggle('lvl-init', easy);
    document.body.classList.toggle('free-ex', !!ex.free);
    this.ctxKey = null; this.autoCam = null; this.floorSeen = new Set(); this.stopTxt = null; this.forkBigKey = null;
    if (this.insp && this.insp.penalties) for (const p of this.insp.penalties) this.safety.penalty(p.code, p.detail);
    $('#toasts').innerHTML = '';
    this.logReset();
    this.elapsed = 0;
    this.failT = 0;
    this.setCam(Math.max(0, CAMS.findIndex((c) => c.id === store.get('camera4', 'pursuit'))));
    this.director.reset();
    this.camSnap = true;
    if (this.input.touch) this.input.touch.reset();
    this.mode = 'play';
    document.body.classList.remove('demo'); this.demoHide();
    this.showScreen(null);
    $('#hud').classList.remove('hidden');
    // arrivée (3 s, demande 102) : la scène de trois quarts arrière, puis un seul mouvement jusqu'à la vue poursuite ;
    // une touche, un clic ou une commande l'abrège
    const skipIntro = (this.vr && this.vr.active) || navigator.webdriver || this.settings.reduceMotion;
    this.intro = skipIntro ? null : { t: 0, dur: 3.0 };   // demande 102 : arrivée douce, ≈ 2 s de prise de contact
    if (this.intro) this.director.startShot('intro');
    // plan « Objectif » (demande 277) une seule fois, au départ du défi, après l'arrivée (ou après la visite guidée) ;
    // pas en RV, ni avec « Réduire les animations », ni pendant la démonstration d'une mission (elle a ses propres plans) ;
    // les tests l'appellent eux-mêmes (playObjectif). Les destinations suivantes : cueDest() (demande 281), sans caméra.
    this.objAuto = !skipIntro && !this.auto;
    this.objLast = this.steps ? this.objSig() : null;
    this.objCue = this.objAuto ? { t: 0, first: true } : null;
    this.destCue = 0;
    document.body.classList.toggle('intro', !!this.intro);
    this.runStepStart();
    this.renderControls();
    // première fois : visite guidée de l'écran (case « Ne plus afficher »)
    const force = this.tourForce; this.tourForce = false;
    if (!this.auto) requestAnimationFrame(() => requestAnimationFrame(() => this.tour.maybeStart(force)));
  }

  // Carte « Découverte du simulateur » : conduite libre, sans inspection ni consigne, avec la visite de l'écran
  startDiscovery() {
    const fi = EXERCISES.findIndex((e) => e.free && !e.open);
    if (fi < 0) return;
    this.ensure3D();
    this.ex = EXERCISES[fi]; this.insp = null; this.driveLevel = 'initiation';
    this.tourForce = true;
    this.startExercise();
    this.discovery = true;   // après startExercise : la fin de la visite ouvre le premier défi (demande 58)
  }

  // Carte « Regarder d'abord » (demande 263) : démonstration du premier défi par le pilote automatique, sans inspection ;
  // à la fin, « À vous de conduire » lance le même défi
  startMissionDemo() {
    const ex = EXERCISES.find((e) => e.id === 'base-1' && hasDemo(e));
    if (!ex) return;
    this.ensure3D();
    this.ex = ex; this.insp = null; this.discovery = false; this.driveLevel = null;
    this.startExercise(true);
  }

  // Premier défi, après la visite de la Découverte : ses consignes habituelles (inspection d'abord si elle est activée)
  openFirstChallenge() {
    const ex = EXERCISES.find((e) => e.id === 'base-1') || EXERCISES.find((e) => e.id === 'prise-en-main');
    this.safety.active = false;
    this.discovery = false;
    this.driveLevel = null;
    this.openExercise(ex);
  }

  // ------------------------------------------------------------- Démonstration de la mission
  // Explication d'un geste : la phrase s'affiche et se dit ; le chariot repart après une courte respiration,
  // pendant que la voix parle (demande 118 : plus de temps mort). La phrase suivante attend la fin de celle-ci
  // (voix, ou temps de lecture si le son est coupé). Continuer (Entrée, bouton du bas de la manette) l'abrège.
  // Légende (demande 282, les quatre formations, comme le pont roulant et le camion-grue) : la phrase dite s'écrit dans
  // le panneau « À faire maintenant » (#hud-steps), qui prend le titre « Démonstration », à la place de la consigne ;
  // un petit bouton Arrêter (pictogramme, infobulle) et Continuer dans le titre du panneau. Aucune carte sur la scène :
  // sur téléphone, tablette et ordinateur, le chariot et la charge restent visibles.
  autoCaption(a) {
    const box = $('#hud-steps');
    if (!box) return;
    let acts = $('#auto-acts');
    if (!acts) {
      acts = document.createElement('span');
      acts.id = 'auto-acts'; acts.className = 'auto-acts';
      acts.innerHTML = `<button type="button" id="auto-go" class="auto-btn primary" title="Continuer : passer à la suite" aria-label="Continuer">${icon('forward')}<span>Continuer</span></button><button type="button" id="auto-stop" class="auto-btn" title="Arrêter la démonstration" aria-label="Arrêter la démonstration">${icon('close')}<span>Arrêter</span></button>`;
      const ttlEl = box.querySelector('.steps-title'); ttlEl.insertBefore(acts, ttlEl.querySelector('.drawer-btn'));
      acts.querySelector('#auto-go').addEventListener('click', () => this.autoRelease());
      acts.querySelector('#auto-stop').addEventListener('click', () => this.autoEnd(true));
    }
    $$('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
    if (a.target) { const t = $(a.target); if (t) t.classList.add('auto-hl'); }
    this.autoSay = a.cap;
    this.autoSayOn = true;
    this.autoPanel();
    box.classList.remove('collapsed');
    // temps de lecture (son coupé) : environ 15 caractères par seconde
    const dur = navigator.webdriver ? 0.2 : Math.max(1.8, a.cap.length / 15);
    const now = performance.now();
    // conduite : la voix parle même si la narration des pages est coupée ; le bouton Son la coupe (demande 78)
    // demande 124 : la voix commente le geste (say) ; au clavier, elle nomme aussi les touches (kb)
    const spoken = (this.inputDevice() === 'kb' && a.kb) || a.say || a.cap;
    // demande 282 : la phrase se dit toujours jusqu'au bout. Garde-fou (voix bloquée, audio en échec) : au moins deux fois
    // la durée normale de la phrase à la vitesse choisie, plus 10 s ; il ne coupe jamais une voix qui avance normalement.
    const rate = (this.narrator && this.narrator.rate) || 1;
    this.autoCapEnd = this.autoReadEnd = now + dur * 1000;
    this.autoCapMax = this.autoVoiceMax = now + (Math.max(dur, spoken.length / (7.5 * rate)) + 10) * 1000;
    this.autoCapIdle = 0;
    if (this.settings.sound && this.narrator) { this.narrator.prepare([spoken]); this.narrator.sayAll([spoken]); }
    const go = $('#auto-go');
    if (this.padnav && this.padnav.active && go) this.padnav.setFocus(go);
  }

  // Panneau « À faire maintenant » pendant la démonstration : titre « Démonstration », phrase dite à la place de la
  // consigne (elle reste écrite jusqu'à la phrase suivante), Continuer seulement pendant une phrase. Hors démonstration :
  // le titre et la consigne habituels reviennent.
  autoPanel() {
    const box = $('#hud-steps');
    if (!box) return;
    const on = !!this.auto;
    const ttl = box.querySelector('.steps-title > span:first-child');
    const want = on ? 'Démonstration' : 'À faire maintenant';
    if (ttl && ttl.textContent !== want) ttl.textContent = want;
    box.classList.toggle('auto-say', on);
    const acts = $('#auto-acts');
    if (acts) acts.hidden = !on;
    const go = $('#auto-go');
    if (go) go.hidden = !(on && this.autoSayOn);
    if (!on) return;
    const t = $('#step-text');
    const txt = this.autoSay || '';
    if (t.dataset.auto !== txt || t.textContent !== txt) { t.textContent = txt; t.dataset.auto = txt; this.guideKey = null; }
    if ($('#step-hint').textContent) $('#step-hint').textContent = '';
    const gh = $('#guide-hint'); if (gh && !gh.hidden) gh.hidden = true;
  }

  // La phrase en cours est-elle encore dite ou lue ? Une fois finie, elle s'efface un peu plus tard.
  autoBusy() {
    if (!this.autoSayOn) return false;
    const now = performance.now();
    const busy = now < this.autoCapMax && (now < this.autoCapEnd || !!(this.narrator && this.narrator.speaking));
    if (busy) this.autoCapIdle = 0;
    else if (!this.autoCapIdle) this.autoCapIdle = now;
    else if (now - this.autoCapIdle > 1500) this.autoCaptionHide();
    return busy;
  }

  // La voix de la démonstration parle encore (ou la phrase est encore à lire, son coupé) ; garde-fou si la voix bloque
  autoVoiceBusy() {
    const now = performance.now();
    if (now < (this.autoReadEnd || 0)) return true;
    return !!(this.settings.sound && this.narrator && this.narrator.speaking && now < (this.autoVoiceMax || 0));
  }

  // Fin de la démonstration (demande 282) : toutes les étapes faites (ou le plan fini), puis la dernière phrase dite
  // jusqu'au bout, puis une courte respiration (0,9 s) ; seulement alors la fenêtre « Démonstration terminée ».
  autoEndCheck(dt) {
    if (!this.autoStepsDone && !this.auto.done) return;
    if (this.autoVoiceBusy() || (this.auto.a && this.auto.a.cap && !this.auto.shown)) { this.autoEndT = 0; return; }
    this.autoEndT = (this.autoEndT || 0) + dt;
    if (this.autoEndT >= 0.9) this.finish();
  }

  // Continuer : la phrase s'arrête, la démonstration enchaîne
  autoRelease() {
    if (this.narrator) this.narrator.stop();
    this.autoCaptionHide();
    if (this.auto) this.auto.release();
  }

  autoCaptionHide() {
    this.autoCapEnd = this.autoCapMax = 0;
    this.autoSayOn = false;
    if (!this.auto) { this.autoSay = ''; const t = $('#step-text'); if (t) delete t.dataset.auto; }
    this.autoPanel();
    $$('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
  }

  // fin de la démonstration : revoir, ou se lancer. user : Arrêter (la personne coupe la voix) ; sinon, fin normale
  // (autoEndCheck), quand la dernière phrase est finie : rien à couper (demande 282)
  autoEnd(user = false) {
    this.autoCaptionHide();
    if (user && this.narrator) this.narrator.stop();
    this.auto = null;
    this.autoCaptionHide();
    document.body.classList.remove('auto-demo');
    this.mode = 'pause';
    let el = $('#auto-end');
    if (!el) {
      el = document.createElement('div');
      el.id = 'auto-end'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.innerHTML = `<div class="modal small auto-end-card">
        <h2>Démonstration terminée</h2>
        
        <div class="modal-actions"><button type="button" id="auto-again">Revoir</button><button type="button" id="auto-drive" class="primary">À vous de conduire ${icon('forward')}</button></div></div>`;
      document.body.appendChild(el);
      el.querySelector('#auto-again').addEventListener('click', () => this.startExercise(true));
      el.querySelector('#auto-drive').addEventListener('click', () => this.startExercise(false));
    }
    this.showScreen('#auto-end');
    const go = el.querySelector('#auto-drive');
    go.focus({ preventScroll: true });
    if (this.padnav && this.padnav.active) this.padnav.setFocus(go);
    this.speakPage('Démonstration terminée.');
  }

  autoEndHide() { const el = $('#auto-end'); if (el) el.classList.add('hidden'); }

  // ------------------------------------------------------------- Aide-mémoire des commandes
  padConnected() {
    if (this.input.pupitre.find()) return 'pupitre';
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    return [...pads].some((p) => p && p.connected);
  }

  renderControls() {
    const pad = this.padConnected();
    this.ctrlPad = pad;
    const K = (...k) => k.map((x) => `<kbd>${x}</kbd>`).join(' ');
    let html;
    if (pad === 'pupitre') {
      html = '<div class="ctrl-start">Pour démarrer, bouclez la ceinture et tournez la clé sur Marche. Klaxonnez, desserrez le frein P, placez l\'inverseur sur Avant, puis accélérez.</div>' + [
        ['Avancer · Reculer', 'Inverseur + accélérateur'],
        ['Diriger', 'Volant'],
        ['Freiner', 'Pédale de frein'],
        ['Approche lente', 'Pédale de gauche'],
        ['Lever · Descendre', 'Levier rouge'],
        ['Incliner', 'Levier bleu'],
        ['Klaxon', 'Bouton du volant'],
        ['Regarder derrière', 'Bouton « Derrière »'],
        ['Caméra · Précis · Pause', 'Boutons du tableau'],
      ].map(([l, k]) => `<div class="crow"><span>${l}</span><span class="pad">${k}</span></div>`).join('');
    } else if (pad) {
      // manette : fonctions regroupées par tâche, chaque bouton dessiné comme sur la manette
      // (le nom français au survol ; le marquage imprimé sur la manette dans la pastille)
      // le dessin seul, en grand : la visite guidée et la consigne « À faire maintenant » nomment les boutons
      html = padIconsSVG() + `<div class="pad-cap">Le bouton à utiliser clignote. ${esc(this.pauseBtn())} : pause.</div>`;
    } else {
      // seulement les commandes utiles à l'exercice en cours : le dessin de la fonction, puis les touches
      // (les flèches pour rouler). La consigne « À faire maintenant » donne la touche utile.
      // 5e élément : la tâche (même couleur que l'image du clavier) ; une ligne sépare les tâches
      // colonne étroite (portable à 150 %) : les lignes à trois commandes prennent le nom de la tâche ;
      // les dessins et les touches montrent chaque commande, le nom complet est au survol
      const narrow = Math.min(COL_MAX, innerWidth * COL_PCT / (this.uiScale || 1)) < 250;
      html = [
        [['belt', 'key', 'park'], narrow ? 'Démarrer' : 'Ceinture · Moteur · Frein P', K('B', 'M', 'P'), 'KeyB KeyM KeyP', 'start'],
        [['fwd', 'rev'], 'Avancer · Ralentir, reculer', K('↑', '↓'), 'KeyW KeyS ArrowUp ArrowDown', 'roll'],
        [['wheel'], 'Diriger', K('←', '→'), 'KeyA KeyD ArrowLeft ArrowRight', 'roll'],
        [['brake'], 'Freiner', K('Espace'), 'Space', 'roll'],
        [['lift'], 'Lever · Descendre', K('R', 'F'), 'KeyR KeyF PageUp PageDown', 'forks'],
        [['tilt'], 'Incliner', K('T', 'G'), 'KeyT KeyG', 'forks'],
        ...(this.exUses('spread') ? [[['spread'], 'Écarter · Rapprocher', K('Y', 'U'), 'KeyY KeyU', 'forks']] : []),
        [['horn', 'eye', 'cam'], narrow ? 'Regarder' : 'Klaxon · Derrière · Vue', K('K', 'V', 'C'), 'KeyK KeyV KeyC', 'look'],
        [['headL', 'headR'], narrow ? 'Gauche · Droite' : 'Regarder à gauche · à droite', K('Z', 'X'), 'KeyZ KeyX', 'look'],
        ...(this.exUses('dock') ? [[['dock'], 'Quai : retenue · niveleur', K('Q', 'N'), 'KeyQ KeyN', 'dock']] : []),
        [['pause'], 'Pause', K('Échap'), 'Escape', 'look'],
      ].map(([ic, l, k, codes, g], i, arr) => `<div class="crow g-${g}${i && arr[i - 1][4] !== g ? ' g-first' : ''}" data-codes="${codes}"><span class="c-ic">${ic.map(fnIcon).join('')}</span><span class="c-l" title="${{ Démarrer: 'Ceinture · Moteur · Frein P', Regarder: 'Klaxon · Derrière · Vue', 'Gauche · Droite': 'Regarder à gauche · à droite' }[l] || l}">${l.replace(/ · /g, '\u00a0· ').replace(/Frein P/g, 'Frein\u00a0P')}</span><span class="c-k">${k}</span></div>`).join('');
    }
    $('#ctrl-body').innerHTML = html;
    // tableau de bord : retenue et niveleur seulement si l'exercice se passe au quai
    const dock = this.exUses('dock');
    for (const id of ['#dv-lock', '#dv-level']) { const e = $(id); if (e) e.hidden = !dock; }
    $('#ctrl-mode').textContent = pad === 'pupitre' ? 'Pupitre' : pad ? 'Manette' : 'Clavier';
    this.ctrlRows = $$('#ctrl-body .crow[data-codes]').map((el) => ({ el, codes: el.dataset.codes.split(' ') }));
    this.guideKey = null;   // la consigne et la mise en évidence sont recalculées pour le nouveau périphérique
    requestAnimationFrame(() => this.fitControls());
  }

  // Commandes dont l'exercice en cours a besoin : positionneur de fourches (spread), poste du quai (dock).
  // La conduite libre (entrepôt) les garde toutes ; le terrain d'essai n'a ni quai ni palette hors standard.
  exUses(what) {
    const ex = this.ex || {};
    const free = !!ex.free && !ex.open;
    if (what === 'spread') return ex.id === 'positionneur' || free;
    if (what === 'dock') return ex.id === 'quai' || (free && !!(this.world && this.world.dock && this.world.dock.trailer));
    return true;
  }

  // Tiroirs (règle R2) : chaque panneau de conduite se replie à son titre (bouton — / +, un clic), choix
  // mémorisé dans les réglages du poste. Sur tablette et petit écran, l'état du chariot et le plan démarrent repliés.
  // Stabilité repliée : son titre garde un petit triangle coloré (vert, jaune, rouge).
  initDrawers() {
    const ids = ['hud-tl', 'ctrl-card', 'hud-tr', 'hud-bl', 'map-panel'];
    const compact = document.body.classList.contains('compact'), touch = document.body.classList.contains('touch');
    if (!this.settings.drawers) { this.settings.drawers = store.get('drawers', null) || {}; }   // ancien emplacement du choix
    const saved = { ...(compact ? { 'hud-tl': true, 'map-panel': true } : {}),
      ...(touch ? { 'ctrl-card': true } : {}), ...this.settings.drawers };
    // ordinateur : l'évaluation est une barre de boutons sans titre
    if (!touch) saved['hud-tr'] = false;
    this.drawerSync = {};
    for (const id of ids) {
      const panel = $('#' + id), title = panel && panel.querySelector('.ptitle');
      if (!title) continue;
      const btn = document.createElement('button');
      btn.className = 'drawer-btn';
      // chevron : vers le bas = déplié, vers la droite = replié (même bouton, même place, au bout du titre de chaque panneau)
      btn.type = 'button';
      // — quand le panneau est ouvert, + quand il est replié (le trait vertical s'affiche avec .collapsed)
      btn.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="db-v" d="M6 2v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      const sync = () => { const c = panel.classList.contains('collapsed'); btn.setAttribute('aria-expanded', String(!c)); btn.title = c ? 'Déplier ce panneau' : 'Replier ce panneau'; btn.setAttribute('aria-label', btn.title); };
      const toggle = () => {
        // Commandes ou Stabilité repliées d'elles-mêmes faute de place (layoutDesk) : le panneau que la personne déplie
        // reste ouvert ; l'autre se replie à sa place s'il le faut
        panel.classList.remove('auto-fold');
        panel.classList.toggle('collapsed');
        if (!panel.classList.contains('collapsed') && (id === 'ctrl-card' || id === 'hud-bl')) this.deskPref = id === 'ctrl-card' ? 'ctrl' : 'bl';
        this.settings.drawers = { ...(this.settings.drawers || {}), [id]: panel.classList.contains('collapsed') };
        this.saveSettings();
        sync();
        requestAnimationFrame(() => { this.fitControls(); this.placeToasts(); });
      };
      this.drawerSync[id] = toggle;
      (this.drawerBtnSync = this.drawerBtnSync || {})[id] = sync;
      btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
      // tout le titre sert de poignée (plus facile à toucher sur un écran tactile)
      title.addEventListener('click', (e) => { if (!e.target.closest('button')) toggle(); });
      title.classList.add('drawer-head');
      title.appendChild(btn);
      panel.classList.toggle('collapsed', !!saved[id]);
      sync();
    }
  }

  // Engrenage dans le titre « État du chariot » : réglages du volant accessibles pendant la conduite
  // (mêmes valeurs que dans Outils > Réglages ; les deux menus restent synchronisés).
  initBlSettings() {
    const panel = $('#hud-bl'), title = panel && panel.querySelector('.ptitle');
    if (!title || panel.querySelector('.bl-gear')) return;
    const btn = document.createElement('button');
    btn.className = 'bl-gear';
    btn.title = 'Réglages de conduite : volant et vitesse maximale';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.4-2.9a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>';
    const box = document.createElement('div');
    box.className = 'bl-set hidden';
    box.innerHTML = `<label>Vitesse du volant<select data-k="steerTurns">${$('#opt-steer-speed').innerHTML}</select></label>`
      + `<label>Sensibilité du manche (manette)<select data-k="steerSens">${$('#opt-steer-sens').innerHTML}</select></label>`
      + `<label>Vitesse maximale (marche avant)<select data-k="vMax">${$('#opt-vmax').innerHTML}</select></label>`;
    const ids = { steerTurns: '#opt-steer-speed', steerSens: '#opt-steer-sens', vMax: '#opt-vmax' };
    const sync = () => { for (const k in ids) box.querySelector(`[data-k=${k}]`).value = String(this.settings[k] ?? (k === 'vMax' ? 10 : '')); };
    box.addEventListener('change', (e) => {
      const k = e.target.dataset.k;
      this.settings[k] = k === 'steerSens' ? e.target.value : (+e.target.value || (k === 'vMax' ? 10 : 1.25));
      $(ids[k]).value = e.target.value;
      this.saveSettings(); this.applySteer();
      e.target.blur();   // les flèches du clavier reviennent à la conduite
    });
    box.addEventListener('keydown', (e) => e.stopPropagation());
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = box.classList.toggle('hidden') === false;
      if (open) { sync(); panel.classList.remove('collapsed'); }
      btn.setAttribute('aria-expanded', String(open));
    });
    title.insertBefore(btn, title.querySelector('.drawer-btn'));
    title.after(box);
  }

  // Vue Cabine : le panneau Commandes reste affiché (la consigne de Communication nomme la touche à utiliser,
  // l'apprenant la retrouve dans ce panneau). Seul l'apprenant le replie, avec son titre.
  cabPanels(on) {
    if (on === !!this.cabPanelsOn) return;
    this.cabPanelsOn = on;
    requestAnimationFrame(() => { this.fitControls(); this.placeToasts(); });
  }

  // Messages et avertissement de danger : dans le bloc Communication (à gauche), au-dessus de l'historique
  placeToasts() {
    const t = $('#toasts'), live = $('#comm-live'), w0 = $('#warn');
    if (!t || !live) return;
    if (w0 && w0.parentNode !== live) live.prepend(w0);
    if (t.parentNode !== live) live.appendChild(t);
    t.style.top = ''; t.style.maxHeight = '';
    if (w0) w0.style.top = '';
    this.layoutLeft();
  }

  fitControls() {
    const card = $('#ctrl-card'), bl = $('#hud-bl');
    const bc = document.body.classList;
    if (!bc.contains('mobile') && !bc.contains('touch') && !bc.contains('demo')) { if (this.mode === 'play' || this.mode === 'pause') this.layoutDesk(); return; }
    this.stabCanvases(false);
    const dash = $('#hud-dash');   // réglages de l'ordinateur retirés (démonstration, tablette)
    if (dash && (dash.style.left || dash.classList.contains('wrap'))) { dash.style.maxWidth = ''; dash.style.left = ''; dash.classList.remove('wrap'); this.dashKey = null; }
    if (!card || !bl || card.offsetParent === null) return;
    const z = parseFloat(getComputedStyle(card).zoom) || 1;
    const tl = $('#hud-tl');
    if (tl && tl.offsetParent !== null && getComputedStyle(tl).display !== 'none') {
      const hud = $('#hud').getBoundingClientRect();
      card.style.top = `${(tl.getBoundingClientRect().bottom - hud.top + 10) / z}px`;
    } else card.style.top = '';
    const top = card.getBoundingClientRect().top;
    const limit = bl.offsetParent !== null ? bl.getBoundingClientRect().top - 10 : window.innerHeight - 12;
    card.style.maxHeight = `${Math.max(120, (limit - top) / z)}px`;
  }

  // Conduite sur ordinateur (demandes 52, 75 et 82) : deux colonnes de même largeur et le tableau de bord, jamais l'un
  // sur l'autre.
  //  - colonne de gauche : « À faire maintenant » (#hud-steps) en haut, les Commandes (#ctrl-card) juste dessous, la
  //    Stabilité (#hud-bl) ancrée en bas ;
  //  - colonne de droite : le score et ses boutons (#hud-tr) en haut, le plan (#map-panel) dessous, l'aide à
  //    l'approche (#approach) ancrée en bas quand elle sert (sinon la place reste vide : rien ne bouge) ;
  //  - bas, au centre : le tableau de bord (#hud-dash), entre les deux colonnes (sur deux lignes s'il le faut).
  //  À gauche, s'il manque de hauteur : d'abord la liste « À faire maintenant » rapetisse (elle défile), puis la liste
  //  des Commandes défile (texte de même taille), puis les vues de la Stabilité se réduisent ; ensuite les Commandes se replient d'elles-mêmes
  //  (bouton +). Déplier les Commandes replie alors la Stabilité, et l'inverse (deskPref : le dernier panneau déplié
  //  reste ouvert). À droite : l'image de l'aide à l'approche se réduit, puis le plan se retire le temps de l'aide.
  // Demande 121 : colonnes 10 % plus étroites, textes des dessins de la Stabilité de même taille. Sur ordinateur, les
  // deux canevas ont 10 % de pixels de moins en largeur (même hauteur) : le dessin rétrécit, pas le texte.
  // Téléphone, tablette, Prévention : largeur d'origine.
  stabCanvases(desk) {
    for (const [id, w] of [['#g-meter', desk ? 396 : 440], ['#mast-view', desk ? 264 : 300]]) {
      const c = $(id);
      if (c && c.width !== w) { c.width = w; this.mastKey = null; }
    }
  }

  layoutDesk() {
    this.stabCanvases(true);
    const hud = $('#hud').getBoundingClientRect(), H = innerHeight, g = 12, m = 12;   // R2 : écart et marge de 12 px
    const zoom = (e) => parseFloat(getComputedStyle(e).zoom) || 1;
    const shown = (e) => !!e && e.offsetParent !== null && !e.classList.contains('hidden') && getComputedStyle(e).display !== 'none';
    const set = (e, k, v) => { if (e.style[k] !== v) e.style[k] = v; };
    const tr = $('#hud-tr'), map = $('#map-panel'), bl = $('#hud-bl'), dash = $('#hud-dash'), st = $('#hud-steps'), card = $('#ctrl-card'), ap = $('#approach');
    // R2 et demande 75 : une seule largeur pour les deux colonnes, plafonnée pour laisser la vue 3D dominante.
    // Tous les panneaux des deux colonnes prennent cette largeur.
    const zh = zoom(st || tr || bl);
    const col = Math.round(Math.min(COL_MAX * zh, innerWidth * COL_PCT) / zh);
    const hudEl = $('#hud');
    if (hudEl.style.getPropertyValue('--col-w') !== `${col}px`) hudEl.style.setProperty('--col-w', `${col}px`);
    if (hudEl.style.getPropertyValue('--col-l') !== `${col}px`) hudEl.style.setProperty('--col-l', `${col}px`);
    const colR = hud.left + m + col * zh, colL = hud.right - m - col * zh;   // bord intérieur des deux colonnes
    // tableau de bord : une ligne s'il tient entre les deux colonnes ; sinon deux lignes (boutons, puis instruments) ;
    // sinon il passe sous une colonne, qui s'arrête au-dessus de lui
    let dR = null;
    if (dash && getComputedStyle(dash).display !== 'none') {
      const zd = zoom(dash), L = hud.left + m, R = hud.right - m, Lc = colR + g, Rc = colL - g;
      const key = `${hud.width}|${H}|${Math.round(Lc)}|${Math.round(Rc)}|${zd}|${dash.querySelectorAll('.dv-btn:not([hidden])').length}`;
      if (key !== this.dashKey) {
        this.dashKey = key;
        dash.classList.remove('wrap'); set(dash, 'maxWidth', '');
        const w1 = dash.offsetWidth * zd;
        dash.classList.add('wrap');
        const w2 = dash.offsetWidth * zd;
        dash.classList.toggle('wrap', !(w1 <= Rc - Lc) && (w2 <= Rc - Lc || w1 > R - L));
      }
      const w = dash.offsetWidth * zd, mid = w <= Rc - Lc;
      const x = mid ? Math.max(Lc, Math.min(Rc - w, hud.left + hud.width / 2 - w / 2)) : Math.max(L, Math.min(R - w, hud.left + hud.width / 2 - w / 2));
      set(dash, 'left', `${Math.round((x - hud.left) / zd)}px`);
      dR = dash.getBoundingClientRect();
    }
    const under = (x0, x1) => dR && dR.left < x1 + g - 2 && dR.right > x0 - g + 2;   // marge de 2 px : arrondis
    const botL = under(hud.left + m, colR) ? dR.top - g : H - m;
    const botR = under(colL, hud.right - m) ? dR.top - g : H - m;
    const top0 = hud.top + m;

    // ---- colonne de gauche : consigne, Commandes, Stabilité (vue de dessus et vue de côté, comme en Prévention)
    if (st && shown(st)) {
      const zs = zoom(st), zb = bl ? zoom(bl) : 1, zc = card ? zoom(card) : 1;
      const blOn = !!bl && bl.offsetParent !== null && getComputedStyle(bl).display !== 'none';
      const cardOn = !!card && (getComputedStyle(card).display !== 'none' || card.classList.contains('no-room'));
      const auto = (e) => e.classList.contains('auto-fold');
      // replié par la personne (bouton −, mémorisé) : il reste replié
      const userFoldBl = blOn && bl.classList.contains('collapsed') && !auto(bl);
      const userFoldCard = cardOn && card.classList.contains('collapsed') && !auto(card);
      const row = bl && bl.querySelector('.gm-row');
      if (row) { row.style.width = ''; row.style.margin = ''; }
      // hauteurs naturelles (rien de réduit), mesurées quand le panneau est ouvert, gardées quand il est replié
      if (blOn) { if (bl.classList.contains('collapsed')) this.blFoldH = bl.offsetHeight * zb; else { this.blFullH = bl.offsetHeight * zb; this.gmRow = [row.offsetWidth, row.offsetHeight * zb]; } }
      const body = $('#ctrl-body'), title = card && card.querySelector('.ptitle');
      if (cardOn && getComputedStyle(card).display !== 'none') {
        if (card.classList.contains('collapsed')) this.ctrlFoldH = card.offsetHeight / zc;
        else {
          const kN = `${col}|${this.ctrlPad}|${body.innerHTML.length}`;
          if (kN !== this.ctrlNatKey) {
            this.ctrlNatKey = kN;
            const z0 = body.style.zoom; body.style.zoom = 1;
            this.ctrlNat = (title ? title.offsetHeight + 12 : 30) + body.scrollHeight + 16 + 8;
            body.style.zoom = z0;
          }
        }
      }
      const blFull = this.blFullH || 330 * zb, blFold = this.blFoldH || 46 * zb;
      const [rowW, rowH] = this.gmRow || [col - 24, 150 * zb];
      const rowMin = Math.min(rowH, 64 * zb);   // vues de la Stabilité : jusqu'à 64 px de haut (petit écran)
      const cardFull = (this.ctrlNat || 200) * zc, cardFold = (this.ctrlFoldH || 46) * zc;
      // Commandes ouvertes : au moins 60 % de leur hauteur (la liste défile, texte de même taille)
      const cardMin = Math.min(cardFull, Math.max(140 * zc, cardFull * 0.6));
      // la consigne peut se réduire (l'historique défile) : titre et consigne en cours restent entiers
      // (titre, messages en cours, consigne en cours, marges et écarts du panneau)
      const nowEl = st.querySelector('.comm-now'), ttlEl = st.querySelector('.ptitle'), liveEl = $('#comm-live');
      const stMin = Math.max(120 * zs, nowEl && ttlEl ? (nowEl.offsetHeight + ttlEl.offsetHeight + (liveEl ? liveEl.offsetHeight + 6 : 0) + 34) * zs : 200 * zs);
      const room = botL - top0;
      // ouvert ou replié : Commandes d'abord repliées s'il manque de place, sauf si la personne vient de les déplier.
      // Un panneau replié faute de place se rouvre seulement avec 24 px de marge (pas de va-et-vient d'une consigne à l'autre).
      const spare = (e, open) => (open && e.classList.contains('auto-fold') ? 24 : 0);
      const fits = (cOpen, bOpen) => stMin + (cardOn ? g + (cOpen ? cardMin : cardFold) + spare(card, cOpen) : 0)
        + (blOn ? g + (bOpen ? blFull - (rowH - rowMin) : blFold) + spare(bl, bOpen) : 0) <= room;
      const cCan = cardOn && !userFoldCard, bCan = blOn && !userFoldBl;
      const tries = this.deskPref === 'ctrl' ? [[cCan, bCan], [cCan, false], [false, bCan], [false, false]] : [[cCan, bCan], [false, bCan], [cCan, false], [false, false]];
      const [cOpen, bOpen] = tries.find(([c, b]) => fits(c, b)) || [false, false];
      const fold = (e, open, can) => {
        if (!can) return;
        const was = e.classList.contains('collapsed');
        if (open && was) e.classList.remove('collapsed', 'auto-fold');
        else if (!open && !was) e.classList.add('collapsed', 'auto-fold');
        else return;
        if (this.drawerBtnSync && this.drawerBtnSync[e.id]) this.drawerBtnSync[e.id]();
      };
      if (cardOn) fold(card, cOpen, cCan);
      if (blOn) fold(bl, bOpen, bCan);
      const cardIsOpen = cardOn && !card.classList.contains('collapsed'), blIsOpen = blOn && !bl.classList.contains('collapsed');
      // place restante : la consigne garde une hauteur fixe (les Commandes ne bougent pas quand le texte change),
      // au plus 45 % de la colonne ; ce qui reste est entre les Commandes et la Stabilité
      let cardH = !cardOn ? 0 : cardIsOpen ? cardFull : cardFold, blH = !blOn ? 0 : blIsOpen ? blFull : blFold;
      const fixed = () => (cardOn ? g + cardH : 0) + (blOn ? g + blH : 0);
      let over = stMin + fixed() - room;
      // demande 121 : d'abord la liste des Commandes (elle défile, texte de même taille), puis les vues de la
      // Stabilité (leur texte est déjà petit : elles se réduisent en dernier)
      let rowNew = rowH;
      if (over > 0 && cardIsOpen) { const d = Math.min(over, cardFull - cardMin); cardH -= d; over -= d; }
      if (over > 0 && blIsOpen) { const d = Math.min(over, rowH - rowMin); rowNew -= d; blH -= d; over -= d; }
      if (row && rowNew < rowH - 1) { row.style.width = `${Math.round(rowW * rowNew / rowH)}px`; row.style.margin = '0 auto'; }
      const stH = Math.max(stMin, Math.min(room - fixed(), Math.max(stMin, room * 0.45)));
      set(st, 'height', `${Math.round(stH / zs)}px`); set(st, 'maxHeight', `${Math.round(stH / zs)}px`);
      st.classList.toggle('tight', stH < 210 * zs);
      if (st.style.maxHeight !== this.logMaxH) { this.logMaxH = st.style.maxHeight; this.logBottom(); }
      const sBot = top0 + stH;
      if (card && cardOn) {
        // juste sous la consigne ; le contenu se réduit pour tenir dans sa place (jamais de barre de défilement)
        const cTop = sBot + g, lim = (blOn ? botL - blH - g : botL);
        set(card, 'top', `${Math.round((cTop - hud.top) / zc)}px`); set(card, 'bottom', 'auto');
        const avail = (lim - cTop) / zc;
        card.classList.toggle('no-room', avail < (cardIsOpen ? 90 : cardFold / zc) - 2);   // 2 px : arrondis
        set(card, 'maxHeight', `${Math.round(Math.max(cardFold / zc, avail))}px`);
        // demande 121 : le contenu garde sa taille de texte ; s'il manque de place, la liste défile
        if (body && body.style.zoom && body.style.zoom !== '1') { body.style.zoom = 1; this.ctrlFitKey = null; }
      }
      // en bas de la colonne, repliée ou non
      if (blOn) { set(bl, 'top', ''); set(bl, 'bottom', botL < H - m ? `${Math.round((hud.bottom - botL) / zb)}px` : ''); }
    }

    // ---- colonne de droite : score et plan en haut, aide à l'approche en bas
    const topR = (shown(tr) ? tr.getBoundingClientRect().bottom : top0 - g) + g;
    const apOn = !!ap && !ap.classList.contains('hidden');
    const za = ap ? zoom(ap) : 1, cv = ap && ap.querySelector('.ap-view');
    if (cv) { cv.style.width = ''; cv.style.margin = ''; }
    if (ap) set(ap, 'width', `${Math.round(col * zh / za)}px`);
    if (apOn && shown(ap)) { this.apH = ap.offsetHeight * za; this.apCv = cv ? [cv.offsetWidth, cv.offsetHeight * za] : [0, 0]; }
    const apFull = this.apH || col * zh * 0.9, [cvW, cvH] = this.apCv || [col - 24, (col - 24) * 9 / 16 * za];
    const cvMin = Math.min(cvH, 100 * za);
    let apH = apOn ? apFull : 0;
    if (map) {
      const zm = zoom(map), mcv = $('#minimap');
      set(map, 'top', `${Math.round((topR - hud.top) / zm)}px`); set(map, 'bottom', 'auto');
      set(map, 'width', `${col}px`);
      if (!map.classList.contains('collapsed') && !map.classList.contains('no-room') && mcv && mcv.offsetWidth) {
        this.mapHead = [map.offsetHeight - mcv.offsetHeight, map.offsetWidth - mcv.offsetWidth];
      }
      const [head, padX] = this.mapHead || [44, 26];
      const need = (map.classList.contains('collapsed') ? head : head + (col - padX) * 500 / 860) * zm;
      // le plan garde sa taille ; l'image de l'aide à l'approche se réduit d'abord, puis le plan se retire le temps de l'aide
      let over = topR + need + (apOn ? g + apH : 0) - botR;
      if (over > 0 && apOn) { const d = Math.min(over, cvH - cvMin); apH -= d; over -= d; }
      map.classList.toggle('no-room', over > 0);
      if (over > 0 && apOn) apH = Math.min(apFull, botR - topR);
    }
    if (ap && apOn) {
      if (apH < apFull - 1 && cv) { const h = Math.max(cvMin, cvH - (apFull - apH)); cv.style.width = `${Math.round(cvW * h / cvH)}px`; cv.style.margin = '4px auto 8px'; }
      set(ap, 'left', ''); set(ap, 'right', ''); set(ap, 'top', '');   // marges de la grille (CSS), comme la Stabilité
      set(ap, 'bottom', botR < H - m ? `${Math.round((hud.bottom - botR) / za)}px` : '');
    }
  }

  onPadChange(e) {
    if (e && e.gamepad && !/pupitre/i.test(e.gamepad.id)) {
      const name = e.gamepad.id.replace(/\s*\(.*\)\s*$/, '').trim() || 'Manette';
      if (e.type === 'gamepadconnected') setPadFamily(familyOf(e.gamepad));   // marquages Xbox ou PlayStation
      this.flash(e.type === 'gamepadconnected' ? `Manette connectée : ${name}. ${this.pauseBtn()} : pause.` : `Manette débranchée : ${name}. Le clavier et la souris restent actifs.`);
      if (e.type !== 'gamepadconnected' && this.mode === 'play') this.pause();   // manette débranchée en conduite : pause
    }
    const pad = this.padConnected();
    document.body.classList.toggle('pad', pad);
    if (this.mode === 'play') this.renderControls();
  }

  // Inverseur choisi au tableau de bord (clavier et souris) : un cran dans le sens choisi, comme ↑ ou ↓ ;
  // Neutre retire les crans. Changer de sens en roulant : le chariot s'arrête d'abord (neutre).
  setGear(gr) {
    if (this.mode !== 'play' || this.auto) return;
    const inp = this.input, v = this.fl ? this.fl.v : 0;
    const dir = gr === 'AV' ? 1 : gr === 'AR' ? -1 : 0;
    const moving = Math.abs(v) > 0.15 ? Math.sign(v) : 0;
    if (!dir || (moving && moving !== dir)) inp.kbNotch = 0;
    else if (Math.sign(inp.kbNotch) !== dir) inp.kbNotch = dir;
    inp.kbBrakeKey = null;
    inp.kbThr = inp.kbNotch / KB_SPEEDS.length;
    this.sfx.init();
  }

  // bouton de la pause, tel qu'imprimé sur la manette branchée (« Bouton Menu ☰ », « Bouton Options »)
  pauseBtn() { const n = buttonOf('pause').name; return n.charAt(0).toUpperCase() + n.slice(1); }

  // Panneau Commandes : replié ou déplié comme les autres panneaux (Tab ou ▾ / ▸ dans son titre)
  get ctrlVisible() { const c = $('#ctrl-card'); return !!c && !c.classList.contains('collapsed'); }

  toggleControls() { if (this.drawerSync && this.drawerSync['ctrl-card']) this.drawerSync['ctrl-card'](); }

  ctx() { return { world: this.world, fl: this.fl, data: this.data }; }

  runStepStart() {
    const s = this.steps[this.stepIdx];
    if (s && s.onStart) s.onStart(this.ctx());
  }

  updateSteps() {
    if (!this.steps || this.safety.failed) return;
    const s = this.steps[this.stepIdx];
    if (!s) return;
    this.data.hint = '';
    // fourches posées mais mât penché vers l'arrière : dire le geste qui manque (demande 101)
    if (/Posez les fourches au sol/.test(s.text) && this.fl.forkY < 0.05 && !this.fl.carried && this.fl.tilt >= Math.PI / 180) {
      this.data.hint = 'Les fourches penchent vers l\'arrière. Inclinez le mât vers l\'avant (G).';
    }
    if (s.check(this.ctx())) {
      if (s.onDone) s.onDone(this.ctx());
      this.stepIdx++;
      this.sfx.ding();
      this.logPast(this.devText(s.text), 'done');
      if (this.stepIdx >= this.steps.length) {
        if (this.ex.free) { this.data.hint = 'Pour voir votre bilan, choisissez Terminer, en haut à droite.'; return; }
        this.completed = true;
        // démonstration : la fenêtre de fin attend la fin du plan et de la phrase en cours (autoEndCheck, demande 282)
        if (this.auto) { this.autoStepsDone = true; return; }
        setTimeout(() => this.mode === 'play' && this.finish(), 900);
        return;
      }
      this.runStepStart();
      // nouvelle destination ou nouvelle charge à déplacer (demande 281) : la caméra ne bouge pas ; message, plan, consigne
      const sig = this.objSig();
      if (sig && sig !== this.objLast) { this.objLast = sig; if (!this.auto) this.cueDest(); }
    }
  }

  // Signature de l'objectif en cours (destination, sinon charges à prendre) : le plan « Objectif » se joue quand elle change
  objSig() {
    const d = this.nextDest(), r = (v) => Math.round(v * 2) / 2;
    if (d) return `${r(d.x)},${r(d.z)},${r(d.y || 0)}`;
    const arr = this.targetArrows();
    return arr.length ? arr.map((a) => `${r(a.x)},${r(a.z)}`).join('|') : null;
  }

  // Nouvelle destination (demande 281, les quatre formations) : la caméra ne bouge pas (le plan « Objectif » se joue
  // seulement au départ). À la place : un court message avec le pictogramme de la cible (toast, ico 'target') ; sur le
  // plan, la cible pulse plus fort pendant 3 s (destCue, drawMinimap) ; la consigne « À faire maintenant » s'allume
  // une fois (.comm-now.dest-new ; .dest-still, sans mouvement, avec « Réduire les animations » ou « Figer les animations »).
  cueDest() {
    const d = this.nextDest();
    this.toast(d && d.label ? `Prochaine destination : ${d.label}` : 'Prochaine destination : la cible du plan', 'info', undefined, 'target');
    this.destCue = performance.now() + 3000;
    const el = $('#hud-steps .comm-now');
    if (!el) return;
    const still = this.motionStill();
    el.classList.remove('dest-new', 'dest-still');
    void el.offsetWidth;   // rejoue l'animation si deux destinations se suivent
    el.classList.add('dest-new');
    el.classList.toggle('dest-still', still);
    clearTimeout(this.destCueT);
    this.destCueT = setTimeout(() => el.classList.remove('dest-new', 'dest-still'), 3000);
  }

  // Animations réduites : réglage « Réduire les animations », « Figer les animations » ou préférence du système
  motionStill() {
    return !!(this.settings.reduceMotion || this.settings.stillIllus || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  }

  // Plan « Objectif » (demande 277) : montrer la charge et sa destination (≈ 3 s), puis revenir derrière le chariot.
  // Une seule fois, au départ du défi (demande 281).
  // Seulement dans les vues extérieures (pas la cabine, ni la vue des fourches). force : sans les conditions d'attente
  playObjectif(force = false) {
    if (this.mode !== 'play' || this.intro || (this.vr && this.vr.active)) return false;
    if (['cab', 'fork'].includes(this.camId())) { this.objCue = null; return false; }
    const sig = this.objSig();
    if (!sig) { this.objCue = null; return false; }
    if (!force) {
      // chariot en marche : attendre l'arrêt (2 s au plus, sinon on laisse)
      const fl = this.fl;
      const I = this.lastInp || {};
      const busy = Math.abs(fl.v) > 0.25 || Math.abs(I.throttle || 0) > 0.1 || Math.abs(I.steer || 0) > 0.25 || I.lift || I.tilt || I.spread;
      if (busy || this.director.shot) { this.objCue.t += this.clockDt || 0.016; if (this.objCue.t > 2) this.objCue = null; return false; }
    }
    this.objCue = null; this.objLast = sig;
    this.director.startShot('objectif');
    return true;
  }

  pause() {
    this.input.resetThrottle();
    if (this.mode !== 'play') return;
    this.mode = 'pause';
    this.showScreen('#pause');
  }

  // Schéma de la manette (en conduite, le jeu se met d'abord en pause)
  showPadHelp() {
    if (this.mode === 'play') this.pause();
    const box = $('#pad-svg');
    if (!box.firstChild) box.innerHTML = '<div class="pad-big">' + padIconsSVG() + padCardHTML(true) + '</div>';
    $('#pad-help').classList.remove('hidden');
    requestAnimationFrame(() => this.fitPadHelp());
  }

  // Schéma de la manette : tient dans la fenêtre (réduction légère), le bouton Fermer reste visible
  fitPadHelp() {
    const m = $('#pad-help .pad-modal'), box = $('#pad-svg');
    if (!m || !box || m.offsetParent === null) return;
    box.style.zoom = '';
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    let lo = 0.4, hi = 1;
    for (let k = 0; k < 8; k++) { const z = (lo + hi) / 2; box.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    box.style.zoom = String(lo);
  }

  resume() {
    if (this.tour && this.tour.on) { this.tour.on = false; if (this.narrator) this.narrator.stop(); }
    this.mode = 'play';
    this.showScreen(null);
    this.clock.getDelta();
  }

  // user : bouton Terminer (la personne peut couper la voix) ; sinon fin automatique
  finish(user = false) {
    if (this.auto) { this.autoEnd(user); return; }
    const ex = this.ex;
    const total = this.steps.length;
    const done = Math.min(this.stepIdx, total);
    const allDone = done >= total;
    const score = this.safety.score;
    const failed = !!this.safety.failed;
    // évaluation formative (demande 275) : aucun seuil, aucun verdict ; le bilan dit ce qui reste à améliorer
    const completed = !failed && (allDone || ex.free);
    // étoiles (demande 123) : un petit défi, en mode Individuel seulement (demande 276) ; 3 = 95 et plus, 2 = 75 et plus
    const solo = !!this.settings.student;
    const stars = completed && !ex.free && solo ? starsFor(score) : 0;
    const best0 = defiStars(this.progress, ex.id);
    const lvl = this.defiGroups().find((g) => g.items.some(([e]) => e === ex));
    const lvlStars = (pr) => (lvl ? lvl.items.reduce((t, [e]) => t + defiStars(pr, e.id), 0) : 0);
    const lvlBefore = lvlStars(this.progress);
    if (completed && !ex.free) {
      this.progressSet('drive');
      // mode Classe : aucun point accumulé, seulement la carte cochée (defisVus)
      if (solo) { this.progress.defis = this.progress.defis || {}; this.progress.defis[ex.id] = Math.max(best0, stars); }
      else { this.progress.defisVus = this.progress.defisVus || {}; this.progress.defisVus[ex.id] = true; }
      try { store.set('progress', this.progress); } catch (e) { /* stockage indisponible */ }
      this.markDefis();
    }
    const lvlMax = lvl ? lvl.items.length * 3 : 0, lvlNow = lvlStars(this.progress);
    const lvlDone = solo && lvl && lvlNow === lvlMax && lvlBefore < lvlMax;
    this.mode = 'report';
    this.fl.engineOn = false;
    this.safety.active = false;
    this.showScreen('#report');
    // aucun point affiché (demande 271) : chaque ligne dit son genre (écart majeur, écart, conseil)
    const kind = (i) => (i.critical ? '<b class="bad">Écart majeur</b>' : i.advice ? 'Conseil' : 'Écart');
    const rows = this.safety.items.map((i) => `<tr><td>${fmtTime(i.t)}</td><td><b>${esc(i.label)}</b>${i.n > 1 ? ` (×${i.n})` : ''}${i.detail ? ' : ' + esc(i.detail) : ''}<div class="rep-why">${esc(i.why)}</div></td><td>${kind(i)}</td></tr>`).join('');
    // titre neutre (demande 275) : un arrêt se dit comme un fait, sans verdict
    const head = failed ? `Exercice arrêté : ${esc(this.safety.failed.label)}` : !allDone && !ex.free ? 'Défi interrompu' : ex.free ? 'Conduite terminée' : 'Défi terminé';
    $('#report-body').innerHTML = `
      <div class="rep-head">
        <div>
          <h2 style="margin:0">${head}</h2>
          <div>${esc(ex.title)}</div>
          <div class="note">Durée : ${fmtTime(this.elapsed)} · Étapes : ${done}/${total}</div>
        </div>
        ${stars ? `<div style="text-align:right"><div class="rep-stars" aria-label="${stars} étoile${stars > 1 ? 's' : ''} sur 3">${starRow(stars)}</div>${stars > best0 && best0 ? '<div class="note">Nouveau record</div>' : ''}${stars < 3 ? '<div class="note">Moins d\'écarts : plus d\'étoiles.</div>' : ''}</div>` : ''}
      </div>
      ${lvlDone ? `<div class="lvl-reward"><span class="lvl-medal" aria-hidden="true">★</span><div><b>Niveau ${esc(lvl.t)} terminé</b><div>${lvlMax} étoiles sur ${lvlMax}</div></div></div>` : ''}
      ${rows ? `<h3>À améliorer (${this.safety.items.length})</h3><table class="rep-table"><tr><th>Temps</th><th>Le bon geste</th><th>Type</th></tr>${rows}</table><p class="note">Un conseil n\'est pas un écart. Chaque conseil s\'affiche une seule fois pendant le défi.</p>` : '<p class="good">Félicitations. La conduite respecte les règles de sécurité, sans écart ni conseil.</p>'}
      ${this.remediationHtml()}
      ${failed && this.safety.failed.code === 'tip' ? '<p class="note"><b>Rappel :</b> si le chariot se renverse, restez assis et attaché, sans sauter. Tenez fermement le volant et penchez-vous du côté opposé à la chute.</p>' : ''}
`;
    // défi terminé : le défi suivant de la liste (même ordre, sans les défis masqués) devient le bouton principal
    const acts = $('#report .modal-actions'), nx = completed ? this.nextDefi(ex) : null;
    let nb = $('#rep-next');
    if (nx) {
      if (!nb) { nb = document.createElement('button'); nb.type = 'button'; nb.id = 'rep-next'; nb.className = 'primary'; acts.appendChild(nb); }
      nb.innerHTML = `Défi suivant : ${esc(nx.title)} ${icon('forward')}`;
      nb.onclick = () => { this.sfx.init(); this.openExercise(nx); };
    } else if (nb) nb.remove();
    const menuBtn = acts.querySelector('[data-act="menu"]');
    if (menuBtn) menuBtn.classList.toggle('primary', !nx);
  }

  // Rétroaction -> remédiation : chaque faute renvoie à la diapositive Sécurité qui l'explique
  remediationHtml() {
    const MAP = {
      no_belt: 'Loi', ejected: 'Loi',
      tip: 'Stabilité', stability: 'Stabilité',
      forward_tip: 'Équilibre', load_fall: 'Équilibre', forks_high: 'Équilibre', tilt: 'Équilibre', overload: 'Équilibre', bad_engage: 'Équilibre', spread_load: 'Charges',
      dock_fall: 'Quai', dock_unsecured: 'Quai', trailer_moved: 'Quai', trailer_speed: 'Quai',
      slope_load: 'Pentes', slope_empty: 'Pentes', slope_turn: 'Pentes', slope_speed: 'Pentes',
      load_wobble: 'Charges',
    };
    const words = [...new Set(this.safety.items.map((i) => MAP[i.code] || (/inspection/.test(i.code) ? null : 'Circulation')).filter(Boolean))];
    if (!words.length) return '';
    this.remedy = words.map((w) => this.theorySlides.findIndex((sl) => sl.w === w)).filter((i) => i >= 0);
    return `<div class="remedy"><b>À revoir avant de recommencer :</b> ${this.remedy.map((i) => `<button data-act="remedy" data-slide="${i}">${icon('replay')} ${esc(this.theorySlides[i].w)}</button>`).join('')}</div>`;
  }

  // ------------------------------------------------------------- Démos
  // Démonstrations tirées d'exemples vécus (consignes : .claude/skills/formation-ecran/SKILL.md, § 3 bis ;
  // données : src/demos.js). Passages : conduite risquée, à vitesse réelle et en silence → [reprise avec
  // arrêts sur image, limitée à la fenêtre des moments clés : demo.reprise] → bonnes pratiques de conduite (légendes dites) →
  // à retenir → écran de fin. Mise en page : description à gauche, film à droite, lecteur sous le film.
  // Une « attente » (demoHold) fige le film : arrêt sur image, ou fin de phrase du narrateur avant la suite.
  // Le narrateur termine toujours sa phrase (file d'attente) ; rien ne la coupe, sauf l'enseignant (lecteur).
  startDemo(demo, wait = false) {
    this.ensure3D();
    this.demoOpen = demoOpenVoice(demo, DEMOS.indexOf(demo)) + ' ' + DEMO_VOICE.observe;
    this.sfx.init();
    this.narrator.stop();
    this.demo = demo;
    this.world.root.visible = true; this.world.exGroup.visible = true;
    this.mode = 'demo';
    document.body.classList.add('demo');
    this.showScreen(null);
    ['#hud', '#demo-cap', '#demo-side', '#demo-film', '#demo-strip'].forEach((s) => $(s).classList.remove('hidden'));
    $$('#demo-strip [data-demo]').forEach((b) => b.classList.toggle('on', +b.dataset.demo === DEMOS.indexOf(demo)));
    this.safety.active = false;
    const bad = demo.phases.findIndex((ph) => ph.kind === 'bad'), good = demo.phases.findIndex((ph) => ph.kind === 'good');
    this.demoRuns = [{ i: bad, kind: 'bad' }];
    if (demo.reprise) this.demoRuns.push({ i: bad, kind: 'replay' });
    this.demoRuns.push({ i: good, kind: 'good' });
    // voix : précharge les enregistrements des phrases de la démonstration
    if (this.settings.narration) this.narrator.prepare(this.demoTexts(demo));
    this.demoPaused = false;
    this.demoRetenir = false;
    document.body.classList.toggle('demo-noeq', demo.equilibre === false);
    // instants des arrêts sur image (repères sur la barre du lecteur) : passage simulé en silence
    this.demoStopMarks = this.findStopMarks();
    this.buildTimeline();
    this.demoLayoutKey = null;
    this.layoutDemo();   // après le lecteur : sa hauteur place le film et le texte
    if (document.fonts) document.fonts.ready.then(() => { this.demoLayoutKey = null; if (this.mode === 'demo') this.layoutDemo(); });
    if (wait) {
      // page Prévention : la situation est prête, en pause à son début ; « Lancer » ou Espace la démarre
      this.demoArmed = true;
      this.demoPaused = true;
      document.body.classList.add('demo-wait');
      $('#demo-go').classList.remove('hidden');
      this.runIdx = 0;
      this.demoSilent = true;
      this.startDemoPhase(this.demoRuns[0].i, this.demoRuns[0].kind);
      this.demoStep(1 / 120);   // tableaux du chariot remplis dès l'affichage
      this.demoSilent = false;
      this.sideSync();
      this.playBtnSync();
      this.syncTimeline();
      return;
    }
    this.demoWaitOff();
    this.playBtnSync();
    this.startRun(0);
  }

  demoWaitOff() {
    this.demoArmed = false;
    document.body.classList.remove('demo-wait');
    const b = $('#demo-go');
    if (b) b.classList.add('hidden');
  }

  // Page Prévention en disposition large (cartes en haut, texte, film) : écran d'ordinateur ou TVI
  demoPageOn() {
    const b = document.body.classList;
    return !b.contains('mobile') && !b.contains('phone-ui') && innerWidth > 1000 && innerWidth - this.navWidth() >= innerHeight * 1.1;
  }

  // La page (grand écran) ou la liste de cartes (écran étroit) selon la forme actuelle de l'écran
  demoPageCheck() {
    const on = this.demoPageOn();
    if (this.mode === 'demo' && this.demoArmed && !on) this.quitDemo(true);
    else if (this.mode === 'menu' && this.currentTab === 'demo' && on) { this.quietIntro = true; this.selectTab('demo'); this.quietIntro = false; }
  }

  // Ouvre la page Prévention : la situation choisie (sinon la première pas encore vue), prête à lancer
  openDemoPage() {
    const P = this.progress || {};
    const d = this.demoPick || DEMOS.find((x) => !(P.demos && P.demos[x.id])) || DEMOS[0];
    this.demoPick = null;
    this.startDemo(d, true);
  }

  // Toutes les phrases dites pendant une démonstration (préchargement des enregistrements)
  demoTexts(d) {
    const good = d.phases.find((ph) => ph.kind === 'good');
    return [demoOpenVoice(d, DEMOS.indexOf(d)), ...Object.values(DEMO_VOICE), ...(d.stops || []).map((s) => s.say),
      ...(good ? good.segments.map((sg) => sg.cap).filter(Boolean) : []), lessonVoice(d)];
  }

  // Passage avec arrêts sur image : la reprise (action rapide) ou le premier passage (action lente)
  stopsIn(run) { return run.kind === 'replay' || (run.kind === 'bad' && !this.demo.reprise); }

  // Fenêtre de la reprise (demande 213) : début (0,4 s de contexte avant le premier moment clé), fin et vitesse,
  // en secondes depuis le début de l'action. Les autres passages : toute la scène, à vitesse réelle.
  runWin(kind) {
    const w = kind === 'replay' && this.demo.reprise;
    return w ? { from: Math.max(0, w.de - 0.4), to: w.a, speed: w.vitesse || 1 } : { from: 0, to: Infinity, speed: 1 };
  }

  // La reprise est finie : fin de sa fenêtre atteinte et tous ses arrêts sur image faits
  winOver() {
    return this.demoReplay && (this.runTime || 0) >= this.runWin('replay').to - 1e-6 && this.stopIdx >= ((this.demo.stops || []).length);
  }

  findStopMarks() {
    const marks = {};
    this.demoSilent = true;
    this.demoRuns.forEach((run, r) => {
      if (!this.stopsIn(run)) return;
      this.runIdx = r;
      this.startDemoPhase(run.i, run.kind);
      this.stopLog = [];
      let guard = 0;
      while (this.demoPhase.segments[this.segIdx] && !this.winOver() && guard++ < 4000) this.demoStep(1 / 60);
      const off = this.runWin(run.kind).from;
      marks[r] = this.stopLog.map((t) => t - off);
      this.stopLog = null;
    });
    this.demoSilent = false;
    return marks;
  }

  startRun(r) {
    if (this.demoArmed) this.demoWaitOff();
    this.runIdx = r;
    const run = this.demoRuns[r];
    this.demoHold = null;
    this.demoRetenir = false;
    // la voix présente le passage pendant que le film démarre
    if (!this.demoSilent) {
      if (run.kind === 'bad') {
        this.demoOpen = demoOpenVoice(this.demo, DEMOS.indexOf(this.demo)) + ' ' + DEMO_VOICE.observe;
        this.demoSay(demoOpenVoice(this.demo, DEMOS.indexOf(this.demo)));
        this.demoSay(DEMO_VOICE.observe);
      } else this.demoSay(run.kind === 'replay' ? DEMO_VOICE.toReplay : DEMO_VOICE.toGood);
    }
    this.startDemoPhase(run.i, run.kind);
  }

  startDemoPhase(i, kind) {
    const ph = this.demoPhase = this.demo.phases[i];
    const app = this;
    this.demoPhaseIdx = i;
    this.demoKind = kind;
    this.demoReplay = kind === 'replay';
    this.stopsOn = this.stopsIn({ kind });
    this.stopIdx = 0;
    this.stopsSeen = [];
    this.demoHold = null;
    this.demoMark = null;
    this.demoCap = '';
    // début de l'action : après le segment de présentation (la reprise commence directement à l'action)
    this.actionStart = this.demoReplay ? 0 : ph.segments.filter((sg) => sg.intro).reduce((t, sg) => t + sg.d, 0);
    this.demoAcc = 0;
    this.runTime = 0;
    const ctx = this.demoCtx = {
      world: this.world, fl: this.fl, scene: this.scene, state: {}, time: 0,
      get sfx() { return app.demoSilent ? null : app.sfx; },   // pas de bruit pendant un déplacement dans le film
      jump: (k) => {
        this.segIdx = typeof k === 'string' ? ph.segments.findIndex((s) => s.id === k) : k;
        this.segT = 0; this.enterSeg();
      },
      horn: (d) => { this.hornUntil = this.demoT + d; },
    };
    this.demoT = 0;
    this.hornUntil = 0;
    ph.setup(ctx);
    // mise en place visible tout de suite (fourches, mât, charge)
    this.fl.updateCarried();
    this.fl.syncMesh();
    this.demoHeading = this.fl.h;
    this.demoCam = this.demoReplay && ph.replayCam ? ph.replayCam : ph.cam;
    this.dShot = null;   // gros plan : pas de fondu depuis le passage précédent
    this.curYaw = 0;
    this.camSnap = true;
    this.orbitBase = undefined;
    this.segIdx = 0; this.segT = 0;
    this.enterSeg();
    // reprise : la scène avance sans image ni voix jusqu'au début de sa fenêtre ; les arrêts sur image
    // dus avant ce début (ceinture, hauteur de la charge) se font dès la première image
    const from = this.runWin(kind).from;
    if (from > 0) {
      const silent = this.demoSilent, stops = this.stopsOn;
      this.demoSilent = true; this.stopsOn = false;
      let guard = 0;
      while (this.runTime + 1e-6 < from && ph.segments[this.segIdx] && guard++ < 6000) this.demoStep(Math.min(1 / 60, from - this.runTime));
      this.demoSilent = silent; this.stopsOn = stops;
      this.camSnap = true;
      if (!silent) { const seg = ph.segments[this.segIdx]; if (seg && seg.cap) this.demoCap = seg.cap; }
    }
    if (!this.demoSilent) this.updateCamera(0.016, false); // caméra en place AVANT tout mouvement
    this.sideSync();
  }

  enterSeg() {
    const ph = this.demoPhase;
    while (this.demoReplay && ph.segments[this.segIdx] && ph.segments[this.segIdx].intro) this.segIdx++;
    const seg = ph.segments[this.segIdx];
    if (!seg) return;
    this.demoCtx.time = 0;
    // Caméra du segment : celle du segment s'il en a une ; sinon la dernière caméra d'un segment
    // non introductif, ou celle de la scène. La caméra d'introduction ne vaut que pour l'intro.
    let cam;
    if (this.demoReplay && seg.replayCam) cam = seg.replayCam;   // caméra propre à ce segment pendant la reprise
    else if (this.demoReplay && ph.replayCam) cam = seg.id === 'impact' && seg.cam ? seg.cam : ph.replayCam;
    else {
      if (this.segIdx === 0 || this.segCamFrom !== ph) { this.segCam = null; this.segCamFrom = ph; }
      if (seg.cam && !seg.intro) this.segCam = seg.cam;
      cam = seg.cam || this.segCam || ph.cam;
    }
    if (cam !== this.demoCam) { this.demoCam = cam; this.camSnap = true; this.orbitBase = undefined; }
    if (seg.cap) this.demoCap = seg.cap;
    // bonnes pratiques de conduite : légendes dites. Conduite risquée : en silence (texte affiché seulement).
    if (this.demoKind === 'good' && seg.cap && !this.demoSilent) this.demoSay(seg.cap);
    if (seg.at) seg.at(this.demoCtx);
    if (!this.demoSilent) this.sideSync();
  }

  updateDemo(dtReal) {
    const ph = this.demoPhase;
    if (!ph) return;
    this.layoutDemo();
    this.syncTimeline();
    if (this.demoPaused) return;                                    // pause de l'enseignant (aussi pendant un arrêt)
    const h = this.demoHold;
    if (h) {
      if (h.stop && !h.started) { if (!this.voiceBusy()) this.beginStop(h); return; }
      if (!this.holdDone(h, dtReal)) return;
      this.demoHold = null;
      this.demoMark = null;
      if (h.then) h.then(); else this.sideSync();
      return;
    }
    this.demoStep(dtReal * this.runWin(this.demoKind).speed);
  }

  // Le narrateur parle encore (phrase en cours ou en attente)
  voiceBusy() { return !!(this.settings.narration && this.narrator.enabled && this.narrator.speaking); }

  // Fin d'une attente : avec la voix, quand la phrase est finie ; sans voix, après le temps de lecture
  holdDone(h, dt) {
    h.t += dt;
    if (this.settings.narration && this.narrator.enabled) {
      if (this.narrator.speaking) { h.quiet = 0; return h.t > 30; }   // garde-fou : voix bloquée
      h.quiet += dt;
      return h.t >= h.min && h.quiet >= 0.3;
    }
    return h.t >= h.read;
  }

  // Fige le film : type 'stop' (arrêt sur image) ou 'voice' (fin de phrase), puis then()
  demoWait(type, read, then = null, min = 0) {
    this.demoHold = { type, t: 0, quiet: 0, min, read, then };
  }

  // Une tranche de simulation de la démonstration (dt en temps simulé). Sert à la lecture et au
  // déplacement dans le film (passage rejoué en silence depuis son début).
  demoStep(dt) {
    const ph = this.demoPhase;
    const seg = ph.segments[this.segIdx];
    if (seg && !this.winOver()) {
      this.demoT += dt;
      this.runTime = (this.runTime || 0) + dt;
      const I = (typeof seg.in === 'function' ? seg.in(this.demoCtx) : seg.in) || {};   // fonction : conduite suivie (src/demos.js, aim)
      const fl = this.fl;
      let throttle = I.throttle || 0;
      if (I.speed !== undefined) throttle = clamp((I.speed - fl.v) * 1.5, -1, 1);
      const inp = { throttle, steer: I.steer || 0, brake: I.brake || 0, lift: I.lift || 0, tilt: I.tilt || 0, analogSteer: !!I.fastSteer, analogLift: true };   // fastSteer : volant tourné vite (main sur la boule)
      fl.horn = this.demoT < this.hornUntil;
      if (fl.horn) { fl.lastHorn = fl.time; this.demoCtx.state.horned = true; }
      // pas de physique fixe (1/120 s) : même résultat à chaque lecture, quel que soit l'écran
      const H = 1 / 120;
      this.demoAcc = (this.demoAcc || 0) + dt;
      fl.demoPhys = true;   // démonstrations : physique avec laquelle elles ont été réglées
      while (this.demoAcc >= H) { fl.update(H, inp, this.world); this.demoAcc -= H; }
      this.demoCtx.time += dt;
      if (seg.every) seg.every(this.demoCtx, dt);
      this.segT += dt;
      this.world.update(dt, this.fl);
      if (this.stopsOn) this.checkStop();
      if (this.demoHold) return;                                    // arrêt sur image : le film est figé ici
      if (this.segT >= seg.d && this.demoPhase === ph && ph.segments[this.segIdx] === seg) this.segEnd();
    } else if (!this.demoSilent) this.endRun();
  }

  // Arrêt sur image dû ? (dans l'ordre de la chaîne de causes)
  checkStop() {
    const s = this.demo.stops && this.demo.stops[this.stopIdx];
    if (!s) return;
    const c = this.demoCtx, seg = this.demoPhase.segments[this.segIdx];
    const due = s.when ? s.when(c) : s.seg ? !!(seg && seg.id === s.seg && this.segT >= (s.after || 0)) : this.runTime - this.actionStart >= s.t;
    if (!due) return;
    this.stopIdx++;
    if (this.stopLog) this.stopLog.push(this.runTime);
    if (this.demoSilent) { this.stopsSeen.push(s); return; }
    // sans narration : environ 3 s par arrêt, ou le temps de lecture
    // gros plan : il reste au moins 1 s après la phrase ; sinon 0,6 s (demande 283 : droit au fait)
    const shot = s.shot && typeof s.shot === 'object';
    this.demoWait('stop', Math.max(shot ? 3 : 2.5, s.say.length / 15), null, shot ? 1.0 : 0.6);
    this.demoHold.stop = s;
    // une phrase en cours (annonce de la reprise) se termine d'abord ; l'arrêt commence ensuite
    if (!this.voiceBusy()) this.beginStop(this.demoHold);
  }

  // Début de l'arrêt sur image : repère, phrase du narrateur, texte de gauche
  beginStop(h) {
    h.started = true; h.t = 0; h.quiet = 0;
    this.stopsSeen.push(h.stop);
    this.demoMark = h.stop.target;
    this.demoSay(h.stop.say);
    this.sideSync();
  }

  // Fin d'un segment. Présentation et bonnes pratiques : le narrateur finit sa phrase avant la suite.
  segEnd() {
    const ph = this.demoPhase, seg = ph.segments[this.segIdx], next = ph.segments[this.segIdx + 1];
    const advance = () => { this.segIdx++; this.segT = 0; if (this.segIdx < ph.segments.length) this.enterSeg(); else this.sideSync(); };
    if (!this.demoSilent) {
      const spoken = (seg.intro && this.demoKind !== 'replay') || (this.demoKind === 'good' && (!next || next.cap));
      // sans voix : la présentation reste affichée le temps de la lire
      const read = seg.intro && this.demoKind === 'bad' ? Math.max(0, (this.demoOpen || '').length / 15 - seg.d) : 0;
      if (spoken && (this.voiceBusy() || (!this.settings.narration && read > 0))) { this.demoWait('voice', read, advance); return; }
    }
    advance();
  }

  // Fin d'un passage : on enchaîne tout de suite (pas de temps mort)
  endRun() {
    const next = this.demoRuns[this.runIdx + 1];
    const go = () => (this.demoKind === 'good' || !next ? this.startRetenir() : this.startRun(this.runIdx + 1));
    if (this.voiceBusy()) this.demoWait('voice', 0, go); else go();
  }

  // À retenir : une phrase, sur l'image de la bonne pratique, puis l'écran de fin
  startRetenir() {
    this.demoRetenir = true;
    const t = lessonVoice(this.demo);
    this.demoSay(t);
    this.demoWait('voice', Math.max(3, t.length / 15), () => { this.demoRetenir = false; this.endDemo(); }, 1.0);
    this.sideSync();
  }

  // Texte de la situation. Grand écran : bande sous le film avec l'étiquette discrète du temps en cours et la
  // phrase en cours en gros ; le texte complet (bouton ☰) s'ouvre au-dessus de la bande. Écran plus étroit :
  // colonne avec tout ce qui a été montré, par partie (situation dangereuse, moments clés, méthode sécuritaire,
  // à retenir) ; la ligne en cours est en évidence. Pas d'étiquette « Conséquence » (dernier arrêt : texte en rouge).
  sideSync() {
    const d = this.demo;
    if (!d || !$('#demo-side')) return;
    const k = DEMOS.indexOf(d), seen = this.stopsSeen || [];
    const stopOn = this.demoHold && this.demoHold.type === 'stop';
    let badge = 'Situation dangereuse', cls = 'bad';
    if (this.demoRetenir) { badge = 'À retenir'; cls = 'good'; }
    else if (this.demoKind === 'good') { badge = 'Méthode sécuritaire'; cls = 'good'; }
    else if ((this.stopsOn && seen.length) || this.demoReplay) { badge = 'Les moments clés'; cls = 'key'; }
    $('#ds-num').textContent = `Situation ${k + 1} sur ${DEMOS.length}`;
    const b = $('#ds-badge');
    if (b.textContent !== badge) { b.textContent = badge; b.className = 'ds-tag ' + cls; }
    $('#ds-title').textContent = d.title;
    const rk = $('#ds-risk');
    if (rk) rk.innerHTML = d.risk ? `<b>Risque :</b> ${esc(d.risk)}` : '';
    const sr = $('#ds-src');   // source du cas (rapport d'enquête de la CNESST ou revue Prévention au travail)
    if (sr) sr.textContent = d.source || '';
    // parties déjà vues : d'après le passage en cours (les passages précédents sont complets)
    const runs = this.demoRuns || [], r = this.runIdx || 0;
    const caps = (kind, upto) => {
      const ph = d.phases.find((x) => x.kind === kind);
      const out = [];
      if (!ph) return out;
      ph.segments.forEach((sg, i) => { if (sg.cap && i <= upto && out[out.length - 1] !== sg.cap) out.push(sg.cap); });
      return out;
    };
    const short = (t) => t.replace(/^Dans la situation que nous venons d'observer, (\S)/, (m, c) => c.toUpperCase());
    const parts = [];
    const runOf = (kind) => runs.findIndex((x) => x.kind === kind);
    const rBad = runOf('bad'), rGood = runOf('good');
    const rStops = runs.findIndex((x) => this.stopsIn(x));
    // situation dangereuse
    const badUpto = r > rBad ? Infinity : (this.demoKind === 'bad' ? this.segIdx || 0 : -1);
    parts.push({ cls: 'bad', h: 'Situation dangereuse', items: caps('bad', badUpto).map((t) => ({ t })) });
    // les moments clés (et conséquence)
    const stops = r > rStops ? (d.stops || []) : (r === rStops ? seen : []);
    if (r === rStops && this.demoReplay && !seen.length) parts.push({ cls: 'key', h: 'Les moments clés', items: [{ t: DEMO_VOICE.toReplay }] });
    else parts.push({ cls: 'key', h: 'Les moments clés', items: stops.map((x) => ({ t: short(x.say), cons: x.kind === 'consequence' })) });
    // méthode sécuritaire
    const goodUpto = r > rGood || this.demoRetenir ? Infinity : (r === rGood ? this.segIdx || 0 : -1);
    parts.push({ cls: 'good', h: 'Méthode sécuritaire', items: caps('good', goodUpto).map((t) => ({ t })) });
    if (this.demoRetenir && d.retenir) parts.push({ cls: 'ret', h: 'À retenir', items: [{ t: d.retenir }] });
    // la ligne en cours : la dernière de la partie active
    const active = this.demoRetenir ? 'ret' : (this.demoKind === 'good' ? 'good' : (r === rStops && (seen.length || this.demoReplay) ? 'key' : 'bad'));
    const html = parts.filter((p) => p.items.length).map((p) => `<section class="dl-part ${p.cls}${p.cls === active ? ' act' : ''}"><h4>${p.h}</h4><ul>${p.items.map((it, i) => `<li class="${it.cons ? 'cons' : ''}${p.cls === active && i === p.items.length - 1 ? ' on' : ''}${p.cls === active && i === p.items.length - 1 && stopOn ? ' now' : ''}">${esc(it.t)}</li>`).join('')}</ul></section>`).join('');
    // phrase en cours (bande sous le film) : la dernière ligne de la partie active ; moments clés : son numéro
    const ap = parts.find((p) => p.cls === active && p.items.length);
    const cur = ap ? ap.items[ap.items.length - 1] : null;
    const num = ap && ap.cls === 'key' && stops.length ? ap.items.length : 0;
    const line = $('#ds-line');
    const lh = cur ? `${num ? `<b class="ds-n">${num}</b>` : ''}${esc(cur.t)}` : esc(d.summary || '');
    if (line && line.dataset.h !== lh) { line.innerHTML = lh; line.dataset.h = lh; line.classList.toggle('cons', !!(cur && cur.cons)); }
    const log = $('#ds-log');
    if (log && log.dataset.h !== html) {
      log.innerHTML = html; log.dataset.h = html;
      const on = log.querySelector('li.on');
      if (on) on.scrollIntoView({ block: 'nearest' });
    }
    document.body.classList.toggle('demo-hold', !!stopOn);
  }

  // Texte complet de la situation (page Prévention, grand écran) : ouvert au-dessus de la bande, ou fermé
  demoLogToggle(on = !document.body.classList.contains('demo-logopen')) {
    document.body.classList.toggle('demo-logopen', on);
    const b = $('#ds-more');
    if (b) b.setAttribute('aria-expanded', String(on));
    const li = on && $('#ds-log li.on');
    if (li) li.scrollIntoView({ block: 'nearest' });
  }

  // ---------------- Mise en page. Page Prévention (grand écran) : vignettes des situations en haut, film sur
  // toute la largeur (16:9 si la hauteur le permet), bande de la phrase en cours, puis le lecteur.
  // Écran plus étroit : description à gauche, film à droite, lecteur sous le film ; téléphone à la verticale :
  // film en haut, lecteur, puis texte.
  layoutDemo() {
    const side = $('#demo-side'), film = $('#demo-film'), cap = $('#demo-cap');
    if (!side || !film || !cap) return;
    const W = innerWidth, H = innerHeight;
    const phone = document.body.classList.contains('phone-ui');
    const top = phone ? Math.round($('#side-nav').getBoundingClientRect().bottom) : 0;
    const nav = this.navWidth();
    const st0 = $('#demo-strip');
    const key = `${W}x${H}x${nav}x${top}x${this.uiScale || 1}x${cap.offsetHeight}x${this.demoPageOn()}x${st0 ? st0.offsetHeight : 0}x${side.offsetHeight}`;
    if (key === this.demoLayoutKey) return;
    this.demoLayoutKey = key;
    // plancher du texte de la page : la taille du texte du menu de gauche
    const np = this.navTextPx();
    document.body.style.setProperty('--demo-min', `${np ? np.toFixed(1) : 0}px`);
    // coordonnées dans #hud (qui peut commencer à droite du menu)
    const hr = $('#hud').getBoundingClientRect(), ox = hr.left, oy = hr.top;
    const put = (e, l, t, w, h) => Object.assign(e.style, { left: `${l - ox}px`, top: `${t - oy}px`, width: `${w}px`, height: h == null ? '' : `${h}px` });
    const g = W < 1000 ? 8 : 16, x0 = Math.max(nav, Math.round(hr.left)) + g, avail = W - x0 - g;
    // espace en hauteur (téléphone ou iPad à la verticale) : le film en haut, le texte dessous
    const portrait = (W <= 800 && H > W) || avail < (H - top) * 0.95;
    document.body.classList.toggle('demo-portrait', portrait);
    // lecteur étroit : la barre prend toute la largeur, les boutons passent dessous
    const wrapCap = (w) => document.body.classList.toggle('demo-wrapcap', w === true || (w !== false && w < 1000));
    if (portrait) {
      $('#demo-strip').classList.add('hidden');
      $('#demo-head').classList.add('hidden');
      document.body.classList.remove('demo-wide');
      wrapCap(avail);
      const fw = avail, fh = Math.round(Math.min(fw * 0.9, (H - top) * 0.5));
      put(film, x0, top + g, fw, fh);
      this.filmVars(x0 - ox, top + g - oy, fw, fh);
      put(cap, x0, top + g + fh + g, fw, null);
      const ct = top + g + fh + g + cap.offsetHeight + g;
      put(side, x0, ct, fw, Math.max(80, H - ct - g));
      return;
    }
    // grand écran : les cartes des situations en haut (mêmes marges que les autres pages), puis le texte
    // (premier tiers) et le film (deux tiers), le lecteur sous le film
    const strip = $('#demo-strip'), wide = !phone && this.demoPageOn();
    if (strip) strip.classList.toggle('hidden', !wide);
    const dh = $('#demo-head');
    if (dh) dh.classList.toggle('hidden', !wide);
    document.body.classList.toggle('demo-wide', wide);
    let x = x0, aw = avail, y0 = top + g, bottom = H - g, gap = g;
    if (wide) {
      const k = this.uiScale || 1, mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
      x = nav + mx; aw = W - x - mx; bottom = H - mb; gap = 12;
      const n = DEMOS.length + 1;   // les situations et la carte Quiz, sur une rangée
      strip.style.setProperty('--ds-n', n);
      const cw = (aw / k - (n - 1) * 8) / n;
      const ph = Math.round(clamp(Math.min(cw / 2.2, H * 0.075 / k), 34, 100));   // vignettes basses : le film garde la place
      strip.style.setProperty('--ds-ph', `${Math.round(ph * k)}px`);
      // en-tête de la section (numéro, titre, objectif), puis les cartes des situations
      dh.classList.toggle('one-line', H / k < 600);   // fenêtre basse : titre et objectif sur une ligne (le film garde sa place)
      Object.assign(dh.style, { left: `${(x - ox) / k}px`, top: `${(mt - oy) / k}px`, width: `${aw / k}px` });
      const hh = Math.round(dh.getBoundingClientRect().height);
      Object.assign(strip.style, { left: `${x - ox}px`, top: `${mt + hh + gap - oy}px`, width: `${aw}px` });
      y0 = mt + hh + gap + Math.round(strip.getBoundingClientRect().height) + gap;
    }
    // films en 1/3 – 2/3 (choix du propriétaire, 20 déc. 2026, les quatre formations) : à l'horizontale, le texte et
    // le lecteur dans le tiers de gauche (le lecteur en bas de la colonne), le film dans les deux tiers de droite, sur
    // toute la hauteur et sans rien par-dessus ; grand écran : sous les cartes des situations, au plus 16:9
    const sideW = Math.round(clamp(aw * (W < 1000 ? 0.36 : 0.33), 230, 760));
    const fl = x + sideW + gap, fw = x + aw - fl;
    wrapCap(true);   // colonne étroite : la barre du temps sur sa ligne, les boutons dessous
    put(cap, x, 0, sideW, null);
    const ch = cap.offsetHeight;
    const fh = wide ? Math.round(Math.max(120, Math.min(fw * 9 / 16, bottom - y0))) : bottom - y0;
    put(film, fl, y0, fw, fh);
    put(side, x, y0, sideW, Math.max(80, fh - ch - gap));
    cap.style.top = `${y0 + fh - ch - oy}px`;
    this.filmVars(fl - ox, y0 - oy, fw, fh, wide ? 560 : 760);
  }

  // Position du film pour les panneaux du chariot (tableau Équilibre, tableau de bord) : variables CSS
  filmVars(l, t, w, h, hRef = 760) {
    const s = document.body.style;
    s.setProperty('--film-l', `${l}px`); s.setProperty('--film-t', `${t}px`);
    s.setProperty('--film-w', `${w}px`); s.setProperty('--film-h', `${h}px`);
    const z = clamp(Math.min(w / 1150, h / hRef), 0.36, 1);
    s.setProperty('--film-z', String(z.toFixed(3)));
    // tableau de bord du film : jamais plus large que l'écran (marge de 8 px de chaque côté, arrondis compris)
    const dash = $('#hud-dash'), hud = $('#hud'), W = window.innerWidth;
    const dw = dash ? dash.offsetWidth : 0;
    const dz = dw > 0 ? Math.min(z, (W - 16) / dw) : z;
    const ox = hud ? hud.getBoundingClientRect().left : 0;
    const half = (dw * dz) / 2, cx = clamp(ox + l + w / 2, 8 + half, Math.max(8 + half, W - 8 - half));
    s.setProperty('--dash-z', String(Math.floor(dz * 1000) / 1000));
    s.setProperty('--dash-cx', `${Math.round(cx - ox)}px`);
  }

  // ------------------------------------------------------------- Gros plans des films (demande 283)
  // Plan en cours : celui de l'arrêt sur image (stop.shot, tant que l'arrêt dure), sinon celui du segment
  // (seg.shot, fenêtre shot.de / shot.a en secondes dans le segment ; premier passage et bonne version, pas la
  // reprise). 'large' = pas de gros plan (le plan large montre l'élément). Données : src/demos.js (PLAN, SIDE, MAST).
  demoShotPlan() {
    if (!this.demo || !this.demoPhase || this.demoRetenir) return null;
    const ok = (p) => (p && typeof p === 'object' ? p : null);
    const h = this.demoHold;
    if (h && h.stop) return ok(h.stop.shot);
    if (this.demoReplay) return null;
    const seg = this.demoPhase.segments[this.segIdx], p = ok(seg && seg.shot);
    if (!p || (p.de != null && this.segT < p.de) || (p.a != null && this.segT >= p.a)) return null;
    return p;
  }

  // Pose du plan : position, point regardé, champ (le point regardé tombe au centre de la zone libre du film : voir applyDemoShot)
  demoShotPose(plan) {
    const c = this.demoCtx, v = (p) => { const r = typeof p === 'function' ? p(c) : p; return r && r.isVector3 ? r.clone() : new THREE.Vector3(r[0], r[1], r[2]); };
    return { pos: v(plan.pos), look: v(plan.look), fov: this.demoWide(plan.fov || 40) };
  }

  // Films en 1/3 – 2/3 : le cadre du film est plus étroit que 16:9. Pour les plans à champ fixe (gros plans, vue de la
  // cabine), le champ vertical s'élargit pour garder le champ horizontal d'un écran 16:9 (plafonné à 75°). Les vues
  // extérieures cadrées par frameDemo tiennent déjà compte des proportions du cadre.
  demoWide(fov) {
    const k = (16 / 9) / (this.camera.aspect || 16 / 9);
    if (this.mode !== 'demo' || k <= 1) return fov;
    return Math.max(fov, Math.min(75, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * k))));
  }

  // Applique le gros plan par-dessus la caméra du segment : fondu de 0,9 s à chaque changement (vers un plan, d'un plan à
  // l'autre, retour à la caméra du segment), depuis l'image affichée. Remis à zéro au début de chaque passage (startDemoPhase).
  applyDemoShot(dt) {
    const cam = this.camera, fl = this.fl, FADE = 0.9;
    const S = this.dShot || (this.dShot = { plan: undefined, t: FADE, from: null, last: null });
    S.base = { pos: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    const plan = this.demoShotPlan();
    // même cadrage (ex. { ...PLAN.face, a: 1.4 } au segment suivant) : pas de nouveau fondu
    const same = plan && S.plan && plan.pos === S.plan.pos && plan.look === S.plan.look;
    if (plan !== S.plan && !same) {
      S.from = S.plan === undefined ? null : S.last;
      S.plan = plan; S.t = 0;
    }
    S.t += dt;
    let pos = S.base.pos, q = S.base.q, fov = S.base.fov;
    if (plan) {
      const P = this.demoShotPose(plan), o = this.scratchCam || (this.scratchCam = new THREE.PerspectiveCamera());
      o.position.copy(P.pos); o.lookAt(P.look);
      pos = P.pos; q = o.quaternion.clone(); fov = P.fov;
    }
    const u = clamp(S.t / FADE, 0, 1), w = S.from ? u * u * (3 - 2 * u) : 1;   // départ et arrivée en douceur
    if (w < 1) { pos = S.from.pos.clone().lerp(pos, w); q = S.from.q.clone().slerp(q, w); fov = lerp(S.from.fov, fov, w); }
    cam.position.copy(pos); cam.quaternion.copy(q); cam.fov = fov;
    // centre optique au centre de la zone libre (comme CamDirector.frameDemo ; la vue cabine n'en a pas)
    const Z = plan && this.demoZone();
    if (Z) cam.setViewOffset(Z.W, Z.H, Z.W / 2 - (Z.l + Z.r) / 2, Z.H / 2 - (Z.t + Z.b) / 2, Z.W, Z.H);
    cam.updateProjectionMatrix();
    S.last = { pos: pos.clone(), q: q.clone(), fov };
    if (plan || (S.from && w < 1)) fl.driver.visible = true;   // le cariste se voit au gros plan (caché en vue cabine)
    if (plan && plan.cab && w > 0.5) fl.driver.visible = false;  // plan des yeux du cariste (cab: true)
    this.demoShotOn = !!plan && w >= 1;   // tests : le gros plan est en place
  }

  // Cadrage du film d'une démonstration (vues extérieures) : le sujet au centre de la zone libre du film.
  // Sujet : le chariot entier (avec la charge levée), l'élément désigné par l'arrêt sur image (objet ou
  // point 3D), le piéton et la charge tombée quand ils sont près du chariot. Voir CamDirector.frameDemo.
  demoFraming(dt, snap) {
    const cam = this.camera, fl = this.fl, c = this.demoCtx;
    this.dcPos = cam.position.clone();
    const Z = this.demoZone(dt, snap);
    if (!Z) return;
    const d = this.director;
    const pts = fl.tipping || Math.abs(fl.roll || 0) > 0.2 ? visPts(fl.rollGroup) : d.flBox(fl);
    const near = (o, r) => { const ps = visPts(o), q = ps.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / 8); return Math.hypot(q.x - fl.x, q.z - fl.z) < r ? ps : null; };
    const st = (c && c.state) || {};
    if (st.ped && st.ped.mesh) { const b = near(st.ped.mesh, 16); if (b) pts.push(...b); }
    if (st.p && st.p.mesh && fl.carried !== st.p) { const b = near(st.p.mesh, 7); if (b) pts.push(...b); }
    const tg = this.demoHold && this.demoHold.started ? this.demoMark : null;
    if (typeof tg === 'function') {
      const o = tg(c);
      if (o && o.isObject3D) pts.push(...visPts(o));
      else if (o) for (const [x, y, z] of [[-0.4, 0, 0], [0.4, 0, 0], [0, -0.3, 0], [0, 0.4, 0], [0, 0, -0.4], [0, 0, 0.4]]) pts.push(new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z));
    }
    d.frameDemo(cam, pts, Z, dt, snap);
  }

  // Zone libre du film (pixels, par rapport au film) : sous le tableau Équilibre ou à sa droite (le plus
  // grand des deux, de forme la plus proche d'un carré), au-dessus de la barre du bas. Mesurée 4 fois par
  // seconde, amortie (pas de saut quand un panneau change de taille).
  demoZone(dt = 0, snap = false) {
    const f = $('#demo-film');
    const F = f && f.getBoundingClientRect();
    if (!F || F.width < 20) return null;
    this.dzT = (this.dzT || 0) - dt;
    if (this.dzT <= 0 || !this.dzRaw || this.dzW !== F.width || this.dzH !== F.height) {
      this.dzT = 0.25; this.dzW = F.width; this.dzH = F.height;
      const vis = (sel) => { const e = $(sel); if (!e) return null; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || e.classList.contains('hidden')) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? r : null; };
      const eq = vis('#hud-bl'), dash = vis('#hud-dash'), m = 8;
      const b = dash && dash.top < F.bottom && dash.top > F.top + F.height * 0.4 ? dash.top - F.top - m : F.height - m;
      let z = { l: m, t: m, r: F.width - m, b };
      if (eq && eq.right > F.left && eq.bottom > F.top) {
        const right = { l: eq.right - F.left + m, t: m, r: F.width - m, b }, below = { l: m, t: eq.bottom - F.top + m, r: F.width - m, b };
        const score = (q) => { const w = q.r - q.l, h = q.b - q.t; return w <= 0 || h <= 0 ? 0 : w * h * Math.sqrt(Math.min(w / h, h / w)); };
        z = score(right) >= score(below) ? right : below;
      }
      this.dzRaw = z;
    }
    const R = this.dzRaw, S = this.dzS || (this.dzS = { ...R });
    const k = snap ? 1 : Math.min(1, dt * 3);
    for (const key of ['l', 'r', 't', 'b']) S[key] += (R[key] - S[key]) * k;
    return { ...S, W: F.width, H: F.height };
  }

  // Rectangle du film à l'écran ; la caméra prend ses proportions
  demoFrame() {
    const f = $('#demo-film');
    if (!f || f.classList.contains('hidden')) return null;
    const b = f.getBoundingClientRect();
    if (b.width < 20 || b.height < 20) return null;
    this.camera.aspect = b.width / b.height;
    this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    return b;
  }

  // Film dessiné seulement dans son cadre ; le reste de l'écran est effacé (gris bleuté SAE)
  renderDemoFrame(b) {
    const r = this.renderer, H = innerHeight;
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
    const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
    r.setClearColor(document.body.classList.contains('theme-nuit') ? 0x12161c : 0xe9eef2, 1);
    r.clear();
    r.setClearColor(cc, ca);
    const x = Math.round(b.left), y = Math.round(H - b.bottom), w = Math.round(b.width), h = Math.round(b.height);
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    r.render(this.scene, this.camera);
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
  }

  // Repère de l'arrêt sur image : cercle rouge animé autour d'un élément de l'interface ou d'un point 3D
  placeDemoMark(b) {
    const el = $('#demo-mark');
    if (!el) return;
    const tg = this.mode === 'demo' ? this.demoMark : null;
    const hide = () => { if (!el.classList.contains('hidden')) el.classList.add('hidden'); };
    if (!tg) { hide(); return; }
    let x, y, w, h;
    if (typeof tg === 'string') {
      const t = document.querySelector(DEMO_HUD[tg] || tg);
      const r = t && t.getBoundingClientRect();
      if (!r || !r.width) { hide(); return; }
      const pad = 8;
      x = r.left - pad; y = r.top - pad; w = r.width + 2 * pad; h = r.height + 2 * pad;
    } else {
      const p = tg(this.demoCtx);
      if (!p || !b) { hide(); return; }
      const v = p.isObject3D ? new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3()) : new THREE.Vector3(p[0], p[1], p[2]);
      v.project(this.camera);
      if (v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) { hide(); return; }
      const sx = b.left + (v.x + 1) / 2 * b.width, sy = b.top + (1 - v.y) / 2 * b.height;
      w = h = clamp(b.width * 0.11, 54, 120);
      x = sx - w / 2; y = sy - h / 2;
    }
    const hr = $('#hud').getBoundingClientRect();
    x -= hr.left; y -= hr.top;
    Object.assign(el.style, { left: `${Math.round(x)}px`, top: `${Math.round(y)}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
    el.classList.toggle('world', typeof tg !== 'string');
    el.classList.remove('hidden');
  }

  // ---------------- Ligne du temps de la démonstration (comme un film : pause, avancer, reculer)
  runDuration(r = this.runIdx) {
    const run = this.demoRuns[r], ph = this.demo.phases[run.i], w = this.runWin(run.kind);
    const full = ph.segments.filter((sg) => !(run.kind === 'replay' && sg.intro)).reduce((t, sg) => t + sg.d, 0);
    return (Math.min(full, w.to) - w.from) / w.speed;
  }

  // Durée de chaque passage et instant de début de chaque passage dans la démonstration entière
  demoTimes() {
    if (this.dtCache && this.dtCache.runs === this.demoRuns) return this.dtCache.v;
    const durs = this.demoRuns.map((_, r) => this.runDuration(r));
    const starts = []; let t = 0;
    for (const d of durs) { starts.push(t); t += d; }
    this.dtCache = { runs: this.demoRuns, v: { durs, starts, total: t } };
    return this.dtCache.v;
  }

  demoPos() {
    const { durs, starts, total } = this.demoTimes();
    if (this.demoRetenir) return total;
    const w = this.runWin(this.demoRuns[this.runIdx].kind);
    return starts[this.runIdx] + Math.min(durs[this.runIdx], ((this.runTime || 0) - w.from) / w.speed);
  }

  // Aller à l'instant T de la démonstration entière (tous passages confondus)
  seekGlobal(T) {
    const { durs, starts, total } = this.demoTimes();
    T = clamp(T, 0, Math.max(0, total - 0.05));
    let r = 0;
    while (r + 1 < starts.length && T >= starts[r + 1]) r++;
    this.runIdx = r;
    this.seekDemo(Math.min(durs[r], T - starts[r]));
  }

  // Étapes du lecteur : début de chaque passage et chaque arrêt sur image (un peu avant, pour qu'il se refasse)
  demoSteps() {
    const { starts } = this.demoTimes(), pts = [];
    starts.forEach((t0, r) => { pts.push(t0); for (const t of this.demoStopMarks[r] || []) pts.push(Math.max(t0, t0 + t - 0.05)); });
    return [...new Set(pts.map((t) => Math.round(t * 100) / 100))].sort((x, y) => x - y);
  }

  // Lecteur de la démonstration : une seule barre, comme un lecteur vidéo.
  //  ↺ revoir depuis le début ; ⏮ / ⏭ étape précédente / suivante (passage ou arrêt sur image) ;
  //  ⏯ lecture / pause (Espace). Chaque partie de la barre (Méthode sécuritaire comprise) se choisit d'un clic.
  //  La barre est divisée en passages colorés ; les petits traits rouges marquent les arrêts sur image.
  //  Reculer avant un arrêt sur image le rejoue. Flèches gauche et droite du clavier : 5 s.
  buildTimeline() {
    const el = $('#demo-tl');
    if (!el) return;
    const k = DEMOS.indexOf(this.demo), n = DEMOS.length;
    const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
    const label = { bad: 'Situation dangereuse', replay: 'Les moments clés', good: 'Méthode sécuritaire' };
    const { durs } = this.demoTimes();
    const ticks = (r) => (this.demoStopMarks[r] || []).map((t) => `<b class="dtl-stop" style="left:clamp(5px, ${(100 * Math.min(1, t / durs[r])).toFixed(1)}%, calc(100% - 5px))"></b>`).join('');
    el.innerHTML = `<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="replay" title="Revoir depuis le début" aria-label="Revoir">${svg('M12 5a7 7 0 1 1-6.6 4.7l1.9.7A5 5 0 1 0 12 7v3L7.5 6 12 2z')}</button>
        <button class="dtl-btn" data-tl="sprev" title="Étape précédente" aria-label="Étape précédente">${svg('M6 5h2v14H6zM20 5v14L9 12z')}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Pause (Espace)" aria-label="Pause"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="snext" title="Étape suivante" aria-label="Étape suivante">${svg('M16 5h2v14h-2zM4 5v14l11-7z')}</button>
      </div>
      <div class="dtl-track">
        <div class="dtl-segs">${this.demoRuns.map((run, r) => `<button class="dtl-seg ${run.kind}" data-run="${r}" style="flex:${durs[r].toFixed(2)}" title="${r + 1}. ${label[run.kind]}"><i>${ticks(r)}</i><span>${label[run.kind]}</span></button>`).join('')}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la démonstration">
      </div>
      <span id="dtl-time" class="dtl-time">0:00</span>
      <span class="dtl-dn" title="${esc(this.demo.title)}">Situation ${k + 1} / ${n}</span>`;
    const at = (sel, f) => el.querySelector(sel).addEventListener('click', f);
    const step = (d) => {
      if (this.demoArmed) { this.setDemoPaused(false); return; }
      const pos = this.demoPos(), pts = this.demoSteps();
      const t = d < 0 ? [...pts].reverse().find((x) => x < pos - 1) : pts.find((x) => x > pos + 0.2);
      if (t == null) { if (d > 0) { this.narrator.stop(); this.endDemo(); } else this.seekGlobal(0); return; }
      this.seekGlobal(t);
    };
    at('[data-tl="replay"]', () => { if (this.demoArmed) { this.setDemoPaused(false); return; } this.seekGlobal(0); this.setDemoPaused(false); });
    at('[data-tl="sprev"]', () => step(-1));
    at('[data-tl="snext"]', () => step(1));
    at('[data-tl="play"]', () => this.setDemoPaused(!this.demoPaused));
    el.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => { this.narrator.stop(); this.startRun(+b.dataset.run); this.setDemoPaused(false); }));
    const r = $('#dtl-range');
    let wasPaused = false, pending = null;
    r.addEventListener('pointerdown', () => { wasPaused = this.demoPaused; this.tlDrag = true; this.setDemoPaused(true); });
    r.addEventListener('input', () => {
      pending = +r.value;
      requestAnimationFrame(() => { if (pending !== null) { this.seekGlobal(pending); pending = null; } });
    });
    const release = () => { if (!this.tlDrag) return; this.tlDrag = false; this.setDemoPaused(wasPaused); };
    r.addEventListener('pointerup', release);
    r.addEventListener('change', release);
  }

  syncTimeline() {
    const r = $('#dtl-range');
    if (!r || !this.demoRuns) return;
    const { total } = this.demoTimes(), pos = this.demoPos();
    const mx = total.toFixed(2);
    if (r.max !== mx) r.max = mx;
    if (!this.tlDrag) { const v = String(Math.min(total, pos)); if (r.value !== v) r.value = v; }
    const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    const tt = `${mmss(pos)} / ${mmss(total)}`;
    const te = $('#dtl-time');
    if (te.textContent !== tt) te.textContent = tt;
    // segments et état de lecture : seulement quand ils changent
    const st = `${this.runIdx}|${!!this.demoPaused}`;
    if (this.tlState === st && this.tlEl === r) return;
    this.tlState = st; this.tlEl = r;
    $$('#demo-tl .dtl-seg').forEach((b) => b.classList.toggle('on', +b.dataset.run === this.runIdx));
    $('#demo-tl').classList.toggle('paused', !!this.demoPaused);
  }

  // Pause de l'enseignant : le film ET la voix s'arrêtent là où ils sont, puis reprennent au même endroit
  setDemoPaused(p) {
    if (!p && this.demoArmed) {
      // premier lancement depuis la page : la voix de la page s'arrête, la situation commence
      this.demoWaitOff();
      this.narrator.stop();
      this.demoPaused = false;
      this.startRun(0);
      this.playBtnSync();
      this.syncTimeline();
      return;
    }
    this.demoPaused = p;
    if (p) this.narrator.pause(); else this.narrator.resume();
    this.playBtnSync();
    this.syncTimeline();
  }

  playBtnSync() {
    const p = !!this.demoPaused, b = $('#demo-tl [data-tl="play"]');
    if (b) { b.title = p ? 'Lecture (Espace)' : 'Pause (Espace)'; b.setAttribute('aria-label', p ? 'Lecture' : 'Pause'); }
  }

  // Aller à l'instant t (secondes du passage) : on rejoue le passage depuis son début, sans voix ni rendu.
  // Les arrêts sur image d'avant t sont passés ; ceux d'après t se refont quand le film les atteint.
  seekDemo(t) {
    const run = this.demoRuns[this.runIdx];
    if (!run) return;
    if (this.demoArmed) this.demoWaitOff();
    this.narrator.stop();
    this.demoSilent = true;
    this.demoRetenir = false;
    this.startDemoPhase(run.i, run.kind);
    const w = this.runWin(run.kind);
    t = w.from + t * w.speed;   // instant du lecteur → temps de la scène
    let guard = 0;
    while ((this.runTime || 0) + 1e-6 < t && this.demoPhase.segments[this.segIdx] && !this.winOver() && guard++ < 6000) this.demoStep(Math.min(1 / 60, t - this.runTime));
    this.demoSilent = false;
    this.demoHold = null;
    this.demoMark = null;
    this.camSnap = true;
    this.dShot = null;
    this.updateCamera(0.016, false);
    this.syncTimeline();
    this.sideSync();
  }

  // Sortie de la démonstration : panneaux masqués, caméra rendue à tout l'écran
  demoHide() {
    ['#demo-side', '#demo-film', '#demo-mark', '#demo-cap', '#demo-strip', '#demo-head', '#demo-go'].forEach((s) => $(s) && $(s).classList.add('hidden'));
    document.body.classList.remove('demo-hold', 'demo-portrait', 'demo-wrapcap', 'demo-noeq', 'demo-wait', 'demo-wide', 'demo-logopen');
    this.demoArmed = false;
    this.demoHold = null; this.demoMark = null; this.demoRetenir = false;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  endDemo() {
    // films vus : seulement ceux de la liste actuelle (un film retiré reste dans les progrès enregistrés)
    const seenN = () => DEMOS.filter((x) => this.progress && this.progress.demos && this.progress.demos[x.id]).length;
    const seenBefore = seenN();
    if (this.demo && this.demo.id) { this.todoClear('demo:' + this.demo.id); this.progressSet('demos', this.demo.id); }
    const allDemos = seenBefore < DEMOS.length && seenN() >= DEMOS.length;
    this.mode = 'demo-end';
    this.demoHide();
    this.fl.engineOn = false;
    this.fl.horn = false;
    $('#hud').classList.add('hidden');
    const d = this.demo;
    const di = DEMOS.indexOf(d), next = DEMOS[di + 1];
    // numéro de la démonstration et la suivante : l'élève sait où il en est
    $('#demo-end-body').innerHTML = `<p class="de-num">Situation ${di + 1} sur ${DEMOS.length}</p><h2>${icon(d.icon)} ${esc(d.title)}</h2>${next ? `<p class="de-next">Prochaine : ${di + 2}. ${esc(next.title)}</p>` : '<p class="de-next">Cette démonstration est la dernière.</p>'}<h4>À retenir</h4><ul>${d.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${d.source ? `<p class="de-src">${esc(d.source)}</p>` : ''}
      <p class="note">Discutez de ce scénario en groupe. Quels gestes assurent la sécurité dans cette situation ? Quelles mesures d'aménagement, de signalisation ou de politique l'employeur peut-il prendre ?</p>`;
    this.showScreen('#demo-end');
    // dernière démonstration : pas de « suivante », le retour à la liste devient le bouton principal
    const last = !DEMOS[DEMOS.indexOf(d) + 1];
    $('#demo-next-btn').hidden = last;
    $('#demo-menu-btn').classList.toggle('primary', last);
    if (allDemos) this.inviteQuiz($('#demo-end .modal'), 'demo-quiz', 'demo');
  }

  // toList : revenir à la page Prévention (la même situation, prête à relancer, sur grand écran)
  quitDemo(toList = true) {
    this.narrator.stop();
    if (toList) this.demoPick = this.demo;
    this.demoHide();
    this.mode = 'menu';
    document.body.classList.remove('demo');
    $('#hud').classList.add('hidden');
    this.resetIdle();
    this.showScreen('#menu');
    // retour à la liste après une démonstration : la présentation de l'étape a déjà été entendue
    if (!toList) return;
    this.quietIntro = true;
    this.selectTab('demo');
    this.quietIntro = false;
  }

  resetIdle() {
    this.input.resetThrottle();
    this.world.clearExercise();
    this.world.dockReset();
    this.fl.reset(START_POSE);
    this.fl.driver.visible = true;
  }

  // ------------------------------------------------------------- Remettre les étapes en ordre (page Révision)
  startProcedure(pr) {
    this.ensure3D();
    const st = this.world.stations[pr.station];
    this.world.clearExercise();
    this.world.dockReset();
    this.fl.reset(st.pose);
    this.fl.engineOn = false; this.fl.parkBrake = true;
    if (pr.station === 'lift') {
      // le chariot porte la plateforme de travail, fourches au sol
      this.fl.reset({ x: -14.5, z: 10.6 - 1.2, h: 0 });
    }
    const opts = [...pr.steps.map((s, i) => ({ ...s, i, kind: 'step' })), ...pr.traps.map((s, i) => ({ ...s, i, kind: 'trap' }))]
      .sort(() => Math.random() - 0.5);
    this.proc = { pr, cam: st.cam, opts, done: [], traps: new Set(), order: 0, trapErr: 0, t0: performance.now(), fb: { cls: 'info', html: esc(pr.intro) } };
    this.procLook = null;
    this.mode = 'proc';
    this.showScreen('#proc');
    this.renderProcedure();
  }

  renderProcedure() {
    const P = this.proc, pr = P.pr;
    const finished = P.done.length === pr.steps.length;
    const body = $('#proc-body');
    const seq = P.done.map((i) => `<li>${esc(pr.steps[i].t)}</li>`).join('');
    if (finished) {
      // évaluation formative (demande 275) : aucun seuil ni verdict ; « À améliorer » dit ce qui reste à travailler
      this.progressSet('procs', pr.title);
      const fix = [P.order ? `Étapes choisies hors séquence : ${P.order}. Suivez l'ordre de la procédure complète ci-dessous.` : '',
        P.trapErr ? `Gestes à risque choisis : ${P.trapErr}. Relisez les étapes : chacune protège contre un risque.` : ''].filter(Boolean);
      body.innerHTML = `<div class="proc-head"><h2>${icon(pr.icon)} ${esc(pr.title)}</h2></div>
        <div class="proc-sub">Procédure terminée</div>
        ${fix.length ? `<div class="proc-fix"><b>À améliorer</b><ul>${fix.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : '<p class="good">Félicitations. Toutes les étapes sont dans l\'ordre, sans geste à risque.</p>'}
        <div class="proc-sub">Procédure complète</div><ol class="proc-seq">${seq}</ol>
        <div class="modal-actions"><button id="pr-again">Recommencer</button><button id="pr-close" class="primary">Menu</button></div>`;
      $('#pr-again').onclick = () => this.startProcedure(pr);
      $('#pr-close').onclick = () => this.closeProcedure();
      return;
    }
    const left = P.opts.filter((o) => !(o.kind === 'step' && P.done.includes(o.i)));
    body.innerHTML = `<div class="proc-head"><h2>${icon(pr.icon)} ${esc(pr.title)}</h2></div>
      <div class="proc-fb ${P.fb.cls}">${P.fb.html}</div>
      ${seq ? `<div class="proc-sub">Étapes réalisées (${P.done.length} sur ${pr.steps.length})</div><ol class="proc-seq">${seq}</ol>` : ''}
      <div class="proc-sub">Choisissez la prochaine étape</div>
      <div class="proc-opts">${left.map((o) => `<button data-k="${o.kind}" data-i="${o.i}" class="${o.kind === 'trap' && P.traps.has(o.i) ? 'trap-hit' : ''}" ${o.kind === 'trap' && P.traps.has(o.i) ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
      <div class="modal-actions"><button id="pr-quit">Quitter</button></div>`;
    $('#pr-quit').onclick = () => this.closeProcedure();
    body.querySelectorAll('.proc-opts button').forEach((b) => b.addEventListener('click', () => this.chooseProcedure(b.dataset.k, +b.dataset.i)));
  }

  chooseProcedure(kind, i) {
    const P = this.proc, pr = P.pr;
    if (kind === 'trap') {
      P.traps.add(i); P.trapErr++;
      this.sfx.thud && this.sfx.thud(0.4);
      P.fb = { cls: 'bad', html: `<b class="bad">Geste dangereux.</b> ${esc(pr.traps[i].why)}` };
    } else {
      const s = pr.steps[i];
      const minRank = Math.min(...pr.steps.filter((_, j) => !P.done.includes(j)).map((x) => x.r));
      if (s.r === minRank) {
        P.done.push(i);
        P.fb = { cls: 'good', html: `<b class="good">Bonne étape.</b> ${esc(s.why)}` };
      } else {
        P.order++;
        P.fb = { cls: 'bad', html: '<b class="bad">Cette étape vient trop tôt.</b> Une autre étape la précède : relisez la situation et trouvez la première étape.' };
      }
    }
    this.renderProcedure();
  }

  closeProcedure() {
    this.proc = null;
    this.camera.clearViewOffset();
    this.resetIdle();
    this.mode = 'menu';
    this.showScreen('#menu');
  }

  // ------------------------------------------------------------- Quiz
  // Section qui suit la section tab dans le parcours (STEPS), ou null
  nextSection(tab) {
    const i = STEPS.findIndex((s) => s.tab === tab);
    return i >= 0 && STEPS[i + 1] ? STEPS[i + 1] : null;
  }

  startQuiz(kind = 'rules', from = null) {
    this.narrator.stop();   // un quiz commence : la narration de la page se tait
    this.quizFrom = from;
    this.mode = 'quiz';
    const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((u, v) => u[0] - v[0]).map((x) => x[1]);
    let base;
    // une question par démonstration : le geste qui prévient l'accident dans une situation semblable (data.js, DEMO_QUIZ)
    const demoQ = () => DEMOS.filter((d) => DEMO_QUIZ[d.id]).map((d) => ({ r: 'demo:' + d.id, ...DEMO_QUIZ[d.id] }));
    let count = 10;
    if (kind === 'placement') {
      // test de positionnement (niveau expérimenté) : toute la matière (demande 132) : chaque fiche
      // de sécurité (2 questions, 3 pour les plus longues) et chaque film ; les pièces suivent (quiz 3D)
      const per = { 'Cadre légal (Québec)': 3, 'Circulation et piétons': 3 };
      const bySheet = {};
      QUIZ.forEach((q) => { (bySheet[q.r] = bySheet[q.r] || []).push(q); });
      base = [...Object.entries(bySheet).flatMap(([r, qs]) => shuffle(qs).slice(0, per[r] || 2)), ...demoQ()];
      count = base.length;
    } else if (kind === 'review') {
      // quiz de révision : questions de sécurité et des accidents mêlées
      base = [...shuffle(QUIZ).slice(0, 7), ...shuffle(demoQ()).slice(0, 3)];
    } else if (kind === 'demos') {
      // pour chaque démonstration : choisir le geste sécuritaire (objectif de l'étape 3)
      base = demoQ();
    } else if (/^rules-\d$/.test(kind)) {
      // court quiz d'un groupe de la Sécurité : les questions de ses fiches, 4 au plus
      const ts = new Set(THEORY.filter((t) => t.g === +kind.slice(6)).map((t) => t.t));
      base = shuffle(QUIZ.filter((q) => ts.has(q.r))).slice(0, 4); count = base.length;
    } else base = QUIZ;
    this.quizKind = kind;
    const qs = shuffle(base).slice(0, count).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0, answers: [], missed: [] };
    this.showScreen('#quiz');
    this.renderQuiz();
  }

  renderQuiz() {
    const Q = this.quiz;
    const body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      // évaluation formative (demande 275) : aucun seuil ; le quiz terminé valide la section, les questions manquées
      // vont dans « À revoir ». Résultat chiffré : mode Individuel seulement (demande 276)
      const ok = true;
      const from = this.quizFrom;
      if (ok && this.quizKind === 'rules') this.progressSet('theoryQuiz');
      if (ok && this.quizKind === 'review') this.progressSet('review');
      if (ok && this.quizKind === 'demos') this.progressSet('demosQuiz');
      // test de positionnement : il classe la matière (pas d'échec) ; seules les questions manquées restent à revoir
      if (this.quizKind === 'placement') { this.progressSet('placement'); this.progressSet('review'); }
      // questions manquées → fiches et films « À revoir » (même contenu, révision ciblée)
      const keys = [...new Set(Q.missed.map((q) => q.r && (q.r.startsWith('demo:') ? q.r : 'theory:' + q.r)).filter(Boolean))];
      if (keys.length) { this.progress.todo = this.progress.todo || {}; keys.forEach((k) => { this.progress.todo[k] = true; }); try { store.set('progress', this.progress); } catch (e) { /* stockage indisponible */ } this.syncSteps(); }
      if (this.quizKind === 'placement') { this.placementResult(Q, keys); return; }
      const label = (k) => k.startsWith('demo:') ? `Film : ${(DEMOS.find((d) => 'demo:' + d.id === k) || {}).title || ''}` : `Fiche : ${k.slice(7)}`;
      const todoHtml = keys.length ? `<div class="quiz-todo"><b>À revoir</b><p>Ces éléments sont liés aux questions manquées. Ils sont aussi marqués dans les sections.</p><div class="qt-row">${keys.map((k) => `<button class="qt-item" data-todo="${esc(k)}">${esc(label(k))}</button>`).join('')}</div></div>` : '';
      // rétroaction liée à l'objectif de la section (seuil : 80 %) ; réussi : la section suivante est proposée
      const solo = !!this.settings.student;
      const nextSt = this.nextSection({ rules: 'theory', demos: 'demo', review: 'synth' }[this.quizKind]);
      body.innerHTML = `<h2>Quiz terminé</h2>${solo ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>` : ''}
        <p>${keys.length ? `Lisez d'abord les éléments « À revoir ». ${this.nextStepHint()}` : `Félicitations. Toutes les réponses sont bonnes. ${this.nextStepHint()}`}</p>${todoHtml}
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${from ? `<button id="qz-back">Revoir la section</button>` : ''}${ok && nextSt ? `<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${esc(nextSt.title)} ${icon('forward')}</button>` : `<button id="qz-close" class="primary">Terminer</button>`}</div>`;
      if ($('#qz-nextsec')) $('#qz-nextsec').onclick = () => { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(nextSt.tab); };
      $('#qz-again').onclick = () => this.startQuiz(this.quizKind, from);
      const back = (tab) => { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(tab); };
      if (from) $('#qz-back').onclick = () => back(from);
      $('#qz-close').onclick = () => back(from || this.quizHome());
      body.querySelectorAll('[data-todo]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.todo;
        if (k.startsWith('demo:')) { back('demo'); return; }
        back('theory');
        const i = this.theorySlides ? this.theorySlides.findIndex((sl) => sl.t === k.slice(7)) : -1;
        if (i >= 0) { this.theoryUser = true; this.showTheorySlide(i); }
      }));
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} sur ${Q.qs.length}</div><div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ${icon('forward')}</button></div>`;
    $('#qz-quit').onclick = () => { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(this.quizFrom || this.quizHome()); };
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k;
      const ok = k === q.c;
      if (ok) Q.good++; else Q.missed.push(q);
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      body.querySelector('.quiz-a').classList.add('answered');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${esc(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }

  // Résultat du test de positionnement : tout est bon → bravo, direction la conduite ;
  // sinon, seulement les fiches et les films liés aux questions manquées, avec leur image.
  placementResult(Q, keys) {
    const body = $('#quiz-body');
    const back = (tab) => { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(tab); };
    const slideOf = (k) => (this.theorySlides || []).findIndex((sl) => sl.t === k.slice(7));
    const pic = (k) => {
      if (k.startsWith('demo:')) { const i = DEMOS.findIndex((d) => 'demo:' + d.id === k); return `<img src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy">`; }
      const sl = (this.theorySlides || [])[slideOf(k)];
      return sl ? (sl.kind === 'theory' ? THEORY_ILLUS[sl.t] || '' : sl.art || '') : '';
    };
    const name = (k) => (k.startsWith('demo:') ? (DEMOS.find((d) => 'demo:' + d.id === k) || {}).title || '' : k.slice(7));
    const open = (k) => {
      if (k.startsWith('demo:')) { back('demo'); const d = DEMOS.find((x) => 'demo:' + x.id === k); if (d) this.startDemo(d); return; }
      back('theory');
      const i = slideOf(k);
      if (i >= 0) { this.theoryUser = true; this.showTheorySlide(i); }
    };
    // partie 2 du test : les 16 pièces clés, dans la vue 3D (tant que ce quiz n'est pas réussi)
    const parts = !(this.progress && this.progress.partsQuiz);
    const goParts = () => { back('discover'); this.explorer.startQuiz(PARTS.filter((p) => p.key).length); };
    if (!keys.length) {
      body.innerHTML = `<div class="place-done">${icon('check')}<h2>Test terminé</h2>${this.settings.student ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>` : ''}<p>Toutes vos réponses sont bonnes.</p></div>
        <div class="modal-actions"><button id="qz-close">Accueil</button>${parts ? `<button id="qz-parts" class="primary">${icon('forward')} Partie 2 : les pièces</button>` : `<button id="qz-drive" class="primary">Aller à la conduite ${icon('forward')}</button>`}</div>`;
      $('#qz-close').onclick = () => back('home');
      if (parts) $('#qz-parts').onclick = goParts; else $('#qz-drive').onclick = () => back('ex');
      this.speakPage('Test terminé. Toutes vos réponses sont bonnes.');
      return;
    }
    body.innerHTML = `<h2>${this.settings.student ? `${Q.good} / ${Q.qs.length}` : 'Test terminé'}</h2><p class="place-lead">À revoir : ${keys.length}</p>
      <div class="place-grid">${keys.map((k) => `<button class="place-item" data-todo="${esc(k)}"><span class="pi-pic">${pic(k)}</span><span class="pi-t">${esc(name(k))}</span></button>`).join('')}</div>
      <div class="modal-actions"><button id="qz-close">Plus tard</button>${parts ? `<button id="qz-parts">Partie 2 : les pièces</button>` : ''}<button id="qz-first" class="primary">Revoir ${icon('forward')}</button></div>`;
    if (parts) $('#qz-parts').onclick = goParts;
    body.querySelectorAll('[data-todo]').forEach((b) => b.addEventListener('click', () => open(b.dataset.todo)));
    $('#qz-first').onclick = () => open(keys[0]);
    $('#qz-close').onclick = () => back('home');
    this.speakPage(`${Q.good} sur ${Q.qs.length}. ${keys.length} élément${keys.length > 1 ? 's' : ''} à revoir.`);
  }

  // ------------------------------------------------------------- HUD
  // Volant miniature et roues arrière vues de dessus : à chaque image (rotation fluide), seulement
  // l'attribut transform (pas de mise en page)
  updateSteerGauge() {
    const g = this.ddWheel || (this.ddWheel = $('#dd-wheel-g'));
    if (!g) return;
    const st = this.fl.steer;
    if (st === this.ddSteerLast) return;
    this.ddSteerLast = st;
    const turns = Math.max(-1, Math.min(1, st / SPEC.maxSteer)) * 2.25;
    g.setAttribute('transform', `rotate(${(-turns * 360).toFixed(1)})`);
    // roues arrière directrices : pour tourner à gauche en marche avant, elles pointent vers la droite
    const a = (st * 180 / Math.PI).toFixed(1);
    for (const w of this.ddRear || (this.ddRear = [...document.querySelectorAll('#dd-rear .rw')])) w.setAttribute('transform', `translate(${w.dataset.x} 11) rotate(${a})`);
  }

  updateHud() {
    // colonne de gauche (bloc Communication, aide à l'approche) : recalculée 5 fois par seconde
    this.llT = (this.llT || 0) - (this.clockDt || 0.016);
    if (this.llT <= 0 && this.mode === 'play') { this.llT = 0.2; this.layoutLeft(); }
    const fl = this.fl;
    const now = performance.now();
    $('#g-stab').style.width = `${Math.min(100, fl.stability * 100)}%`;
    $('#g-stab').style.background = fl.stability > 0.85 ? 'var(--bad)' : fl.stability > 0.6 ? 'var(--accent)' : 'var(--good)';
    $('#g-stab-txt').textContent = `· lat. ${dec(fl.latAcc, 1)}/${dec(fl.aTipLimit || fl.aLatLimit, 1)} m/s² · avant ${Math.round((fl.fwdRatio || 0) * 100)} %`;
    this.drawBalance();
    this.drawGMeter();
    this.drawMast();
    const warn = $('#warn');
    const w = this.mode === 'play' ? this.safety.warn : null;
    const wt = w ? '⚠ ' + w : '';
    if (warn.classList.contains('hidden') === !!w || (w && warn.textContent !== wt)) {
      if (w) warn.textContent = wt;
      warn.classList.toggle('hidden', !w);
      document.body.classList.toggle('warn-on', !!w);   // un seul message : le danger immédiat cache les conseils
      this.placeToasts();
    }
    this.updateSteerGauge();
    if (now - this.lastHud < 90) { this.drawMinimap(); return; }
    this.lastHud = now;
    $('#g-speed').textContent = dec(fl.speedKmh, 1);
    // compteur en arc : 0 à 12 km/h, zone rouge au-delà de la limite de 8 km/h
    const spdPct = Math.min(100, (Math.abs(fl.speedKmh) / 12) * 100);
    $('#g-spd-arc').setAttribute('stroke-dasharray', `${spdPct.toFixed(1)} 100`);
    $('#hud-bl').classList.toggle('over', Math.abs(fl.speedKmh) > 8);
    this.fitControls();
    this.placeToasts();
    // accélérateur à crans du clavier
    const thr = this.input.kbThr, tb = $('#g-thr');
    if (tb) {
      tb.style.width = `${Math.abs(thr) * 100}%`;
      tb.className = thr < 0 ? 'r' : '';
      const nn = this.input.kbNotch || 0;
      $('#g-thr-txt').textContent = this.input.kbBrakeKey ? 'Freinage' : nn ? `Cran ${Math.abs(nn)}/${nn > 0 ? this.input.kbMaxFwd() : 3} ${nn > 0 ? 'AV' : 'AR'} · ${dec(KB_SPEEDS[Math.abs(nn) - 1], 1)} km/h` : 'Aucun cran';
    }
    const dir = $('#g-dir');
    // avec le pupitre, on affiche la position de l'inverseur ; sinon le sens du déplacement
    const T = this.input.touch && document.body.classList.contains('touch') ? this.input.touch : null;
    if (T) T.refresh();
    const kn = this.input.kbNotch || 0;   // clavier : le sens du cran engagé (inverseur choisi au tableau de bord)
    const d = T ? T.gearName : this.pupAbs && this.gear ? this.gear : kn > 0 ? 'AV' : kn < 0 ? 'AR' : fl.v > 0.05 ? 'AV' : fl.v < -0.05 ? 'AR' : 'N';
    dir.textContent = d;
    dir.className = 'dir ' + (d === 'AV' ? 'f' : d === 'AR' ? 'r' : '');
    // demande 237 : écran tactile, l'inverseur du poste de conduite (AV / N / AR) montre déjà la position
    const tgv = T && document.querySelector('#touch .tg');
    dir.hidden = !!(tgv && tgv.offsetParent !== null);
    $('#g-fork').textContent = `${dec(fl.forkY, 2)} m`;
    $('#g-tilt').textContent = `${dec(fl.tilt * 180 / Math.PI, 1)}° ${fl.tilt > 0.005 ? '↶' : fl.tilt < -0.005 ? '↷' : '—'}`;
    const cap = capacityAt(fl.forkY);
    $('#g-load').innerHTML = fl.carried ? `<span class="${fl.carried.mass > cap ? 'bad' : ''}">${fl.carried.mass} kg</span>` : '—';
    $('#g-forkbar').style.height = `${Math.max(2, (fl.forkY / 4.5) * 100)}%`;
    $('#st-belt').classList.toggle('on', fl.belt);
    $('#st-engine').classList.toggle('on', fl.engineOn);
    $('#st-park').classList.toggle('on', !fl.parkBrake);
    $('#st-park').textContent = fl.parkBrake ? 'Frein P serré' : 'Frein P libre';
    // bande du bas : voyants (vert = prêt, rouge = à corriger, ambre = frein serré / gyrophare)
    // Démarrage de l'exercice : les commandes encore à faire (ceinture, moteur, frein P) sont encadrées et
    // s'allument à tour de rôle ; une commande faite sort du tour. Fini dès que le chariot a été prêt une fois.
    if (this.mode !== 'play') this.readyOnce = false;
    if (fl.belt && fl.engineOn && !fl.parkBrake) this.readyOnce = true;
    const todo = this.mode === 'play' && !this.intro && !this.readyOnce
      ? [!fl.belt && 'dv-belt', !fl.engineOn && 'dv-engine', fl.parkBrake && 'dv-park'].filter(Boolean) : [];
    const turn = todo.length ? todo[Math.floor(performance.now() / 900) % todo.length] : null;
    const dv = (id, cls) => { const e = $('#' + id); if (e) e.className = 'dv ' + (e.dataset.dv ? 'dv-btn ' : '') + cls + (todo.includes(id) ? ' todo' : '') + (id === turn ? ' todo-on' : ''); };
    dv('dv-belt', fl.belt ? 'ok' : 'bad');
    dv('dv-engine', fl.engineOn ? 'ok' : '');
    dv('dv-beacon', fl.engineOn ? 'amber blink' : '');
    dv('dv-park', fl.parkBrake ? 'amber' : '');
    dv('dv-horn', fl.horn ? 'ok on' : '');
    if (this.world) { dv('dv-lock', this.world.dock.locked ? 'ok' : ''); dv('dv-level', this.world.dock.levTarget ? 'ok' : ''); }
    if ($('#dd-v')) {
      $('#dd-v').textContent = dec(Math.abs(fl.speedKmh), 1);
      $('#hud-dash').classList.toggle('over', Math.abs(fl.speedKmh) > 8);
      const dd = $('#dd-dir');
      if (dd.dataset.g !== d) {
        dd.dataset.g = d; dd.className = 'dd-dir ' + (d === 'AV' ? 'f' : d === 'AR' ? 'r' : '');
        dd.querySelectorAll('i').forEach((i) => i.classList.toggle('on', i.dataset.g === d));
        dd.setAttribute('aria-label', `Inverseur : ${d === 'AV' ? 'avant' : d === 'AR' ? 'arrière' : 'neutre'}`);
      }
      $('#dd-fork').textContent = `${dec(fl.forkY, 2)} m`;
      $('#dd-fbar').style.height = `${Math.max(3, (fl.forkY / 4.5) * 100)}%`;
      $('#dd-tilt').textContent = $('#g-tilt').textContent;
      $('#dd-load').innerHTML = $('#g-load').innerHTML;
      // volant miniature (texte et barre ; la rotation est mise à jour à chaque image, plus haut)
      const sr = Math.max(-1, Math.min(1, fl.steer / SPEC.maxSteer)), turns = sr * 2.25;
      const deg = Math.round(Math.abs(fl.steer) * 180 / Math.PI);
      // flèche = sens où pointent les roues arrière (comme le dessin) : virage à gauche → roues vers la droite
      const rw = $('#dd-rw'); if (rw) rw.textContent = deg < 2 ? 'Roues droites' : `Roues ${deg}° ${fl.steer > 0 ? '→' : '←'}`;
      const tt = Math.round(Math.abs(turns) * 10) / 10;
      $('#dd-steer').textContent = tt < 0.1 ? 'Centré' : `${turns > 0 ? '← ' : ''}${tt.toFixed(1).replace('.', ',')} tour${tt >= 2 ? 's' : ''}${turns < 0 ? ' →' : ''}`;
      const sb = $('#dd-sbar').style;
      sb.left = `${50 - Math.max(0, sr) * 50}%`; sb.width = `${Math.abs(sr) * 50}%`;
      $('#dd-sbar').className = Math.abs(sr) > 0.97 ? 'max' : '';
      const th = $('#dd-thr'); if (th) { th.style.width = `${Math.abs(this.input.kbThr) * 100}%`; th.className = this.input.kbThr < 0 ? 'r' : ''; }
    }
    if (this.mode === 'play') {
      const s = this.steps[this.stepIdx];
      $('#ex-title').textContent = this.ex.title;
      const goal = this.devText(this.ex.goal || (this.ex.free ? 'Conduisez librement, en respectant les règles de sécurité.' : String(this.ex.brief || '').split(/(?<=\.)\s/)[0]));
      if ($('#ex-goal').textContent !== goal) $('#ex-goal').textContent = goal;
      // « Étape » se retire quand la colonne est étroite (ordinateur) : le titre et le numéro tiennent sur une ligne
      $('#step-count').innerHTML = this.ex.free ? '' : `<span class="sc-w">Étape </span>${Math.min(this.stepIdx + 1, this.steps.length)} / ${this.steps.length}`;
      // consigne adaptée au périphérique actif : touche du clavier, bouton de la manette (nom français,
      // pastille de couleur), commande du pupitre ; sans touche sur l'écran tactile
      let st = s ? s.text : (this.ex.free ? 'Conduite libre' : 'Défi terminé');
      // palette sur une seule lisse du palettier : la consigne pour la poser reste affichée (8 s après le
      // dernier essai de descente), tant que la palette est sur les fourches
      const fl = this.fl;
      if (fl.blockNote && fl.time - fl.blockNoteT < 10) st = fl.blockNote; else fl.blockNote = null;
      if (this.padConnected() !== this.ctrlPad) this.renderControls();
      if (this.auto) this.autoPanel(); else this.showGuide(st);
      const hd = this.inputDevice(), hraw = this.data.hint || '';
      const ht = this.auto ? '' : hd === 'touch' ? this.keyless(hraw) : deviceText(hraw, hd);
      if ($('#step-hint').textContent !== ht) $('#step-hint').textContent = ht;
      const gh = $('#guide-hint'), ght = this.floorGuide.hint || '', now = performance.now();
      // pas de clignotement : « Gardez le volant… » reste affiché au moins 0,6 s avant une consigne de volant
      const hold = gh && /^Gardez/.test(gh.textContent) && /^[↶↷]/.test(ght) && now - (this.ghT || 0) < 600;
      if (gh && gh.textContent !== ght && !hold && !this.auto) {
        this.ghT = now; gh.textContent = ght; gh.className = 'guide-hint ' + this.floorGuide.state; gh.hidden = !ght;
      }
      $('#step-bar').style.width = `${(this.stepIdx / this.steps.length) * 100}%`;
    }
    this.drawMinimap();
    if (this.ctrlVisible && this.mode === 'play') {
      for (const r of this.ctrlRows || []) r.el.classList.toggle('on', r.codes.some((c) => this.input.keys.has(c)));
    }
  }

  // Consigne de l'étape selon le périphérique, et mise en évidence de la commande à utiliser
  // (bouton qui clignote sur le schéma de la manette, ligne et touche surlignées au clavier)
  showGuide(text) {
    const pad = this.ctrlPad;
    const dev = pad === 'pupitre' ? 'pupitre' : pad ? 'pad' : document.body.classList.contains('touch') ? 'touch' : 'kb';
    const key = dev + '|' + padFamily() + '|' + text;
    if (key === this.guideKey) return;
    this.guideKey = key;
    const g = guideStep(text, dev);
    // pose sur des lisses ou sur un plateau, au clavier : rappeler le réglage fin (Maj)
    const fine = dev === 'kb' && /lisses|plateau/.test(text) ? ' <span class="step-say">· <kbd class="step-key">Maj</kbd> + <kbd class="step-key">F</kbd> : descente lente</span>' : '';
    // demande 53 : la consigne, puis la ligne du panneau Commandes qui correspond (même dessin, nom et touches)
    const rows = this.stepRows(g, dev);
    $('#step-text').innerHTML = rows ? `${g.bare}${fine}<div class="step-rows">${rows}</div>` : g.html + fine;
    const hl = new Set(g.pad);
    $$('.pad-icons').forEach((svg) => {
      svg.classList.toggle('guiding', hl.size > 0);
      svg.querySelectorAll('.pbtn[data-b]').forEach((b) => b.classList.toggle('hl', hl.has(b.dataset.b)));
    });
    const codes = g.keys.map((k) => 'Key' + k);
    for (const r of this.ctrlRows || []) {
      r.el.classList.toggle('hl', dev === 'kb' && r.codes.some((c) => codes.includes(c)));
      r.el.querySelectorAll('kbd').forEach((k) => k.classList.toggle('hl', dev === 'kb' && g.keys.includes(k.textContent)));
    }
    $$('#ctrl-body .ctrl-start kbd').forEach((k) => k.classList.toggle('hl', dev === 'kb' && g.keys.includes(k.textContent)));
    $$('#ctrl-body .ctrl-start .pb').forEach((c) => c.classList.toggle('hl', dev === 'pad' && hl.size > 0 && $$('.step-chip').some((x) => x.textContent === c.textContent)));
  }

  // Demande 53 : lignes du panneau Commandes pour les touches citées dans la consigne. Clavier : copie exacte de la
  // ligne du panneau (dessin, nom, touches), les touches utiles en évidence. Manette, pupitre et tactile (pas de lignes
  // dans leur panneau) : même rendu, avec le dessin de la fonction, son nom et la commande de l'appareil.
  stepRows(g, dev) {
    if (!g.items.length) return '';
    const out = [], seen = new Set();
    const add = (h) => { if (!seen.has(h)) { seen.add(h); out.push(h); } };
    if (dev === 'kb') {
      for (const it of g.items) {
        const r = (this.ctrlRows || []).find((x) => x.codes.includes('Key' + it.k));
        if (!r || seen.has(r.el)) continue;
        seen.add(r.el);
        const c = r.el.cloneNode(true);
        c.classList.remove('g-first', 'on', 'hl');
        c.removeAttribute('data-codes');
        c.querySelectorAll('kbd').forEach((k) => k.classList.toggle('hl', g.keys.includes(k.textContent)));
        out.push(c.outerHTML);
      }
      return out.join('');
    }
    const FN = { B: ['belt', 'Ceinture', 'start'], M: ['key', 'Moteur', 'start'], E: ['key', 'Moteur', 'start'], P: ['park', 'Frein P', 'start'],
      K: ['horn', 'Klaxon', 'look'], H: ['horn', 'Klaxon', 'look'], V: ['eye', 'Regarder derrière', 'look'], C: ['cam', 'Vue', 'look'],
      R: ['lift', 'Lever · Descendre', 'forks'], F: ['lift', 'Lever · Descendre', 'forks'], T: ['tilt', 'Incliner', 'forks'], G: ['tilt', 'Incliner', 'forks'],
      Y: ['spread', 'Écarter · Rapprocher', 'forks'], U: ['spread', 'Écarter · Rapprocher', 'forks'], Q: ['dock', 'Quai : retenue', 'dock'], N: ['dock', 'Quai : niveleur', 'dock'] };
    const nb = (t) => t.replace(/ · /g, '\u00a0· ').replace(/Frein P/g, 'Frein\u00a0P');
    for (const it of g.items) {
      const f = FN[it.k];
      if (!f) continue;
      const [ic, label, grp] = f;
      let l = label, k = '';
      if (dev === 'pad' && it.chip) { l = it.say.charAt(0).toUpperCase() + it.say.slice(1); k = it.chip; }
      else if (dev === 'pupitre' && it.pup) k = `<span class="pad">${esc(it.pup)}</span>`;
      add(`<div class="crow g-${grp}"><span class="c-ic">${fnIcon(ic)}</span><span class="c-l" title="${esc(label)}">${esc(nb(l))}</span>${k ? `<span class="c-k">${k}</span>` : ''}</div>`);
    }
    return out.join('');
  }

  // Prochaine destination : celle de l'étape en cours, sinon celle de la première étape suivante qui en a une
  // Flèches « par ici » : au-dessus des charges à prendre à l'étape en cours (step.targets, sinon la palette
  // qui se trouve à la destination) ; avec une charge sur les fourches, au-dessus du lieu de dépôt.
  // Elles s'effacent quand les fourches sont engagées. Option « Flèches » (réglages, conduite).
  targetArrows() {
    if (this.settings.arrows === false || (this.vr && this.vr.active) || !this.steps) return [];
    const st = this.steps[this.stepIdx];
    if (!st) return [];
    const fl = this.fl, ctx = this.ctx();
    const dest = st.dest ? st.dest(ctx) : null;
    let pals = st.targets ? st.targets(ctx) : [];
    if (!st.targets && dest) pals = this.world.pallets.filter((p) => !p.fallen && Math.hypot(p.x - dest.x, p.z - dest.z) < 1.5);
    pals = pals.filter((p) => p && !p.carried && !p.fallen && !p.falling);
    if (pals.length) return pals.map((p) => ({ x: p.x, z: p.z, y: p.baseY + p.height, dim: fl.engaged.has(p) }));
    if (fl.carried && dest) return [{ x: dest.x, z: dest.z, y: (dest.y ?? 0) + 1.6 }];
    return [];
  }

  // ------------------------------------------------------------- Aide à l'approche des palettes
  // Palette devant les fourches (≤ 4 m, à peu près dans l'axe), sans charge sur les fourches
  approachTarget() {
    const fl = this.fl;
    if (fl.carried || fl.tipping || fl.fall) return null;
    let best = null;
    for (const p of this.world.pallets) {
      if (p.carried || p.fallen || p.falling) continue;
      const l = worldToLocal(fl.x, fl.z, fl.h, p.x, p.z);
      const gap = l.z - PALLET.D / 2 - (SPEC.forkHeelZ + SPEC.forkLen);   // pointes → face de la palette
      const da = angleDiffMod180(fl.h, p.h);
      if (gap > 4 || l.z < SPEC.forkHeelZ || Math.abs(l.x) > 1.4 || Math.abs(da) > 0.7) continue;
      if (!best || l.z < best.l.z) best = { p, l, gap, da };
    }
    return best;
  }

  // Demande 120 : UNE seule distance, la même partout (étiquette au-dessus de la cible, aide à l'approche), qui arrive
  // à 0 là où il faut s'arrêter.
  //  - palette à prendre : de la pointe des fourches à la face de la palette (milieu du côté où entrent les fourches) ;
  //  - charge à déposer : du centre de la palette portée au centre de l'emplacement (lisses, zone, plateau).
  //    Un point d'arrêt prévu juste devant l'emplacement (« Arrêtez-vous devant le palettier ») ne crée pas de
  //    second compteur : la distance va jusqu'à l'emplacement lui-même ;
  //  - autre destination : de la pointe des fourches au point visé.
  faceDist(p) {
    const fl = this.fl, tip = localToWorld(fl.x, fl.z, fl.h, 0, SPEC.forkHeelZ + SPEC.forkLen);
    // face du côté du chariot ; pointes déjà passées sous la palette : 0
    const ux = Math.sin(p.h), uz = Math.cos(p.h), s = (fl.x - p.x) * ux + (fl.z - p.z) * uz >= 0 ? 1 : -1;
    const fx = p.x + s * ux * PALLET.D / 2, fz = p.z + s * uz * PALLET.D / 2;
    if ((tip.x - fx) * s * ux + (tip.z - fz) * s * uz <= 0) return 0;
    return Math.hypot(tip.x - fx, tip.z - fz);
  }

  stopTarget() {
    if (this.mode !== 'play' || !this.steps) return null;
    const fl = this.fl, ctx = this.ctx(), N = this.steps.length;
    const destAt = (k) => { const st = this.steps[k]; return st && st.dest ? st.dest(ctx) : null; };
    let k0 = this.stepIdx, d = null;
    for (; k0 < N && !(d = destAt(k0)); k0++);
    if (!d) return null;
    const later = k0 !== this.stepIdx, st = this.steps[k0];
    if (!fl.carried) {
      let pals = st.targets ? st.targets(ctx) : this.world.pallets.filter((p) => !p.fallen && Math.hypot(p.x - d.x, p.z - d.z) < 1.5);
      pals = pals.filter((p) => p && !p.carried && !p.fallen && !p.falling);
      if (pals.length) {
        const p = pals.reduce((a, b) => (this.faceDist(a) <= this.faceDist(b) ? a : b));
        return { x: p.x, z: p.z, top: p.baseY + p.height, label: p.id || d.label || 'Palette', d: this.faceDist(p), engaged: fl.engaged.has(p), p, later };
      }
    }
    // palette portée, ou engagée avant d'être levée (pas celle qu'on vient de déposer) : on compte jusqu'à
    // l'endroit où la déposer
    if (fl.carried) this.lastCarried = fl.carried;
    const eng = fl.engaged && fl.engaged.size ? fl.engaged.values().next().value : null;
    const P = fl.carried || (eng && eng !== this.lastCarried ? eng : null);
    if (P) {
      // point d'arrêt devant l'emplacement : la destination suivante, à moins de 6 m, est celle qui compte
      for (let k = k0 + 1; k < Math.min(N, k0 + 4); k++) {
        const q = destAt(k);
        if (!q) continue;
        if (Math.hypot(q.x - d.x, q.z - d.z) < 6) d = q;
        break;
      }
      return { x: d.x, z: d.z, top: (d.y ?? 0) + 1.6, label: d.label || 'Destination', d: Math.hypot(P.x - d.x, P.z - d.z), later };
    }
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, SPEC.forkHeelZ + SPEC.forkLen);
    return { x: d.x, z: d.z, top: (d.y ?? 0) + 1.2, label: d.label || 'Destination', d: Math.hypot(d.x - tip.x, d.z - tip.z), later };
  }

  updateApproach() {
    const box = $('#approach');
    if (this.apDemo) return;   // visite guidée : exemple affiché (approachDemo)
    const on = this.mode === 'play' && !this.intro && this.settings.approach !== false && !(this.vr && this.vr.active);
    const T = on ? this.approachTarget() : null;
    // hystérésis : l'aide reste 1,5 s après la perte de la cible (pas de clignotement)
    this.aidT = T ? 1.5 : Math.max(0, (this.aidT || 0) - (this.clockDt || 0.016));
    this.aidOn = !!T || (on && this.aidT > 0 && this.aidLast);
    if (T) this.aidLast = T;
    box.classList.toggle('hidden', !this.aidOn);
    const desk = !document.body.classList.contains('mobile') && !document.body.classList.contains('touch') && !document.body.classList.contains('demo');
    if (!this.aidOn) {
      if (this.aidLast && desk) this.layoutDesk();   // le plan reprend sa place s'il s'était retiré
      this.aidLast = T;
      return;
    }
    const { p, l, gap, da } = T || this.aidLast;
    const fl = this.fl, cm = (m) => Math.max(1, Math.round(Math.abs(m) * 100));
    // hauteur : le dessus des fourches doit passer sous le plancher (ouverture de 12 cm)
    const base = (fl.y || 0) + fl.forkY;
    const rel0 = base - p.baseY, rel1 = base + SPEC.forkThick - p.baseY;
    const chips = [];
    if (rel1 > PALLET.POCKET_TOP + 0.005) chips.push(['bad', 'Hauteur · descendez', `↓ ${cm(rel1 - PALLET.POCKET_TOP)} cm`]);
    else if (rel0 < -0.02) chips.push(['bad', 'Hauteur · levez', `↑ ${cm(rel0)} cm`]);
    else chips.push(['ok', 'Hauteur', '✓ Bonne']);
    // centrage : la palette doit être au centre des fourches ; chaque fourche dans une ouverture
    const st = p.stringers || PALLET.STRINGERS;
    const inOpen = (x) => st.some((s, i) => i < st.length - 1 && x >= s + 0.085 && x <= st[i + 1] - 0.085);
    const fx = fl.forkX || 0.3;
    // même règle que le guide au sol (guide.js) : vert ≤ 6 cm, orange ≤ 12 cm ; angle vert ≤ 3°, orange ≤ 7°
    if (Math.abs(l.x) > 0.06) chips.push([Math.abs(l.x) > 0.12 ? 'bad' : 'warn', `Centrage · ${l.x > 0 ? 'à gauche' : 'à droite'}`, `${l.x > 0 ? '←' : '→'} ${cm(l.x)} cm`]);
    else if (!inOpen(fx - l.x) || !inOpen(-fx - l.x)) chips.push(['bad', 'Centrage', '↔ Écartement']);
    else chips.push(['ok', 'Centrage', '✓ Centré']);
    const deg = Math.round(Math.abs(da) * 180 / Math.PI);
    chips.push([deg <= 3 ? 'ok' : deg <= 7 ? 'warn' : 'bad', deg <= 3 ? 'Angle' : 'Angle · de biais', deg <= 3 ? '✓ Dans l\'axe' : `${deg}°`]);
    if (fl.engaged.has(p) || gap < 0) {
      const pc = Math.round(clamp(fl.insertion(fl, p) / Math.min(SPEC.forkLen, PALLET.D), 0, 1) * 100);
      chips.push([pc >= 90 ? 'ok' : 'warn', 'Engagement', pc >= 90 ? '✓ À fond' : `${pc} %`]);
    } else chips.push(['info', 'Distance', `${this.faceDist(p).toFixed(1).replace('.', ',')} m`]);   // même mesure que l'étiquette (stopTarget)
    const html = chips.map(([c, k, v]) => `<div class="ap-chip ${c}"><small>${k}</small><b>${esc(v)}</b></div>`).join('');
    if (this.aidHtml !== html) { this.aidHtml = html; $('#ap-chips').innerHTML = html; }
    const nm = p.id;
    if ($('#ap-name').textContent !== nm) $('#ap-name').textContent = nm;
    this.placeApproach(box);
  }

  // Colonne de gauche. Ordinateur : layoutDesk (consigne, Commandes, Stabilité). Tablette : bloc
  // Communication en haut, État du chariot en bas. Téléphone : bloc à droite de l'État du chariot.
  layoutLeft() {
    const bc = document.body.classList, st = $('#hud-steps'), bl = $('#hud-bl');
    if (bc.contains('demo') || !st || st.offsetParent === null) return;
    const hud = $('#hud').getBoundingClientRect(), H = innerHeight;
    const zoom = (e) => parseFloat(getComputedStyle(e).zoom) || 1;
    const z = zoom(st);
    const vis = (e) => !!e && e.offsetParent !== null && !e.classList.contains('hidden') && getComputedStyle(e).display !== 'none';
    const set = (e, k, v) => { if (e.style[k] !== v) e.style[k] = v; };
    const desk = !bc.contains('mobile') && !bc.contains('touch');
    if (desk) { if (this.mode === 'play' || this.mode === 'pause') this.layoutDesk(); return; }
    if (bc.contains('in-play') && matchMedia('(max-height: 500px) and (orientation: landscape)').matches) {
      const b = vis(bl) ? bl.getBoundingClientRect() : null;
      set(st, 'left', `${Math.round(((b ? b.right : hud.left) + 8 - hud.left) / z)}px`);
      set(st, 'top', `${Math.round(6 / z)}px`);
      set(st, 'maxHeight', `${Math.round((H * 0.6) / z)}px`);
      st.classList.remove('tight');
      if (st.style.maxHeight !== this.logMaxH) { this.logMaxH = st.style.maxHeight; this.logBottom(); }
      return;
    }
    set(st, 'left', ''); set(st, 'top', '');
    // tablette : voyants (État du chariot) sous le panneau Évaluation
    const tl = $('#hud-tl'), tr = $('#hud-tr');
    if (bc.contains('touch') && !bc.contains('mobile') && vis(tl) && vis(tr)) set(tl, 'top', `${Math.round((tr.getBoundingClientRect().bottom + 10 - hud.top) / zoom(tl))}px`);
    const top = st.getBoundingClientRect().top;
    let limit = vis(bl) && bl.getBoundingClientRect().left < innerWidth / 3 ? bl.getBoundingClientRect().top - 10 : H - 12;
    const max = Math.max(120, limit - top);
    set(st, 'maxHeight', `${Math.round(max / z)}px`);
    st.classList.toggle('tight', max < 210);
    if (st.style.maxHeight !== this.logMaxH) { this.logMaxH = st.style.maxHeight; this.logBottom(); }
  }

  // Place le panneau dans une zone libre : sous le panneau en haut à gauche, sinon au-dessus du tableau de bord
  placeApproach(box) {
    const r = (s) => { const e = $(s); if (!e) return null; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return null; const b = e.getBoundingClientRect(); return b.width > 2 && b.height > 2 ? b : null; };
    const hud = $('#hud').getBoundingClientRect();
    const zb = parseFloat(getComputedStyle(box).zoom) || 1;
    const bc = document.body.classList;
    const bl = $('#hud-bl');
    // ordinateur : en bas de la colonne de droite, sous le plan (layoutDesk)
    if (!bc.contains('mobile') && !bc.contains('touch') && !bc.contains('demo')) { this.layoutDesk(); return; }
    const dash = r('#hud-dash'), H = innerHeight, gap = 10;
    if (bc.contains('touch')) {
      // tablette : en haut, au centre de l'espace entre le bloc Communication et le panneau Évaluation
      const st = r('#hud-steps'), tr = r('#hud-tr');
      const y = hud.top + 12;
      const ww = Math.round(Math.min(280, innerWidth * 0.26));
      const cx = ((st ? st.right : hud.left) + (tr ? tr.left : hud.right)) / 2;
      const css = { left: Math.round((cx - ww / 2 - hud.left) / zb) + 'px', right: 'auto', top: Math.round((y - hud.top) / zb) + 'px', bottom: 'auto', width: Math.round(ww / zb) + 'px' };
      for (const k in css) if (box.style[k] !== css[k]) box.style[k] = css[k];
      return;
    }
    const w = Math.round(Math.min(300, Math.max(220, innerWidth * 0.2)));
    const need = w * 9 / 16 + 100;
    // colonne de gauche : espace libre entre le panneau du haut et celui du bas
    const lefts = [r('#hud-tl'), r('#hud-bl')].filter((b) => b && b.left < innerWidth / 3);
    const up = lefts.filter((b) => b.top < H / 2).sort((x, y) => y.bottom - x.bottom)[0];
    const low = lefts.filter((b) => b.top >= H / 2).sort((x, y) => x.top - y.top)[0];
    const top = (up ? up.bottom : hud.top) + gap;
    const bottom = (low ? low.top : dash ? dash.top : H) - gap;
    const x0 = Math.min(...lefts.map((b) => b.left), hud.left + 12);
    let css;
    const px = (v) => Math.round(v / zb) + 'px';
    if (bottom - top >= need) css = { left: px(Math.max(x0, hud.left + 8) - hud.left), top: px(top - hud.top), bottom: 'auto', width: px(w) };
    else {
      const cx = dash ? dash.left + dash.width / 2 : (hud.left + hud.right) / 2;
      css = { left: px(cx - w / 2 - hud.left), top: 'auto', bottom: px(hud.bottom - (dash ? dash.top : H - 12) + gap), width: px(w) };
    }
    for (const k in css) if (box.style[k] !== css[k]) box.style[k] = css[k];
  }

  // Ordinateur, petit écran (demande 82) : panneau de gauche gardé ouvert quand Commandes et Stabilité ne tiennent pas
  // ensemble ('ctrl' ou 'bl' ; la visite guidée ouvre celui qu'elle présente)
  deskFocus(p) {
    const v = p === 'ctrl' ? 'ctrl' : 'bl', bc = document.body.classList;
    // le panneau voulu, s'il s'était replié faute de place, se rouvre (l'autre se replie au besoin)
    const e = $(v === 'ctrl' ? '#ctrl-card' : '#hud-bl');
    const reopen = !!e && e.classList.contains('auto-fold');
    if (reopen) { e.classList.remove('collapsed', 'auto-fold'); if (this.drawerBtnSync && this.drawerBtnSync[e.id]) this.drawerBtnSync[e.id](); }
    if (this.deskPref === v && !reopen) return;
    this.deskPref = v;
    if (!bc.contains('mobile') && !bc.contains('touch') && !bc.contains('demo') && (this.mode === 'play' || this.mode === 'pause')) this.layoutDesk();
  }

  // Visite guidée (demande 81) : l'aide à l'approche s'affiche à sa place avec un exemple, le temps de la visite
  approachDemo(on) {
    const box = $('#approach');
    if (!box || !!this.apDemo === !!on) return;
    this.apDemo = !!on; this.aidHtml = null;
    const bc = document.body.classList, desk = !bc.contains('mobile') && !bc.contains('touch') && !bc.contains('demo');
    if (on) {
      $('#ap-chips').innerHTML = [['ok', 'Hauteur', '✓ Bonne'], ['ok', 'Centrage', '✓ Centré'], ['ok', 'Angle', '✓ Dans l\'axe'], ['info', 'Distance', '1,4 m']]
        .map(([c, k, v]) => `<div class="ap-chip ${c}"><small>${k}</small><b>${v}</b></div>`).join('');
      $('#ap-name').textContent = '';
      box.classList.remove('hidden');
      if (desk) this.layoutDesk(); else this.placeApproach(box);
      try { this.renderApproach(); } catch { /* image des fourches au prochain affichage */ }
    } else {
      box.classList.add('hidden'); this.aidOn = false; this.aidLast = null;
      if (desk) this.layoutDesk();
    }
  }

  // Vue des fourches dans le panneau : caméra sur le tablier, au ras des fourches, vers l'avant
  renderApproach() {
    const v = $('#approach .ap-view');
    if (!v) return;
    const b = v.getBoundingClientRect();
    if (b.width < 20 || b.height < 20) return;
    const fl = this.fl;
    if (!this.aidCam) this.aidCam = new THREE.PerspectiveCamera(43, 16 / 9, 0.05, 80);   // ≈ 28 % plus proche qu'à 58°
    const c = this.aidCam;
    const p = new THREE.Vector3();
    fl.forkCamAnchor.getWorldPosition(p);
    const T = this.aidLast;
    // vue de dessus, du haut du mât (≈ 2,3 m) : on voit les deux fourches, les ouvertures de la palette et
    // son axe, donc le centrage et l'angle. La hauteur se lit dans la vue Fourches (de côté).
    const gy = (fl.y || 0) + fl.forkY;
    const tipZ = SPEC.forkHeelZ + SPEC.forkLen, gap = T ? Math.max(0, Math.min(3, T.gap)) : 1;
    const eye = localToWorld(fl.x, fl.z, fl.h, 0, 0.35), at = localToWorld(fl.x, fl.z, fl.h, 0, tipZ + gap * 0.5);
    // charge haute sur la palette (caisse de 1 m et plus) : la caméra la traverserait et l'image serait
    // blanche. La charge est cachée le temps de cette image : on voit le plancher, ses ouvertures et les fourches.
    const hide = [T && T.p, fl.carried].filter((q) => q && q.mesh)
      .flatMap((q) => q.mesh.children.filter((o) => o.visible && (o === q.loadGroup || o.position.y > PALLET.DECK + 0.02)));
    c.position.set(eye.x, Math.max((fl.y || 0) + 2.3, gy + 1.2, T ? T.p.baseY + PALLET.DECK + 0.9 : 0), eye.z);
    c.lookAt(at.x, T ? T.p.baseY : gy, at.z);
    c.aspect = b.width / b.height; c.updateProjectionMatrix();
    const r = this.renderer, H = innerHeight;
    const x = Math.round(b.left), y = Math.round(H - b.bottom), w = Math.round(b.width), h = Math.round(b.height);
    const drv = fl.driver.visible; fl.driver.visible = false;
    for (const gq of hide) gq.visible = false;
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    r.render(this.scene, c);
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
    fl.driver.visible = drv;
    for (const gq of hide) gq.visible = true;
    // le panneau est translucide (flou d'arrière-plan) : l'image est recopiée dans son propre canevas, opaque
    const pr = r.getPixelRatio(), cw = Math.round(w * pr), ch = Math.round(h * pr);
    if (v.width !== cw || v.height !== ch) { v.width = cw; v.height = ch; }
    const g = v.getContext('2d');
    g.drawImage(r.domElement, x * pr, Math.round(b.top) * pr, cw, ch, 0, 0, cw, ch);
    // repères : axe des fourches (pointillé blanc) et axe de la palette (vert si aligné, sinon orange)
    const proj = (wx, wy, wz) => { const q = new THREE.Vector3(wx, wy, wz).project(c); return [(q.x + 1) / 2 * cw, (1 - q.y) / 2 * ch, q.z < 1]; };
    const line = (A, B, col, dash, wd) => { if (!A[2] || !B[2]) return; g.save(); g.strokeStyle = col; g.lineWidth = wd * pr; g.setLineDash(dash.map((d) => d * pr)); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); g.restore(); };
    const f0 = localToWorld(fl.x, fl.z, fl.h, 0, SPEC.forkHeelZ), f1 = localToWorld(fl.x, fl.z, fl.h, 0, 6);
    line(proj(f0.x, gy, f0.z), proj(f1.x, gy, f1.z), 'rgba(255,255,255,.85)', [7, 6], 2);
    if (T) {
      const P = T.p, ux = Math.sin(P.h), uz = Math.cos(P.h), yb = P.baseY + 0.02;
      const ok = Math.abs(T.l.x) <= 0.04 && Math.abs(T.da) <= 0.07;
      line(proj(P.x - ux * 2.5, yb, P.z - uz * 2.5), proj(P.x + ux * 0.6, yb, P.z + uz * 0.6), ok ? '#2ecc71' : '#ff8a1a', [], 3);
    }
  }

  nextDest() {
    if (this.mode !== 'play' || !this.steps) return null;
    for (let k = this.stepIdx; k < this.steps.length; k++) {
      const st = this.steps[k];
      const d = st && st.dest ? st.dest(this.ctx()) : null;
      if (d) return { ...d, later: k !== this.stepIdx };
    }
    return null;
  }

  drawMinimap() {
    const c = $('#minimap');
    if (!c || c.offsetParent === null) return;
    const g = c.getContext('2d');
    const W = c.width, H = c.height;
    const k = W / 240;
    const sx = W / 62, sz = H / 36;
    // Vue de dessus, nord (+z) en haut : la droite du plan est −x (repère main droite de Three.js)
    const X = (x) => (31 - x) * sx, Z = (z) => (15 - z) * sz;
    const fl = this.fl;
    const headingUp = this.mapMode === 'heading';
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#1e252d';
    g.fillRect(0, 0, W, H);
    g.save();
    if (headingUp) {
      // « Chariot en haut » : la carte tourne autour du chariot, zoomée, avant du chariot vers le haut
      g.translate(W / 2, H * 0.56);
      g.scale(3.4, 3.4);
      g.rotate(fl.h);
      g.translate(-X(fl.x), -Z(fl.z));
    } else {
      // « Nord en haut » : plan agrandi autour du chariot (il suit le chariot)
      g.translate(W / 2, H / 2);
      g.scale(3.0, 3.0);
      g.translate(-X(fl.x), -Z(fl.z));
    }
    const rect = (r, col) => { g.fillStyle = col; g.fillRect(X(r.maxX), Z(r.maxZ), (r.maxX - r.minX) * sx, (r.maxZ - r.minZ) * sz); };
    const open = this.world.open;
    if (open) {
      // terrain d'essai : asphalte, ateliers, cônes
      g.fillStyle = '#3d5a35'; g.fillRect(X(80), Z(70), 160 * sx, 140 * sz);
      rect(LOT, '#4a5058');
      const poly = (pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke(); };
      poly(fig8Points(80), '#f2c200', 0.25 * sx);
      const box = (r, col) => { g.strokeStyle = col; g.lineWidth = 0.15 * sx; g.strokeRect(X(r.maxX), Z(r.maxZ), (r.maxX - r.minX) * sx, (r.maxZ - r.minZ) * sz); };
      box(UTURN, '#e8e8e8'); box(LOADPAD, '#4590b7'); box(PARK, '#f2c200');
      rect({ minX: LANE.x0, maxX: LANE.x1, minZ: LANE.z0, maxZ: LANE.z1 }, 'rgba(255,255,255,.12)');
      rect({ minX: LANE.x0, maxX: LANE.x1, minZ: LANE.brakeZ - 0.15, maxZ: LANE.brakeZ + 0.15 }, '#d4342b');
      rect({ minX: BASE_RACK.x0, maxX: BASE_RACK.x1, minZ: BASE_RACK.zFront, maxZ: BASE_RACK.zBack }, '#1f4fa8');
      rect({ minX: BASE_TRUCK.minX, maxX: BASE_TRUCK.maxX, minZ: BASE_TRUCK.minZ, maxZ: BASE_TRUCK.maxZ + 1.9 }, '#777');
      for (const c of this.world.cones) { g.fillStyle = c.knocked ? '#7a4a2a' : '#ff6a00'; g.beginPath(); g.arc(X(c.x), Z(c.z), 0.35 * sx, 0, Math.PI * 2); g.fill(); }
    } else {
    g.fillStyle = '#2a333d';
    g.fillRect(X(30), Z(14), 60 * sx, 34 * sz);
    rect(ZONES.walkway, '#2e9e4f');
    ZONES.horn.forEach((h) => rect(h, 'rgba(242,194,0,.5)'));
    rect(ZONES.parking, 'rgba(242,194,0,.25)');
    for (const r of Object.values(RACK.rows)) rect({ minX: RACK.x0, maxX: RACK.x0 + RACK.bays * RACK.bayW, minZ: Math.min(r.zFront, r.zBack), maxZ: Math.max(r.zFront, r.zBack) }, '#1f4fa8');
    rect({ minX: 18, maxX: 20.5, minZ: -16, maxZ: -4.6 }, '#777');
    if (this.world.dock && this.world.dock.trailer) { const r = this.world.trailerRearZ(); rect({ minX: DOCK.x0, maxX: DOCK.x1, minZ: r - 12, maxZ: r }, '#cfd4da'); }
    rect({ minX: RAMP.x0, maxX: RAMP.x1, minZ: RAMP.z0, maxZ: RAMP.z1 }, '#8a8f96');
    rect({ minX: PLATFORM.x0, maxX: PLATFORM.x1, minZ: PLATFORM.z0, maxZ: PLATFORM.z1 }, '#a7acb3');
    }
    if (this.data && this.data.zone && this.data.zone.minX !== undefined) rect(this.data.zone, 'rgba(46,204,113,.6)');
    if (this.data && this.data.bay) rect(this.data.bay, 'rgba(46,204,113,.8)');
    if (this.data && this.data.cps) {
      for (const cp of this.data.cps) {
        if (cp.onMap === false) continue;   // point passé, ou plus loin que les 2 prochains
        g.fillStyle = cp.ring.material.color.getStyle();
        g.beginPath(); g.arc(X(cp.x), Z(cp.z), (cp.ring.material.color.getHex() === 0xf1c40f ? 4.5 : 2.5) * k, 0, Math.PI * 2); g.fill();
      }
    }
    for (const p of this.world.pallets) {
      g.fillStyle = '#c49a63';
      if (p.w) { const s = Math.abs(X(1) - X(0)); g.save(); g.translate(X(p.x), Z(p.z)); g.rotate(-p.h); g.fillRect(-p.w / 2 * s, -2 * k, p.w * s, 4 * k); g.restore(); }
      else g.fillRect(X(p.x) - 2 * k, Z(p.z) - 2 * k, 4 * k, 4 * k);
    }
    for (const p of this.world.pedestrians) { g.fillStyle = '#ff7a00'; g.beginPath(); g.arc(X(p.x), Z(p.z), 2.8 * k, 0, Math.PI * 2); g.fill(); }
    // repères pour la visite guidée (src/tour.js), en pixels du dessin : chariot, piétons, allée piétonne, ligne
    {
      const T = g.getTransform(), sc = Math.hypot(T.a, T.b), pt = (x, z) => { const q = T.transformPoint(new DOMPoint(X(x), Z(z))); return [q.x, q.y]; };
      const wk = open ? null : [pt(ZONES.walkway.minX, ZONES.walkway.minZ), pt(ZONES.walkway.maxX, ZONES.walkway.maxZ)];
      const d = this.nextDest();
      this.mapMarks = { W, H, cart: [...pt(fl.x, fl.z), sx * 1.6 * 2.2 * sc], peds: this.world.pedestrians.map((p) => [...pt(p.x, p.z), 2.8 * k * sc + 8]),
        walk: wk && [Math.min(wk[0][0], wk[1][0]), Math.min(wk[0][1], wk[1][1]), Math.max(wk[0][0], wk[1][0]), Math.max(wk[0][1], wk[1][1])],
        line: d ? [pt(fl.x, fl.z), pt(d.x, d.z)] : null };
    }
    // Prochaine destination : ligne pointillée depuis le chariot + cible qui pulse
    const dest = this.nextDest();
    let labelAt = null;
    if (dest) {
      const dx = X(dest.x), dz = Z(dest.z);
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 220);
      g.save();
      g.globalAlpha = dest.later ? 0.55 : 1;
      g.strokeStyle = 'rgba(0, 229, 255, .85)'; g.lineWidth = 1.6 * k; g.setLineDash([5 * k, 4 * k]);
      // chemin par les allées (le même que celui calculé pour le guidage) ; sinon une ligne droite
      const FG = this.floorGuide;
      g.beginPath();
      if (FG && FG.pathOk && FG.px) {
        g.setLineDash([]); g.lineWidth = 3 * k; g.lineJoin = 'round'; g.lineCap = 'round';
        g.moveTo(X(fl.x), Z(fl.z));
        for (let i = 0; i < FG.px.length; i++) g.lineTo(X(FG.px[i]), Z(FG.pz[i]));
        g.lineTo(dx, dz);
      } else { g.moveTo(X(fl.x), Z(fl.z)); g.lineTo(dx, dz); }
      g.stroke();
      g.setLineDash([]);
      g.lineWidth = 2 * k;
      g.beginPath(); g.arc(dx, dz, (6 + 4 * pulse) * k, 0, Math.PI * 2); g.stroke();
      // nouvelle destination (demande 281) : 3 s de pulsation plus ample (second anneau), puis la pulsation normale ;
      // animations réduites : un second anneau fixe
      const boost = this.destCue ? Math.max(0, (this.destCue - performance.now()) / 3000) : 0;
      if (boost > 0 && !dest.later) {
        const still = this.motionStill(), wave = still ? 1 : (performance.now() % 750) / 750;
        g.globalAlpha = still ? 0.9 : Math.min(1, boost * 2) * (1 - wave * 0.8);
        g.lineWidth = 3 * k;
        g.beginPath(); g.arc(dx, dz, (still ? 15 : 9 + 16 * wave) * k, 0, Math.PI * 2); g.stroke();
        g.globalAlpha = 1;
      }
      g.fillStyle = '#00e5ff';
      g.beginPath(); g.arc(dx, dz, 3 * k, 0, Math.PI * 2); g.fill();
      g.restore();
      labelAt = g.getTransform().transformPoint({ x: dx, y: dz });
    }
    const cartAt = g.getTransform().transformPoint({ x: X(fl.x), y: Z(fl.z) });
    // Chariot vu de dessus, à l'échelle agrandie : cône de vision vers l'avant, carrosserie, contrepoids et fourches
    g.save();
    g.translate(X(fl.x), Z(fl.z));
    g.rotate(-fl.h);
    const m = sx * 1.6;   // pixels par mètre (chariot agrandi pour rester lisible)
    const cone = g.createRadialGradient(0, -0.6 * m, 0, 0, -0.6 * m, 5 * m);
    cone.addColorStop(0, 'rgba(255, 236, 160, .45)'); cone.addColorStop(1, 'rgba(255, 236, 160, 0)');
    g.fillStyle = cone;
    g.beginPath(); g.moveTo(0, -0.6 * m); g.arc(0, -0.6 * m, 5 * m, -Math.PI / 2 - 0.45, -Math.PI / 2 + 0.45); g.closePath(); g.fill();
    g.lineWidth = 1.2 * k / 2; g.strokeStyle = '#111';
    g.fillStyle = '#3a3f45'; g.fillRect(-0.58 * m, 0.55 * m, 1.16 * m, 0.55 * m);                       // contrepoids (arrière)
    g.fillStyle = '#f5b800'; g.fillRect(-0.56 * m, -0.6 * m, 1.12 * m, 1.2 * m); g.strokeRect(-0.56 * m, -0.6 * m, 1.12 * m, 1.7 * m);   // carrosserie
    g.fillStyle = '#7d848c'; g.fillRect(-0.45 * m, -0.78 * m, 0.9 * m, 0.16 * m);                     // mât
    g.fillStyle = '#d8dde2';
    for (const fx of [-0.3, 0.3]) g.fillRect((fx - 0.06) * m, -1.95 * m, 0.12 * m, 1.18 * m);       // fourches vers l'avant
    g.restore();
    g.restore();
    // Destination hors du plan (plan agrandi autour du chariot, demande 281) : un repère au bord du plan, dans la direction
    // de la destination, avec son nom ; il pulse plus fort pendant 3 s à une nouvelle destination (destCue)
    const mg = 16 * k, offMap = dest && labelAt && (labelAt.x < mg || labelAt.x > W - mg || labelAt.y < mg || labelAt.y > H - mg);
    if (offMap) {
      const vx = labelAt.x - cartAt.x, vy = labelAt.y - cartAt.y;
      const tx = vx > 0 ? (W - mg - cartAt.x) / vx : vx < 0 ? (mg - cartAt.x) / vx : Infinity;
      const ty = vy > 0 ? (H - mg - cartAt.y) / vy : vy < 0 ? (mg - cartAt.y) / vy : Infinity;
      const t = Math.max(0, Math.min(tx, ty, 1)), ex = cartAt.x + vx * t, ey = cartAt.y + vy * t, ang = Math.atan2(vy, vx);
      const boost = this.destCue ? Math.max(0, (this.destCue - performance.now()) / 3000) : 0;
      const still = this.motionStill(), wave = still ? 1 : (performance.now() % 750) / 750;
      g.save();
      g.globalAlpha = dest.later ? 0.6 : 1;
      g.translate(ex, ey);
      if (boost > 0 && !dest.later) {
        g.strokeStyle = '#00e5ff'; g.lineWidth = 3 * k;
        g.globalAlpha = still ? 0.9 : Math.min(1, boost * 2) * (1 - wave * 0.8);
        g.beginPath(); g.arc(0, 0, (still ? 15 : 9 + 14 * wave) * k, 0, Math.PI * 2); g.stroke();
        g.globalAlpha = 1;
      }
      g.rotate(ang);
      g.fillStyle = '#00e5ff'; g.strokeStyle = 'rgba(0,0,0,.8)'; g.lineWidth = 2 * k;
      g.beginPath(); g.moveTo(9 * k, 0); g.lineTo(-6 * k, -7 * k); g.lineTo(-3 * k, 0); g.lineTo(-6 * k, 7 * k); g.closePath();
      g.stroke(); g.fill();
      g.restore();
      // nom de la destination vers l'intérieur du plan, à côté du repère (centre du texte à la distance dd)
      const bc0 = document.body.classList, fk0 = !bc0.contains('mobile') && !bc0.contains('touch') && !bc0.contains('demo') ? (380 - 26) / (COL_MAX - 26) : 1;
      g.save(); g.font = `bold ${15 * k * fk0}px system-ui, sans-serif`;
      const tw0 = dest.label ? g.measureText(dest.label).width : 0, th0 = 15 * k * fk0; g.restore();
      const dd = 12 * k + Math.abs(Math.cos(ang)) * tw0 / 2 + Math.abs(Math.sin(ang)) * th0 / 2;
      labelAt = { x: ex - Math.cos(ang) * dd, y: ey - Math.sin(ang) * dd + th0 / 2 + 13 * k };
    }
    // Étiquette de la destination (toujours lisible, même carte tournée)
    if (dest && labelAt && dest.label) {
      g.save();
      g.globalAlpha = dest.later ? 0.7 : 1;
      // demande 121 : plan 10 % plus étroit sur ordinateur, étiquette de même taille à l'écran
      const bc = document.body.classList, fk = !bc.contains('mobile') && !bc.contains('touch') && !bc.contains('demo') ? (380 - 26) / (COL_MAX - 26) : 1;
      g.font = `bold ${15 * k * fk}px system-ui, sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'bottom';
      g.lineWidth = 3 * k; g.strokeStyle = 'rgba(0,0,0,.8)'; g.fillStyle = '#00e5ff';
      const ly = Math.max(18 * k, labelAt.y - 13 * k), tw = g.measureText(dest.label).width;
      const lx = Math.min(W - tw / 2 - 4 * k, Math.max(tw / 2 + 4 * k, labelAt.x));   // jamais coupée au bord du plan
      g.strokeText(dest.label, lx, ly);
      g.fillText(dest.label, lx, ly);
      g.restore();
    }
    // Titre de la carte : prochain point et distance ; boussole qui tourne en mode « chariot en haut »
    const info = $('#map-next');
    if (info) {
      // demande 120 : la même distance que l'étiquette au-dessus de la cible et l'aide à l'approche (stopTarget)
      // demande 237 : seulement si l'étiquette au-dessus de la cible n'est pas affichée (vue fourches, étiquette coupée
      // dans les réglages, aide à l'approche) : jamais la même distance à deux endroits
      const tag = this.director && this.director.tagT;
      const T = tag && !tag.hidden ? null : this.stopTarget();
      const txt = T && !T.engaged && !this.aidOn ? `➜ ${T.label} · ${T.d >= 10 ? Math.round(T.d) : Math.max(0, T.d).toFixed(1).replace('.', ',')} m${T.later ? ' (ensuite)' : ''}` : '';
      if (info.textContent !== txt) info.textContent = txt;
    }
    const north = $('#map-north');
    if (north) north.style.transform = headingUp ? `rotate(${fl.h}rad)` : '';
  }

  // Voix de narration (démonstrations), indépendante du son de la scène
  // Narration des démonstrations (situations dangereuses)
  // Son du moteur : volume de 0 à 1 (bouton = couper / rétablir le dernier volume), mémorisé
  setEngineVol(v) {
    if (v > 0) this.engVolBefore = v; else if (this.settings.engineVol > 0) this.engVolBefore = this.settings.engineVol;
    this.settings.engineVol = Math.max(0, Math.min(1, v));
    this.sfx.engineVol = this.settings.engineVol;
    this.saveSettings();
    this.syncEngineUI();
  }

  syncEngineUI() {
    const v = this.settings.engineVol ?? 0.6, pct = Math.round(v * 100);
    this.sfx.engineVol = v;
    const b = $('#eng-btn');
    if (b) { b.classList.toggle('off', v === 0); b.setAttribute('aria-pressed', String(v > 0)); b.title = v > 0 ? `Son du moteur : ${pct} %. Cliquez pour couper le son.` : 'Son du moteur coupé. Cliquez pour rétablir le son.'; }
    for (const id of ['#eng-vol', '#opt-eng-vol']) { const r = $(id); if (r && document.activeElement !== r) r.value = String(pct); }
    const t = $('#opt-eng-vol-txt'); if (t) t.textContent = v > 0 ? `${pct} %` : 'coupé';
  }

  // Son de la conduite (demandes 77 et 78) : un seul bouton, Son (touche J), dans la barre du score. Il coupe les bruits
  // du chariot et la voix de la conduite (visite de l'écran, démonstration d'une mission). Cette voix ne dépend pas
  // de la narration des pages : elle parle même si la narration de la formation est coupée.
  setSound(on) {
    this.settings.sound = on; this.sfx.setMuted(!on); this.saveSettings(); this.syncSettingsUI();
    if (this.tour && this.tour.on) this.tour.soundChanged();
    else if (!on && this.narrator && (this.mode === 'play' || this.mode === 'pause')) this.narrator.stop();
  }

  // Une seule narration : le narrateur du menu (porte-voix) commande aussi les démonstrations
  setNarration(on) { this.setNarrSlides(on); }

  demoSay(text, interrupt = false) {
    if (this.settings.narration) this.narrator.say(text, interrupt);
  }

  // Narration des diapositives et des pages (présentation des étapes, diapositives Sécurité, pièces)
  setNarrSlides(on) {
    this.settings.narrSlides = on;
    this.settings.narration = on;   // démonstrations : même réglage que les pages
    this.saveSettings();
    this.syncSettingsUI();
    this.syncVoiceBtn();
    if (this.mode === 'demo') { if (on) this.narrator.say((($('#ds-log li.on') || {}).textContent || ''), true); else this.narrator.stop(); return; }
    if (!on) this.narrator.stop();
    if (on) this.speakCurrent();
  }

  // Narration activée : lire tout de suite ce qui est affiché (sans attendre un changement de page)
  speakCurrent() {
    if (this.mode === 'explore') {
      if (this.explorer.quiz) return;
      if (this.explorer.idx < 0) this.speakPage(this.stepVoice(stepOf('discover'))); else this.explorer.say();
      return;
    }
    if (this.mode !== 'menu') return;
    const t = this.currentTab || 'home';
    if (t === 'home') { this.speakPage(...this.homeVoice()); return; }
    const st = stepOf(t);
    if (st) this.speakPage(this.stepVoice(st), ...this.pageMore(t));
  }

  // Présentation d'une section : celle qui suit le texte affiché. Le chariot : catalogue (grand écran,
  // présentation du chariot) ou liste des pièces (objectif et étapes).
  stepVoice(st) {
    return st.voiceWide && this.explorer && this.explorer.catalog() ? st.voiceWide : st.voice;
  }

  // Texte de la narration de ce qui est affiché : sections { h, p: [paragraphes] } (fenêtre « Texte de la narration »)
  narrSheet() {
    const step = (t) => stepOf(t);
    const demoSec = (d) => {
      const p = [];
      const bad = (d.phases || []).find((ph) => ph.kind === 'bad'), good = (d.phases || []).find((ph) => ph.kind === 'good');
      const caps = (ph) => (ph ? ph.segments.map((g) => g.cap).filter(Boolean) : []);
      if (bad) p.push({ sub: 'Situation dangereuse' }, ...caps(bad), DEMO_VOICE.toReplay);
      if (d.stops && d.stops.length) p.push({ sub: 'Les moments clés' }, ...d.stops.map((s) => s.say));
      if (good) p.push({ sub: 'Méthode sécuritaire' }, ...caps(good));
      if (d.lesson && d.lesson.length) p.push({ sub: 'À retenir' }, ...(d.retenir ? [d.retenir] : []), ...d.lesson);
      return { h: d.title + (d.risk ? ` (risque : ${d.risk})` : ''), p };
    };
    if (this.mode === 'demo' || this.mode === 'demo-end') return { title: this.demo ? this.demo.title : 'Démonstration', sections: this.demo ? [demoSec(this.demo)] : [] };
    if (this.mode === 'explore') {
      const sec = [{ h: step('discover').title, p: [this.stepVoice(step('discover'))] }];
      const part = this.explorer.narrText && this.explorer.narrText();
      if (part) sec.push(part);
      return { title: '2. Le chariot', sections: sec };
    }
    const t = this.currentTab || 'home';
    if (t === 'home') return { title: 'Accueil', sections: [{ h: 'Présentation', p: [this.homeVoice().join(' ')] }] };
    const st = step(t);
    if (!st) return { title: 'Outils', sections: [] };
    const sec = [{ h: st.practice ? st.title : `${st.n}. ${st.title}`, p: [st.voice] }];
    if (t === 'theory' && this.theorySlides) {
      const sl = this.theorySlides[this.theoryIdx || 0];
      sec.push({ h: sl.t, p: sl.kind === 'theory' ? [sl.s.d, ...(sl.s.p || []), sl.s.img].filter(Boolean) : [slideVoice(sl)] });
    }
    if (t === 'demo') DEMOS.forEach((d) => sec.push(demoSec(d)));
    if (t === 'synth') sec.push({ h: 'Activités de révision', p: [VOICE_LINES.synthActs] }, { h: 'Les 10 règles d\'or', p: [VOICE_LINES.synthGold, ...GOLDEN_RULES.map((g) => g.v)] }, { h: 'Suis-je prêt ?', p: [VOICE_LINES.synthReady] });
    return { title: st.practice ? st.title : `${st.n}. ${st.title}`, sections: sec };
  }

  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    const fmt = (x) => esc(String(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => (typeof x === 'object' ? `<h4>${esc(x.sub)}</h4>` : `<p>${fmt(x)}</p>`)).join('')}</section>`).join('')
      : '<p>Cette page n\'a pas de narration.</p>';
    const body = $('#ns-body');
    // plusieurs sections (films de prévention) : une grille de colonnes, une section par case ;
    // sinon le texte coule en 1 à 3 colonnes selon sa longueur. L'ascenseur sert seulement si le texte dépasse l'écran.
    const len = html.replace(/<[^>]+>/g, '').length, wide = window.innerWidth > 800;
    const grid = wide && sections.length > 2;
    body.className = 'ns-body' + (grid ? ' ns-grid' : '');
    body.innerHTML = grid ? html : `<div class="ns-flow">${html}</div>`;
    const flow = body.querySelector('.ns-flow');
    if (flow) flow.style.columnCount = !wide ? '1' : len > 2600 ? '3' : len > 900 ? '2' : '1';
    $('#narr-sheet').classList.remove('hidden');
    body.scrollTop = 0;
    $('#narr-sheet .ns-close').focus();
  }

  closeNarrSheet() { $('#narr-sheet').classList.add('hidden'); }

  // Commandes de la narration : lecture / pause, partie précédente / suivante, arrêt (= narration coupée)
  narrToggle() {
    const n = this.narrator;
    if (n.current) { if (n.paused) n.resume(); else n.pause(); return; }
    if (!this.settings.narrSlides && this.mode !== 'demo') { this.setNarrSlides(true); return; }
    this.speakCurrent();
  }

  narrStep(d) {
    const n = this.narrator;
    if (d < 0) { if (!n.go(-1)) n.go(0); return; }
    if (n.go(1)) return;
    // fin du texte de la page : fiche suivante de la section Sécurité
    if (this.mode === 'menu' && this.currentTab === 'theory' && this.theorySlides) {
      const i = (this.theoryIdx || 0) + 1;
      if (i < this.theorySlides.length) { this.theoryUser = true; this.showTheorySlide(i); }
    }
  }

  narrOff() {
    if (this.mode === 'demo') { this.setNarration(false); return; }
    this.setNarrSlides(false);
  }

  setNarrVol(v) {
    this.settings.narrVol = Math.max(0, Math.min(1, v));
    this.narrator.setVolume(this.settings.narrVol);
    this.saveSettings();
    this.syncNarrVol();
  }

  // Porte-voix du menu de gauche : au survol, pendant la narration, une réglette règle le volume.
  // Elle reste ouverte tant que la souris est sur le porte-voix ou sur la réglette.
  initVolPop() {
    const btn = $('#voice-btn');
    if (!btn) return;
    const pop = document.createElement('div');
    pop.id = 'vol-pop';
    pop.className = 'nci-vol hidden';
    pop.setAttribute('role', 'group');
    pop.setAttribute('aria-label', 'Volume de la narration');
    pop.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-volume"/></svg><input type="range" class="nci-vol-in" min="0" max="100" step="5" value="100" aria-label="Volume de la narration"><span class="vp-pct">100 %</span>';
    document.body.appendChild(pop);
    let timer = 0;
    const active = () => !btn.classList.contains('off') && !document.body.classList.contains('phone-ui') && btn.offsetParent !== null;
    const show = () => {
      clearTimeout(timer);
      if (!active()) return;
      const r = btn.getBoundingClientRect();
      pop.classList.toggle('hidden', false);
      const nav = btn.closest("aside") || btn;
      pop.style.left = `${Math.round(Math.max(r.right, nav.getBoundingClientRect().right) + 10)}px`;
      pop.style.top = `${Math.round(r.top + r.height / 2 - pop.offsetHeight / 2)}px`;
    };
    const hide = () => { clearTimeout(timer); timer = setTimeout(() => pop.classList.add('hidden'), 350); };
    for (const el of [btn, pop]) { el.addEventListener('pointerenter', show); el.addEventListener('pointerleave', hide); }
    btn.addEventListener('click', () => requestAnimationFrame(() => { if (!active()) pop.classList.add('hidden'); }));
    // molette sur le porte-voix ou la réglette : volume par pas de 5 %
    for (const el of [btn, pop]) el.addEventListener('wheel', (e) => {
      if (pop.classList.contains('hidden')) return;
      e.preventDefault();
      this.setNarrVol((this.settings.narrVol ?? 1) + (e.deltaY < 0 ? 0.05 : -0.05));
    }, { passive: false });
  }

  syncNarrVol() {
    const pct = Math.round((this.settings.narrVol ?? 1) * 100);
    const vp = $('#vol-pop .vp-pct');
    if (vp) vp.textContent = `${pct} %`;
    $$('.nci-vol-in').forEach((r) => { if (document.activeElement !== r) r.value = String(pct); });
    $$('.nci-vol').forEach((l) => { l.title = `Volume de la narration : ${pct} %`; l.classList.toggle('mute', pct === 0); });
  }

  // Mode en classe : toutes les étapes ouvertes. Mode individuel : progression étape par étape.
  setStudent(on) {
    this.settings.student = on;
    if (!on) this.settings.level = 'enseignant';
    else if (this.settings.level === 'enseignant') this.settings.level = 'decouvre';
    this.syncLevel();
    // la narration garde le réglage choisi par l'utilisateur (elle ne se rallume jamais toute seule)
    this.saveSettings();
    this.syncSettingsUI();
    this.syncVoiceBtn();
    this.syncSteps();
  }

  // Réglages : quelle voix sera utilisée
  syncVoiceInfo() {
    const el = $('#voice-info');
    if (!el) return;
    const n = this.narrator.recordedCount;
    el.textContent = this.narrator.kind === 'appareil'
      ? 'La voix de l\'ordinateur lit tous les textes. Elle change d\'un appareil à l\'autre.'
      : n
      ? `Voix préenregistrée : voix neuronale du Québec, vitesse 1,1. ${n} phrases sont enregistrées. Quand le contenu change, un nouvel enregistrement est fait automatiquement. Pour un texte qui n'a pas d'enregistrement, la voix de l'ordinateur lit le texte.`
      : 'Voix préenregistrée à venir. En attendant, la voix de l\'ordinateur lit le texte.';
  }

  // Orientation du plan : 'heading' (tourne avec le chariot) ou 'north' (fixe, nord en haut)
  setMapMode(mode) {
    this.mapMode = mode === 'north' ? 'north' : 'heading';
    store.set('mapView', this.mapMode);
    this.syncMapMode();
    this.drawMinimap();
  }

  syncMapMode() {
    $$('.map-ori').forEach((b) => { const on = b.dataset.mode === this.mapMode; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  }

  // Jauge « transfert de masse » (vue de dessus) : le triangle de stabilité et le point où pèse
  // le chariot chargé — centre de gravité déplacé par l'inertie (h × a / g). Le point sort du
  // triangle = renversement. Rend visible l'effet d'un freinage, d'un virage ou d'une charge haute.
  drawGMeter() {
    const c = $('#g-meter'), fl = this.fl, mp = fl.mp;
    if (!c || !mp || c.offsetParent === null) return;
    const g = c.getContext('2d'), W = c.width, H = c.height;
    // petit affichage (téléphone) : chiffres et mots plus gros, légendes secondaires retirées (texte de 12 px au moins)
    // (seuil à la même échelle qu'avec 440 pixels de large : canevas plus étroit sur ordinateur, demande 121)
    const cw = c.getBoundingClientRect().width, small = cw > 0 && cw / W < 160 / 440;
    const G = 9.81, lat = fl.latAcc / (fl.aTipLimit || fl.aLatLimit || 1), fwd = Math.max(0, fl.fwdRatio || 0);
    const risk = Math.max(lat, fwd);
    const col = risk > 0.85 ? '#ff5a4e' : risk > 0.6 ? '#f5b800' : '#34d07a';
    // point effectif lissé
    const xe = mp.xc - mp.hc * (fl.latAccSigned || 0) / G, ze = mp.zc + mp.hc * (fl.aFwd || 0) / G;
    const now = performance.now(), dt = Math.min(0.1, (now - (this.gmT || now)) / 1000); this.gmT = now;
    const sm = this.gmSm || (this.gmSm = { x: xe, z: ze });
    const al = 1 - Math.exp(-dt / 0.1); sm.x += (xe - sm.x) * al; sm.z += (ze - sm.z) * al;
    this.gmTrail = (this.gmTrail || []).filter((q) => now - q.t < 2000);
    const lq = this.gmTrail[this.gmTrail.length - 1];
    if (!lq || now - lq.t > 60) this.gmTrail.push({ x: sm.x, z: sm.z, t: now });
    g.clearRect(0, 0, W, H);
    // vue de dessus, avant en haut ; +x = gauche du cariste = gauche de l'écran
    // dessin un peu plus petit et plus bas : la charge et le centre de gravité, en haut à droite, ne le touchent pas
    const ts = 110, ox = W / 2, oy = 112;
    const P = (x, z) => [ox - x * ts, oy - z * ts];
    const cl = (v, a, b) => Math.min(b, Math.max(a, v));
    // --- charge sur chaque roue (appuis du triangle : 2 roues avant + pivot de l'essieu arrière).
    // Point d'appui effectif (centre de gravité déplacé par l'inertie) : l'essieu arrière oscillant
    // porte sa part au pivot central, partagée également entre ses 2 roues.
    const t = PHYS.halfTrack, Lr = PHYS.rearPivot, W8 = mp.m * G;
    const fF = cl(1 + sm.z / Lr, 0, 1);                       // part de l'essieu avant
    const fL = cl(fF / 2 + sm.x / (2 * t), 0, 1), fR = cl(fF / 2 - sm.x / (2 * t), 0, 1);
    const fRear = (1 - fF) / 2;
    // référence : roue avant à la charge nominale (2 000 kg au centre de charge, fourches basses)
    const ref = this.gmRef || (this.gmRef = (() => { const r = massProps(0.15, { m: 2000, h: 0.7, z: 1.1 }); return r.m * G * (1 + r.zc / Lr) / 2; })());
    const rearRef = this.gmRearRef || (this.gmRearRef = (() => { const r = massProps(0.15, null); return r.m * G * (-r.zc / Lr) / 2; })());
    const wheels = [
      { x: t, z: 0, f: fL, n: fL * W8 / ref, rear: false },
      { x: -t, z: 0, f: fR, n: fR * W8 / ref, rear: false },
      { x: PHYS.rearHalfTrack, z: -Lr, f: fRear, n: fRear * W8 / rearRef, rear: true },
      { x: -PHYS.rearHalfTrack, z: -Lr, f: fRear, n: fRear * W8 / rearRef, rear: true },
    ];
    // couleur du pneu : vert = charge normale, jaune = élevée, rouge = très élevée ;
    // roue arrière presque délestée : gris, contour clignotant
    const isLight = (w) => (w.rear ? w.n < 0.25 : w.f < 0.03);
    const tireCol = (w) => {
      if (isLight(w)) return '#6b7480';
      const v = w.rear ? 0 : w.n;
      return v > 0.95 ? '#ff5a4e' : v > 0.7 ? '#f5b800' : '#34d07a';
    };
    const blink = Math.floor(now / 250) % 2 === 0;
    // silhouette du chariot (repère)
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(...P(0.6, 0.35), 1.2 * ts, 1.75 * ts, 14); g.stroke();
    // fourches (vers l'avant)
    g.fillStyle = 'rgba(255,255,255,.12)';
    for (const x of [fl.forkX || 0.24, -(fl.forkX || 0.24)]) { const [px, pz] = P(x, 0.35); g.fillRect(px - 5, pz - 40, 10, 40); }
    // triangle de stabilité
    const tri = [P(t, 0), P(-t, 0), P(0, -Lr)];
    // le triangle prend la couleur de l'état : vert, jaune (limite proche), rouge (risque de basculement)
    g.fillStyle = risk > 0.85 ? 'rgba(255,90,78,.22)' : risk > 0.6 ? 'rgba(245,184,0,.18)' : 'rgba(52,208,122,.10)';
    g.strokeStyle = risk > 0.85 ? '#ff5a4e' : risk > 0.6 ? '#f5b800' : 'rgba(52,208,122,.95)'; g.lineWidth = risk > 0.6 ? 4 : 3;
    g.beginPath(); g.moveTo(...tri[0]); g.lineTo(...tri[1]); g.lineTo(...tri[2]); g.closePath(); g.fill(); g.stroke();
    // roues : les roues arrière pivotent avec la direction (Ackermann, comme le modèle 3D)
    const tS = Math.tan(fl.steer || 0);
    // repères pour la visite guidée (src/tour.js) : triangle, point, pourcentages des roues, en pixels du dessin
    const marks = this.gmMarks = { W, H, tri, pcts: [], pt: null };
    g.font = small ? '800 46px system-ui, sans-serif' : '800 34px system-ui, sans-serif'; g.textBaseline = 'middle';
    for (const w of wheels) {
      const [px, pz] = P(w.x, w.z);
      const ang = w.rear && Math.abs(tS) > 1e-4 ? Math.atan(SPEC.wheelbase / (w.x - SPEC.wheelbase / tS)) : 0;
      const c0 = tireCol(w), light = isLight(w);
      g.save(); g.translate(px, pz); g.rotate(-ang);
      const hw = w.rear ? 10 : 12, hh = w.rear ? 20 : 24;
      g.fillStyle = c0; g.globalAlpha = light ? 0.55 : 1;
      g.beginPath(); g.roundRect(-hw, -hh, 2 * hw, 2 * hh, 5); g.fill(); g.globalAlpha = 1;
      // crampons (repère de rotation)
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2;
      for (let k = -hh + 7; k < hh - 3; k += 8) { g.beginPath(); g.moveTo(-hw + 2, k); g.lineTo(hw - 2, k); g.stroke(); }
      g.strokeStyle = light ? (blink ? '#ffffff' : 'rgba(255,255,255,.2)') : '#0d1116'; g.lineWidth = light ? 3 : 2;
      if (light) g.setLineDash([5, 4]);
      g.beginPath(); g.roundRect(-hw, -hh, 2 * hw, 2 * hh, 5); g.stroke(); g.setLineDash([]);
      g.restore();
      // part du poids total sur cette roue
      const side = w.x > 0 ? -1 : 1;
      g.textAlign = side < 0 ? 'right' : 'left';
      g.fillStyle = light ? '#c9d3dd' : c0;
      g.fillText(`${Math.round(w.f * 100)} %`, px + side * (hw + 8), pz);
      const tw = g.measureText(`${Math.round(w.f * 100)} %`).width, x0 = px + side * (hw + 8);
      marks.pcts.push([Math.min(x0, x0 + side * tw), pz - 22, Math.max(x0, x0 + side * tw), pz + 22]);
    }
    g.textBaseline = 'alphabetic';
    // centre de gravité au repos (cercle pointillé) et flèche de l'inertie vers le point effectif
    const [sx, sz] = P(mp.xc, mp.zc);
    const [ex, ez] = P(cl(sm.x, -1.1, 1.1), cl(sm.z, -2.0, 0.4));
    g.setLineDash([4, 4]); g.strokeStyle = 'rgba(220,228,236,.8)'; g.lineWidth = 2;
    g.beginPath(); g.arc(sx, sz, 8, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    const L = Math.hypot(ex - sx, ez - sz);
    if (L > 12) {
      const ux = (ex - sx) / L, uz = (ez - sz) / L;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4;
      g.beginPath(); g.moveTo(sx, sz); g.lineTo(ex - ux * 14, ez - uz * 14); g.stroke();
      g.beginPath(); g.moveTo(ex - ux * 2, ez - uz * 2); g.lineTo(ex - ux * 16 - uz * 8, ez - uz * 16 + ux * 8); g.lineTo(ex - ux * 16 + uz * 8, ez - uz * 16 - ux * 8); g.closePath(); g.fill();
    }
    // trace
    for (const q of this.gmTrail) {
      const [tx, tz] = P(cl(q.x, -1.1, 1.1), cl(q.z, -2.0, 0.4));
      g.globalAlpha = 0.45 * (1 - (now - q.t) / 2000); g.fillStyle = col;
      g.beginPath(); g.arc(tx, tz, 4, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
    // point effectif (halo qui grossit avec le risque)
    g.fillStyle = col; g.globalAlpha = 0.25 + 0.25 * Math.min(1, risk);
    g.beginPath(); g.arc(ex, ez, 14 + 12 * Math.min(1, risk), 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = '#111'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(ex, ez, 10, 0, Math.PI * 2); g.fill(); g.stroke();
    marks.pt = [ex, ez, 26];
    // légendes (gros caractères : lisibles de loin)
    const fA = small ? '700 44px system-ui, sans-serif' : '700 28px system-ui, sans-serif', fM = small ? '800 44px system-ui, sans-serif' : '800 32px system-ui, sans-serif';
    const mTxt = fl.carried ? `${fl.carried.mass} kg` : 'À vide';
    g.font = fM; const wM = g.measureText(mTxt).width;
    g.font = fA; g.fillStyle = '#9aa7b4'; g.textAlign = 'left';
    // canevas étroit (demande 121) : si les deux ne tiennent pas sur la ligne, la flèche seule montre l'avant
    g.fillText(20 + g.measureText('▲ AVANT').width + 12 + wM <= W ? '▲ AVANT' : '▲', 10, small ? 44 : 30);
    g.textAlign = 'right'; g.font = fM; g.fillStyle = '#e4e1d8';
    g.fillText(mTxt, W - 10, small ? 44 : 30);
    if (!small) {
      g.font = '600 28px system-ui, sans-serif'; g.fillStyle = '#9aa7b4';
      g.fillText(`CG à ${mp.hc.toFixed(2).replace('.', ',')} m`, W - 10, 66);
      g.textAlign = 'left'; g.font = '600 28px system-ui, sans-serif';
      g.fillStyle = '#c9d3dd'; g.fillText('◌ au repos', 10, H - 14);
      g.fillStyle = col; g.textAlign = 'right'; g.fillText('● avec l\'inertie', W - 10, H - 14);
    }
    g.textAlign = 'left';
    // demande 71 : pas de mot d'état, le triangle coloré suffit (vert < 60 %, jaune < 85 %, rouge au-delà).
    // Stabilité repliée : un petit triangle de la même couleur dans le titre (nom de l'état pour le lecteur d'écran).
    const ZONES = [['z-ok', 'Stable'], ['z-near', 'Limite proche'], ['z-risk', 'Risque de basculement']];
    const [zc, zt] = ZONES[risk > 0.85 ? 2 : risk > 0.6 ? 1 : 0], mini = $('#gm-mini');
    if (mini && mini.getAttribute('aria-label') !== zt) { mini.setAttribute('aria-label', zt); mini.setAttribute('class', 'gm-mini ' + zc); }
    $('#hud-bl').classList.toggle('gm-alert', risk > 0.6);
    $('#hud-bl').classList.toggle('gm-danger', risk > 0.85);
  }

  // Mât et fourches, vue de côté (avant à droite) : hauteur, inclinaison, écartement, charge
  drawMast() {
    const c = $('#mast-view'), fl = this.fl;
    if (!c || c.offsetParent === null) return;
    const g = c.getContext('2d'), W = c.width, H = c.height;
    const h = fl.forkY || 0, t = fl.tilt || 0, fx = fl.forkX || SPEC.forkX;
    const near = this.mastObstacles();
    // demande 122 : palettes dessinées à l'échelle, à leur vraie place (profondeur sur les fourches, hauteur)
    const pals = this.mastPallets();
    // demande 237 : la capacité au-dessus de 3,0 m s'écrit sur le dessin seulement si la plaque de capacité est cachée
    const pl = $('#hud-bl .st-plate'), plateShown = !!(pl && pl.offsetParent !== null && pl.getBoundingClientRect().height > 4);
    const key = [plateShown, h.toFixed(3), t.toFixed(3), fx.toFixed(3), fl.carried ? fl.carried.mass : 0, near.map((o) => [o.d, o.y0, o.y1].map((v) => v.toFixed(2)).join(',')).join(';'),
      pals.map((q) => [q.z0, q.y, q.hgt].map((v) => v.toFixed(3)).join(',') + (q.carried ? 'c' : '')).join(';')].join('|');
    if (key === this.mastKey) return;
    this.mastKey = key;
    g.clearRect(0, 0, W, H);
    const high = h > 3.0;
    // en-tête : hauteur des fourches
    g.textBaseline = 'alphabetic';
    // demande 121 : dessin plus étroit, texte de même taille. Le mot « FOURCHES » devient un dessin : une fourche
    // (talon et lame) et une flèche haut-bas, puis la hauteur
    g.strokeStyle = '#9aa7b4'; g.fillStyle = '#9aa7b4'; g.lineWidth = 4; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(14, 6); g.lineTo(14, 30); g.lineTo(42, 30); g.stroke();
    g.lineWidth = 2.5; g.beginPath(); g.moveTo(26, 9); g.lineTo(26, 23); g.stroke();
    g.beginPath(); g.moveTo(21, 12); g.lineTo(26, 5); g.lineTo(31, 12); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(21, 20); g.lineTo(26, 27); g.lineTo(31, 20); g.closePath(); g.fill();
    g.font = '800 34px system-ui, sans-serif'; g.fillStyle = high ? '#f5b800' : '#e4e1d8'; g.textAlign = 'right';
    g.fillText(`${h.toFixed(2).replace('.', ',')} m`, W - 12, 32);
    // échelle 0 à 4,5 m
    const y0 = 270, sc = 190 / SPEC.maxFork, bx = 96;
    const Y = (m) => y0 - m * sc;
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(10, y0); g.lineTo(W - 10, y0); g.stroke();
    g.font = '600 22px system-ui, sans-serif'; g.textAlign = 'right'; g.fillStyle = '#7f8b98';
    for (const m of [0, 1.5, 4.5]) { g.fillText(m.toFixed(1).replace('.', ','), 40, Y(m) + 6); g.fillRect(44, Y(m) - 1, 8, 2); }
    // 3,0 m : la capacité baisse au-dessus (plaque)
    g.setLineDash([6, 5]); g.strokeStyle = '#78b9d9'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(44, Y(3)); g.lineTo(W - 10, Y(3)); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#78b9d9'; g.fillText('3,0', 40, Y(3) + 6);
    g.textAlign = 'right'; g.font = '600 20px system-ui, sans-serif'; if (!plateShown) g.fillText(`${capacityAt(3.01)} kg au-dessus`, W - 12, Y(3) - 7);
    // mât incliné autour de sa base (inclinaison arrière : le haut part vers la gauche)
    const s = Math.sin(t), co = Math.cos(t);
    const at = (along, off) => [bx - s * along + co * off, y0 - co * along - s * off];
    const top = Math.max(SPEC.maxFork * 0.62, h + 0.4) * sc;
    g.strokeStyle = '#8a96a3'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(...at(0, -6)); g.lineTo(...at(top, -6)); g.stroke();
    g.lineWidth = 6; g.strokeStyle = '#b4bec8';
    g.beginPath(); g.moveTo(...at(Math.max(0, h * sc - 30), 4)); g.lineTo(...at(h * sc + 34, 4)); g.stroke();
    // fourche (talon + lame), lame perpendiculaire au mât
    // une seule échelle (sc, pixels par mètre) pour la hauteur, la fourche, la charge et les obstacles :
    // les proportions sont celles de la vue 3D
    const L = SPEC.forkLen * sc;
    const heel = at(h * sc, 8), tip = at(h * sc, 8 + L);
    g.strokeStyle = high ? '#f5b800' : '#e4e1d8'; g.lineWidth = 7; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(...at(h * sc + 30, 8)); g.lineTo(...heel); g.lineTo(...tip); g.stroke();
    // palettes (demande 122) : la palette portée, celle où les fourches sont engagées (posée sur les lisses, au sol)
    // et celle qu'on approche. Plancher et charge à l'échelle, à leur profondeur réelle par rapport au talon des
    // fourches : on voit si la palette est rendue au fond de l'emplacement (entre les lisses).
    const pal = (x0, yb, q) => {
      const D = PALLET.D * sc, dk = Math.max(5, PALLET.DECK * sc), lh = Math.max(0, q.hgt - PALLET.DECK) * sc;
      if (lh > 0) {
        const ld = Math.min(PALLET.D, q.ld) * sc, lx = x0 + (D - ld) / 2;
        g.fillStyle = 'rgba(200,147,90,.9)'; g.strokeStyle = '#7a5530'; g.lineWidth = 2;
        g.fillRect(lx, yb - dk - lh, ld, lh); g.strokeRect(lx, yb - dk - lh, ld, lh);
      }
      // plancher vu de côté : planche du dessus, blocs, planche du dessous
      g.fillStyle = '#c9a26b'; g.strokeStyle = '#6b4a26'; g.lineWidth = 1.5;
      g.fillRect(x0, yb - dk, D, dk * 0.3); g.strokeRect(x0, yb - dk, D, dk * 0.3);
      g.fillRect(x0, yb - dk * 0.25, D, dk * 0.25);
      for (const u of [0, 0.5, 1]) { const bw = Math.max(4, 0.14 * sc), bxx = x0 + u * (D - bw); g.fillRect(bxx, yb - dk * 0.7, bw, dk * 0.45); g.strokeRect(bxx, yb - dk * 0.7, bw, dk * 0.45); }
      // masse de la charge : écrite une seule fois, en haut de la vue de dessus (demande 237)
    };
    for (const q of pals) {
      const off = 8 + (q.z0 - SPEC.forkHeelZ) * sc;   // face arrière de la palette, depuis le talon des fourches
      if (q.carried) {
        // sur les fourches : suit l'inclinaison du mât
        g.save(); g.translate(...at(h * sc, 0)); g.rotate(-t);
        pal(off, -4, q);
        g.restore();
      } else pal(bx + off, Y(q.y), q);
    }
    // obstacles devant les pointes (lisse, montant, mur, palette…) : bloc à leur hauteur et à leur distance,
    // pour voir à quelle profondeur sont les fourches. Même échelle que la hauteur.
    const tipX = tip[0], pxm = sc;
    for (const o of near) {
      const x0 = Math.min(W - 16, tipX + Math.max(-L, o.d * pxm)), x1 = Math.min(W - 4, x0 + Math.max(8, o.depth * pxm));
      let ya = Y(Math.min(SPEC.maxFork + 0.3, o.y1)), yb = Y(Math.max(0, o.y0));
      if (yb - ya < 6) { const m = (ya + yb) / 2; ya = m - 3; yb = m + 3; }   // lisse mince : bloc lisible
      const close = o.d < 0.6;
      g.fillStyle = close ? 'rgba(255,122,26,.55)' : 'rgba(120,185,217,.35)';
      g.strokeStyle = close ? '#ff7a1a' : '#78b9d9'; g.lineWidth = 2;
      g.fillRect(x0, ya, x1 - x0, Math.max(3, yb - ya)); g.strokeRect(x0, ya, x1 - x0, Math.max(3, yb - ya));
    }
    if (near.length) {
      const d = near[0].d;
      // ligne verticale : où commence l'obstacle le plus proche, par rapport aux pointes
      const xl = Math.min(W - 16, tipX + Math.max(-L, d * pxm));
      g.setLineDash([5, 4]); g.strokeStyle = d < 0.6 ? '#ff7a1a' : '#78b9d9'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(xl, 46); g.lineTo(xl, y0); g.stroke(); g.setLineDash([]);
      // demande 120 : plus de « Pointes : x cm » (second compteur) ; la seule distance est celle de l'étiquette
      // et de l'aide à l'approche. Ici, le dessin suffit : la palette, les lisses et cette ligne, à l'échelle.
    }
    g.lineCap = 'butt';
    // roue avant (repère au sol)
    g.fillStyle = '#3a434d'; g.beginPath(); g.arc(bx - 40, y0 - 22, 22, 0, Math.PI * 2); g.fill();
    // inclinaison et écartement
    const deg = Math.round(Math.abs(t) * 180 / Math.PI);
    g.textAlign = 'left'; g.font = '600 26px system-ui, sans-serif'; g.fillStyle = '#9aa7b4';
    g.fillText('Mât', 12, 306);
    g.fillText('Écartement', 12, 340);
    g.textAlign = 'right'; g.font = '800 28px system-ui, sans-serif'; g.fillStyle = '#e4e1d8';
    g.fillText(deg === 0 ? '0°' : `${deg}° ${t > 0 ? 'arrière' : 'avant'}`, W - 12, 306);
    g.fillText(`${Math.round(fx * 200)} cm`, W - 12, 340);
  }

  // Palettes de la vue de côté (demande 122) : portée, engagée (posée ou en train d'être prise) ou approchée
  // (dans l'axe, à 1,5 m au plus des pointes). z0 : face arrière (côté chariot) dans le repère du chariot ;
  // y : dessous de la palette par rapport au sol du chariot ; hgt : plancher et charge.
  mastPallets() {
    const fl = this.fl, w = this.world;
    if (!w || this.mode !== 'play') return [];
    const T = this.approachTarget(), set = new Set();
    if (fl.carried) set.add(fl.carried);
    if (fl.engaged) for (const p of fl.engaged) set.add(p);
    if (T && T.gap <= 1.5) set.add(T.p);
    const out = [];
    for (const p of set) {
      if (!p || p.fallen || p.falling) continue;
      const l = worldToLocal(fl.x, fl.z, fl.h, p.x, p.z);
      if (Math.abs(angleDiffMod180(fl.h, p.h)) > 0.7 || l.z < 0) continue;
      out.push({ p, z0: l.z - PALLET.D / 2, y: p.baseY - (fl.y || 0), hgt: p.height || PALLET.DECK, ld: p.load === 'boxes' || !p.load ? 1.1 : 1.15, mass: p.mass, carried: p === fl.carried });
    }
    return out;
  }

  // Obstacles dans le couloir des fourches (largeur des fourches + 10 cm de chaque côté), devant les
  // pointes (jusqu'à 1,5 m) : distance aux pointes, profondeur et hauteurs (par rapport au sol du chariot).
  // La palette portée et celle qu'on engage ne comptent pas. Triés du plus proche au plus loin.
  mastObstacles() {
    const fl = this.fl, w = this.world;
    if (!w || !w.getObstacles || this.mode !== 'play') return [];
    const tipZ = SPEC.forkHeelZ + SPEC.forkLen, half = (fl.forkX || SPEC.forkX) + 0.16, gy = fl.y || 0;
    const out = [], skip = new Set(this.mastPallets().map((q) => q.p));   // palettes dessinées comme palettes
    for (const o of w.getObstacles(fl.carried)) {
      if (o.kind === 'cone' || (o.ref && (o.ref === fl.carried || (fl.engaged && fl.engaged.has(o.ref)) || (skip && skip.has(o.ref))))) continue;
      const B = o.obb;
      if (Math.hypot(B.cx - fl.x, B.cz - fl.z) > Math.hypot(B.hx, B.hz) + tipZ + 1.5) continue;
      // contour de l'obstacle dans le repère du chariot, coupé à la bande des fourches (|x| ≤ half) : seule la
      // partie de l'obstacle qui est devant les fourches compte (une lisse de 16 m, chariot de biais, n'est pas
      // « proche » parce qu'un de ses bouts l'est)
      let P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => { const p = localToWorld(B.cx, B.cz, B.h || 0, sx * B.hx, sz * B.hz), l = worldToLocal(fl.x, fl.z, fl.h, p.x, p.z); return [l.x, l.z]; });
      for (const [sg, lim] of [[1, half], [-1, -half]]) {
        const inside = (q) => sg * q[0] <= sg * lim, Q = [];
        for (let i = 0; i < P.length; i++) {
          const a = P[i], b = P[(i + 1) % P.length], ia = inside(a), ib = inside(b);
          if (ia) Q.push(a);
          if (ia !== ib) { const t = (lim - a[0]) / (b[0] - a[0]); Q.push([lim, a[1] + t * (b[1] - a[1])]); }
        }
        P = Q;
        if (!P.length) break;
      }
      if (!P.length) continue;
      const z0 = Math.min(...P.map((q) => q[1])), z1 = Math.max(...P.map((q) => q[1]));
      if (z1 < SPEC.forkHeelZ || z0 > tipZ + 1.5) continue;
      out.push({ d: z0 - tipZ, depth: Math.min(1.2, z1 - Math.max(z0, SPEC.forkHeelZ)), y0: o.y0 - gy, y1: o.y1 - gy });
    }
    return out.sort((a, b) => a.d - b.d).slice(0, 4);
  }

  // Schéma « Équilibre » : vue de côté (centre de gravité de chaque pièce et combiné, essieu avant)
  // et vue de dessus (triangle de stabilité et projection du centre de gravité)
  drawBalance() {
    const c = $('#cg-view'), mp = this.fl.mp, fl = this.fl;
    if (!c || !mp || c.offsetParent === null) return;
    const g = c.getContext('2d'), W = c.width, H = c.height, k = W / 240;
    g.clearRect(0, 0, W, H);
    const risk = Math.max(fl.fwdRatio || 0, (fl.latAcc || 0) / (fl.aTipLimit || fl.aLatLimit || 1));
    const col = risk > 0.85 ? '#e74c3c' : risk > 0.6 ? '#f5b800' : '#2ecc71';
    // Animation du déplacement : position lissée (le point glisse), trace des 3 dernières secondes,
    // et repère du centre de gravité « à vide » relié à la position actuelle par une flèche
    const now = performance.now();
    const dtv = Math.min(0.1, (now - (this.cgT || now)) / 1000); this.cgT = now;
    const sm = this.cgSm || (this.cgSm = { z: mp.zc, h: mp.hc, x: mp.xc });
    const al = 1 - Math.exp(-dtv / 0.12);
    sm.z += (mp.zc - sm.z) * al; sm.h += (mp.hc - sm.h) * al; sm.x += (mp.xc - sm.x) * al;
    this.cgTrail = (this.cgTrail || []).filter((q) => now - q.t < 3000);
    const lastQ = this.cgTrail[this.cgTrail.length - 1];
    if (!lastQ || now - lastQ.t > 80) this.cgTrail.push({ z: sm.z, h: sm.h, x: sm.x, t: now });
    const ref = this.cgRef || (this.cgRef = massProps(0, null, { tilt: 0 }));
    // --- vue de côté : z de -2,4 à +2,2 m
    // échelle adaptée à la hauteur utilisée (fourches basses : schéma plus grand)
    const hMax = Math.max(2.6, fl.forkY + 1.7, mp.hc + 0.6);
    const sw = 150 * k, s = Math.min(sw / 4.6, (H - 14 * k) / hMax);
    const X = (z) => (z + 2.4) * s, Y = (h) => H - 10 * k - h * s;
    g.strokeStyle = '#5b6672'; g.lineWidth = 1 * k;
    g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(sw, Y(0)); g.stroke();
    // silhouette : châssis, contrepoids, mât incliné, fourches
    g.fillStyle = 'rgba(245,184,0,.25)'; g.fillRect(X(-1.9), Y(1.1), (2.2) * s, 0.6 * s);
    g.fillStyle = 'rgba(120,128,138,.45)'; g.fillRect(X(-2.15), Y(1.15), 0.6 * s, 0.6 * s);
    const T = fl.tilt - (fl.sway || 0), pv = { h: 0.22, z: 0.36 }, top = 2.3 + Math.max(0, fl.forkY - 1.6);
    g.strokeStyle = '#9aa3ad'; g.lineWidth = 3 * k;
    g.beginPath(); g.moveTo(X(pv.z), Y(pv.h)); g.lineTo(X(pv.z - top * Math.sin(T)), Y(pv.h + top * Math.cos(T))); g.stroke();
    const cpY = 0.22 + (fl.forkY - 0.22) * Math.cos(T) + 0.14 * Math.sin(T), cpZ = 0.36 - (fl.forkY - 0.22) * Math.sin(T) + 0.14 * Math.cos(T);
    g.strokeStyle = '#d8dde2'; g.lineWidth = 2 * k;
    g.beginPath(); g.moveTo(X(cpZ), Y(cpY)); g.lineTo(X(cpZ + 1.1 * Math.cos(T)), Y(cpY + 1.1 * Math.sin(T))); g.stroke();
    // roues : essieu avant (pivot de basculement) et roue arrière
    g.fillStyle = '#1d1f22'; g.strokeStyle = '#9aa3ad'; g.lineWidth = 1 * k;
    for (const [z, r] of [[0, 0.33], [-1.6, 0.27]]) { g.beginPath(); g.arc(X(z), Y(r), r * s, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.fillStyle = '#00e5ff'; g.beginPath(); g.moveTo(X(0), Y(0) - 1 * k); g.lineTo(X(0) - 4 * k, Y(0) + 6 * k); g.lineTo(X(0) + 4 * k, Y(0) + 6 * k); g.fill();
    // centre de gravité de chaque pièce (taille selon la masse)
    for (const p of mp.parts) {
      g.fillStyle = p.name === 'Contrepoids' ? '#b0b7bf' : p.name === 'Charge' ? '#c49a63' : '#7d848c';
      g.beginPath(); g.arc(X(p.z), Y(p.h), (1.2 + Math.sqrt(p.m) / 14) * k, 0, Math.PI * 2); g.fill();
    }
    // repère « à vide » (cercle creux) et flèche vers la position actuelle
    const arrow = (x0, y0, x1, y1) => {
      const L = Math.hypot(x1 - x0, y1 - y0); if (L < 6 * k) return;
      const ux = (x1 - x0) / L, uy = (y1 - y0) / L, e = 6 * k;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - ux * e, y1 - uy * e); g.stroke();
      g.beginPath(); g.moveTo(x1 - ux * e * 0.2, y1 - uy * e * 0.2); g.lineTo(x1 - ux * e - uy * 3.5 * k, y1 - uy * e + ux * 3.5 * k);
      g.lineTo(x1 - ux * e + uy * 3.5 * k, y1 - uy * e - ux * 3.5 * k); g.closePath(); g.fill();
    };
    g.strokeStyle = '#c9d3dd'; g.lineWidth = 1.2 * k; g.setLineDash([2 * k, 2 * k]);
    g.beginPath(); g.arc(X(ref.zc), Y(ref.hc), 4.5 * k, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#c9d3dd'; g.font = `${7 * k}px system-ui, sans-serif`; g.fillText('à vide', X(ref.zc) - 26 * k, Y(ref.hc) + 3 * k);
    g.strokeStyle = 'rgba(201,211,221,.8)'; g.fillStyle = 'rgba(201,211,221,.8)';
    arrow(X(ref.zc), Y(ref.hc), X(sm.z), Y(sm.h));
    // trace des 3 dernières secondes (ligne qui s'estompe + points)
    g.strokeStyle = col; g.lineWidth = 2 * k;
    for (let i = 1; i < this.cgTrail.length; i++) {
      const q0 = this.cgTrail[i - 1], q1 = this.cgTrail[i];
      g.globalAlpha = 0.6 * (1 - (now - q1.t) / 3000);
      g.beginPath(); g.moveTo(X(q0.z), Y(q0.h)); g.lineTo(X(q1.z), Y(q1.h)); g.stroke();
    }
    for (const q of this.cgTrail) {
      const age = (now - q.t) / 3000;
      g.fillStyle = col; g.globalAlpha = 0.55 * (1 - age);
      g.beginPath(); g.arc(X(q.z), Y(q.h), 2.2 * k, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
    // centre de gravité combiné (position lissée) + sa verticale jusqu'au sol
    g.strokeStyle = col; g.setLineDash([3 * k, 3 * k]); g.lineWidth = 1.2 * k;
    g.beginPath(); g.moveTo(X(sm.z), Y(sm.h)); g.lineTo(X(sm.z), Y(0)); g.stroke(); g.setLineDash([]);
    g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.arc(X(sm.z), Y(sm.h), 5 * k, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#111'; g.fillRect(X(sm.z) - 5 * k, Y(sm.h) - 0.7 * k, 10 * k, 1.4 * k); g.fillRect(X(sm.z) - 0.7 * k, Y(sm.h) - 5 * k, 1.4 * k, 10 * k);
    g.font = `${8 * k}px system-ui, sans-serif`; g.fillStyle = '#9aa7b4';
    g.fillText(`${dec(Math.abs(mp.zc), 2)} m derrière l'essieu`, 2 * k, 9 * k);
    // --- vue de dessus : triangle de stabilité (roues avant en haut)
    const ox = sw + 45 * k, oy = 18 * k, ts = 38 * k / 1.6;
    const P = (x, z) => [ox - x * ts, oy - z * ts];
    g.strokeStyle = 'rgba(46,204,113,.9)'; g.fillStyle = 'rgba(46,204,113,.12)'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.moveTo(...P(0.47, 0)); g.lineTo(...P(-0.47, 0)); g.lineTo(...P(0, -1.6)); g.closePath(); g.fill(); g.stroke();
    const [rx, rz] = P(ref.xc, ref.zc);
    g.strokeStyle = '#c9d3dd'; g.lineWidth = 1.2 * k; g.setLineDash([2 * k, 2 * k]);
    g.beginPath(); g.arc(rx, rz, 4 * k, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    for (const q of this.cgTrail) {
      const [tx, tz] = P(q.x, q.z), age = (now - q.t) / 3000;
      g.fillStyle = col; g.globalAlpha = 0.55 * (1 - age);
      g.beginPath(); g.arc(tx, tz, 2 * k, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
    const [cx, cz] = P(sm.x, sm.z);
    g.strokeStyle = 'rgba(201,211,221,.8)'; g.fillStyle = 'rgba(201,211,221,.8)'; g.lineWidth = 1.2 * k;
    arrow(rx, rz, cx, cz);
    g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.arc(cx, cz, 4.5 * k, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#9aa7b4'; g.fillText('dessus', ox - 14 * k, H - 2 * k);
    g.fillText('avant', ox - 11 * k, oy - 6 * k);
  }

  // ------------------------------------------------------------- Interface
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    if (sel && sel !== '#pause' && sel !== '#tour') $('#hud').classList.add('hidden');
    this.input.enabled = !sel;
    this.syncNav();
  }

  // La barre de navigation de gauche est toujours affichée, sauf pendant la conduite
  // (inspection, consignes, parcours, pause, bilan)
  syncNav() {
    const driving = ['inspection', 'brief', 'play', 'pause', 'report'].includes(this.mode);
    document.body.classList.toggle('with-nav', !driving);
    document.body.classList.toggle('in-play', this.mode === 'play' || this.mode === 'pause');
    // accessibilité (demande 196) : on peut agrandir les pages avec deux doigts, sauf pendant la conduite
    // (le geste gênerait les commandes tactiles)
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.content = `width=device-width, initial-scale=1${driving ? ', maximum-scale=1, user-scalable=no' : ''}, viewport-fit=cover`;
    if (this.syncNavToggle) this.syncNavToggle();
    if (this.narrator) this.syncNarrCtl();
  }

  // Menu de gauche escamotable (demande 91) : rentré, il reste un rail étroit avec les dessins des sections
  // (infobulle = nom de la section). Le même bouton, au même endroit (coin haut gauche), le ressort.
  // Le contenu prend la place libérée : mises en page recalculées après la transition (événement resize).
  setNavRail(on, save = true) {
    document.body.classList.toggle('nav-rail', on);
    const btn = $('#nav-fold'), lbl = on ? 'Ouvrir le menu' : 'Rentrer le menu';
    btn.setAttribute('aria-expanded', String(!on)); btn.setAttribute('aria-label', lbl); btn.title = lbl;
    $$('#side-nav .tabs button[data-tab]').forEach((t) => {
      const name = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
      if (on) t.title = name; else t.removeAttribute('title');
    });
    if (!save) return;
    store.set('navRail', on);
    this.placeNarr();
    clearTimeout(this.railT);
    this.railT = setTimeout(() => window.dispatchEvent(new Event('resize')), 200);
  }

  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }


  // Menu de gauche : les noms des sections tiennent tous à gauche de la colonne des crochets (même taille
  // pour tous, réduite seulement si le plus long ne tient pas)
  fitNavLabels() {
    const L = $$('#side-nav .tabs button[data-tab]').filter((b) => b.offsetParent !== null);
    L.forEach((b) => { b.style.fontSize = ''; });
    if (!L.length || document.body.classList.contains('phone-ui') || document.body.classList.contains('nav-rail')) return;   // menu rentré : noms cachés
    let fs = parseFloat(getComputedStyle(L[0]).fontSize);
    // fin du texte (mesurée) au-delà du début de la marge réservée au crochet
    const over = () => L.some((b) => {
      const t = [...b.childNodes].reverse().find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!t) return false;
      const rg = document.createRange(); rg.selectNodeContents(t);
      const br = b.getBoundingClientRect(), z = br.width / (b.offsetWidth || 1);
      return rg.getBoundingClientRect().right > br.right - parseFloat(getComputedStyle(b).paddingRight) * z + 1;
    });
    for (let n = 0; n < 16 && over(); n++) { fs -= 0.5; L.forEach((b) => { b.style.fontSize = fs + 'px'; }); }
  }

  // Nouveautés (Outils) : l'entrée de la version en cours ; les 2 précédentes dans « Versions précédentes »
  loadChangelog() {
    if (this.chgDone) return;
    this.chgDone = true;
    $('#chg-ver').textContent = VERSION;
    const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const html = (t) => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
    // une entrée : ses phrases en liste, chaque idée (en gras au début) sur sa ligne
    const block = (e) => `<p class="chg-v"><b>${e.v}</b></p><ul>${e.t.split(/(?<=[.;])\s+(?=\*\*)/).map((p) => `<li>${html(p)}</li>`).join('')}</ul>`;
    // app/nouveautes.json : produit par « npm run build » à partir du README (tools/nouveautes.mjs)
    fetch(`app/nouveautes.json?v=${VERSION}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('nouveautes')))).then(({ list: L }) => {
      if (!L || !L.length) throw new Error('vide');
      $('#chg-now').innerHTML = block(L[0]);
      const old = L.slice(1, 3);
      if (old.length) { $('#chg-old .chg-text').innerHTML = old.map(block).join(''); $('#chg-old').classList.remove('hidden'); }
    }).catch(() => { $('#chg-now').textContent = 'Liste des changements : voir le fichier README du projet.'; this.chgDone = false; });
  }

  selectTab(t) {
    // Outils et paramètres (engrenage) : on retient d'où l'on vient pour le bouton Retour
    if (t === 'help' && !this.helpSel) {
      if (this.currentTab !== 'help' || this.mode !== 'menu') {
        const xp = this.mode === 'explore';
        this.helpFrom = { tab: xp ? 'discover' : (this.currentTab || 'home'), demo: this.mode === 'demo' || this.mode === 'demo-end' ? this.demo : null, xpIdx: xp ? this.explorer.idx : -1 };
      }
      this.helpSel = true;
      try { return this.selectTab(t); } finally { this.helpSel = false; }
    }
    if (t === 'help') this.loadChangelog();
    if (t === 'discover') this.ensure3D();
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(0, i).find((s) => !this.stepReq(s.tab).done);
      this.flash(`${stepOf(t).practice ? 'Pratique verrouillée' : 'Section verrouillée'}. Terminez d'abord la section ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`);
      return;
    }
    // « Le chariot » ouvre directement le chariot en 3D (liste des pièces à gauche) : pas de page intermédiaire
    if (t === 'discover') {
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
      if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(false);
      if (this.mode !== 'explore' || document.body.classList.contains('xp-quiz')) this.explorer.start(null);
      this.enterStep(t);
      this.reInviteQuiz(t);
      return;
    }
    // depuis la vue 3D : on la quitte et on ouvre directement la section choisie
    if (this.mode === 'explore') { this.explorer.exit(t); return; }
    // Prévention sur grand écran : la page est la démonstration elle-même (cartes en haut, texte, film)
    if (t === 'demo' && this.demoPageOn()) {
      if (this.mode === 'demo' || this.mode === 'demo-end') { this.demoPick = this.demo; this.narrator.stop(); this.demoHide(); }   // sans repasser par le menu (pas de clignotement)
      else if (this.mode === 'proc') this.closeProcedure();
      else if (this.mode === 'quiz') { this.mode = 'menu'; this.showScreen('#menu'); }
      this.currentTab = t;
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
      this.syncNavToggle();
      this.openDemoPage();
      this.enterStep(t);
      const st = stepOf(t);
      if (st && !this.quietIntro) this.speakPage(st.voice, ...this.pageMore(t));
      this.reInviteQuiz(t);
      return;
    }
    if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(false);
    else if (this.mode === 'proc') this.closeProcedure();
    else if (this.mode === 'quiz') { this.mode = 'menu'; this.showScreen('#menu'); }
    this.currentTab = t;
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
    const main = $('.menu-main');
    if (main) main.scrollTop = 0;
    this.fitHome();
    requestAnimationFrame(() => this.syncLargeTitle());
    this.enterStep(t);
    if (t === 'theory') {
      requestAnimationFrame(() => this.fitSlideText());
      // la vignette affichée est vue seulement maintenant (pas au chargement de la page)
      if (this.theorySlides) this.markTheoryRead(this.theorySlides[this.theoryIdx || 0], true);
      this.reInviteQuiz(t);
    }
  }

  // ------------------------------------------------------------- Formation : fil conducteur
  // En-têtes des sections (objectif + étape suivante), parcours de l'accueil, étapes déjà vues
  buildCourse() {
    const cc = $('#course-code');
    if (cc && COURSE_CODE) { cc.textContent = COURSE_CODE; cc.hidden = false; }
    let seen = {};
    try { seen = store.get('stepsSeen', {}) || {}; } catch (e) { seen = {}; }
    this.stepsSeen = seen;
    const ico = (id) => `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${id}"/></svg>`;
    if ($('#course-path')) $('#course-path').innerHTML = STEPS.map((st) => `<li data-step="${st.tab}"${st.practice ? ' class="practice"' : ''}><button data-goto="${st.tab}">${ico(st.icon)}${st.practice ? '<span class="p-tag">Pratique</span>' : ''}<span class="p-step">${st.practice ? '' : st.n + '. '}${st.title}</span><span class="p-goal">${st.goal}</span></button></li>`).join('');
    $$('#course-path [data-goto]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.goto)));
    // durée estimée de chaque section (demande 290) : petit, discret, sans phrase ; le total en tête
    const hd = $('#home-dur');
    if (hd) {
      const tot = STEPS.reduce((t, st) => t + (DUREES[st.tab] || 0), 0);
      hd.innerHTML = `<p class="hd-tot">Environ ${dureeTxt(tot)}</p><ul class="hd-list">${STEPS.map((st) => `<li>${ico(st.icon)}<span class="hd-t">${st.practice ? '' : st.n + '. '}${esc(st.title)}</span><span class="hd-d">≈\u00a0${dureeTxt(DUREES[st.tab])}</span></li>`).join('')}</ul>`;
    }
    // niveaux d'expérience (accueil)
    $('#level-row').innerHTML = LEVELS.filter((l) => !l.hidden).map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b><i class="lv-badge" aria-hidden="true">${l.badge}</i>${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    $$('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    for (const st of STEPS) {
      const head = document.querySelector(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      // Sécurité : vrai bouton « Tout décocher », à droite de l'en-tête (pour recommencer avec un nouveau groupe)
      const extra = st.tab === 'theory' ? `<div class="sec-tools"><button class="sec-reset" aria-label="Tout décocher" id="sec-reset" title="Pour un nouveau groupe, remettez toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', !!st.n && st.n % 2 === 0);
      // la conduite est à part : c'est la pratique, après les étapes de théorie
      const num = st.practice ? '' : `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      head.classList.toggle('slim', !!st.practice);
      head.innerHTML = `${ico(st.icon)}${num}<div><h2 class="tab-title">${st.title}</h2><p class="lead">${st.lead}</p><p class="req" data-req="${st.tab}" hidden></p></div>${extra}`;
      const rs = head.querySelector('#sec-reset');
      if (rs) rs.addEventListener('click', () => this.resetTheory());
    }
    // pages en plein écran (catalogue des pièces, Prévention) : même en-tête, numéro, titre et objectif (demande 263)
    for (const [sel, tab] of [['#xp-head', 'discover'], ['#demo-head', 'demo']]) {
      const head = $(sel), st = stepOf(tab);
      if (!head || !st) continue;
      head.classList.toggle('teal', st.n % 2 === 0);
      head.innerHTML = `${ico(st.icon)}<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span><div><h2 class="tab-title">${st.title}</h2><p class="lead">${st.lead}</p></div>`;
    }
    const xpGoal = document.querySelector('#xp-list .xp-goal');
    if (xpGoal) xpGoal.innerHTML = esc(stepOf('discover').lead).replace(/^Objectif :/, '<b>Objectif :</b>');
    this.buildSynth();
    this.syncSteps();
    this.syncVoiceBtn();
  }

  // Révision : en haut, les deux activités (étapes en ordre, quiz) ; dessous, trois volets repliés :
  // « Suis-je prêt ? », règles d'or (images déjà vues : rappel), la suite sur un vrai chariot
  buildSynth() {
    const art = (a) => (a.insp ? inspectionArt(a.insp, false) : a.th ? (THEORY_ILLUS[a.th] || '') : `<img src="assets/cartes/${a.img}.jpg" alt="" loading="lazy">`);
    $('#gold-grid').innerHTML = GOLDEN_RULES.map((g, i) => `<button class="gold" data-gold="${i}"><span class="gold-pic">${art(g.art)}</span><span class="gold-n">${i + 1}</span><span class="gold-r">${strong(g.r)}</span></button>`).join('');
    $$('#gold-grid .gold').forEach((b) => b.addEventListener('click', () => {
      $$('#gold-grid .gold').forEach((x) => x.classList.toggle('on', x === b));
      this.speakPage(GOLDEN_RULES[+b.dataset.gold].v);
    }));
    let ready = {};
    try { ready = store.get('ready', {}) || {}; } catch (e) { ready = {}; }
    $('#ready-list').innerHTML = READY.map((r, i) => `<li><button class="ready${ready[i] ? ' yes' : ''}" data-ready="${i}" aria-pressed="${!!ready[i]}"><span class="box"></span>${esc(r.s)}</button><button class="ready-back" data-goto-step="${r.tab}">Revoir</button></li>`).join('');
    $$('#ready-list .ready').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.ready;
      ready[i] = !ready[i];
      b.classList.toggle('yes', ready[i]);
      b.setAttribute('aria-pressed', String(ready[i]));
      try { store.set('ready', ready); } catch (e) { /* stockage indisponible */ }
    }));
    $$('#ready-list [data-goto-step]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.gotoStep)));
    $('#next-path').innerHTML = NEXT_PATH.map((n) => `<li><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');
    // Remettre les étapes en ordre : une carte par poste de l'entrepôt (demande 108 : activité de révision)
    $('#proc-list').innerHTML = PROCEDURES.map((pr, i) => `<button class="card vcard" data-proc="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/proc-${i}.jpg" alt="" loading="lazy"></span>
      <h3>${esc(pr.title)}</h3>
      <span class="meta"><span class="tag">${esc(pr.duration)}</span><span class="tag">${pr.steps.length} étapes</span></span></button>`).join('');
    $$('[data-proc]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startProcedure(PROCEDURES[+b.dataset.proc]); }));
  }

  // Ce qu'il faut faire pour terminer chaque étape (mode individuel)
  // section d'où vient chaque quiz (retour après le quiz)
  quizHome() { return /^rules-\d$/.test(this.quizKind || '') ? 'theory' : { rules: 'theory', demos: 'demo', review: 'synth', placement: 'synth' }[this.quizKind] || 'home'; }

  // ------------------------------------------------------------- Niveaux d'expérience
  // Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, questionnaire d'abord).
  setLevel(id) {
    const l = levelOf(id);
    if (!l) return;
    this.settings.level = id;
    this.settings.student = id !== 'enseignant';
    this.saveSettings();
    this.syncSettingsUI();
    this.syncVoiceBtn();
    this.syncLevel();
    this.syncSteps();
    this.fitHome();
  }

  syncLevel() {
    if (this.settings.level === 'connais') { this.settings.level = 'experimente'; this.saveSettings(); }
    const lv = this.settings.level, l = levelOf(lv);
    $$('#level-row [data-level]').forEach((b) => { const on = b.dataset.level === lv; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    const p = $('#level-path'), go = $('#level-go');
    // mode classe (demande 238) : les deux choix sont désactivés ; une mention dit comment passer au mode individuel
    const cls = !this.settings.student;
    $$('#level-row [data-level]').forEach((b) => { b.disabled = cls; b.setAttribute('aria-disabled', String(cls)); });
    $$('.level-pick').forEach((e) => e.classList.toggle('lv-class', cls));
    if (p && cls) p.innerHTML = '<b>Mode classe activé.</b> Toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. <button type="button" class="lv-link" data-act="mode-toggle" title="Aussi dans le menu : bouton En classe">Passer au mode individuel</button>';
    else if (p) p.textContent = l ? '' : 'Choisissez votre parcours.';  // le parcours choisi n'est pas répété sous les cartes (consigne du propriétaire, 14 déc.)
    if (go) { go.textContent = l ? l.start : 'Débuter'; }
    document.body.dataset.level = lv || '';
  }

  // Narration de l'accueil : la 2e phrase dépend du mode (individuel : les deux choix ; classe : HOME_VOICE[2])
  homeVoice() { return [HOME_VOICE[0], this.settings.student ? HOME_VOICE[1] : HOME_VOICE[2]]; }

  levelGo() {
    const lv = this.settings.level;
    if (!this.settings.student) { this.selectTab('theory'); return; }
    if (!lv) this.setLevel('decouvre');
    if (lv === 'connais') this.startQuiz('rules', 'theory');
    else if (lv === 'experimente') this.startQuiz('placement', 'synth');
    else this.selectTab('theory');
  }

  // fiches et films à revoir (questions manquées) : clés « theory:<titre> » et « demo:<id> »
  todoList(prefix) {
    const T = (this.progress && this.progress.todo) || {};
    return Object.keys(T).filter((k) => T[k] && (!prefix || k.startsWith(prefix)));
  }

  todoClear(key) {
    const T = this.progress && this.progress.todo;
    if (!T || !T[key]) return;
    delete T[key];
    if (this.settings.level === 'experimente' && !Object.keys(T).some((k) => T[k])) this.toast('Toutes les notions sont revues : le simulateur est ouvert.', 'good');
    try { store.set('progress', this.progress); } catch (e) { /* stockage indisponible */ }
    this.syncTodo();
    this.syncSteps();
  }

  syncTodo() {
    const T = (this.progress && this.progress.todo) || {};
    if (this.theorySlides) $$('#theory .sec-thumb[data-slide]').forEach((b) => { const sl = this.theorySlides[+b.dataset.slide]; b.classList.toggle('todo', !!(sl && T['theory:' + sl.t])); });
    $$('#demo-list [data-demo-id], #demo-strip [data-demo-id]').forEach((c) => c.classList.toggle('todo', !!T['demo:' + c.dataset.demoId]));
  }

  stepReq(tab) {
    const lv = this.settings.level;
    if (lv === 'connais' || lv === 'experimente') return this.stepReqKnown(tab);
    const P = this.progress || {};
    const read = this.theorySlides ? this.theorySlides.filter((sl) => this.theoryRead && this.theoryRead[sl.t]).length : 0;
    const nSl = this.theorySlides ? this.theorySlides.length : 8;
    const seen = DEMOS.filter((d) => P.demos && P.demos[d.id]).length;
    switch (tab) {
      case 'theory': return { done: read >= nSl || !!P.theoryQuiz, text: `voir les ${nSl} vignettes (${read}/${nSl})` };
      case 'discover': {
        const key = PARTS.filter((p) => p.key), sk = key.filter((p) => this.explorer && this.explorer.seen && this.explorer.seen.has(p.id)).length;
        return { done: !!P.partsQuiz || sk >= key.length, text: `voir les ${key.length} pièces clés (${sk}/${key.length})` };
      }
      case 'demo': return { done: seen >= DEMOS.length, text: `regarder les ${DEMOS.length} films jusqu'au bout (${seen}/${DEMOS.length})` };
      case 'synth': {
        const np = PROCEDURES.filter((pr) => P.procs && P.procs[pr.title]).length;
        return { done: !!P.review || np >= PROCEDURES.length, text: `remettre les étapes en ordre aux ${PROCEDURES.length} postes (${np}/${PROCEDURES.length}) ou faire le quiz de révision` };
      }
      case 'ex': return { done: !!P.drive, text: `terminer un défi de conduite${P.drive ? ' ✔' : ''}` };
      default: return { done: true, text: '' };
    }
  }

  // « Je connais déjà » / « expérimenté » : le questionnaire remplace la lecture complète,
  // mais les fiches et les films liés aux questions manquées doivent être revus.
  stepReqKnown(tab) {
    const P = this.progress || {};
    const tT = this.todoList('theory:').length, tD = this.todoList('demo:').length;
    const todo = (n) => (n ? ` et revoir les ${n} élément${n > 1 ? 's' : ''} marqué${n > 1 ? 's' : ''} « À revoir »` : '');
    const place = this.settings.level === 'experimente' && P.placement;
    switch (tab) {
      case 'theory': return { done: (!!P.theoryQuiz || !!place) && !tT, text: `faire le quiz de la section${P.theoryQuiz || place ? ' ✔' : ''}${todo(tT)}` };
      case 'discover': return { done: !!P.partsQuiz, text: `faire le quiz des pièces${P.partsQuiz ? ' ✔' : ''}` };
      case 'demo': {
        const seen = DEMOS.filter((d) => P.demos && P.demos[d.id]).length;
        return { done: (!!P.demosQuiz || !!place || seen >= DEMOS.length) && !tD, text: `faire le quiz de prévention ou regarder les ${DEMOS.length} films${P.demosQuiz ? ' ✔' : ''}${todo(tD)}` };
      }
      case 'synth': return { done: !!P.review || !!place, text: `faire le quiz de révision${P.review || place ? ' ✔' : ''}` };
      case 'ex': return { done: !!P.drive, text: `terminer un défi de conduite${P.drive ? ' ✔' : ''}` };
      default: return { done: true, text: '' };
    }
  }

  unlocked(tab) {
    if (!this.settings.student) return true;
    // expérimenté : la théorie est ouverte ; la conduite s'ouvre après le test de positionnement et les fiches revues
    if (this.settings.level === 'experimente') {
      if (tab !== 'ex') return true;
      return !!(this.progress && this.progress.placement && this.progress.partsQuiz) && !this.todoList().length;
    }
    const i = STEPS.findIndex((s) => s.tab === tab);
    if (i <= 0) return true;
    return STEPS.slice(0, i).every((s) => this.stepReq(s.tab).done);
  }

  progressSet(key, sub) {
    if (sub) { this.progress[key] = this.progress[key] || {}; this.progress[key][sub] = true; } else this.progress[key] = true;
    try { store.set('progress', this.progress); } catch (e) { /* stockage indisponible */ }
    this.syncSteps();
  }

  resetProgress() {
    this.progress = {};
    this.markDefis();
    this.theoryRead = {};
    this.stepsSeen = {};
    this.explorer.resetSeen();
    try { store.set('progress', {}); store.set('theoryRead', {}); store.set('stepsSeen', {}); } catch (e) { /* stockage indisponible */ }
    $$('#theory .sec-thumb[data-slide]').forEach((t) => t.classList.remove('read'));
    this.syncSteps();
    this.flash('Progression remise à zéro.');
  }

  // petit message temporaire (étape verrouillée, etc.)
  flash(msg) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(this.flashT);
    this.flashT = setTimeout(() => el.classList.remove('on'), 4000);
  }

  // Demande 126 : ressources consultées (les crochets de réussite), en haut du menu, en mode individuel seulement :
  // documentation seulement (demande 127) : fiches, pièces, films, postes de la Révision (1 point chacun), quiz (10 points)
  syncProg() {
    const el = $('#brand-prog');
    if (!el) return;
    const P = this.progress || {};
    const slides = this.theorySlides || THEORY.map((s) => ({ t: s.t }));
    const seenParts = this.explorer && this.explorer.seen ? PARTS.filter((p) => this.explorer.seen.has(p.id)).length : 0;
    const quiz = ['theoryQuiz', 'partsQuiz', 'demosQuiz', 'review'], QZ = 10;
    const n = slides.filter((sl) => this.theoryRead && this.theoryRead[sl.t]).length + seenParts
      + DEMOS.filter((d) => P.demos && P.demos[d.id]).length
      + PROCEDURES.filter((pr) => P.procs && P.procs[pr.title]).length
      + quiz.filter((k) => P[k]).length * QZ;
    const total = slides.length + PARTS.length + DEMOS.length + PROCEDURES.length + quiz.length * QZ;
    el.hidden = !this.settings.student;
    el.innerHTML = `<b>✓ ${n}&nbsp;/&nbsp;${total}</b> points de progression`;
    el.title = 'Progression : 1 point par fiche, pièce, film ou poste réussi ; 10 points par quiz réussi';
  }

  syncSteps() {
    const P = this.progress || {};
    this.syncProg();
    this.syncTodo();
    $$('#demo-list [data-demo-id], #demo-strip [data-demo-id]').forEach((c) => c.classList.toggle('read', !!(P.demos && P.demos[c.dataset.demoId])));
    $$('.demo-quiz-card').forEach((c) => c.classList.toggle('read', !!P.demosQuiz));
    $$('#theory .sec-quiz').forEach((c) => c.classList.toggle('read', !!P.theoryQuiz));
    const student = !!this.settings.student;
    document.body.classList.toggle('student', student);
    for (const st of STEPS) {
      const lock = !this.unlocked(st.tab);
      $$(`.tabs button[data-tab="${st.tab}"], #course-path li[data-step="${st.tab}"]`).forEach((e) => { e.classList.toggle('locked', lock); });
      const req = document.querySelector(`[data-req="${st.tab}"]`);
      if (req) {
        const r = this.stepReq(st.tab);
        req.hidden = !student || !r.text;
        req.innerHTML = r.done ? `<b>✔ Section terminée.</b> La section suivante est maintenant ouverte.` : `<b>Pour terminer cette section :</b> ${esc(r.text)}.`;
      }
    }
    for (const st of STEPS) {
      const on = student ? this.stepReq(st.tab).done && st.tab !== 'synth' : !!this.stepsSeen[st.tab];
      const nb = document.querySelector(`.tabs button[data-tab="${st.tab}"]`);
      if (nb) { nb.classList.toggle('visited', on); const n = nb.querySelector('.step-n'); if (n) n.textContent = st.practice ? '' : String(st.n); }
      const li = document.querySelector(`#course-path li[data-step="${st.tab}"]`);
      if (li) li.classList.toggle('visited', on);
    }
    this.syncNavToggle();
  }

  // Arrivée sur une page : l'étape est notée comme vue (la voix la lit si la narration est activée)
  enterStep(t) {
    const st = stepOf(t);
    if (st && !this.stepsSeen[t]) {
      this.stepsSeen[t] = true;
      try { store.set('stepsSeen', this.stepsSeen); } catch (e) { /* stockage indisponible */ }
      this.syncSteps();
    }
    // Changement de page : narration activée → la voix lit la nouvelle page ; coupée → aucune voix
    if (this.mode === 'demo') return;
    this.narrator.stop();
    if (!this.settings.narrSlides || this.quietIntro) return;
    if (t === 'home') this.speakPage(...this.homeVoice());
    else if (st) this.speakPage(this.stepVoice(st), ...this.pageMore(t));
  }

  // La voix ne démarre qu'après une première action de l'utilisateur (règle des navigateurs)
  speakPage(text, ...more) {
    if (!this.settings.narrSlides || !text) return;
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!active) return;
    const list = [text, ...more].filter(Boolean);
    this.narrator.prepare(list);
    this.narrator.sayAll(list);
    this.watchNarrHL();
  }

  // Pendant la narration d'une page, l'élément nommé est surligné (comme au passage de la souris) ; le contenu
  // affiché ne change pas. Sécurité : chaque thème nommé dans la présentation de l'étape éclaire sa vignette
  // (moment estimé d'après la place du mot dans le texte). Révision : la règle d'or lue est surlignée.
  watchNarrHL() {
    clearInterval(this.narrHLT);
    const off = (keep) => $$('.narr-hl').forEach((e) => { if (e !== keep) e.classList.toggle('narr-hl', false); });
    const theory = stepOf('theory'), tv = cleanVoice(theory.voice).toLowerCase();
    const slides = this.theorySlides || [];
    const marks = (theory.cards || []).map(([w, t]) => ({ at: tv.indexOf(w), i: slides.findIndex((s) => s.t === t) })).filter((m) => m.at >= 0 && m.i >= 0);
    const endAt = (k) => (k + 1 < marks.length ? marks[k + 1].at : (tv.indexOf('.', marks[k].at) + 1 || tv.length));
    const golds = GOLDEN_RULES.map((g) => cleanVoice(g.v));
    const hv = cleanVoice(HOME_VOICE[0]).toLowerCase();
    const hmarks = HOME_MARKS.map(([w, tab]) => ({ at: hv.indexOf(w), tab })).filter((m) => m.at >= 0);
    this.narrHLT = setInterval(() => {
      const N = this.narrator, txt = N.current && N.list[N.idx];
      let el = null;
      // Accueil (demande 114) : la section que la voix présente s'éclaire dans le menu
      if (txt && (!this.currentTab || this.currentTab === 'home') && txt === HOME_VOICE[0]) {
        // position estimée dans le texte : la section nommée s'éclaire jusqu'au mot repère suivant
        const pos = N.progress() * hv.length;
        const k = hmarks.findIndex((m, j) => pos >= m.at - 2 && (j + 1 >= hmarks.length ? pos < hv.length - 1 : pos < hmarks[j + 1].at));
        if (k >= 0) el = $(`#side-nav .tabs button[data-tab="${hmarks[k].tab}"]`);
      } else if (txt && this.currentTab === 'theory' && txt.toLowerCase() === tv) {
        const pos = N.progress() * tv.length;
        const k = marks.findIndex((m, j) => pos >= m.at - 2 && pos < endAt(j));
        if (k >= 0) el = $(`#theory .sec-thumb[data-slide="${marks[k].i}"]`);
      } else if (txt && this.currentTab === 'synth') {
        const g = golds.indexOf(txt);
        if (g >= 0) el = $(`#gold-grid .gold[data-gold="${g}"]`);
      }
      off(el);
      if (el) el.classList.add('narr-hl');
      if (!N.current && !N.paused) { off(null); clearInterval(this.narrHLT); }
    }, 100);
  }

  // Ce qui suit l'intro d'une étape : le contenu de la page (diapositive affichée, règles d'or…)
  pageMore(t) {
    // Sécurité (demande 144) : la fiche affichée, puis l'invitation à passer à la suite
    if (t === 'theory' && this.theorySlides) { const i = this.theoryIdx || 0; return [...slideVoiceParts(this.theorySlides[i]), ...(i < this.theorySlides.length - 1 ? [VOICE_LINES.theoryNext] : [])]; }
    // Révision (demande 263) : dans l'ordre de la page ; la règle d'or lue est surlignée
    if (t === 'synth') return [VOICE_LINES.synthActs, VOICE_LINES.synthGold, ...GOLDEN_RULES.map((g) => g.v), VOICE_LINES.synthReady];
    return [];
  }

  syncVoiceBtn() {
    // accueil : invitation à écouter la narration (demande 255, comme le pont) : visible, sans obligation ; une touche l'active ou la coupe
    const hv = document.getElementById('home-voice');
    if (hv) {
      const on = !!this.settings.narrSlides;
      hv.classList.toggle('off', !on);
      hv.setAttribute('aria-pressed', String(on));
      hv.querySelector('span').textContent = on ? 'Narration activée' : 'Écouter la narration';
      hv.title = on ? 'La voix lit chaque page. Touchez pour la couper.' : 'Une voix lit chaque page. Vous pouvez la couper à tout moment.';
    }
    const b = $('#voice-btn');
    if (b) {
      const on = !!this.settings.narrSlides;
      b.classList.toggle('off', !on);
      b.setAttribute('aria-pressed', String(on));
      b.title = on ? 'Narration activée : la voix lit les pages et les diapositives. Cliquez pour la couper.' : 'Narration coupée : cliquez pour que la voix lise les pages et les diapositives.';
    }
    this.syncNarrCtl();
    const m = $('#mode-badge');
    if (m) {
      // En classe (enseignant qui présente) · Individuel (élève seul, étape par étape)
      const ico = this.settings.student
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';
      m.innerHTML = `${ico}<span>${this.settings.student ? 'Individuel' : 'En classe'}</span>`;
      m.title = this.settings.student ? 'Mode individuel : le participant ouvre les sections dans l\'ordre. Cliquez pour passer en mode en classe.' : 'Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.';
      m.classList.toggle('student', !!this.settings.student);
    }
    this.syncSheet();
  }

  // Accueil : tient dans la fenêtre sans ascenseur (téléviseur 16:9, barres du navigateur visibles ou non).
  // Si le contenu dépasse la hauteur disponible, on réduit tout l'accueil (zoom) juste assez.
  // Menu de gauche : s'il dépasse la hauteur de la fenêtre (texte agrandi), les cases se resserrent
  fitNav() {
    const nav = $('#side-nav'), B = document.body.classList, tiers = ['nav-tight', 'nav-tight2', 'nav-tight3'];
    tiers.forEach((c) => B.toggle(c, false));
    if (!nav || nav.offsetParent === null) return;
    for (const c of tiers) { if (nav.scrollHeight <= nav.clientHeight + 1) break; B.toggle(c, true); }
    this.fitNavLabels();
  }

  // taille réelle (px à l'écran) du texte des titres du menu de gauche : plancher du texte des pages
  navTextPx() {
    const b = $('#side-nav .tabs button[data-tab]');
    if (!b || b.offsetParent === null) return 0;
    return parseFloat(getComputedStyle(b).fontSize) * (b.currentCSSZoom || this.navScale || 1);
  }

  fitHome() {
    this.fitNav();
    const main = $('.menu-main');
    // seul l'accueil (et le quiz) est réduit pour tenir dans la fenêtre ; les autres pages gardent toute leur largeur
    const home = $('#tab-home.active');
    $$('#tab-home, #tab-demo, #tab-synth').forEach((t) => { if (t !== home) t.style.zoom = ''; });
    if (!home || !main || main.offsetParent === null) return;
    home.style.zoom = '';
    // texte agrandi par l'animateur (A+) : l'accueil tient quand même dans l'écran, sans ascenseur,
    // en réduisant au plus un peu (le texte reste plus grand qu'à 100 %)
    // l'accueil tient dans l'écran, mais son texte n'est jamais plus petit que celui du menu de gauche
    const zmin = Math.min(1, (this.navScale || 1) / (this.uiScale || 1));
    // téléphone (étroit ou bas) : la page défile plutôt que de réduire le texte jusqu'à l'illisible
    if (window.innerWidth <= 800 || window.innerHeight <= 500 || document.body.classList.contains('mobile')) return;
    // apparence Claire : taille de lecture gardée, la page défile
    if (document.body.classList.contains('theme-clair')) return;
    // recherche du plus grand zoom qui entre (la figure 3D s'étire avec la page : un calcul direct sous-estime)
    const fits = () => main.scrollHeight <= main.clientHeight + 1;
    if (fits()) return;
    let lo = zmin, hi = 1;
    for (let k = 0; k < 7; k++) { const z = (lo + hi) / 2; home.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    home.style.zoom = String(lo);
  }

  // Commande de la narration : visible tant qu'une phrase est dite ou en pause (hors démonstrations,
  // qui ont leur propre lecture / pause dans la ligne du temps)
  setNarrRate(r) {
    this.settings.narrRate = r;
    this.saveSettings();
    this.narrator.setRate(r);
    this.syncNarrRate();
  }

  syncNarrRate() {
    const r = this.settings.narrRate || 1, txt = `${String(r).replace('.', ',')}×`;
    $$('.nci-rate').forEach((b) => { b.textContent = txt; b.title = `Vitesse de la narration : ${txt}. Cliquez pour changer la vitesse.`; });
    const sel = $('#opt-narr-rate');
    if (sel) sel.value = String(r);
  }

  syncNarrCtl() {
    const el = $('#narr-ctl');
    if (!el) return;
    const n = this.narrator, demo = this.mode === 'demo' || this.mode === 'demo-end';
    // conduite : pas de commande de narration (demande 77) ; la visite et la démonstration d'une mission ont leurs
    // boutons, et le bouton Son coupe la voix
    const drive = this.mode === 'play' || this.mode === 'pause';
    const on = !demo && !drive && (!!n.current || (this.mode === 'menu' && !!this.settings.narrSlides));
    const playing = !!n.current && !n.paused;
    // une seule commande de narration, toujours au même endroit : barre du haut (bureau), barre d'application
    // (téléphone) ; ailleurs (vue 3D, quiz, fenêtres), le même groupe de boutons dans le coin supérieur droit
    el.classList.add('hidden');
    $$('.voice-btn, .ab-voice, .tb-voice').forEach((b) => b.classList.toggle('speaking', playing));
    el.classList.toggle('paused', !playing);
    const tip = n.paused ? 'Reprendre la voix' : n.current ? 'Mettre la voix en pause' : 'Lire la page';
    const lab = n.paused ? 'Reprendre' : n.current ? 'Pause' : 'Lire';
    const inl = $('#nc-inline');
    if (inl) {
      inl.classList.toggle('hidden', !on);
      inl.classList.toggle('paused', !playing);
    }
    this.placeNarr();
    $$('.nci-toggle, #nc-toggle').forEach((t) => { t.title = tip; t.setAttribute('aria-label', lab); });
    $$('.nci-prev').forEach((x) => { x.disabled = !n.list.length; });
    const more = n.hasNext || (this.mode === 'menu' && this.currentTab === 'theory' && this.theorySlides && (this.theoryIdx || 0) < this.theorySlides.length - 1);
    $$('.nci-next').forEach((x) => { x.disabled = !more; });
    $('#narr-ctl .nc-label').textContent = n.paused ? 'Narration en pause' : n.current ? 'Narration' : 'Narration arrêtée';
    document.body.classList.toggle('narr-explore', this.mode === 'explore');
  }

  setNavOpen(on) {
    const was = document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', on);
    const t = $('#nav-toggle');
    if (t) t.setAttribute('aria-expanded', String(on));
    if (!document.body.classList.contains('phone-ui') || on === was) return;
    if (on) { const nav = $('#nav-tabs'); nav.tabIndex = -1; nav.focus({ preventScroll: true }); }
    else if (t && document.activeElement && document.activeElement.closest('#nav-tabs')) t.focus({ preventScroll: true });
  }

  // Place de la commande de narration (#nc-inline) : téléphone = barre d'application, à gauche du bouton du
  // narrateur ; bureau, iPad et téléviseur = bloc d'outils en bas du menu de gauche, sur toutes les pages où le
  // menu est affiché ; ailleurs (vue 3D, quiz ; menu masqué) = coin supérieur droit (#narr-dock). En conduite : aucune.
  placeNarr() {
    const inl = $('#nc-inline');
    if (!inl) return;
    const b = document.body;
    let host;
    if (b.classList.contains('phone-ui')) host = $('#side-nav .ab-actions');
    else if (b.classList.contains('with-nav')) host = $('#nav-tools .nt-narr');
    else host = $('#narr-dock');
    const dock = $('#narr-dock');
    const dockOn = host === dock && !inl.classList.contains('hidden');
    if (dock) dock.classList.toggle('on', dockOn);
    if (inl.parentNode !== host) host.insertBefore(inl, host.firstChild);
    // vue 3D du chariot : le groupe se place à gauche du panneau des pièces quand celui-ci occupe le coin
    if (dock && dockOn) {
      dock.style.right = '';
      if (this.mode === 'explore') {
        let d = dock.getBoundingClientRect();
        for (const sel of ['#xp-right']) {
          const xp = $(sel);
          if (!xp || xp.offsetParent === null) continue;
          const r = xp.getBoundingClientRect();
          if (r.width > 0 && r.top < d.bottom + 6 && r.bottom > d.top - 6 && r.left < d.right + 6 && r.right > d.left - 6) {
            dock.style.right = `${Math.round(innerWidth - r.left + 12)}px`;
            d = dock.getBoundingClientRect();
          }
        }
      }
    }
  }

  // Téléphone : grand titre de la page visible = barre du haut transparente, sans titre ;
  // titre de la page sorti de l'écran = barre translucide avec le titre compact
  syncLargeTitle() {
    const b = document.body;
    if (!b.classList.contains('phone-ui')) { b.classList.remove('ab-top'); return; }
    const main = $('.menu-main'), menu = $('#menu');
    let top = false;
    if (this.mode === 'menu' && menu && !menu.classList.contains('hidden') && main) {
      const tab = $('.menu-main > .tab.active');
      const h = tab && tab.querySelector('.tab-title, h2');
      if (h && h.offsetParent !== null) top = h.getBoundingClientRect().bottom > main.getBoundingClientRect().top + 2;
    }
    b.classList.toggle('ab-top', top);
  }

  // Téléphone : une feuille (sections, options) se ferme en la glissant vers le bas
  sheetDrag(sheet, handle, close) {
    let y0 = null, dy = 0;
    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button:not(.nd-grip):not(.ms-grip)') || e.button > 0) return;
      y0 = e.clientY; dy = 0; sheet.style.transition = 'none';
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (y0 == null) return;
      dy = Math.max(0, e.clientY - y0);
      sheet.style.transform = `translateY(${dy}px)`;
    });
    const end = () => {
      if (y0 == null) return;
      y0 = null;
      sheet.style.transition = '';
      sheet.style.transform = '';
      if (dy > 70) close();
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  // Téléphone : feuille d'options (narration, texte de la narration, taille du texte, mode, outils)
  setSheetOpen(on) {
    const sh = $('#m-sheet'), more = $('#ab-more');
    if (!sh) return;
    const was = document.body.classList.contains('sheet-open');
    document.body.classList.toggle('sheet-open', on);
    sh.hidden = !on;
    if (more) more.setAttribute('aria-expanded', String(on));
    const tbm = $('#m-tabbar [data-tb="more"]'); if (tbm) { tbm.setAttribute('aria-expanded', String(on)); tbm.classList.toggle('open', on); }
    if (on) { this.syncSheet(); sh.tabIndex = -1; sh.focus({ preventScroll: true }); }
    else if (was && more && sh.contains(document.activeElement)) more.focus({ preventScroll: true });
  }

  syncSheet() {
    const on = !!this.settings.narrSlides;
    $$('.ms-voice').forEach((b) => b.setAttribute('aria-checked', String(on)));
    $$('.ab-voice, .tb-voice').forEach((b) => {
      b.classList.toggle('off', !on);
      b.setAttribute('aria-pressed', String(on));
      b.title = on ? 'Narration activée. Touchez pour la couper.' : 'Narration coupée. Touchez pour l\'activer.';
    });
    const st = !!this.settings.student;
    $$('.ms-mode .ms-val').forEach((e) => { e.textContent = st ? 'Individuel' : 'En classe'; });
    $$('.ms-mode .ms-mode-sub').forEach((e) => { e.textContent = st ? 'Le participant ouvre les sections dans l\'ordre.' : 'Toutes les sections sont ouvertes.'; });
    const k = this.uiScale || 1;
    $$('.ms-pct').forEach((e) => { e.innerHTML = `${Math.round(k * 100)}&nbsp;%`; e.classList.toggle('manual', parseFloat(this.settings.scale) > 0); });
    $$('.ms-a-down').forEach((e) => { e.disabled = k <= UI_STEPS[0] + 0.001; });
    $$('.ms-a-up').forEach((e) => { e.disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001; });
  }

  // Téléphone (écran étroit ou navigateur de téléphone) : barre d'application en haut, tiroir des sections,
  // feuille d'options ; l'ordinateur et la tablette gardent le menu de gauche et la barre d'outils
  applyPhoneUI() {
    const on = window.innerWidth <= 800 || document.body.classList.contains('mobile');
    const was = document.body.classList.contains('phone-ui');
    document.body.classList.toggle('phone-ui', on);
    if (was && !on) { this.setNavOpen(false); this.setSheetOpen(false); }
    if (was !== on) this.syncNarrCtl();
  }

  // libellé du bouton du menu déroulant : la section affichée (icône, numéro, nom)
  syncNavToggle() {
    const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active');
    if (cur && act) cur.innerHTML = act.innerHTML;
    const sec = $('#side-nav .ab-sec');
    if (sec && act) {
      const n = (act.querySelector('.step-n') || {}).textContent || '';
      const name = [...act.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join('').trim();
      sec.textContent = name;
      const k = $('#side-nav .ab-kicker');
      if (k) k.textContent = n ? `Section ${n} sur ${THEORY_STEPS}` : 'Chariot élévateur';
    }
    if (sec && !act && this.currentTab === 'help') { sec.textContent = 'Outils et réglages'; const k = $('#side-nav .ab-kicker'); if (k) k.textContent = 'Chariot élévateur'; }
    // fine barre de progression : part des sections vues ou terminées
    const all = $$('.tabs button[data-tab]').filter((b) => b.dataset.tab !== 'home');
    const pct = all.length ? Math.round(100 * all.filter((b) => b.classList.contains('visited')).length / all.length) : 0;
    const pg = $('#side-nav .ab-prog');
    if (pg) { pg.setAttribute('aria-valuenow', String(pct)); pg.firstElementChild.style.width = `${pct}%`; }
    // barre d'onglets : Accueil, Cours (étapes 1, 3, 4), Le chariot, Pratique, Plus (outils)
    const t = act ? act.dataset.tab : this.currentTab;
    // barre d'onglets du téléphone (demande 134) : Cours (menu des sections), Pratique, Narration, Options
    const tb = t === 'ex' ? 'ex' : t === 'help' ? 'more' : 'cours';
    $$('#m-tabbar [data-tb]').forEach((b) => { const on = b.dataset.tb === tb; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    this.syncLargeTitle();
  }

  bindUI() {
    // narration : commande flottante pause / reprise / arrêt
    this.narrator.onchange = () => { this.syncVoiceBtn(); this.syncReading(); };   // le bouton de narration est allumé pendant que la voix parle
    const ncToggle = () => this.narrToggle();
    $('#nc-toggle').addEventListener('click', ncToggle);
    // barre de narration flottante : on la déplace en la tirant par sa poignée (position gardée)
    {
      const el = $('#narr-ctl'), grip = el.querySelector('.nc-grip');
      let off = this.settings.narrOff || { x: 0, y: 0 }, drag = null;
      const apply = () => {
        const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui-scale')) || 1;
        el.style.translate = `${off.x / k}px ${off.y / k}px`;
      };
      this.placeNarrCtl = apply;
      apply();
      grip.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        grip.setPointerCapture(e.pointerId);
        drag = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y, r: el.getBoundingClientRect() };
        el.classList.add('dragging');
      });
      grip.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const r = drag.r;
        // la barre reste entièrement dans la fenêtre
        const dx = Math.max(-r.left, Math.min(innerWidth - r.right, e.clientX - drag.x));
        const dy = Math.max(-r.top, Math.min(innerHeight - r.bottom, e.clientY - drag.y));
        off = { x: drag.ox + dx, y: drag.oy + dy };
        apply();
      });
      const end = () => { if (!drag) return; drag = null; el.classList.remove('dragging'); this.settings.narrOff = off; this.saveSettings(); };
      grip.addEventListener('pointerup', end);
      grip.addEventListener('pointercancel', end);
      grip.addEventListener('dblclick', () => { off = { x: 0, y: 0 }; apply(); this.settings.narrOff = off; this.saveSettings(); });
    }
    $('#nc-stop').addEventListener('click', () => this.narrOff());
    $('#nc-inline .nci-toggle').addEventListener('click', ncToggle);
    $('#nc-inline .nci-stop').addEventListener('click', () => this.narrOff());
    $$('.nci-prev').forEach((b) => b.addEventListener('click', () => this.narrStep(-1)));
    $$('.nci-next').forEach((b) => b.addEventListener('click', () => this.narrStep(1)));
    this.initVolPop();
    $$('.nci-vol-in').forEach((r) => r.addEventListener('input', () => this.setNarrVol(+r.value / 100)));
    this.syncNarrVol();
    // fenêtre « Texte de la narration » : clic sur le fond ou Échap pour fermer
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#narr-sheet').classList.contains('hidden')) { e.stopPropagation(); this.closeNarrSheet(); } }, true);
    // vitesse de la narration : chaque clic passe à la vitesse suivante (0,8× → 1,5×, puis retour)
    const nextRate = () => { const i = NARR_RATES.indexOf(this.settings.narrRate || 1); this.setNarrRate(NARR_RATES[(i + 1) % NARR_RATES.length]); };
    $$('.nci-rate').forEach((b) => b.addEventListener('click', nextRate));
    $('#opt-narr-rate').addEventListener('change', (e) => this.setNarrRate(+e.target.value));
    $('#opt-voix').addEventListener('change', (e) => {
      this.settings.voix = e.target.value; this.settings.voixChosen = true; this.saveSettings();
      this.narrator.setVoice(e.target.value); this.syncVoiceInfo();
      this.narrator.say(VOICE_LINES.essai, true);
    });
    $('#opt-voix-test').addEventListener('click', () => this.narrator.say(VOICE_LINES.essai, true));
    this.syncNarrRate();
    $$('.tabs button[data-tab]').forEach((b) => b.addEventListener('click', () => { this.setNavOpen(false); this.selectTab(b.dataset.tab); }));
    // téléphone : tiroir des sections (bouton ☰) et feuille d'options (bouton ⋯) ; fermés par le fond, Échap ou un choix
    $$('[data-nav-close]').forEach((b) => b.addEventListener('click', () => this.setNavOpen(false)));
    $('#ab-more').addEventListener('click', (e) => { e.stopPropagation(); this.setNavOpen(false); this.setSheetOpen(!document.body.classList.contains('sheet-open')); });
    $('#m-scrim').addEventListener('click', () => { this.setNavOpen(false); this.setSheetOpen(false); });
    $$('#m-sheet [data-sheet-close]').forEach((b) => b.addEventListener('click', () => this.setSheetOpen(false)));
    $$('#m-tabbar [data-tb]').forEach((b) => b.addEventListener('click', (e) => {
      const tb = b.dataset.tb;
      if (tb === 'voice') { e.stopPropagation(); this.setNarrSlides(!this.settings.narrSlides); return; }
      if (tb === 'more') { e.stopPropagation(); this.setNavOpen(false); this.setSheetOpen(!document.body.classList.contains('sheet-open')); return; }
      this.setSheetOpen(false);
      if (tb === 'cours') { e.stopPropagation(); this.setNavOpen(!document.body.classList.contains('nav-open')); return; }
      this.setNavOpen(false);
      if (tb === this.currentTab && this.mode === 'menu') { const m = $('.menu-main'); if (m) m.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
      this.selectTab(tb);
    }));
    $('#side-nav .ab-title').addEventListener('click', () => {
      const m = $('.menu-main');
      if (m && this.mode === 'menu') m.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    $('.menu-main').addEventListener('scroll', () => this.syncLargeTitle(), { passive: true });
    this.sheetDrag($('#m-sheet'), $('#m-sheet .ms-head').parentElement.querySelector('.ms-grip'), () => this.setSheetOpen(false));
    this.sheetDrag($('#m-sheet'), $('#m-sheet .ms-head'), () => this.setSheetOpen(false));
    this.sheetDrag($('#nav-tabs'), $('#nav-tabs .nd-grip'), () => this.setNavOpen(false));
    this.sheetDrag($('#nav-tabs'), $('#nav-tabs .nd-head'), () => this.setNavOpen(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) { e.stopPropagation(); this.setSheetOpen(false); } }, true);
    // téléphone : menu déroulant des sections (bouton jaune en haut)
    $('#nav-toggle').addEventListener('click', (e) => { e.stopPropagation(); this.setNavOpen(!document.body.classList.contains('nav-open')); });
    document.addEventListener('click', (e) => { if (document.body.classList.contains('nav-open') && !e.target.closest('#nav-tabs, #nav-toggle, #m-tabbar')) this.setNavOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.setNavOpen(false); });
    // Échap ferme le schéma de la manette
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#pad-help').classList.contains('hidden')) { e.stopPropagation(); $('#pad-help').classList.add('hidden'); } }, true);
    this.syncNavToggle();
    // bureau, iPad, téléviseur : menu de gauche escamotable (rail étroit), choix mémorisé sur le poste
    $('#nav-fold').addEventListener('click', () => this.setNavRail(!document.body.classList.contains('nav-rail')));
    this.setNavRail(!!store.get('navRail', false), false);
    $$('[data-goto]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.goto)));
    // iPhone et iPad : la voix enregistrée ne passe PAS par Web Audio (en mode silencieux, ou tant que le
    // contexte audio est suspendu, iOS la rendait muette). Le volume se règle avec les boutons de l'appareil.
    // Au premier geste : session audio « lecture » (Safari 16.4+, les sons jouent aussi en mode silencieux)
    // et voix de l'appareil débloquée (énoncé vide), pour la voix de secours quand un enregistrement manque.
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) {
      const unlock = () => {
        document.removeEventListener('pointerdown', unlock, true);
        try { if (navigator.audioSession && 'type' in navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* non pris en charge */ }
        try { if (window.speechSynthesis && window.SpeechSynthesisUtterance && !window.speechSynthesis.speaking) window.speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch (e) { /* voix de l'appareil absente */ }
        this.sfx.init();
      };
      document.addEventListener('pointerdown', unlock, true);
    }
    document.body.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      this.sfx.init();
      const a = b.dataset.act;
      switch (a) {
        case 'mute': case 'pause': case 'controls': case 'overview': case 'tour': case 'camera': this.action(a); break;
        case 'resume': this.resume(); break;
        case 'visite': this.tour.start(); break;
        case 'pad-help': this.showPadHelp(); break;
        case 'mode-toggle': this.setStudent(!this.settings.student); break;
        case 'pad-close': $('#pad-help').classList.add('hidden'); break;
        case 'restart': this.startExercise(); break;
        case 'finish': this.finish(true); break;
        case 'menu': this.mode = 'menu'; this.resetIdle(); this.showScreen('#menu'); break;
        case 'demo-quit': this.quitDemo(); break;
        case 'xp-start': this.explorer.start(b.dataset.part); break;
        case 'xq-start': this.explorer.startQuiz(10); break;
        case 'xq-touch': this.explorer.startQuiz(10, true); break;
        case 'mission-demo': this.sfx.init(); this.startMissionDemo(); break;
        case 'quiz-rules': this.startQuiz(b.dataset.grp ? 'rules-' + b.dataset.grp : 'rules', b.dataset.from || null); break;
        case 'quiz-demos': if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(false); this.startQuiz('demos', b.dataset.from || null); break;
        case 'demo-go': this.setDemoPaused(false); break;
        case 'demo-log': this.demoLogToggle(); break;
        case 'help-back': {
          const f = this.helpFrom || { tab: 'home' };
          if (f.demo) this.demoPick = f.demo;
          this.selectTab(f.tab === 'help' ? 'home' : f.tab);
          if (f.tab === 'discover' && f.xpIdx >= 0) this.explorer.select(f.xpIdx);
          break;
        }
        case 'demo-quiz': this.quitDemo(false); this.startQuiz('demos', 'demo'); break;
        case 'show-rules': this.showScreen('#rules-modal'); this.speakPage(VOICE_LINES.rules); break;
        case 'close-rules': this.showScreen('#menu'); break;
        case 'remedy':
          this.mode = 'menu'; this.showScreen('#menu'); this.selectTab('theory');
          this.theoryUser = true; this.showTheorySlide(+b.dataset.slide);
          break;
        case 'quiz-review': this.startQuiz('review', b.dataset.from || null); break;
        case 'quiz-placement': this.startQuiz('placement', 'synth'); break;
        case 'level-go': this.levelGo(); break;
        case 'xp-back': this.explorer.exit(); break;
        case 'map-mode': this.setMapMode(b.dataset.mode); break;
        case 'map-legend': { const lg = $('#map-legend'), open = lg.hidden; lg.hidden = !open; b.setAttribute('aria-expanded', String(open)); $('#map-panel').classList.toggle('legend-open', open); break; }
        case 'narration': this.setNarration(!this.settings.narration); break;
        case 'engine-sound': this.setEngineVol(this.settings.engineVol > 0 ? 0 : (this.engVolBefore || 0.6)); break;
        // bouton de narration : l'enseignant active ou coupe la lecture des pages et des diapositives
        case 'voice': this.setNarrSlides(!this.settings.narrSlides); break;
        case 'narr-text': this.openNarrSheet(); break;
        case 'remote-open': this.openRemote(); break;
        case 'remote-off': if (window.remoteHost) window.remoteHost.disconnect(); break;
        case 'font-up': this.stepScale(1); break;
        case 'font-down': this.stepScale(-1); break;
        case 'font-reset': this.stepScale(0); break;
        case 'narr-text-close': this.closeNarrSheet(); break;
        case 'reset-progress': this.resetProgress(); break;
        case 'reset-all':
          // bouton à côté d'Accueil : l'enseignant (nouveau groupe) ou l'élève recommence la formation au début
          if (window.confirm('Recommencer la formation ?\n\nToute la progression est remise à zéro : sections consultées, pièces vues, résultats des quiz et liste « Suis-je prêt ? ».')) {
            this.resetProgress();
            try { store.set('ready', {}); } catch (e) { /* stockage indisponible */ }
            $$('#ready-list .ready').forEach((c) => { c.classList.remove('yes'); c.setAttribute('aria-pressed', 'false'); });
            this.setNavOpen(false); this.selectTab('home');
          }
          break;
        case 'xp-prev': this.explorer.step(-1); break;
        case 'xp-reset': this.explorer.resetSeen(); this.flash('Pièces remises à « non vue ».'); break;
        case 'xp-next': this.explorer.step(1); break;
        case 'xp-whole': this.explorer.toggleWhole(); break;
        case 'demo-replay': this.startDemo(this.demo); break;
        case 'demo-menu': this.quitDemo(); break;
        case 'demo-next': { const k = DEMOS.indexOf(this.demo) + 1; if (DEMOS[k]) this.startDemo(DEMOS[k]); else this.quitDemo(); break; }
        case 'fullscreen': this.toggleFullscreen(); break;
        case 'goto-tab': this.selectTab(b.dataset.tab); break;
      }
    });
    $('#insp-submit').addEventListener('click', () => this.submitInspection());
    $('#insp-cancel').addEventListener('click', () => this.backInspection());
    $('#brief-go').addEventListener('click', () => this.startExercise());
    $('#brief-demo').addEventListener('click', () => this.startExercise(true));
    // la demande de session RV doit partir du clic lui-même (règle des navigateurs)
    $('#brief-vr').addEventListener('click', () => { this.vr.start(); this.startExercise(); });
    $('#brief-back').addEventListener('click', () => { this.mode = 'menu'; this.showScreen('#menu'); });
    $('#opt-inspection').addEventListener('change', (e) => { this.settings.inspection = e.target.checked; this.saveSettings(); });
    $('#opt-floor-guide').addEventListener('change', (e) => { this.settings.floorGuide = e.target.checked; this.saveSettings(); });
    $('#opt-autolook').addEventListener('change', (e) => { this.settings.autoLook = e.target.checked; this.saveSettings(); });
    $('#opt-glimpse').addEventListener('change', (e) => { this.settings.glimpse = e.target.checked; this.saveSettings(); });
    $('#opt-approach').addEventListener('change', (e) => { this.settings.approach = e.target.checked; this.saveSettings(); });
    $('#opt-arrows').addEventListener('change', (e) => { this.settings.arrows = e.target.checked; this.saveSettings(); });
    $('#opt-cam-tag').addEventListener('change', (e) => { this.settings.camTag = e.target.checked; this.saveSettings(); });
    $('#opt-invert-y').addEventListener('change', (e) => { this.settings.invertY = e.target.checked; this.saveSettings(); });
    $('#opt-focus').addEventListener('change', (e) => { this.settings.readFocus = e.target.checked; this.saveSettings(); const t = $('#sec-slide .sec-text'); if (t) t.classList.toggle('reading', e.target.checked && !!this.theoryFocus); });
    $('#opt-still').addEventListener('change', (e) => { this.settings.stillIllus = e.target.checked; document.body.classList.toggle('still-illus', e.target.checked); this.saveSettings(); });
    $('#opt-narration').addEventListener('change', (e) => this.setNarration(e.target.checked));
    $('#opt-eng-vol').addEventListener('input', (e) => this.setEngineVol(+e.target.value / 100));
    $('#opt-narr-slides').addEventListener('change', (e) => this.setNarrSlides(e.target.checked));
    $$('input[name="opt-mode"]').forEach((r) => r.addEventListener('change', () => { if (r.checked) this.setStudent(r.value === 'student'); }));
    $('#opt-sound').addEventListener('change', (e) => this.setSound(e.target.checked));
    $('#opt-touch').addEventListener('change', (e) => { this.settings.touch = e.target.checked; this.saveSettings(); this.applyTouch(); });
    $('#opt-scale').addEventListener('change', (e) => { this.settings.scale = e.target.value; this.saveSettings(); this.applyLook(); this.fitHome(); });
    $('#opt-look').addEventListener('change', (e) => { this.settings.look = e.target.value; this.settings.lookChosen = true; this.saveSettings(); this.secFit = null; this.applyLook(); this.fitHome(); requestAnimationFrame(() => this.fitSlideText()); });
    $('#opt-quality').addEventListener('change', (e) => { this.settings.quality = e.target.value; this.saveSettings(); this.applyQuality(); });
    $('#opt-steer-speed').addEventListener('change', (e) => { this.settings.steerTurns = +e.target.value || 1.25; this.saveSettings(); this.applySteer(); });
    $('#opt-steer-sens').addEventListener('change', (e) => { this.settings.steerSens = e.target.value; this.saveSettings(); this.applySteer(); });
    $('#opt-vmax').addEventListener('change', (e) => { this.settings.vMax = +e.target.value || 10; this.saveSettings(); this.applySteer(); });
    // disposition de la manette : un menu par fonction, manches inversables, retour à la disposition par défaut
    $('#pad-map').addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.padAct) setPadButton(t.dataset.padAct, t.value);
      else if (t.id === 'pad-swap') setSwapSticks(t.checked);
      this.refreshPad();
    });
    $('#pad-map').addEventListener('click', (e) => { if (e.target.closest('[data-pad-reset]')) { resetPadMap(); this.refreshPad(); } });
    // manette PlayStation ou Xbox branchée : tous les marquages changent
    onPadFamily(() => this.refreshPad());
    this.refreshPad();
    this.syncSettingsUI();
  }

  // Tout ce qui montre la disposition de la manette : Réglages, aide-mémoire, schéma, carte des commandes
  refreshPad() {
    const M = padMap();
    const opts = (sel) => Object.entries(PAD_BUTTONS).map(([id, b]) => `<option value="${id}"${id === sel ? ' selected' : ''}>${esc(b.name.charAt(0).toUpperCase() + b.name.slice(1))}</option>`).join('');
    $('#pad-map').innerHTML = `<table class="keys pad-map">${Object.entries(PAD_ACTIONS).map(([a, d]) =>
      `<tr><td>${esc(d.label)}</td><td><select data-pad-act="${a}" aria-label="Bouton : ${esc(d.label)}">${opts(M[a])}</select></td></tr>`).join('')}</table>
      <label class="chk"><input type="checkbox" id="pad-swap"${M.swapSticks ? ' checked' : ''}> Inverser les manches : volant au manche droit, fourches au manche gauche</label>
      <p><button type="button" data-pad-reset>Disposition par défaut</button></p>`;
    const n = (a) => { const b = buttonOf(a).name; return b.charAt(0).toUpperCase() + b.slice(1); };
    const st = stickOf('steer'), fk = stickOf('forks');
    $('#pad-keys').innerHTML = [
      ['Gâchette droite · gauche', 'Avancer : 8 km/h au plus, 5 km/h au niveau Initiation · Freiner, puis reculer après l\'arrêt'],
      [`Manche ${st}`, 'Direction, comme un volant. Au niveau Initiation, le manche relâché remet les roues droites'],
      [`Manche ${fk} ↕ · ↔`, 'Levée : tirez vers vous pour lever, poussez pour descendre · Inclinaison : à droite vers l\'arrière, à gauche vers l\'avant'],
      ['Pavé directionnel ← · →', 'Écarter · Rapprocher les fourches'],
      ['Pavé directionnel ↑ · ↓, au poste du quai', 'Niveleur · retenue de remorque'],
      ...Object.entries(PAD_ACTIONS).map(([a, d]) => [n(a), d.label]),
    ].map(([k, f]) => `<tr><td>${esc(k)}</td><td>${esc(f)}</td></tr>`).join('');
    // marquages cités dans les textes fixes de la page (index.html : data-pad-mark, data-pad-name)
    $$('[data-pad-mark]').forEach((el) => { el.textContent = PAD_BUTTONS[el.dataset.padMark].mark; });
    $$('[data-pad-name]').forEach((el) => { el.textContent = PAD_BUTTONS[el.dataset.padName].name.replace(/^bouton /, ''); });
    const box = $('#pad-svg');
    if (box) box.innerHTML = '';
    if (!$('#pad-help').classList.contains('hidden')) this.showPadHelp();
    this.ctrlPad = null;
    if (this.mode === 'play' || this.mode === 'pause') this.renderControls();
  }

  syncSettingsUI() {
    $('#opt-narration').checked = this.settings.narration;
    $('#opt-narr-slides').checked = this.settings.narrSlides;
    $('#opt-voix').value = this.settings.voix || 'homme';
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!this.settings.student; });
    this.syncVoiceInfo();
    const nb = $('#narr-btn');
    if (nb) { nb.classList.toggle('off', !this.settings.narration); nb.setAttribute('aria-pressed', String(!!this.settings.narration)); nb.title = this.settings.narration ? 'Narration activée : cliquez pour couper la voix' : 'Narration coupée : cliquez pour activer la voix'; }
    this.syncEngineUI();
    this.syncMapMode();
    $('#opt-inspection').checked = this.settings.inspection;
    $('#opt-floor-guide').checked = this.settings.floorGuide !== false;
    $('#opt-invert-y').checked = !!this.settings.invertY;
    $('#opt-autolook').checked = this.settings.autoLook !== false;
    $('#opt-glimpse').checked = this.settings.glimpse !== false;
    $('#opt-approach').checked = this.settings.approach !== false;
    $('#opt-arrows').checked = this.settings.arrows !== false;
    $('#opt-cam-tag').checked = this.settings.camTag !== false;
    $('#opt-still').checked = !!this.settings.stillIllus;
    $('#opt-focus').checked = this.settings.readFocus !== false;
    document.body.classList.toggle('still-illus', !!this.settings.stillIllus);
    $('#opt-sound').checked = this.settings.sound;
    $('#opt-touch').checked = this.settings.touch;
    $('#opt-quality').value = this.settings.quality;
    $('#opt-scale').value = this.settings.scale;
    $('#opt-look').value = ['clair', 'classique'].includes(this.settings.look) ? this.settings.look : 'nuit';
    $('#opt-steer-speed').value = String(this.settings.steerTurns);
    $('#opt-steer-sens').value = this.settings.steerSens;
    $('#opt-vmax').value = String(this.settings.vMax || 10);
    $('#mute-btn').innerHTML = `${icon(this.settings.sound ? 'volume' : 'mute')} <span class="b-t">Son</span>`;
  }

  saveSettings() { store.set('settings', this.settings); }

  // Volant (Réglages) : vitesse de rotation (tours par seconde au plus, pour toutes les commandes) et
  // sensibilité du manche de la manette (courbe : douce = plus précis près du centre, directe = proportionnelle)
  applySteer() {
    const B = this.steerBase || (this.steerBase = { steerRate: SPEC.steerRate, steerMaxRate: SPEC.steerMaxRate, steerAcc: SPEC.steerAcc, steerDec: SPEC.steerDec });
    const k = clamp(+this.settings.steerTurns || 1.25, 0.5, 2.5) / 1.25;   // valeur 1,25 = vitesse normale (≈ 1,4 tour/s réel)
    for (const key of Object.keys(B)) SPEC[key] = B[key] * k;
    // vitesse maximale du cariste (km/h, marche arrière à 80 %) ; les démonstrations gardent la leur
    const vk = clamp(+this.settings.vMax || 10, 5, 19);
    SPEC.vMaxFwd = vk / 3.6; SPEC.vMaxRev = 0.8 * vk / 3.6;
    if (this.input) this.input.steerExp = { doux: 2.4, normal: 1.8, vif: 1.35, direct: 1 }[this.settings.steerSens] || 1.8;
  }

  // Taille de l'interface. En automatique, l'interface grossit sur les grands écrans 16:9
  // (téléviseur interactif) pour rester lisible de loin. Thème « cahier » (clair, aéré).
  applyLook() {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-cahier');
    // Apparence « Claire » (app/theme-clair.css) : texte plus gros et aéré, les pages défilent au lieu de rapetisser
    document.body.classList.toggle('theme-clair', this.settings.look === 'clair');   // choisie dans les réglages ; Nuit par défaut
    // Apparence « Nuit » (app/theme-nuit.css) : fond foncé, mêmes tailles que Classique
    document.body.classList.toggle('theme-nuit', this.settings.look === 'nuit');
    document.documentElement.style.colorScheme = this.settings.look === 'nuit' ? 'dark' : '';
    let k = parseFloat(this.settings.scale);
    if (k > 1.5) { k = 1.5; this.settings.scale = '1.5'; }   // ancien palier 175 % retiré
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    // conduite : interface plus discrète (la vue de l'entrepôt reste dégagée)
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    if (!(k > 0)) k = window.innerWidth >= 1800 ? 1.5 : (window.innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', window.innerWidth < 1300 || coarse);
    document.documentElement.style.setProperty('--ui-scale', k);
    document.documentElement.style.setProperty('--hud-scale', Math.min(k, 1.15));
    document.documentElement.style.setProperty('--page-scale', k);   // texte des pages (aussi la page Prévention, en mode démonstration)
    // Menu de gauche : il ne grossit pas avec le contenu. Deux paliers seulement :
    // 100 % jusqu'à 115 % (plus petit seulement si l'écran l'exige), puis une seule taille pour 130 % et 150 %.
    const nk = k < 1 ? k : k < 1.29 ? 1 : NAV_BIG;
    this.navScale = nk;
    document.documentElement.style.setProperty('--nav-scale', nk);
    document.body.classList.toggle('big-ui', k > 1.01);
    document.body.classList.toggle('ui-xl', k >= 1.29);
    document.body.classList.toggle('ui-xxl', k >= 1.45);
    if (this.placeNarrCtl) this.placeNarrCtl();
    this.uiScale = k;
    requestAnimationFrame(() => this.fitNav && this.fitNav());
    const pct = $('#nav-tools .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      const i = UI_STEPS.findIndex((s) => s >= k - 0.001);
      $('#nav-tools .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#nav-tools .tt-a-up').disabled = i === UI_STEPS.length - 1 && k >= UI_STEPS[i] - 0.001;
    }
    this.syncSheet();
  }

  // Télécommande : module chargé seulement à la demande (liaison avec le téléphone, code QR)
  openRemote() {
    const go = () => window.startRemoteHost(this).open();
    if (window.startRemoteHost) { go(); return; }
    const st = $('#remote-status');
    if (st) st.textContent = 'Chargement de la télécommande…';
    const s = document.createElement('script');
    s.src = `app/telecommande-tv.js?v=${VERSION}`;
    s.onload = go;
    s.onerror = () => { if (st) st.textContent = 'Chargement impossible. Vérifiez la connexion Internet.'; };
    document.head.appendChild(s);
  }

  // Télécommande : diapositive (ou élément) précédente / suivante selon ce qui est affiché
  remoteStep(d) {
    if (this.mode === 'explore') { this.explorer.step(d); return; }
    if (this.mode === 'demo') { this.seekGlobal(this.demoPos() + d * 5); return; }
    if (this.mode !== 'menu') return;
    if (this.currentTab === 'theory' && this.theorySlides) {
      const i = (this.theoryIdx || 0) + d;
      if (i >= 0 && i < this.theorySlides.length) { this.theoryUser = true; this.showTheorySlide(i); return; }
    }
    // autres pages : section précédente / suivante
    const tabs = [...document.querySelectorAll('.tabs button[data-tab]')].map((b) => b.dataset.tab);
    const j = tabs.indexOf(this.currentTab) + d;
    if (j >= 0 && j < tabs.length) this.selectTab(tabs[j]);
  }

  // Boutons A− / A+ de la barre du haut : taille du texte de toute l'interface, par paliers.
  // dir = 0 : retour à la taille automatique (selon l'écran)
  stepScale(dir) {
    const k = this.uiScale || 1;
    let v = 'auto';
    if (dir > 0) v = String(UI_STEPS.find((s) => s > k + 0.001) ?? UI_STEPS[UI_STEPS.length - 1]);
    else if (dir < 0) v = String([...UI_STEPS].reverse().find((s) => s < k - 0.001) ?? UI_STEPS[0]);
    this.settings.scale = v;
    this.saveSettings();
    const sel = $('#opt-scale');
    if (sel) {
      if (![...sel.options].some((o) => o.value === v)) sel.add(new Option(`${Math.round(parseFloat(v) * 100)} %`, v));
      sel.value = v;
    }
    this.applyLook();
    this.fitHome();
    this.fitNav();
    // la place disponible a changé : le texte de la diapositive est réajusté
    requestAnimationFrame(() => this.fitSlideText());
  }

  // libellé du bouton selon l'état du plein écran
  syncFullscreenBtn() {
    const pe = window.pleinEcran, on = pe ? pe.actif : !!document.fullscreenElement;
    // icône seule : coins vers l'extérieur = passer en plein écran ; coins vers l'intérieur = quitter
    // chaque coin est un tracé séparé : il peut s'animer vers l'extérieur (entrer) ou vers l'intérieur (quitter)
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    const ENTER = svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
    const EXIT = svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']);
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? EXIT : ENTER;
      b.classList.toggle('is-full', on);
      b.title = on ? 'Quitter le plein écran' : pe && pe.aideSeulement ? 'Plein écran : ajouter la formation à l\'écran d\'accueil' : 'Plein écran (F11)';
      b.setAttribute('aria-label', b.title);
      // petite impulsion au changement d'état (on relance l'animation)
      b.classList.toggle('fs-pop', false); void b.offsetWidth; b.classList.toggle('fs-pop', true);
    });
  }

  toggleFullscreen() {
    const doc = document;
    if (window.pleinEcran) { window.pleinEcran.basculer(); return; }   // app/plein-ecran.js (demande 284 : aide sur iPhone)
    if (doc.fullscreenElement) { if (doc.exitFullscreen) doc.exitFullscreen(); }
    else if (doc.documentElement.requestFullscreen) doc.documentElement.requestFullscreen().catch(() => {});
  }

  applyTouch() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', this.settings.touch || coarse);
    // navigateur de téléphone : mise en page dédiée (vue 3D du chariot, menus)
    const ua = navigator.userAgent || '';
    const phone = /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(ua)
      || (coarse && Math.min(screen.width, screen.height) <= 600);
    document.body.classList.toggle('mobile', phone);
    this.applyPhoneUI();
    // commandes tactiles : paquet séparé, téléchargé seulement sur un écran tactile (rien sur l'ordinateur de la classe)
    if (document.body.classList.contains('touch') && !this.tactileLoad) {
      this.tactileLoad = true;
      const s = document.createElement('script');
      s.src = `app/tactile.js?v=${VERSION}`;
      s.onload = () => { if (window.installTactile) window.installTactile(this); };
      document.head.appendChild(s);
    }
  }

  applyQuality() {
    const low = this.settings.quality === 'low';
    this.renderer.setPixelRatio(this.pixelRatio());
    this.renderer.shadowMap.enabled = !low;
    if (this.composer) this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
  }


  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    this.buildExerciseCards();
    // cartes illustrées : une image tirée du simulateur, un titre, une phrase (lisible de loin)
    $('#demo-list').innerHTML = DEMOS.map((d, i) => `<button class="card vcard" data-demo="${i}" data-demo-id="${d.id}" title="${esc(d.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy"><i class="vcard-play">${icon('play')}</i><i class="seen" aria-hidden="true">${icon('check')}</i></span>
      <h3>${i + 1}. ${esc(d.title)}</h3>${d.risk ? `<p class="vcard-risk"><b>Risque :</b> ${esc(d.risk)}</p>` : ''}</button>`).join('')
      + `<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo" title="Quiz de la section"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg><i class="seen" aria-hidden="true">${icon('check')}</i></span><h3>Quiz de prévention</h3></button>`;
    // page Prévention (grand écran) : les mêmes situations en bandeau, comme les catégories du Chariot
    $('#demo-strip').innerHTML = DEMOS.map((d, i) => `<button class="ds-card" data-demo="${i}" data-demo-id="${d.id}" title="${esc(d.summary)}">
      <span class="ds-pic"><img src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy"><i class="seen" aria-hidden="true">${icon('check')}</i></span>
      <span class="ds-word"><b>${i + 1}</b> ${esc(d.title)}</span>${d.risk ? `<span class="ds-risk">Risque : ${esc(d.risk)}</span>` : ''}</button>`).join('')
      + `<button class="ds-card ds-quiz demo-quiz-card" data-act="quiz-demos" data-from="demo" title="Quiz de la section"><span class="ds-pic ds-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg><i class="seen" aria-hidden="true">${icon('check')}</i></span><span class="ds-word">Quiz</span></button>`;
    $$('[data-demo]').forEach((b) => b.addEventListener('click', () => this.startDemo(DEMOS[+b.dataset.demo])));
    this.buildStabilityCalc();
    this.buildTheoryDeck();
    this.buildCourse();
  }

  // Section Sécurité (demande 117, comme la page du chariot) : cartes en haut (dessin + titre, cochée une fois
  // vue ; rangée qui défile si elle est trop large), la fiche dessous (texte à gauche, dessin à droite), et en
  // bas la zone de navigation ‹ › qui passe d'un point à l'autre, puis à la fiche suivante.
  buildTheoryDeck() {
    const mini = (body) => `<svg class="th-svg" viewBox="0 0 240 160">${body}</svg>`;
    this.theorySlides = [
      ...THEORY.map((s) => ({ t: s.t, kind: 'theory', s, w: s.w || s.t })),
    ];
    let read = {};
    try { read = store.get('theoryRead', {}) || {}; } catch (e) { read = {}; }
    this.theoryRead = read;
    // quatre groupes (SAFETY_GROUPS, champ g), chacun avec son titre et son court quiz ; le quiz de la section au bout
    const thumb = (sl, i) => `<button class="sec-thumb${read[sl.t] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(sl.t)}">
        <span class="th-mini">${sl.kind === 'theory' ? (THEORY_ILLUS[sl.t] || '') : sl.art}</span><span class="th-word">${esc(sl.t).replace(/ et /g, ' et\u00a0')}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`;
    $('#theory').innerHTML = `<div class="sec-deck">
      <div class="sec-strip-wrap">
      <div class="sec-strip sec-grouped" role="tablist">${SAFETY_GROUPS.map((name, g) => {
        const items = this.theorySlides.map((sl, i) => [sl, i]).filter(([sl]) => sl.s.g === g + 1);
        return `<div class="sec-grp" style="--n:${items.length}"><div class="sec-grp-h"><span>${esc(name)}</span><button type="button" class="sec-grp-quiz" data-act="quiz-rules" data-grp="${g + 1}" data-from="theory" title="Court quiz : ${esc(name)}">Quiz</button></div>
          <div class="sec-grp-row">${items.map(([sl, i]) => thumb(sl, i)).join('')}</div></div>`;
      }).join('')}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de la section"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <button type="button" class="ss-arrow ss-l" tabindex="-1" aria-label="Fiches précédentes">${icon('back')}</button>
      <button type="button" class="ss-arrow ss-r" tabindex="-1" aria-label="Fiches suivantes">${icon('forward')}</button>
      </div>
      <div class="sec-slide" id="sec-slide"></div>
      <div class="sec-foot" id="sec-foot">
        <button type="button" class="sf-btn sf-prev" aria-label="Point précédent" title="Point précédent (flèche gauche)">${icon('back')}</button>
        <div class="sf-body"><div class="sf-pos"></div><p class="sf-text" aria-live="polite"></p></div>
        <button type="button" class="sf-btn sf-next primary" aria-label="Point suivant" title="Point suivant (flèche droite)">${icon('forward')}</button>
      </div>
    </div>`;
    $$('#theory .sec-thumb[data-slide]').forEach((b) => b.addEventListener('click', () => { this.theoryUser = true; this.theoryFocus = false; this.showTheorySlide(+b.dataset.slide); }));
    // la personne fait défiler la liste elle-même : tout le texte reprend le même éclairage (demande 130)
    const unfocus = () => { if (!this.theoryFocus) return; this.theoryFocus = false; const t = $('#sec-slide .sec-text'); if (t) t.classList.remove('reading'); };
    ['wheel', 'touchmove'].forEach((ev) => $('#theory').addEventListener(ev, (e) => { if (e.target.closest('#sec-slide')) unfocus(); }, { passive: true }));
    // rangée des cartes trop large : flèches aux bords et fondu (repère qu'il y a d'autres cartes)
    const strip = $('#theory .sec-strip');
    strip.addEventListener('scroll', () => this.syncStrip(), { passive: true });
    $$('#theory .ss-arrow').forEach((b) => b.addEventListener('click', () => {
      strip.scrollBy({ left: (b.classList.contains('ss-l') ? -1 : 1) * strip.clientWidth * 0.75, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    $('#sec-foot .sf-prev').addEventListener('click', () => this.theoryStep(-1));
    $('#sec-foot .sf-next').addEventListener('click', () => this.theoryStep(1));
    // écran tactile : glisser la fiche vers la gauche / la droite = fiche suivante / précédente
    const slide = $('#sec-slide');
    // un point de la liste touché ou cliqué devient le point en évidence
    slide.addEventListener('click', (e) => { const p = e.target.closest('[data-pt]'); if (p && slide.contains(p)) { this.theoryUser = true; this.setTheoryPoint(+p.dataset.pt, true); } });
    let t0 = null;
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    slide.addEventListener('touchstart', (e) => {
      const x = e.touches.length === 1 ? e.touches[0].clientX : -1;
      // bords de l'écran (24 px) laissés au geste « retour » de Safari
      t0 = x > 24 && x < innerWidth - 24 && !e.target.closest('button, a, input, select') ? { x, y: e.touches[0].clientY, dir: null } : null;
    }, { passive: true });
    slide.addEventListener('touchmove', (e) => {
      if (!t0 || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - t0.x, dy = e.touches[0].clientY - t0.y;
      if (!t0.dir && Math.hypot(dx, dy) > 8) t0.dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (t0.dir !== 'x' || still()) return;
      const n = this.theorySlides.length, i = this.theoryIdx || 0;
      const edge = (dx > 0 && i === 0) || (dx < 0 && i >= n - 1);   // première ou dernière fiche : résistance
      slide.style.transition = 'none';
      slide.style.transform = `translateX(${edge ? dx * 0.25 : dx}px)`;
    }, { passive: true });
    const done = (e) => {
      if (!t0) return;
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? t.clientX - t0.x : 0, dy = t ? t.clientY - t0.y : 0;
      t0 = null;
      slide.style.transition = still() ? '' : 'transform .22s cubic-bezier(.2, .8, .2, 1)';
      slide.style.transform = '';
      const i = (this.theoryIdx || 0) + (dx < 0 ? 1 : -1);
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      // mode participant (à la verticale, un point par écran) : glisser passe au point suivant ou précédent
      if (matchMedia('(orientation: portrait) and (max-width: 1000px)').matches) {
        const i0 = this.theoryIdx || 0, k0 = this.theoryPt || 0;
        this.theoryStep(dx < 0 ? 1 : -1);
        if (this.theoryIdx === i0 && this.theoryPt === k0) return;
      } else {
        if (i < 0 || i >= this.theorySlides.length) return;
        this.theoryUser = true;
        this.showTheorySlide(i);
      }
      slide.style.transition = '';
      slide.classList.remove('swipe-l', 'swipe-r'); void slide.offsetWidth;
      if (!still()) slide.classList.add(dx < 0 ? 'swipe-l' : 'swipe-r');
    };
    slide.addEventListener('touchend', done, { passive: true });
    slide.addEventListener('touchcancel', done, { passive: true });
    this.resetTheory = () => {
      this.theoryRead = {};
      try { store.set('theoryRead', {}); } catch (e) { /* stockage indisponible */ }
      $$('#theory .sec-thumb[data-slide]').forEach((t) => t.classList.remove('read'));
      this.syncSteps();
    };
    this.showTheorySlide(0);
  }

  // pt : point de la fiche à mettre en évidence (0 = introduction ; -1 = le dernier)
  showTheorySlide(i, pt = 0) {
    const n = this.theorySlides.length;
    i = (i + n) % n;
    this.theoryIdx = i;
    const sl = this.theorySlides[i], box = $('#sec-slide');
    const nav = '';
    box.classList.toggle('wide', sl.kind !== 'theory');
    if (sl.kind === 'theory') {
      const s = sl.s;
      // texte à gauche (deux tiers), dessin à droite (un tiers), comme le chariot sur la page du chariot
      box.innerHTML = `<div class="sec-text">${theoryTextHtml(s)}${nav}</div>
        ${THEORY_ILLUS[s.t] ? `<figure class="th-fig">${THEORY_ILLUS[s.t]}${s.img ? `<figcaption>${esc(s.img)}</figcaption>` : ''}</figure>` : ''}`;
      const tx = box.querySelector('.sec-text');
      tx.addEventListener('scroll', () => this.syncTextFade(tx), { passive: true });
    } else if (sl.kind === 'rules') {
      box.innerHTML = `<div class="sec-text"><h3>${esc(sl.t)}</h3>
        <p class="note">Le simulateur vérifie ces règles pendant la conduite. Chaque règle correspond à un geste sécuritaire attendu en entreprise. Un écart majeur, par exemple un renversement ou un piéton heurté, met fin au défi.</p>
        <table class="rules-table rules-2col">${Object.values(RULES).map((r) => `<tr><td><b>${esc(r.label)}</b><div class="rep-why">${esc(r.why)}</div></td><td>${r.critical ? '<b class="bad">Écart majeur</b>' : r.grave ? 'Écart' : 'Conseil'}</td></tr>`).join('')}</table>${nav}</div>`;
    } else {
      box.innerHTML = `<div class="sec-text"><h3>${esc(sl.t)}</h3><div id="calc-slot"></div>${nav}</div>`;
      $('#calc-slot').appendChild(this.calcBox);
    }
    $$('#theory .sec-thumb[data-slide]').forEach((t) => { const on = +t.dataset.slide === i; t.classList.toggle('on', on); t.setAttribute('aria-selected', String(on)); });
    this.showThumb(i);
    const npt = sl.kind === 'theory' ? theoryPoints(sl.s).length : 1;
    if (pt < 0) pt = npt - 1;
    this.setTheoryPoint(pt);
    const shown = this.mode === 'menu' && this.currentTab === 'theory';
    const invited = shown && this.markTheoryRead(sl, true);
    requestAnimationFrame(() => this.fitSlideText());
    // la voix part du point affiché (fiche précédente : son dernier point)
    const j = sl.kind === 'theory' && !sl.s.d ? pt + 1 : pt;
    if (this.theoryUser) this.speakPage(...slideVoiceParts(sl).slice(Math.max(0, j)), invited ? QUIZ_INVITE : (i < this.theorySlides.length - 1 ? VOICE_LINES.theoryNext : null));
    else if (invited) this.speakPage(QUIZ_INVITE);
  }

  // carte de la fiche affichée : amenée dans la rangée (sans faire défiler la page), à l'écart des flèches
  showThumb(i) {
    const st = $('#theory .sec-strip'), th = $(`#theory .sec-thumb[data-slide="${i}"]`);
    if (!st || !th) return;
    const pad = Math.min(56, st.clientWidth * 0.08), L = th.offsetLeft - st.offsetLeft, R = L + th.offsetWidth;
    let x = st.scrollLeft;
    if (L - pad < x) x = Math.max(0, L - pad);
    else if (R + pad > x + st.clientWidth) x = R + pad - st.clientWidth;
    if (Math.abs(x - st.scrollLeft) > 1) st.scrollTo({ left: x, behavior: 'auto' });
    this.syncStrip();
  }

  // liste de la fiche qui défile : fondu en haut / en bas du côté où du texte est caché
  syncTextFade(tx) {
    if (!tx) return;
    const scrolls = tx.scrollHeight > tx.clientHeight + 1;
    tx.classList.toggle('more-t', scrolls && tx.scrollTop > 2);
    tx.classList.toggle('more-b', scrolls && tx.scrollTop + tx.clientHeight < tx.scrollHeight - 2);
  }

  // rangée des cartes : flèche et fondu du côté où d'autres cartes sont cachées
  syncStrip() {
    const st = $('#theory .sec-strip'), w = st && st.parentElement;
    if (!st || !w) return;
    w.classList.toggle('more-l', st.scrollLeft > 2);
    w.classList.toggle('more-r', st.scrollLeft + st.clientWidth < st.scrollWidth - 2);
  }

  // Zone du bas (demande 117) : le point k de la fiche affichée, mis en évidence dans la liste (comme la
  // narration) et écrit dans la zone de navigation. voice : la voix lit ce point (si la narration est active).
  // Animations des illustrations (demandes 162, 168) : elles jouent quand elles apparaissent (nouvelle fiche, ou partie du dessin
  // liée au point que la voix lit), au moins 5 s, puis finissent leur cycle et restent immobiles.
  // Toucher l'image les rejoue toutes (force).
  runIllus(fig, force = false) {
    if (!fig || !fig.getAnimations) return;
    const known = this.illusIt || (this.illusIt = new WeakMap());
    requestAnimationFrame(() => {
      // une animation finie n'est plus rendue par getAnimations : la figure garde la liste des siennes
      const first = !fig.illusAnims, mine = fig.illusAnims || (fig.illusAnims = new Set());
      const all = fig.getAnimations({ subtree: true });
      let an = force ? [...new Set([...all, ...[...mine].filter((a) => a.playState !== 'idle' && a.effect && fig.contains(a.effect.target))])] : all.filter((a) => !known.has(a));
      all.forEach((a) => mine.add(a));
      // animations encore en attente (point suivant lu pendant le délai) : elles partent avec les nouvelles
      for (const a of this.illusPend || []) if (a.playState === 'paused' && a.effect && fig.contains(a.effect.target) && !an.includes(a)) an.push(a);
      if (!an.length) return;
      this.illusPend = an;
      clearTimeout(this.illusT); clearTimeout(this.illusGo);
      // demande 168 : dessin immobile d'abord (3 s à l'ouverture de la fiche, 0,8 s à un nouveau point), puis l'animation
      const wait = force ? 0 : first ? 3000 : 800;
      let T = 0;
      for (const a of an) {
        if (!known.has(a)) known.set(a, a.effect.getTiming().iterations);
        const it = known.get(a), t = a.effect.getTiming();
        a.effect.updateTiming({ iterations: it });
        a.currentTime = 0;
        if (wait) a.pause(); else a.play();
        T = Math.max(T, (t.delay || 0) + (+t.duration || 0) * (it === Infinity ? 1 : it));
      }
      const go = () => {
        if (wait) an.forEach((a) => { if (a.playState === 'paused') a.play(); });
        // boucles : après le temps prévu, chacune termine le cycle en cours et s'arrête (fin de cycle = dessin au repos)
        this.illusT = setTimeout(() => {
          for (const a of fig.getAnimations({ subtree: true })) {
            if (known.get(a) !== Infinity || a.playState !== 'running') continue;
            a.effect.updateTiming({ iterations: (a.effect.getComputedTiming().currentIteration || 0) + 1 });
          }
        }, Math.max(T, 5000));
      };
      if (wait) this.illusGo = setTimeout(go, wait); else go();
    });
  }


  setTheoryPoint(k, voice = false, fromVoice = false) {
    const sl = this.theorySlides && this.theorySlides[this.theoryIdx || 0], foot = $('#sec-foot');
    if (!sl || !foot) return;
    foot.classList.toggle('hidden', sl.kind !== 'theory');
    if (sl.kind !== 'theory') return;
    const pts = theoryPoints(sl.s), n = pts.length;
    k = clamp(k | 0, 0, n - 1);
    this.theoryPt = k;
    const box = $('#sec-slide .sec-text');
    let el = null;
    if (box) box.querySelectorAll('[data-pt]').forEach((e) => { const on = +e.dataset.pt === k; e.classList.toggle('pt-on', on); if (on) el = e; });
    const fig = $('#sec-slide .th-fig'); if (fig) fig.dataset.pt = String(k);   // demande 145 : le dessin suit le point lu
    if (fig) {
      if (!fig.dataset.tap) { fig.dataset.tap = '1'; fig.title = 'Toucher l\'image pour revoir l\'animation'; fig.addEventListener('click', () => this.runIllus(fig, true)); }
      this.runIllus(fig);
    }
    if (voice || fromVoice) this.theoryFocus = true;
    if (box) box.classList.toggle('reading', !!this.theoryFocus && this.settings.readFocus !== false);
    foot.querySelector('.sf-pos').innerHTML = `<b>${esc(sl.t)}</b><span>${k + 1}&nbsp;/&nbsp;${n}</span>`;
    foot.querySelector('.sf-text').innerHTML = strong(sl.s.r || pts[k]);
    const i = this.theoryIdx || 0, last = this.theorySlides.length - 1;
    foot.querySelector('.sf-prev').disabled = i === 0 && k === 0;
    foot.querySelector('.sf-next').disabled = i === last && k === n - 1;
    if (el && box) this.showPoint(el, box, fromVoice);
    if (voice && this.settings.narrSlides) this.speakPage(...slideVoiceParts(sl).slice(sl.s.d ? k : k + 1));
  }

  // point suivant / précédent ; au bout de la fiche, premier point de la suivante (dernier de la précédente)
  theoryStep(d) {
    if (!this.theorySlides) return;
    const i = this.theoryIdx || 0, sl = this.theorySlides[i];
    const n = sl.kind === 'theory' ? theoryPoints(sl.s).length : 1, k = (this.theoryPt || 0) + d;
    this.theoryUser = true;
    this.theoryFocus = true;
    if (k >= 0 && k < n) { this.setTheoryPoint(k, true); return; }
    const j = i + (d > 0 ? 1 : -1);
    if (j < 0 || j >= this.theorySlides.length) return;
    this.showTheorySlide(j, d > 0 ? 0 : -1);
  }

  // le point en évidence est amené au milieu de la liste quand elle défile (c'est le texte qui monte) ;
  // apparence Claire (la page défile) : pendant la lecture, la page amène le point lu au centre
  showPoint(el, box, fromVoice) {
    requestAnimationFrame(() => {
      if (box.scrollHeight <= box.clientHeight + 1) {
        // la page défile (Claire, fiche empilée) : le point reste visible au-dessus de la zone du bas, collée
        // en bas de l'écran ; téléphone : la zone du bas suit la fiche, la page ne bouge pas sous le doigt
        if (document.body.classList.contains('phone-ui')) return;
        const f = $('#sec-foot');
        el.style.scrollMarginBottom = ((f ? f.offsetHeight : 0) + 16) + 'px';
        el.style.scrollMarginTop = '16px';
        el.scrollIntoView({ block: fromVoice && document.body.classList.contains('theme-clair') ? 'center' : 'nearest', behavior: 'smooth' });
        return;
      }
      const bb = box.getBoundingClientRect(), eb = el.getBoundingClientRect();
      const z = bb.height / (box.clientHeight || 1) || 1;   // zoom de la page
      const mid = (eb.top + eb.height / 2 - bb.top) / z;
      const top = clamp(box.scrollTop + mid - box.clientHeight / 2, 0, box.scrollHeight - box.clientHeight);
      if (Math.abs(top - box.scrollTop) > 2) box.scrollTo({ top, behavior: 'smooth' });
    });
  }

  // Section Sécurité : pendant la lecture, le point lu (introduction ou alinéa) devient le point en évidence
  // (même surlignement et même zone du bas que la navigation ‹ ›, demande 117).
  syncReading() {
    const N = this.narrator;
    const speaking = this.settings.narrSlides && N.current && !N.paused && this.mode === 'menu' && this.currentTab === 'theory';
    if (!speaking || !this.theorySlides) return;
    const sl = this.theorySlides[this.theoryIdx || 0];
    if (!sl || sl.kind !== 'theory') return;
    const j = slideVoiceParts(sl).map((x) => cleanVoice(x)).indexOf(N.list[N.idx]);
    const k = sl.s.d ? j : j - 1;
    if (j >= 0 && k >= 0 && k !== this.theoryPt) this.setTheoryPoint(k, false, true);
  }

  // Texte de la fiche aussi gros que possible sans défiler (lisible du fond de la classe)
  fitSlideText() {
    this.syncStrip();
    const t = $('#sec-slide .sec-text');
    if (!t || t.offsetParent === null || this.theorySlides[this.theoryIdx].kind === 'calc') return;
    const sl = $('#sec-slide'), tab = $('#tab-theory'), foot = $('#sec-foot'), ft = foot && foot.querySelector('.sf-text');
    const fig = sl.querySelector('.th-fig'), cap = fig && fig.querySelector('figcaption'), svg = fig && fig.querySelector('.th-svg');
    const slides = this.theorySlides.filter((x) => x.kind === 'theory');
    // écran étroit : la fiche s'empile et la page défile ; taille de texte normale
    const unfit = () => { t.style.fontSize = ''; t.style.removeProperty('--read'); if (cap) cap.style.fontSize = ''; if (svg) svg.style.maxHeight = ''; tab.classList.remove('sec-tight', 'sec-tight2'); sl.classList.remove('sec-hug'); };
    // zone du bas : hauteur du point le plus long de toutes les fiches (elle ne saute pas d'un point à l'autre)
    const footFit = () => {
      if (!ft) return;
      if (ft.offsetParent === null) { ft.style.minHeight = ''; return; }
      const key = `${window.innerWidth}x${window.innerHeight}@${this.uiScale || 1}:${document.body.className}`;
      if (!this.secFoot || this.secFoot.key !== key) {
        const keep = ft.innerHTML;
        ft.style.minHeight = '';
        let h = 0;
        for (const x of slides) for (const p of (x.s.r ? [x.s.r] : theoryPoints(x.s))) { ft.innerHTML = strong(p); h = Math.max(h, ft.scrollHeight); }
        ft.innerHTML = keep;
        this.secFoot = { key, h };
      }
      // au plus la hauteur permise par le style (au-delà, le texte du point défile dans la zone)
      const mx = parseFloat(getComputedStyle(ft).maxHeight);
      ft.style.minHeight = (mx > 0 ? Math.min(this.secFoot.h, mx) : this.secFoot.h) + 'px';
    };
    if (window.innerWidth <= 1000) { document.body.classList.remove('sec-stack'); unfit(); if (ft) ft.style.minHeight = ''; return; }
    const k = this.uiScale || 1;
    // apparence Claire : la fiche garde sa taille de lecture et la page défile (aucune réduction)
    if (document.body.classList.contains('theme-clair')) { document.body.classList.toggle('sec-stack', window.innerWidth / k <= 1000); unfit(); footFit(); return; }
    if (window.innerWidth / k <= 700) { document.body.classList.add('sec-stack'); unfit(); footFit(); return; }
    // Ordinateur (même à 150 %, fenêtre non plein écran) : texte dans les deux tiers de gauche, dessin dans le
    // tiers de droite (colonnes fixes, en CSS). Le texte garde sa taille de lecture sur toutes les fiches
    // (présentation régulière) ; il réduit seulement si la fiche ne tient pas autrement, jamais sous la taille
    // du menu (ensuite, la liste défile et suit le point en évidence).
    document.body.classList.remove('sec-stack');
    sl.classList.remove('sec-hug');
    footFit();
    const room = () => { const cs = getComputedStyle(sl); return sl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); };
    // dessin : le plus grand qui laisse la place à sa légende
    const fitFig = () => {
      if (!svg) return;
      svg.style.maxHeight = '';
      const over = fig.scrollHeight - room();
      // le dessin garde au moins 62 % de la hauteur ; la légende prend le reste (et défile au besoin)
      const h = svg.getBoundingClientRect().height / (sl.getBoundingClientRect().height / (sl.offsetHeight || 1) || 1);
      if (over > 0) svg.style.maxHeight = Math.max(80, Math.min(h, room() * 0.62), h - over) + 'px';
    };
    const fits = () => t.scrollHeight <= t.clientHeight + 1;
    // taille du texte : em (titre) et --read (paragraphes, taille de lecture fixe en px) ; la légende suit
    const setAll = (z) => { t.style.fontSize = z.toFixed(2) + 'em'; t.style.setProperty('--read', (18 * z).toFixed(1) + 'px'); if (cap) cap.style.fontSize = (18 * 0.82 * Math.min(1, z + 0.1)).toFixed(1) + 'px'; fitFig(); };
    const key = `${window.innerWidth}x${window.innerHeight}@${k}`;
    // A+ : le texte de lecture grossit à chaque palier (au moins 80 % de l'agrandissement demandé)
    const zGrow = k > 1 ? (1 + (k - 1) * 0.8) / k : 0;
    const zMin = Math.max(0.62, this.navTextPx() / (18 * k), zGrow);
    if (!this.secFit || this.secFit.key !== key) {
      const keep = t.innerHTML;
      const need = () => { let z = 1; setAll(1); while (!fits() && z - 0.04 >= zMin) { z -= 0.04; setAll(z); } return z; };
      const each = () => Math.min(...slides.map((x) => { t.innerHTML = theoryTextHtml(x.s); return need(); }));
      // fenêtre basse, par paliers : 1) en-tête et cartes aplatis ; 2) seulement si la fiche garde moins de la
      // moitié de la hauteur : la zone du bas garde la navigation (le point se lit, surligné, dans la liste).
      // Entre les deux, le texte réduit un peu (jamais sous la taille du menu), puis la liste défile.
      const deck = sl.parentElement;
      let tight = 0, z = 1;
      for (; tight <= 2; tight++) {
        tab.classList.toggle('sec-tight', tight >= 1); tab.classList.toggle('sec-tight2', tight >= 2);
        footFit(); z = each();
        if (z >= 1 || (tight === 1 && sl.offsetHeight >= deck.clientHeight * 0.5)) break;
      }
      tight = Math.min(tight, 2);
      t.innerHTML = keep;
      this.secFit = { key, z, tight };
    }
    tab.classList.toggle('sec-tight', this.secFit.tight >= 1);
    tab.classList.toggle('sec-tight2', this.secFit.tight >= 2);
    footFit();
    let z = this.secFit.z;
    setAll(z);
    while (!fits() && z - 0.04 >= zMin) { z -= 0.04; setAll(z); }
    this.secFitZ = z;
    // le point en évidence garde sa marque après la mesure (le texte a été réécrit)
    const on = t.querySelector(`[data-pt="${this.theoryPt || 0}"]`);
    if (on) on.classList.add('pt-on');
    // la fiche tient : le cadre se resserre sur son contenu ; sinon la liste défile (la zone du bas reste visible)
    sl.classList.toggle('sec-hug', fits());
    this.syncTextFade(t);
  }

  // une vignette vue se coche (mémorisé sur ce poste)
  // quiet : l'invitation au quiz s'affiche, mais la voix la dit après la vignette (renvoie vrai si invitation)
  markTheoryRead(sl, quiet = false) {
    const allBefore = this.allTheoryRead();
    this.theoryRead[sl.t] = true;
    this.todoClear('theory:' + sl.t);
    try { store.set('theoryRead', this.theoryRead); } catch (e) { /* stockage indisponible */ }
    const th = $(`#theory .sec-thumb[data-slide="${this.theorySlides.indexOf(sl)}"]`);
    if (th) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    this.syncProg();
    if (!allBefore && this.allTheoryRead()) { this.inviteQuiz($('#sec-slide .th-fig') || $('#sec-slide'), 'quiz-rules', 'theory', quiet); return true; }
    return false;
  }

  allTheoryRead() {
    return !!this.theorySlides && this.theorySlides.every((x) => this.theoryRead && this.theoryRead[x.t]);
  }

  // Étape terminée (toutes les vignettes, pièces ou démonstrations vues) : message par-dessus l'image,
  // qui propose le quiz de l'étape (le quiz reste aussi accessible dans la section Quiz)
  inviteQuiz(host, act, from, quiet = false) {
    if (!host) return;
    this.closeQuizInvite();
    // la narration de la page en cours se termine d'abord : l'invitation s'affiche quand la voix se tait
    const n = this.narrator;
    if (n && n.enabled) {
      let calm = 0;
      const wait = () => {
        if (!host.isConnected || (host !== document.body && host.offsetParent === null)) { this.qiTimer = null; return; }
        calm = n.speaking ? 0 : calm + 1;
        if (calm >= 2) { this.qiTimer = null; this.showQuizInvite(host, act, from, quiet); return; }
        this.qiTimer = setTimeout(wait, 300);
      };
      this.qiTimer = setTimeout(wait, 600);
      return;
    }
    this.showQuizInvite(host, act, from, quiet);
  }

  showQuizInvite(host, act, from, quiet) {
    const el = document.createElement('div');
    el.className = 'quiz-invite';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Quiz de révision');
    el.innerHTML = `<div class="qi-card"><p class="qi-t">${icon('check')} Vous avez tout consulté.</p><p class="qi-q">${esc(QUIZ_INVITE)}</p>
      <div class="qi-acts"><button class="primary" data-act="${act}" data-from="${from}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`;
    el.addEventListener('click', (e) => { if (e.target.closest('[data-act]') || e.target.closest('.qi-later')) this.closeQuizInvite(); });
    host.appendChild(el);
    if (host === document.body) el.classList.add('qi-fixed');
    // image trop petite (téléphone) : la carte s'affiche au centre de l'écran, entière
    const card = el.querySelector('.qi-card');
    if (card && card.scrollHeight + 24 > el.clientHeight) el.classList.add('qi-fixed');
    if (!quiet) this.speakPage(QUIZ_INVITE);
  }

  // Demande 131 (mode individuel) : à chaque retour dans une section entièrement consultée dont le quiz n'est pas fait,
  // le quiz est proposé de nouveau. « Plus tard » : la personne reste sur la page.
  reInviteQuiz(t) {
    if (!this.settings.student) return;
    const P = this.progress || {};
    if (t === 'theory' && this.allTheoryRead() && !P.theoryQuiz) this.inviteQuiz($('#sec-slide .th-fig') || $('#sec-slide'), 'quiz-rules', 'theory');
    else if (t === 'demo' && DEMOS.every((d) => P.demos && P.demos[d.id]) && !P.demosQuiz) this.inviteQuiz(document.body, 'quiz-demos', 'demo');
    else if (t === 'discover' && !P.partsQuiz && this.explorer && PARTS.every((p) => !p.key || this.explorer.seen.has(p.id))) setTimeout(() => { if (this.mode === 'explore' && !this.explorer.quiz) this.inviteQuiz($('#explore'), 'xq-start', 'discover'); }, 800);
  }

  closeQuizInvite() {
    if (this.qiTimer) { clearTimeout(this.qiTimer); this.qiTimer = null; }
    $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e));
  }

  // Conduite : « Évaluation » (critères connus avant de pratiquer) : fautes graves, puis fautes à points
  buildRulesModal() {
    const all = Object.values(RULES).filter((r) => !/^inspection_/.test(Object.keys(RULES).find((k) => RULES[k] === r)));
    const crit = all.filter((r) => r.critical), pts = all.filter((r) => r.grave).sort((a, b) => b.pts - a.pts);
    const tips = all.filter((r) => !r.critical && !r.grave);
    $('#rules-body').innerHTML = `<h2>Évaluation</h2>
      <p class="lead">Un <b class="bad">écart majeur</b> arrête le défi. Les écarts importants sont notés au bilan, dans « À améliorer ». Les autres règles donnent un conseil.</p>
      <div class="rules-cols">
        <div><h3 class="bad">${icon('x')} Écarts majeurs : fin du défi</h3><ul class="rules-list">${crit.map((r) => `<li><b>${esc(r.label)}</b></li>`).join('')}</ul>
          <h3>Écarts importants : notés au bilan</h3><ul class="rules-list">${pts.map((r) => `<li><span>${esc(r.label)}</span></li>`).join('')}</ul></div>
        <div><h3>${icon('help')} Conseils</h3><ul class="rules-list">${tips.map((r) => `<li><span>${esc(r.label)}</span></li>`).join('')}</ul></div>
      </div>
      <div class="modal-actions"><button class="primary" data-act="close-rules">Compris : je commence</button></div>`;
    // Fin de la liste des défis : dépliant « Comment les défis sont évalués » (une seule fois sur la page ; aucun point : demande 271)
    const w = $('#ex-rules');
    if (w) w.innerHTML = `<p>Un bilan s'affiche à la fin : la liste <b>À améliorer</b>, avec le bon geste pour chaque écart.</p>
      <p class="ex-grave"><b>⚠ Écarts majeurs :</b> ${crit.map((r) => esc(r.label).replace(/^./, (c) => c.toLowerCase())).join(' · ')}. Un écart majeur arrête le défi.</p>
      <details class="fold ex-pts"><summary>Écarts importants : notés au bilan (${pts.length})</summary><ul class="rules-list">${pts.map((r) => `<li><span>${esc(r.label)}</span></li>`).join('')}</ul></details>
      <details class="fold ex-pts"><summary>Conseils (${tips.length})</summary><ul class="rules-list">${tips.map((r) => `<li><span>${esc(r.label)}</span></li>`).join('')}</ul><p class="note">Un conseil s'affiche une seule fois par parcours. Les répétitions sont comptées dans le bilan.</p></details>
`;
  }

  // Calculateur de stabilité (Outils de l'animateur) : mêmes équations que le simulateur
  buildStabilityCalc() {
    const box = this.calcBox = document.createElement('div');
    box.className = 'calc';
    box.innerHTML = `
      <p class="note"><b>Utilité :</b> cet outil facultatif sert aux démonstrations en classe. Il répond à des questions comme « jusqu'à quelle vitesse puis-je prendre ce virage avec la charge à 3 m ? ». Il montre aussi si une charge fait lever l'arrière du chariot au freinage. Seuls les verdicts comptent. Il n'est pas nécessaire de comprendre les calculs.</p>
      <p class="note"><b>Utilisation :</b> changez une seule valeur à la fois, par exemple la hauteur des fourches. Ensuite, regardez les 2 résultats encadrés : la <b>vitesse maximale dans le virage</b> et le <b>basculement vers l'avant</b>. Chaque résultat affiche Stable, Limite ou BASCULEMENT. Les autres champs peuvent garder leur valeur par défaut.</p>
      <div class="calc-in">
        <label>Masse de la charge (kg)<input type="number" id="c-m" value="800" min="0" max="3500" step="50"></label>
        <label>Hauteur des fourches (m)<input type="number" id="c-h" value="0.15" min="0" max="4.5" step="0.05"></label>
        <label>Centre de la charge devant le talon (mm)<input type="number" id="c-lc" value="600" min="300" max="1400" step="50"></label>
        <label>Décalage latéral de la charge (cm, positif vers la gauche)<input type="number" id="c-lx" value="0" min="-50" max="50" step="5"></label>
        <label>Inclinaison du mât (degrés, positif vers l\'arrière)<input type="number" id="c-t" value="0" min="-6" max="10" step="1"></label>
        <label>Contrepoids derrière l'essieu avant (m)<input type="number" id="c-cw" value="1.85" min="1.2" max="2.4" step="0.05"></label>
        <label>Vitesse (km/h)<input type="number" id="c-v" value="8" min="0" max="15" step="0.5"></label>
        <label>Rayon du virage (m)<input type="number" id="c-r" value="3" min="0.5" max="30" step="0.5"></label>
        <label>Freinage (m/s²)<input type="number" id="c-a" value="2" min="0" max="6" step="0.5"></label>
      </div>
      <div id="c-out"></div>`;
    // rangé dans un conteneur caché jusqu'à l'ouverture de sa diapositive (Sécurité)
    $('#calc-slot-tools').appendChild(box);
    const calc = () => {
      const num = (id, d) => { const v = parseFloat($(id).value); return Number.isFinite(v) ? v : d; };
      const m = num('#c-m', 0), h = num('#c-h', 0), lc = num('#c-lc', 600) / 1000, lx = num('#c-lx', 0) / 100;
      const T = num('#c-t', 0) * Math.PI / 180, cw = num('#c-cw', 1.85);
      const kmh = num('#c-v', 0), R = Math.max(0.5, num('#c-r', 3)), a = num('#c-a', 0);
      // centre de gravité de la charge : 0,53 m au-dessus du dessus des fourches, « lc » devant le talon,
      // ramené dans le repère du chariot par l'inclinaison du tablier (même géométrie que le modèle 3D)
      const cpY = 0.22 + (h - 0.22) * Math.cos(T) + 0.14 * Math.sin(T), cpZ = 0.36 - (h - 0.22) * Math.sin(T) + 0.14 * Math.cos(T), Y = 0.53;
      const load = m > 0 ? { m, h: cpY + Y * Math.cos(T) + lc * Math.sin(T), z: cpZ - Y * Math.sin(T) + lc * Math.cos(T), x: lx } : null;
      const mp = massProps(h, load, { tilt: T, cwZ: -cw });
      // deux seuils : une roue avant se soulève (triangle de stabilité), puis renversement (essieu arrière en butée)
      const aTip = PHYS.g * Math.max(0.02, Math.min(mp.qPlus, mp.qMinus) - mp.hc * Math.sin(PHYS.axleStop)) / mp.hc;
      const v = kmh / 3.6, aLat = v * v / R, ratio = aLat / aTip, liftRatio = aLat / mp.aLatLimit;
      const vmax = Math.sqrt(aTip * R) * 3.6, vlift = Math.sqrt(mp.aLatLimit * R) * 3.6;
      const fwd0 = forwardTipRatio(mp, 0), fwd = forwardTipRatio(mp, a);
      const pct = (x) => `${Math.round(x * 100)} %`;
      const verdict = (x) => (x >= 1 ? '<b class="bad">BASCULEMENT</b>' : x > 0.8 ? '<b class="warn">Limite</b>' : '<b class="good">Stable</b>');
      const rows = mp.parts.map((p) => `<tr><td>${p.name}</td><td>${Math.round(p.m)} kg</td><td>${dec(p.h, 2)} m</td><td>${p.z >= 0 ? dec(p.z, 2) + ' m devant' : dec(-p.z, 2) + ' m derrière'}</td><td>${Math.round(p.m * Math.abs(p.z))} kg·m ${p.z > 0 ? '↘ bascule' : '↙ retient'}</td></tr>`).join('');
      $('#c-out').innerHTML = `<div class="calc-key">
        <div><span>Vitesse de renversement dans ce virage</span><b>${dec(vmax, 1)} km/h</b><em>une roue avant se soulève dès ${dec(vlift, 1)} km/h · à ${kmh} km/h : ${liftRatio >= 1 && ratio < 1 ? '<b class="warn">Roue soulevée</b>' : verdict(ratio)}</em></div>
        <div><span>Basculement vers l'avant</span><b>${pct(fwd)}</b><em>freinage de ${a} m/s². À 100 %, l'arrière se soulève : ${verdict(fwd)}</em></div>
      </div>
      <details class="calc-detail"><summary>Détail du calcul (pour le formateur)</summary>
      <table class="rules-table calc-parts">
        <tr><th>Pièce</th><th>Masse</th><th>Hauteur du CdG</th><th>Par rapport à l'essieu avant</th><th>Moment</th></tr>${rows}
        <tr><td><b>Centre de gravité combiné</b></td><td><b>${Math.round(mp.m)} kg</b></td><td><b>${dec(mp.hc, 2)} m</b></td><td><b>${dec(-mp.zc, 2)} m derrière</b>${Math.abs(mp.xc) > 0.005 ? ` · ${Math.abs(mp.xc * 100).toFixed(0)} cm ${mp.xc > 0 ? 'à gauche' : 'à droite'}` : ''}</td><td></td></tr>
      </table>
      <table class="rules-table">
        <tr><td>Distance du centre de gravité aux côtés du triangle de stabilité (gauche · droite)</td><td>${(mp.dPlus * 100).toFixed(0)} cm · ${(mp.dMinus * 100).toFixed(0)} cm</td></tr>
        <tr><td><b>Latéral</b> : une roue avant se soulève et le châssis penche jusqu'à la butée de l'essieu arrière. a = g × d ÷ h</td><td>${dec(mp.aLatLimit, 2)} m/s² (dès ${dec(vlift, 1)} km/h)</td></tr>
        <tr><td>Distance du centre de gravité aux côtés entre roue avant et roue arrière, essieu en butée</td><td>${(mp.qPlus * 100).toFixed(0)} cm · ${(mp.qMinus * 100).toFixed(0)} cm</td></tr>
        <tr><td><b>Renversement</b>, essieu en butée : a = g × d ÷ h</td><td>${dec(aTip, 2)} m/s²</td></tr>
        <tr><td>Accélération centrifuge dans ce virage a = v² ÷ R</td><td>${dec(aLat, 2)} m/s² (${pct(ratio)} du renversement) ${verdict(ratio)}</td></tr>
        <tr><td>Vitesse maximale dans ce virage avant renversement</td><td><b>${dec(vmax, 1)} km/h</b></td></tr>
        <tr><td><b>Vers l'avant</b>, à l'arrêt : moments qui font basculer ÷ moments qui retiennent</td><td>${pct(fwd0)} ${verdict(fwd0)}</td></tr>
        <tr><td>Même rapport pendant un freinage de ${a} m/s²</td><td>${pct(fwd)} ${verdict(fwd)}</td></tr>
      </table></details>
      <p class="note">Essais suggérés :</p><ul class="note"><li>Levez la charge à 3 m : la vitesse maximale en virage diminue.</li><li>Avec la charge haute, inclinez le mât vers l'avant : le centre de gravité avance.</li><li>Avancez la charge sur les fourches, à un centre de charge de 900 mm.</li><li>Décalez la charge sur le côté.</li><li>Rapprochez le contrepoids à 1,5 m.</li><li>Mettez une charge de 2 900 kg.</li></ul><p class="note">Ces valeurs servent à l'apprentissage. La stabilité réelle dépend du modèle de chariot, des pneus et du sol.</p>`;
    };
    box.querySelectorAll('input').forEach((i) => i.addEventListener('input', calc));
    calc();
  }

  // Défis proposés, dans l'ordre de la liste : Débutant (rang basic : Première palette d'abord), Intermédiaire,
  // Avancé (rang rank, sinon l'ordre de EXERCISES). Les défis hidden et les conduites libres ne sont pas proposés
  // (la conduite libre a sa carte « 3 · Pratiquer » ; le Terrain d'essai est retiré de la liste, demande 88).
  defiGroups() {
    const pick = (f) => EXERCISES.map((ex, i) => [ex, i]).filter(([ex]) => !ex.hidden && !ex.free && f(ex));
    return ['Débutant', 'Intermédiaire', 'Avancé'].map((lv, k) => ({
      t: lv, k: k + 1, items: pick((ex) => ex.level === lv).sort((x, y) => (x[0].basic || x[0].rank || 99) - (y[0].basic || y[0].rank || 99)),
    })).filter((g) => g.items.length);
  }

  // Premier défi (Première palette) : index dans EXERCISES
  firstDefi() { const i = EXERCISES.findIndex((e) => e.basic === 1 && !e.hidden); return i >= 0 ? i : this.defiGroups()[0].items[0][1]; }

  // Défi qui suit ex dans la liste (null : dernier défi, ou activité hors liste)
  nextDefi(ex) {
    const all = this.defiGroups().flatMap((g) => g.items.map(([e]) => e));
    const k = all.indexOf(ex);
    return k >= 0 && k < all.length - 1 ? all[k + 1] : null;
  }

  // Cases cochées des défis réussis, mises à jour sans reconstruire la liste
  markDefis() {
    const D = this.progress.defis || {};
    $$('#ex-list .defi-card').forEach((b) => {
      const id = (EXERCISES[+b.dataset.ex] || {}).id, k = defiStars(this.progress, id);
      b.classList.toggle('seen', k > 0 || defiSeen(this.progress, id));
      const st = b.querySelector('.defi-stars'); if (st) { st.innerHTML = starRow(k); st.setAttribute('aria-label', `${k} étoile${k > 1 ? 's' : ''} sur 3`); }
    });
    $$('#ex-list .lvl-group').forEach((g) => {
      const cards = [...g.querySelectorAll('.defi-card')], n = cards.length * 3;
      const w = cards.reduce((t, b) => t + defiStars(this.progress, (EXERCISES[+b.dataset.ex] || {}).id), 0);
      const sp = g.querySelector('.lvl-t span');
      if (sp) sp.textContent = `★ ${w} / ${n}`;
      g.classList.toggle('lvl-full', n > 0 && w === n);
    });
  }

  buildExerciseCards() {
    // Cartes des défis (liste regroupée par niveau)
    // défi réussi : case cochée sur l'image (demande 105), gardée sur ce poste (progress.defis)
    const won = (ex) => defiStars(this.progress, ex.id);
    // mode Classe (demande 276) : seulement la carte cochée ; les étoiles restent au mode Individuel
    const card = (ex, i) => `<button class="card vcard defi-card${won(ex) || defiSeen(this.progress, ex.id) ? ' seen' : ''}" data-ex="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${i}.jpg" alt="" loading="lazy"><span class="seen-mark" aria-label="Défi fait">✓</span><span class="defi-stars" aria-label="${won(ex)} étoile${won(ex) > 1 ? 's' : ''} sur 3">${starRow(won(ex))}</span></span>
      <h3>${esc(ex.title)}</h3>
      <span class="meta"><span class="tag">${esc(ex.duration)}</span>${ex.optional ? '<span class="tag">facultatif</span>' : ''}</span></button>`;
    // Accueil : 3 choix, dans l'ordre : découvrir l'écran, les défis (du plus simple au plus difficile), la conduite libre
    const fi = EXERCISES.findIndex((e) => e.free && !e.open);
    const choice = (attrs, img, kick, title, d, go, cls = '') => `<button class="card vcard choice-card ${cls}" ${attrs}>
        <span class="vcard-pic"><img class="vcard-img" src="${img.includes('.') ? img : `assets/cartes/${img}.jpg`}" alt="" loading="lazy"><span class="seen-mark" aria-label="Visite faite">✓</span></span>
        <span class="free-txt"><span class="free-kick">${kick}</span><h3>${title}</h3>
        <span class="free-d">${d}</span><span class="free-go">${go} ${icon('forward')}</span></span></button>`;
    // « Regarder d'abord » (demande 263, comme le pont et le chargeur) : le pilote automatique fait le premier défi, la voix explique
    const di = EXERCISES.findIndex((e) => e.id === 'base-1' && hasDemo(e));
    const pal = EXERCISES.findIndex((e) => e.id === 'base-3');
    $('#ex-free').innerHTML = `<div class="choice3${di >= 0 ? ' choice4' : ''}">
      ${di >= 0 ? choice('data-act="mission-demo"', 'ex-' + di, 'Regarder d\'abord', 'Démonstration d\'une mission', 'Le pilote automatique conduit. La voix explique chaque geste.', 'Regarder', 'auto-card') : ''}
      ${choice('data-discover', 'assets/cartes/commandes.svg', '1 · Découvrir', 'Découverte du simulateur', "L'écran et les commandes.", 'Faire la visite', `discover-card${store.get('tourSeen', false) ? ' seen' : ''}`)}
      ${choice('data-goto="ex-list"', 'ex-' + (di >= 0 && pal >= 0 ? pal : this.firstDefi()), '2 · Apprendre', 'Défis', 'Du plus simple au plus difficile.', 'Voir les défis')}
      ${fi >= 0 ? choice(`data-ex="${fi}"`, 'ex-' + fi, '3 · Pratiquer', esc(EXERCISES[fi].title), 'Sans consigne. Bilan à la fin.', 'Simulateur') : ''}
    </div>`;
    $('[data-goto="ex-list"]').addEventListener('click', () => {
      // « Défis » mène au premier défi (Première palette) dans la liste
      const f = $('#ex-list [data-ex="' + this.firstDefi() + '"]') || $('#ex-list button');
      (f ? f.closest('.lvl-group') : $('#ex-defis')).scrollIntoView({ behavior: this.settings.reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (f) setTimeout(() => f.focus({ preventScroll: true }), 400);
    });
    // Liste des défis, par niveau (voir defiGroups)
    const group = (cls, t, n, w, html) => `<div class="lvl-group${n && w === n ? ' lvl-full' : ''}"><h4 class="lvl-t ${cls}">${t}${n ? `<span>★ ${w} / ${n}</span>` : ''}</h4><div class="cards">${html}</div></div>`;
    $('#ex-list').innerHTML = this.defiGroups().map((g) => group(`lvl-${g.k}`, g.t, g.k ? g.items.length * 3 : 0, g.items.reduce((t, [ex]) => t + won(ex), 0), g.items.map(([ex, i]) => card(ex, i)).join(''))).join('');
    $$('[data-discover]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startDiscovery(); }));
    this.buildRulesModal();
    $$('[data-ex]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.openExercise(EXERCISES[+b.dataset.ex]); }));
  }
}

// Étoiles des défis (demande 123) : 3 par défi ; ancienne coche (true) = 1 étoile
function starsFor(score) { return score >= 95 ? 3 : score >= 75 ? 2 : 1; }
// Grilles de cartes (demandes 268 et 278) : une rangée jusqu'à 5 cartes ; au-delà, deux rangées égales (6 → 3 + 3, 8 → 4 + 4)
function icCols(n) { return n <= 5 ? n : Math.ceil(n / 2); }
function defiSeen(progress, id) { return !!(progress && progress.defisVus && progress.defisVus[id]); }
function defiStars(progress, id) { const v = progress && progress.defis && progress.defis[id]; return v === true ? 1 : +v || 0; }
function starRow(k) { return [0, 1, 2].map((i) => `<i class="${i < k ? 'on' : 'off'}">★</i>`).join(''); }

window.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    window.app.EXERCISES = EXERCISES;   // tests automatiques
    window.app.DEMOS = DEMOS;
    startTypo(); // typographie française (espaces insécables) sur tout le texte affiché
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer le simulateur. Le simulateur exige WebGL. ' + e.message;
  }
});
