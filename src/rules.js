import { ZONES, DOCK } from './world.js';
import { distPointOBB } from './geom.js';

// Règles de sécurité surveillées et barème de pénalités
export const RULES = {
  no_belt: { label: 'Ceinture non attachée', pts: 15, once: true, grave: true,
    why: 'Si le chariot se renverse, la ceinture retient le cariste sous le protège-conducteur. Bouclez la ceinture avant de démarrer (RSST, art. 256.1).' },
  speed: { label: 'Vitesse au-dessus de 8 km/h', pts: 5, cd: 6, grave: true,
    why: 'À haute vitesse, le chariot s\'arrête plus loin et se renverse plus facilement. Respectez la limite de vitesse de l\'établissement.' },
  ped_speed: { label: 'Vitesse élevée près d\'un piéton', pts: 10, cd: 6, grave: true,
    why: 'Un piéton peut changer de direction à tout moment. Près d\'un piéton, roulez au pas, à 4 km/h au plus. Gardez une distance sûre et établissez un contact visuel.' },
  ped_hit: { label: 'Piéton heurté', pts: 100, critical: true,
    why: 'Le mât et la charge créent des angles morts. Ralentissez, klaxonnez et regardez dans le sens du déplacement.' },
  tip: { label: 'Renversement du chariot', pts: 100, critical: true,
    why: 'Un virage trop rapide ou une charge trop haute a fait sortir le centre de gravité du triangle de stabilité. Si le chariot bascule, restez assis et attaché, sans sauter. Tenez fermement le volant et penchez-vous du côté opposé à la chute.' },
  stability: { label: 'Roues soulevées en virage', pts: 8, cd: 6, grave: true,
    why: 'Un virage trop rapide ou une charge trop haute a poussé le centre de gravité près du bord du triangle. Ralentissez avant le virage et gardez la charge basse.' },
  ejected: { label: 'Cariste hors du poste de conduite', pts: 100, critical: true,
    why: 'Si la ceinture n\'est pas attachée, le cariste sort du poste de conduite pendant un choc ou un renversement. Il se retrouve alors hors de la zone protégée par le toit. Bouclez toujours la ceinture avant de démarrer.' },
  forward_tip: { label: 'Basculement avant', pts: 100, critical: true,
    why: 'Une charge trop lourde ou trop haute, ou un freinage trop brusque, a fait basculer le chariot vers l\'avant. Respectez la plaque de capacité, gardez la charge basse et freinez progressivement.' },
  load_fall: { label: 'Chute de la charge', pts: 100, critical: true,
    why: 'Au freinage, la charge a continué vers l\'avant : elle a glissé sur les fourches, puis elle est tombée. Transportez une charge basse, avec le mât incliné vers l\'arrière, et freinez progressivement.' },
  collision_rack: { label: 'Choc contre le palettier', pts: 10, cd: 2, grave: true,
    why: 'Après un choc, un montant ou une lisse peut s\'affaiblir, et le palettier peut s\'effondrer. Signalez chaque choc, même léger.' },
  collision_struct: { label: 'Choc contre une structure', pts: 10, cd: 2, grave: true,
    why: 'Un choc peut endommager un mur, une colonne ou une porte, et secouer fortement le cariste. En virage, l\'arrière du chariot et le contrepoids se déportent vers l\'extérieur. Gardez une distance suffisante avec les structures.' },
  collision_truck: { label: 'Choc contre le camion', pts: 8, cd: 2, grave: true,
    why: 'Un choc peut déplacer le camion ou faire tomber une charge du plateau. Approchez-vous lentement du camion, les fourches un peu au-dessus du plateau.' },
  contact: { label: 'Contact léger', pts: 0, cd: 3,
    why: 'Un contact, même léger, peut endommager un palettier, une structure ou la charge. Arrêtez-vous avant l\'obstacle, puis approchez lentement en regardant les fourches.' },
  brake_high: { label: 'Freinage brusque avec charge haute', pts: 0, cd: 6,
    why: 'Au freinage, une charge haute fait basculer le chariot vers l\'avant. Gardez la charge basse pendant le déplacement et freinez progressivement.' },
  cone: { label: 'Cône renversé', pts: 3,
    why: 'En virage, le contrepoids se déporte vers l\'extérieur et peut accrocher un obstacle. Tenez compte de la largeur du chariot et de ce déport.' },
  forks_high: { label: 'Charge trop haute', pts: 4, cd: 8,
    why: 'Une charge haute élève le centre de gravité. Pendant un déplacement, levez la charge juste assez pour dégager le sol, environ 10 à 15 cm.' },
  lift_moving: { label: 'Levée ou descente en roulant', pts: 3, cd: 6,
    why: 'Quand la charge monte ou descend pendant le déplacement, le centre de gravité se déplace. Immobilisez le chariot avant de lever ou d\'abaisser la charge.' },
  tilt: { label: 'Mât non incliné vers l\'arrière', pts: 2, cd: 12,
    why: 'Un mât incliné vers l\'arrière garde la charge appuyée contre le dosseret. Inclinez le mât vers l\'arrière avant de circuler.' },
  horn: { label: 'Intersection sans coup de klaxon', pts: 5, cd: 5,
    why: 'Les palettiers cachent les piétons. Klaxonnez avant une intersection et avant la sortie d\'une allée.' },
  intersection_speed: { label: 'Intersection : vitesse au-dessus de 5 km/h', pts: 3, cd: 6,
    why: 'À une intersection, un piéton ou un autre chariot peut arriver soudainement. Ralentissez avant l\'intersection.' },
  walkway: { label: 'Circulation dans l\'allée piétonne', pts: 5, cd: 10,
    why: 'L\'allée piétonne est réservée aux piétons. Traversez-la seulement aux endroits prévus, à angle droit et lentement.' },
  load_wobble: { label: 'Charge instable : manœuvre brusque', pts: 4, cd: 4,
    why: 'Une charge haute, mal attachée ou sans pellicule étirable supporte mal les accélérations. Gardez les fourches basses et le mât incliné vers l\'arrière. Tournez lentement, et accélérez et freinez en douceur.' },
  dock_fall: { label: 'Chute du chariot au quai', pts: 100, critical: true,
    why: 'Le chariot est tombé entre le quai et la remorque, ou du bord du quai. Avant d\'entrer, vérifiez que la retenue de remorque est engagée ou que les roues sont calées. Attendez aussi le voyant vert et le niveleur de quai déployé. Si le quai est vide, restez loin du bord.' },
  dock_unsecured: { label: 'Remorque non immobilisée', pts: 20, once: true, grave: true,
    why: 'Une remorque non retenue peut avancer à chaque freinage du chariot ou partir avec le camion. Engagez la retenue de remorque ou faites caler les roues, puis attendez le voyant vert.' },
  trailer_moved: { label: 'Remorque déplacée', pts: 10, cd: 3,
    why: 'Dans une remorque non retenue, chaque freinage du chariot pousse la remorque vers l\'avant. L\'espace entre le quai et la remorque augmente. Engagez la retenue de remorque avant d\'entrer, et freinez en douceur dans la remorque.' },
  trailer_speed: { label: 'Remorque : vitesse au-dessus de 5 km/h', pts: 3, cd: 6,
    why: 'Une remorque est un espace étroit. Le plancher peut être fragile, et l\'intérieur mal éclairé. Dans la remorque, circulez lentement.' },
  slope_load: { label: 'Charge du côté du bas', pts: 8, cd: 8,
    why: 'Du côté du bas, la charge peut glisser des fourches. Gardez toujours la charge du côté du haut : montez en marche avant et descendez en marche arrière.' },
  slope_empty: { label: 'À vide : contrepoids du côté du bas', pts: 3, cd: 8,
    why: 'Sans charge, le contrepoids est la partie la plus lourde du chariot. Gardez-le du côté du haut de la pente : montez en marche arrière et descendez en marche avant.' },
  slope_turn: { label: 'Virage dans une pente', pts: 5, cd: 5,
    why: 'Dans une pente, un virage peut renverser le chariot sur le côté. Montez et descendez en ligne droite.' },
  slope_speed: { label: 'Pente : vitesse au-dessus de 5 km/h', pts: 3, cd: 6,
    why: 'Dans une pente, le chariot prend de la vitesse et freine moins bien. Circulez lentement. Utilisez le frein pour garder le contrôle.' },
  overload: { label: 'Levage au-delà de la capacité', pts: 10, cd: 8, grave: true,
    why: 'La capacité du chariot diminue avec la hauteur de levée. Consultez la plaque de capacité avant de lever.' },
  spread_load: { label: 'Écartement sous charge', pts: 5, cd: 6,
    why: 'Le positionneur sert seulement à régler l\'écartement des fourches. Réglez l\'écartement à vide, avec les fourches dégagées. Placez les fourches selon les ouvertures de la palette : le plus écartées possible et centrées sous la charge.' },
  bad_engage: { label: 'Fourches engagées à moitié', pts: 5, cd: 6,
    why: 'Des fourches engagées à moitié éloignent le centre de charge. Avant de lever, engagez les fourches à fond, jusqu\'au dosseret.' },
  inspection_missed: { label: 'Défectuosité non signalée', pts: 15,
    why: 'Un chariot défectueux reste hors service jusqu\'à sa réparation. Signalez la défectuosité et utilisez un autre chariot.' },
  inspection_false: { label: 'Point conforme déclaré défectueux', pts: 2,
    why: 'Un point déclaré défectueux à tort retire un chariot du service sans raison. Examinez bien chaque point avant de le déclarer non conforme.' },
  parking: { label: 'Stationnement incomplet', pts: 5,
    why: 'Un chariot bien stationné ne gêne personne et reste immobile. Posez les fourches au sol, à plat ou légèrement inclinées vers l\'avant. Serrez le frein de stationnement, arrêtez le moteur et retirez la clé. Gardez les sorties, les extincteurs et les panneaux électriques dégagés.' },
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
    this.adviceT = -99; this.adviceSeen = new Map(); this.hitObs = new Map();
  }

  get score() {
    return Math.max(0, 100 - this.items.reduce((s, i) => s + i.pts, 0));
  }

  penalty(code, detail = '') {
    const r = RULES[code];
    if (!r || !this.active) return;
    // Seules les fautes graves (grave) et éliminatoires (critical) retirent des points. Les autres règles
    // donnent un conseil (gardé dans le bilan, sans points). Terrain d'essai : les fautes graves aussi.
    const advice = !r.critical && (!r.grave || this.noScore);
    // faute grave : notée une seule fois par parcours (un même événement ne remplit pas le bilan) ;
    // sauf « piéton heurté », compté une fois par piéton (voir onEvent)
    if ((r.once || (r.critical && code !== 'ped_hit')) && this.items.some(i => i.code === code)) return;
    // conseil déjà donné dans ce parcours : compté en silence (pas de nouveau message)
    if (advice) {
      const seen = this.items.find(i => i.code === code) || (this.noScore && this.lastT[code] != null);
      if (seen) {
        if (r.cd && this.time - (this.lastT[code] ?? -999) < r.cd) return;
        this.lastT[code] = this.time;
        if (seen.code) seen.n = (seen.n || 1) + 1;
        return;
      }
    }
    if (r.cd && this.time - (this.lastT[code] ?? -999) < r.cd) return;
    this.lastT[code] = this.time;
    // plafond : une même faute grave retire des points au plus 2 fois par parcours ; ensuite, elle est comptée (×n)
    if (!advice && !r.critical) {
      const same = this.items.filter((i) => i.code === code);
      if (same.length >= 2) { same[same.length - 1].n = (same[same.length - 1].n || 1) + 1; return; }
    }
    const item = { code, label: r.label, pts: advice ? 0 : r.pts, t: this.time, detail, why: r.why, critical: !!r.critical, advice };
    // terrain d'essai : les conseils s'affichent sans être gardés dans le bilan
    if (!(advice && this.noScore)) this.items.push(item);
    this.notify(`${r.label}${detail ? ', ' + detail : ''}${advice ? '' : `  (−${r.pts})`}`, r.critical ? 'critical' : 'warn', r.why);
    if (r.critical && !this.failed) this.failed = item;
  }

  onEvent(type, d) {
    const fl = this.fl;
    switch (type) {
      case 'collision': {
        const k = d.obs.kind;
        // contact lent : simple avis. Toucher une palette en l'approchant fait partie de la manœuvre
        // (tolérance jusqu'à ≈ 3 km/h) ; un palettier ou une structure, à peine plus qu'un effleurement
        // Palette : aucun point retiré (ni règle ni norme ne le prévoit) ; un seul conseil, sans répétition
        if (k === 'pallet') { if (d.advice) this.advise(d.advice); return; }
        // contact lent (< 2 km/h ; 3 km/h au niveau Initiation) ou fourches qui touchent une lisse pendant
        // la levée : conseil, affiché une seule fois par parcours
        if (d.mast || d.speed < (this.easy ? 1.1 : 0.83)) {
          this.penalty('contact', `${d.obs.label}${d.mast ? ', pendant la levée' : ''}`);
          return;
        }
        // une seule faute par obstacle tant que le chariot ne s'en est pas éloigné d'environ 1 m
        const key = `${d.obs.label}|${d.obs.obb.cx.toFixed(1)}|${d.obs.obb.cz.toFixed(1)}`;
        const last = this.hitObs.get(key);
        this.hitObs.set(key, { x: fl.x, z: fl.z });
        if (last && Math.hypot(fl.x - last.x, fl.z - last.z) < 1.0) return;
        const code = k === 'rack' ? 'collision_rack' : k === 'truck' ? 'collision_truck' : 'collision_struct';
        this.penalty(code, `${d.obs.label} à ${(d.speed * 3.6).toFixed(1).replace('.', ',')} km/h`);
        break;
      }
      case 'pallet_push': {
        // palette touchée ou poussée : conseil seulement
        if (d.start) { if (d.advice) this.advise(d.advice); }
        else this.advise(`Vous poussez la palette ${d.pallet.id} sur le sol. Arrêtez-vous, reculez et alignez le chariot. Engagez ensuite les fourches dans les ouvertures.`);
        break;
      }
      case 'cone': this.penalty('cone'); break;
      case 'pedestrian_hit':
        // le contact dure plusieurs images : une seule faute par piéton heurté
        if (d.ped.ko) break;
        this.world.knockPedestrian(d.ped, { x: this.fl.x, z: this.fl.z, speed: d.speed });
        this.penalty('ped_hit');
        break;
      case 'ejected': this.penalty('ejected', d.kind === 'side' ? 'projeté pendant le renversement' : 'projeté par le choc'); break;
      case 'tip': this.penalty('tip', `${fl.belt ? 'ceinture attachée' : 'ceinture non attachée'}, ${d.aLat.toFixed(1).replace('.', ',')} m/s² pour une limite de ${d.aLim.toFixed(1).replace('.', ',')} m/s²`); break;
      case 'wheel_lift': this.penalty('stability', 'les roues se sont soulevées'); break;
      case 'forward_tip': this.penalty('forward_tip'); break;
      case 'load_fall': this.penalty('load_fall', `chute de ${Math.max(0, d.height).toFixed(2).replace('.', ',')} m`); break;
      case 'load_slide': this.notify('La charge glisse sur les fourches. Freinez plus progressivement.', 'bad'); break;
      case 'load_wobble': this.penalty('load_wobble', 'la charge oscille'); break;
      case 'dock_fall': this.penalty('dock_fall', d.dir > 0 ? 'les roues avant ont perdu appui' : 'les roues arrière ont perdu appui'); break;
      case 'overload': this.penalty('overload'); this.notify(d.text, 'info'); break;
      case 'bad_engage': this.penalty('bad_engage'); this.notify(d.text, 'info'); break;
      case 'spread_load': this.penalty('spread_load'); this.notify(d.text, 'info'); break;
      case 'mast_blocked':
      case 'hint': if (this.active && !d.force) this.advise(d.text); else this.notify(d.text, 'info'); break;
      case 'picked': this.notify(`Palette ${d.pallet.id} soulevée (${d.pallet.mass} kg)`, 'good'); break;
      case 'placed': this.notify(`Palette ${d.pallet.id} déposée`, 'good'); break;
    }
  }

  // Conseil de manœuvre : un seul à la fois (6 s d'intervalle), et le même texte au plus une fois par 20 s
  advise(text) {
    if (!text || !this.active) return;
    const t = this.time;
    if (t - (this.adviceT ?? -99) < 6) return;
    this.adviceSeen = this.adviceSeen || new Map();
    if (t - (this.adviceSeen.get(text) ?? -99) < 20) return;
    this.adviceT = t; this.adviceSeen.set(text, t);
    this.notify(text, 'info');
  }

  update(dt) {
    if (!this.active || this.fl.fall) return;
    this.time += dt;
    const fl = this.fl, w = this.world;
    const av = Math.abs(fl.v), kmh = av * 3.6;
    const moving = av > 0.3;
    this.warn = null;

    if (moving && !fl.belt) this.penalty('no_belt');

    if (kmh > 8.5) { this.speedT += dt; if (this.speedT > 1) this.penalty('speed', `${kmh.toFixed(1).replace('.', ',')} km/h`); }
    else this.speedT = 0;

    const body = fl.chassisOBB();
    for (const p of w.pedestrians) {
      const d = distPointOBB(body, p.x, p.z);
      if (d < 3 && kmh > 4.2) this.penalty('ped_speed', `${d.toFixed(1).replace('.', ',')} m`);
      if (d < 4) this.warn = this.warn || 'Piéton à proximité';
    }

    // stabilité : virage (latéral) et freinage (avant) séparés ; au pas (< 2 km/h), pas d'alerte de virage ;
    // l'impulsion d'un choc n'est pas un freinage (voir forklift.updateStability)
    const lat = kmh > 2 ? (fl.latRatio ?? 0) : 0, fwd = fl.fwdRatioRule ?? 0;
    const lim = this.easy ? 0.95 : 0.92;
    if (lat > lim) this.penalty('stability');
    if (fwd > lim && fl.carried) this.penalty('brake_high');
    if (Math.max(lat, fwd) > 0.6 || fl.roll > 0.01) this.warn = 'RISQUE DE RENVERSEMENT : ralentissez';

    // charge haute en roulant : seulement avec une charge sur les fourches
    const h = fl.carried ? fl.carried.baseY : 0;
    if (fl.carried && av > 0.8 && h > 0.35) this.penalty('forks_high', `${h.toFixed(2).replace('.', ',')} m`);
    if (fl.lifting !== 0 && av > 0.6) this.penalty('lift_moving');
    if (fl.carried && av > 0.8 && fl.tilt < 1.5 * Math.PI / 180) this.penalty('tilt');

    const ref = fl.refPoint;
    if (w.open) return;   // terrain d'essai : ni intersection, ni quai, ni pente, ni allée piétonne
    ZONES.horn.forEach((z, i) => {
      const inside = w.inRect(z, ref.x, ref.z);
      if (inside && !this.inHorn[i] && av > 0.2) {
        if (fl.time - fl.lastHorn > 5) this.penalty('horn');
      }
      if (inside && kmh > 5.5) this.penalty('intersection_speed', `${kmh.toFixed(1).replace('.', ',')} km/h`);
      this.inHorn[i] = inside;
    });

    // quai et remorque
    if (fl.z < DOCK.wallZ && w.inTrailer(fl.x, fl.z) && moving) {
      if (!w.dock.locked) this.penalty('dock_unsecured');
      if (kmh > 5.5) this.penalty('trailer_speed', `${kmh.toFixed(1).replace('.', ',')} km/h`);
    }
    // pente : charge en amont, pas de virage, vitesse réduite
    if (Math.abs(fl.slope || 0) > 0.03 && moving) {
      if (fl.carried && fl.slope < -0.03) this.penalty('slope_load');
      if (!fl.carried && fl.slope > 0.03) this.penalty('slope_empty');
      if (Math.abs(fl.steer) > 0.35) this.penalty('slope_turn');
      if (kmh > 5) this.penalty('slope_speed', `${kmh.toFixed(1).replace('.', ',')} km/h`);
    }
    const inWalk = w.inRect(ZONES.walkway, ref.x, ref.z);
    if (inWalk && Math.abs(Math.sin(fl.h)) > 0.8 && moving) {
      this.walkT += dt;
      if (this.walkT > 1.5) this.penalty('walkway');
    } else this.walkT = 0;
  }
}
