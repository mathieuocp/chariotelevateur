import { ZONES, DOCK } from './world.js';
import { distPointOBB } from './geom.js';

// Règles de sécurité surveillées et barème de pénalités
export const RULES = {
  no_belt: { label: 'Sans ceinture', pts: 15, once: true,
    why: 'En cas de renversement, la ceinture retient le cariste sous le protège-conducteur, à l\'abri. Bouclez-la avant de démarrer (RSST, art. 256.1).' },
  speed: { label: 'Excès de vitesse (> 8 km/h)', pts: 5, cd: 6,
    why: 'La distance de freinage et le risque de renversement augmentent avec la vitesse. Respectez la limite fixée par l\'établissement.' },
  ped_speed: { label: 'Trop vite près d\'un piéton', pts: 8, cd: 6,
    why: 'Un piéton peut changer de direction à tout moment. À proximité, roulez au pas (environ 4 km/h au plus), gardez vos distances et établissez un contact visuel.' },
  ped_hit: { label: 'Piéton heurté', pts: 100, critical: true,
    why: 'Le mât et la charge créent des angles morts. Ralentissez, klaxonnez et regardez dans le sens du déplacement.' },
  tip: { label: 'Renversement du chariot', pts: 100, critical: true,
    why: 'Un virage trop rapide ou une charge trop haute a fait sortir le centre de gravité du triangle de stabilité. Si le chariot bascule, ne sautez pas : restez attaché, tenez le volant et penchez-vous du côté opposé.' },
  stability: { label: 'Roues soulevées en virage', pts: 8, cd: 6,
    why: 'Un virage trop rapide ou une charge trop haute a rapproché le centre de gravité du bord du triangle de stabilité. Ralentissez avant le virage et gardez la charge basse.' },
  ejected: { label: 'Cariste éjecté', pts: 100, critical: true,
    why: 'Lors d\'un choc ou d\'un renversement, un cariste sans ceinture poursuit sa course et est projeté hors du poste ; il peut alors être écrasé par le chariot ou le protège-conducteur. Bouclez toujours la ceinture avant de démarrer.' },
  forward_tip: { label: 'Basculement avant', pts: 100, critical: true,
    why: 'Une charge trop lourde, trop haute ou freinée trop brusquement a fait basculer le chariot vers l\'avant. Respectez la plaque de capacité, gardez la charge basse et freinez progressivement.' },
  load_fall: { label: 'Chute de la charge', pts: 100, critical: true,
    why: 'Au freinage, l\'inertie de la charge a dépassé le frottement entre la palette et les fourches : la charge a glissé, puis est tombée. Transportez-la basse, mât incliné vers l\'arrière, et freinez progressivement.' },
  collision_rack: { label: 'Choc contre le palettier', pts: 10, cd: 2,
    why: 'Un montant ou une lisse endommagés peuvent entraîner l\'effondrement du palettier. Signalez tout choc, même léger.' },
  collision_struct: { label: 'Choc contre une structure', pts: 10, cd: 2,
    why: 'En virage, l\'arrière du chariot et son contrepoids balaient une large zone. Gardez une distance suffisante avec les structures.' },
  collision_truck: { label: 'Choc contre le camion', pts: 8, cd: 2,
    why: 'Approchez le camion lentement, les fourches à la bonne hauteur.' },
  collision_pallet: { label: 'Choc contre une charge / palette', pts: 5, cd: 2,
    why: 'Alignez le chariot et ajustez la hauteur des fourches avant de les engager dans la palette.' },
  cone: { label: 'Cône renversé', pts: 3,
    why: 'Tenez compte du gabarit du chariot, y compris de la zone balayée par le contrepoids en virage.' },
  forks_high: { label: 'Charge trop haute', pts: 4, cd: 8,
    why: 'Une charge haute élève le centre de gravité. En déplacement, levez-la juste assez pour dégager le sol (environ 10 à 15 cm).' },
  lift_moving: { label: 'Levée ou descente en roulant', pts: 3, cd: 6,
    why: 'Une charge qui monte ou descend pendant le déplacement modifie la stabilité. Immobilisez le chariot avant de la lever ou de l\'abaisser.' },
  tilt: { label: 'Mât non incliné', pts: 2, cd: 12,
    why: 'Un mât incliné vers l\'arrière garde la charge appuyée contre le dosseret. Inclinez-le avant de circuler.' },
  horn: { label: 'Intersection sans klaxonner', pts: 5, cd: 5,
    why: 'Les palettiers masquent les piétons. Klaxonnez avant d\'arriver à une intersection ou de sortir d\'une allée.' },
  intersection_speed: { label: 'Intersection : > 5 km/h', pts: 3, cd: 6,
    why: 'Une intersection est un endroit où un piéton ou un autre chariot peut surgir. Ralentissez en l\'approchant.' },
  walkway: { label: 'Circulation dans l\'allée piétonne', pts: 5, cd: 10,
    why: 'L\'allée piétonne est réservée aux piétons. Traversez-la seulement aux endroits prévus, perpendiculairement et lentement.' },
  load_wobble: { label: 'Charge instable : manœuvre trop brusque', pts: 4, cd: 4,
    why: 'Une charge haute, mal attachée ou non emballée dans une pellicule plastique tolère peu les accélérations. Tournez lentement, accélérez et freinez progressivement, fourches basses et mât incliné vers l\'arrière.' },
  dock_fall: { label: 'Chute du chariot au quai', pts: 100, critical: true,
    why: 'Le chariot est tombé dans l\'espace entre le quai et la remorque, ou du bord du quai. Avant d\'entrer, vérifiez que la remorque est immobilisée (retenue ou cales, voyant vert) et que le niveleur est déployé ; restez à distance du bord d\'un quai sans remorque.' },
  dock_unsecured: { label: 'Remorque non immobilisée', pts: 20, once: true,
    why: 'Une remorque non retenue peut avancer sous l\'effet du freinage du chariot ou partir avec le camion. Engagez la retenue (ou faites caler les roues) et attendez le voyant vert.' },
  trailer_moved: { label: 'Remorque déplacée', pts: 10, cd: 3,
    why: 'Chaque freinage du chariot dans une remorque non retenue la pousse vers l\'avant, et l\'espace entre le quai et la remorque s\'élargit.' },
  trailer_speed: { label: 'Remorque : > 5 km/h', pts: 3, cd: 6,
    why: 'L\'espace est restreint dans une remorque, et le plancher peut être fragile ou mal éclairé. Circulez-y lentement.' },
  slope_load: { label: 'Charge en aval dans la pente', pts: 8, cd: 8,
    why: 'Du côté du bas, la charge peut glisser des fourches. Gardez-la toujours du côté du haut : montez en marche avant, descendez en marche arrière.' },
  slope_empty: { label: 'À vide : fourches vers le haut', pts: 3, cd: 8,
    why: 'Sans charge, gardez les fourches du côté du bas de la pente : montez en marche arrière, descendez en marche avant.' },
  slope_turn: { label: 'Virage dans une pente', pts: 5, cd: 5,
    why: 'Un virage dans une pente peut provoquer un renversement latéral. Montez et descendez en ligne droite.' },
  slope_speed: { label: 'Pente : > 5 km/h', pts: 3, cd: 6,
    why: 'Dans une pente, le chariot prend de la vitesse et freine moins bien. Circulez lentement et gardez le contrôle avec le frein.' },
  overload: { label: 'Levage au-delà de la capacité', pts: 10, cd: 8,
    why: 'La capacité du chariot diminue avec la hauteur de levée. Consultez la plaque de capacité avant de lever.' },
  spread_load: { label: 'Écartement sous charge', pts: 5, cd: 6,
    why: 'Le positionneur de fourches ne sert pas à serrer la charge. Réglez l\'écartement à vide, fourches dégagées, selon les ouvertures de la palette : fourches le plus écartées possible et centrées sous la charge.' },
  bad_engage: { label: 'Palette mal engagée', pts: 5, cd: 6,
    why: 'Des fourches engagées à moitié éloignent le centre de charge. Engagez-les à fond, jusqu\'au dosseret, avant de lever.' },
  inspection_missed: { label: 'Défectuosité manquée', pts: 15,
    why: 'Un chariot défectueux ne doit pas être utilisé. Signalez la défectuosité : le chariot est retiré du service jusqu\'à sa réparation.' },
  inspection_false: { label: 'Fausse défectuosité', pts: 2,
    why: 'Examinez attentivement chaque point avant de le déclarer non conforme.' },
  parking: { label: 'Procédure de stationnement incomplète', pts: 5,
    why: 'Un chariot bien stationné ne gêne personne et ne peut pas bouger. Posez les fourches au sol, inclinez le mât vers l\'avant, serrez le frein de stationnement et arrêtez le moteur.' },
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
        // contact lent : simple avis. Toucher une palette en l'approchant fait partie de la manœuvre
        // (tolérance jusqu'à ≈ 3 km/h) ; un palettier ou une structure, à peine plus qu'un effleurement
        const tol = k === 'pallet' ? 0.85 : 0.3;
        if (d.speed < tol && !d.mast) { this.notify(`Contact : ${d.obs.label} — approchez plus doucement`, 'info'); return; }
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
      case 'tip': this.penalty('tip', `${fl.belt ? 'ceinture attachée' : 'sans ceinture : risque de blessures graves'} — ${d.aLat.toFixed(1)} m/s² pour une limite de ${d.aLim.toFixed(1)} m/s²`); break;
      case 'wheel_lift': this.penalty('stability', 'les roues se sont soulevées'); break;
      case 'forward_tip': this.penalty('forward_tip'); break;
      case 'load_fall': this.penalty('load_fall', `chute depuis ${Math.max(0, d.height).toFixed(2)} m`); break;
      case 'load_slide': this.notify('La charge glisse sur les fourches : freinez plus progressivement.', 'bad'); break;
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
    if (fl.stability > 0.6) this.warn = 'RISQUE DE RENVERSEMENT : ralentissez';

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
