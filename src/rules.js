import { ZONES, DOCK } from './world.js';
import { distPointOBB } from './geom.js';

// Règles de sécurité surveillées et barème de pénalités
export const RULES = {
  no_belt: { label: 'Conduite sans ceinture de sécurité', pts: 15, once: true,
    why: 'RSST art. 256.1 : le dispositif de retenue doit être utilisé. En cas de renversement, la ceinture empêche d\'être écrasé par le protège-conducteur.' },
  speed: { label: 'Excès de vitesse (> 8 km/h)', pts: 5, cd: 6,
    why: 'Respecter la vitesse prescrite par l\'établissement. La distance de freinage et le risque de renversement augmentent avec la vitesse.' },
  ped_speed: { label: 'Vitesse excessive près d\'un piéton', pts: 8, cd: 6,
    why: 'Près des piétons : rouler au pas (≈ 4 km/h max), garder ses distances et établir un contact visuel.' },
  ped_hit: { label: 'Piéton heurté', pts: 100, critical: true,
    why: 'Faute critique. Le mât et la charge créent des angles morts : ralentir, klaxonner, regarder dans le sens du déplacement.' },
  tip: { label: 'Renversement du chariot', pts: 100, critical: true,
    why: 'Faute critique. Virage trop rapide et/ou charge trop haute. Si le chariot bascule : ne pas sauter, rester attaché, tenir le volant, se pencher du côté opposé.' },
  stability: { label: 'Perte de stabilité (roues soulevées / virage trop rapide)', pts: 8, cd: 6,
    why: 'Virage trop rapide ou charge trop haute : le centre de gravité s\'est approché du bord du triangle de stabilité. Ralentir AVANT le virage, garder la charge basse.' },
  ejected: { label: 'Cariste éjecté : ceinture non attachée', pts: 100, critical: true,
    why: 'Faute critique. Lors d\'un choc ou d\'un renversement, un cariste sans ceinture continue sur sa lancée et est projeté hors du poste ; il peut être écrasé par le chariot ou le protège-conducteur. Toujours boucler la ceinture avant de démarrer.' },
  forward_tip: { label: 'Basculement vers l\'avant (roues arrière soulevées)', pts: 100, critical: true,
    why: 'Faute critique. La charge, trop lourde, trop haute ou freinée trop brusquement, a fait basculer le chariot vers l\'avant. Respecter la plaque de capacité, garder la charge basse, freiner progressivement.' },
  load_fall: { label: 'Chute de la charge', pts: 100, critical: true,
    why: 'Faute critique. Au freinage, l\'inertie a dépassé le frottement palette-fourches (≈ 0,3·g) : la charge a glissé puis est tombée. Transporter la charge basse, inclinée vers l\'arrière, et freiner progressivement.' },
  collision_rack: { label: 'Choc contre le palettier', pts: 10, cd: 2,
    why: 'Un montant ou une lisse endommagé peut provoquer l\'effondrement du palettier. Tout choc doit être signalé.' },
  collision_struct: { label: 'Choc contre une structure', pts: 10, cd: 2,
    why: 'Surveiller le balayage arrière (contrepoids) en virage et garder une distance avec les structures.' },
  collision_truck: { label: 'Choc contre le camion', pts: 8, cd: 2,
    why: 'Approcher lentement, fourches à la bonne hauteur.' },
  collision_pallet: { label: 'Choc contre une charge / palette', pts: 5, cd: 2,
    why: 'Aligner le chariot et ajuster la hauteur des fourches AVANT d\'avancer dans la palette.' },
  cone: { label: 'Cône renversé', pts: 3,
    why: 'Évaluer le gabarit du chariot, y compris le balayage du contrepoids.' },
  forks_high: { label: 'Fourches / charge trop hautes en déplacement', pts: 4, cd: 8,
    why: 'En déplacement, la charge doit être juste assez haute pour dégager le sol (≈ 10–15 cm).' },
  lift_moving: { label: 'Levée ou descente en roulant', pts: 3, cd: 6,
    why: 'Immobiliser le chariot avant de lever ou de descendre une charge.' },
  tilt: { label: 'Charge non inclinée vers l\'arrière en déplacement', pts: 2, cd: 12,
    why: 'Incliner le mât vers l\'arrière stabilise la charge contre le dosseret.' },
  horn: { label: 'Intersection sans klaxonner', pts: 5, cd: 5,
    why: 'Klaxonnez en approchant d\'une intersection ou en sortant d\'une allée, avant d\'y arriver : les palettiers cachent les piétons.' },
  intersection_speed: { label: 'Vitesse excessive à une intersection (> 5 km/h)', pts: 3, cd: 6,
    why: 'Ralentir à l\'approche des intersections.' },
  walkway: { label: 'Circulation dans l\'allée piétonne', pts: 5, cd: 10,
    why: 'Les allées piétonnes ne se traversent qu\'aux endroits prévus, perpendiculairement et lentement.' },
  load_wobble: { label: 'Charge instable : manœuvre trop brusque', pts: 4, cd: 4,
    why: 'Une charge haute, pas emballée dans une pellicule plastique ou mal attachée tolère peu d\'accélération. Virer lentement, accélérer et freiner progressivement, fourches basses et mât incliné vers l\'arrière.' },
  dock_fall: { label: 'Chute du chariot au quai', pts: 100, critical: true,
    why: 'Faute critique. Le chariot est tombé dans l\'espace entre le quai et la remorque, ou du bord du quai. Avant d\'entrer : remorque immobilisée (retenue ou cales, voyant vert) et niveleur déployé ; ne jamais circuler près du bord sans remorque.' },
  dock_unsecured: { label: 'Entrée dans une remorque non immobilisée', pts: 20, once: true,
    why: 'Une remorque non retenue peut avancer sous l\'effet du freinage du chariot ou partir avec le camion. Engager la retenue (ou faire caler les roues) et attendre le voyant vert.' },
  trailer_moved: { label: 'La remorque a bougé sous l\'effet du chariot', pts: 10, cd: 3,
    why: 'Chaque freinage du chariot dans une remorque non retenue la fait avancer : l\'espace entre le quai et la remorque s\'ouvre.' },
  trailer_speed: { label: 'Vitesse excessive dans la remorque (> 5 km/h)', pts: 3, cd: 6,
    why: 'Circuler lentement dans une remorque : espace restreint, plancher et éclairage à vérifier.' },
  slope_load: { label: 'Charge en aval dans la pente', pts: 8, cd: 8,
    why: 'Avec une charge, la charge doit toujours être EN AMONT : monter en marche avant, descendre en marche arrière.' },
  slope_empty: { label: 'À vide, fourches vers le haut de la pente', pts: 3, cd: 8,
    why: 'Sans charge, les fourches sont dirigées vers le bas de la pente : monter en marche arrière, descendre en marche avant.' },
  slope_turn: { label: 'Virage dans une pente', pts: 5, cd: 5,
    why: 'Ne jamais tourner dans une pente : risque de renversement latéral. Monter et descendre en ligne droite.' },
  slope_speed: { label: 'Vitesse excessive dans la pente (> 5 km/h)', pts: 3, cd: 6,
    why: 'Circuler lentement dans une pente et garder le contrôle avec le frein.' },
  overload: { label: 'Levage au-delà de la capacité', pts: 10, cd: 8,
    why: 'Consulter la plaque de capacité : la capacité diminue avec la hauteur de levée.' },
  spread_load: { label: 'Écartement des fourches réglé sous charge', pts: 5, cd: 6,
    why: 'Le positionneur de fourches ne sert pas à serrer la charge. Réglez l\'écartement à vide, fourches dégagées, en fonction des ouvertures de la palette (fourches le plus écartées possible, centrées sous la charge).' },
  bad_engage: { label: 'Palette mal engagée', pts: 5, cd: 6,
    why: 'Engager les fourches à fond (jusqu\'au dosseret) avant de lever, pour garder le centre de charge prévu.' },
  inspection_missed: { label: 'Défectuosité non détectée à l\'inspection', pts: 15,
    why: 'Un chariot défectueux ne doit pas être utilisé : on le signale et on le retire du service.' },
  inspection_false: { label: 'Inspection : élément conforme signalé à tort', pts: 2,
    why: 'Vérifier attentivement chaque point.' },
  parking: { label: 'Procédure de stationnement incomplète', pts: 5,
    why: 'Fourches au sol, mât incliné vers l\'avant, frein de stationnement, moteur arrêté.' },
};

export class Safety {
  constructor(world, forklift, notify) {
    this.world = world;
    this.fl = forklift;
    this.notify = notify;
    this.reset();
    forklift.on((t, d) => this.onEvent(t, d));
  }

  reset() {
    this.items = [];
    this.lastT = {};
    this.time = 0;
    this.failed = null;
    this.speedT = 0;
    this.walkT = 0;
    this.inHorn = [false, false];
    this.active = false;
    this.warn = null;
  }

  get score() {
    return Math.max(0, 100 - this.items.reduce((s, i) => s + i.pts, 0));
  }

  penalty(code, detail = '') {
    const r = RULES[code];
    if (!r || !this.active) return;
    // faute grave : notée une seule fois par parcours (un même événement ne remplit pas le bilan) ;
    // sauf « piéton heurté », compté une fois par piéton (voir onEvent)
    if ((r.once || (r.critical && code !== 'ped_hit')) && this.items.some(i => i.code === code)) return;
    if (r.cd && this.time - (this.lastT[code] ?? -999) < r.cd) return;
    this.lastT[code] = this.time;
    const item = { code, label: r.label, pts: r.pts, t: this.time, detail, why: r.why, critical: !!r.critical };
    this.items.push(item);
    this.notify(`${r.label}${detail ? ' — ' + detail : ''}  (−${r.pts})`, r.critical ? 'critical' : 'bad', r.why);
    if (r.critical && !this.failed) this.failed = item;
  }

  onEvent(type, d) {
    const fl = this.fl;
    switch (type) {
      case 'collision': {
        const k = d.obs.kind;
        if (d.speed < 0.25 && !d.mast) { this.notify(`Contact : ${d.obs.label}`, 'info'); return; }
        const code = k === 'rack' ? 'collision_rack' : k === 'pallet' ? 'collision_pallet' : k === 'truck' ? 'collision_truck' : 'collision_struct';
        this.penalty(code, `${d.obs.label} (${(d.speed * 3.6).toFixed(1)} km/h)`);
        break;
      }
      case 'cone': this.penalty('cone'); break;
      case 'pedestrian_hit':
        // le contact dure plusieurs images : une seule faute par piéton heurté
        if (d.ped.ko) break;
        this.world.knockPedestrian(d.ped, { x: this.fl.x, z: this.fl.z, speed: d.speed });
        this.penalty('ped_hit');
        break;
      case 'ejected': this.penalty('ejected', d.kind === 'side' ? 'projeté lors du renversement' : 'projeté par le choc'); break;
      case 'tip': this.penalty('tip', `${fl.belt ? 'ceinture attachée' : 'SANS ceinture : blessures graves probables'} — ${d.aLat.toFixed(1)} m/s² pour une limite de ${d.aLim.toFixed(1)} m/s²`); break;
      case 'wheel_lift': this.penalty('stability', 'les roues se sont soulevées'); break;
      case 'forward_tip': this.penalty('forward_tip'); break;
      case 'load_fall': this.penalty('load_fall', `chute depuis ${Math.max(0, d.height).toFixed(2)} m`); break;
      case 'load_slide': this.notify('La charge glisse sur les fourches !', 'bad'); break;
      case 'load_wobble': this.penalty('load_wobble', 'la charge oscille'); break;
      case 'dock_fall': this.penalty('dock_fall', d.dir > 0 ? 'les roues avant ont perdu appui' : 'les roues arrière ont perdu appui'); break;
      case 'overload': this.penalty('overload'); this.notify(d.text, 'info'); break;
      case 'bad_engage': this.penalty('bad_engage'); this.notify(d.text, 'info'); break;
      case 'spread_load': this.penalty('spread_load'); this.notify(d.text, 'info'); break;
      case 'mast_blocked':
      case 'hint': this.notify(d.text, 'info'); break;
      case 'picked': this.notify(`Palette ${d.pallet.id} soulevée (${d.pallet.mass} kg)`, 'good'); break;
      case 'placed': this.notify(`Palette ${d.pallet.id} déposée`, 'good'); break;
    }
  }

  update(dt) {
    if (!this.active || this.fl.fall) return;
    this.time += dt;
    const fl = this.fl, w = this.world;
    const av = Math.abs(fl.v), kmh = av * 3.6;
    const moving = av > 0.3;
    this.warn = null;

    if (moving && !fl.belt) this.penalty('no_belt');

    if (kmh > 8.5) { this.speedT += dt; if (this.speedT > 1) this.penalty('speed', `${kmh.toFixed(1)} km/h`); }
    else this.speedT = 0;

    const body = fl.chassisOBB();
    for (const p of w.pedestrians) {
      const d = distPointOBB(body, p.x, p.z);
      if (d < 3 && kmh > 4.2) this.penalty('ped_speed', `${d.toFixed(1)} m`);
      if (d < 4) this.warn = this.warn || 'Piéton à proximité';
    }

    if (fl.stability > 0.92) this.penalty('stability');
    if (fl.stability > 0.6) this.warn = 'RISQUE DE RENVERSEMENT : ralentissez !';

    const h = fl.carried ? fl.carried.baseY : fl.forkY;
    if (av > 0.8 && h > 0.35) this.penalty('forks_high', `${h.toFixed(2)} m`);
    if (fl.lifting !== 0 && av > 0.6) this.penalty('lift_moving');
    if (fl.carried && av > 0.8 && fl.tilt < 1.5 * Math.PI / 180) this.penalty('tilt');

    const ref = fl.refPoint;
    ZONES.horn.forEach((z, i) => {
      const inside = w.inRect(z, ref.x, ref.z);
      if (inside && !this.inHorn[i] && av > 0.2) {
        if (fl.time - fl.lastHorn > 5) this.penalty('horn');
      }
      if (inside && kmh > 5.5) this.penalty('intersection_speed', `${kmh.toFixed(1)} km/h`);
      this.inHorn[i] = inside;
    });

    // quai et remorque
    if (fl.z < DOCK.wallZ && w.inTrailer(fl.x, fl.z) && moving) {
      if (!w.dock.locked) this.penalty('dock_unsecured');
      if (kmh > 5.5) this.penalty('trailer_speed', `${kmh.toFixed(1)} km/h`);
    }
    // pente : charge en amont, pas de virage, vitesse réduite
    if (Math.abs(fl.slope || 0) > 0.03 && moving) {
      if (fl.carried && fl.slope < -0.03) this.penalty('slope_load');
      if (!fl.carried && fl.slope > 0.03) this.penalty('slope_empty');
      if (Math.abs(fl.steer) > 0.35) this.penalty('slope_turn');
      if (kmh > 5) this.penalty('slope_speed', `${kmh.toFixed(1)} km/h`);
    }
    const inWalk = w.inRect(ZONES.walkway, ref.x, ref.z);
    if (inWalk && Math.abs(Math.sin(fl.h)) > 0.8 && moving) {
      this.walkT += dt;
      if (this.walkT > 1.5) this.penalty('walkway');
    } else this.walkT = 0;
  }
}
