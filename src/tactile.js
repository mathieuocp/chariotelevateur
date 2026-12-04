// Commandes tactiles de conduite (téléphone, tablette). Paquet séparé (app/tactile.js) : il est chargé
// seulement sur un écran tactile, l'ordinateur de la classe ne le télécharge jamais.
//
// Disposition (comme le poste de conduite) :
// - à gauche, le volant : on le tourne du doigt ; relâché, il reste où il est (les roues arrière restent
//   braquées jusqu'à ce que le cariste redresse) ;
// - à droite, les trois leviers hydrauliques (rouge = levée, bleu = inclinaison, vert = positionneur),
//   l'inverseur de marche (AV, N, AR), la pédale de frein et l'accélérateur ;
// - au-dessus, les boutons : ceinture, moteur, frein de stationnement, klaxon, regard arrière, caméra.
// Leviers : tirer vers soi (vers le bas de l'écran) = lever, incliner vers l'arrière, rapprocher les
// fourches ; relâché, le levier revient au neutre. Pédales : plus le doigt appuie bas, plus la pédale est
// enfoncée.

const WHEEL_MAX = 1.5 * Math.PI;   // 270° de chaque côté = braquage complet

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const HTML = `
<div id="tw" class="tw" aria-label="Volant">
  <svg viewBox="-60 -60 120 120" aria-hidden="true"><g id="tw-rot">
    <circle r="54" fill="none" stroke="#2a2e33" stroke-width="11"/>
    <circle r="54" fill="none" stroke="#4a5058" stroke-width="2" stroke-dasharray="3 6"/>
    <path d="M-50 6 L-12 10 L12 10 L50 6 M0 12 L0 50" stroke="#2a2e33" stroke-width="9" fill="none"/>
    <circle r="15" fill="#3a3f45" stroke="#1d2024" stroke-width="2"/>
    <rect x="-3" y="-60" width="6" height="12" fill="#f5b800"/>
    <circle cx="38" cy="-38" r="8" fill="#f5b800" stroke="#1d2024" stroke-width="2"/>
  </g></svg>
  <span class="tw-l">Volant</span>
</div>
<div id="tc" class="tc">
  <div class="tc-btns">
    <button data-tap="belt" class="tb">Ceinture</button>
    <button data-tap="engine" class="tb">Moteur</button>
    <button data-tap="park" class="tb">Frein P</button>
    <button data-hold="horn" class="tb horn">Klaxon</button>
    <button data-hold="look" class="tb">Arrière</button>
    <button data-tap="camera" class="tb">Caméra</button>
  </div>
  <div class="tc-row">
    <div class="tl" data-lever="lift" style="--c:#d0342c"><i></i><b></b><span>Levée</span></div>
    <div class="tl" data-lever="tilt" style="--c:#2f7fd0"><i></i><b></b><span>Incl.</span></div>
    <div class="tl" data-lever="spread" style="--c:#2e9e4f"><i></i><b></b><span>Écart.</span></div>
    <div id="tg" class="tg" role="group" aria-label="Inverseur de marche">
      <button data-g="1">AV</button><button data-g="0" class="on">N</button><button data-g="-1">AR</button>
    </div>
    <div id="tp-brake" class="tp brake" data-pedal="brake"><i></i><span>Frein</span></div>
    <div id="tp-accel" class="tp accel" data-pedal="accel"><i></i><span>Accél.</span></div>
  </div>
</div>`;

function install(app) {
  const input = app.input;
  const root = document.querySelector('#touch');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  root.innerHTML = HTML;
  const T = input.touch = { on: true, steer: 0, accel: 0, brake: 0, dir: 0, lift: 0, tilt: 0, spread: 0, gearName: 'N' };
  let wheelA = 0;   // angle du volant à l'écran (rad), sens horaire positif

  const capture = (el, down, move, up) => {
    let id = null;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); if (id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch { /* */ } down(e); });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
    const end = (e) => { if (e.pointerId !== id) return; id = null; up(e); };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  };

  // ---- volant
  const tw = root.querySelector('#tw'), rot = root.querySelector('#tw-rot');
  const drawWheel = () => { rot.setAttribute('transform', `rotate(${(wheelA * 180 / Math.PI).toFixed(1)})`); };
  let last = 0;
  const ang = (e) => { const r = tw.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); };
  let held = false;
  capture(tw, (e) => { last = ang(e); held = true; tw.classList.add('on'); }, (e) => {
    const a = ang(e);
    let d = a - last;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    last = a;
    wheelA = clamp(wheelA + d, -WHEEL_MAX, WHEEL_MAX);
    T.steer = -wheelA / WHEEL_MAX;            // volant tourné à gauche = braquage à gauche (+)
    drawWheel();
  }, () => { held = false; tw.classList.remove('on'); });
  // volant lâché : retour doux au centre, plus rapide en roulant, en accélérant ou roues très braquées
  let tPrev = 0;
  const settle = (t) => {
    const dt = tPrev ? Math.min(0.1, (t - tPrev) / 1000) : 0;
    tPrev = t;
    const fl = app.fl;
    if (!held && wheelA !== 0 && dt > 0 && fl) {
      wheelA *= Math.exp(-fl.steerReturn(dt) * dt);
      if (Math.abs(wheelA) < 0.01) wheelA = 0;
      T.steer = -wheelA / WHEEL_MAX;
      drawWheel();
    }
    requestAnimationFrame(settle);
  };
  requestAnimationFrame(settle);

  // ---- leviers (retour au neutre)
  root.querySelectorAll('[data-lever]').forEach((el) => {
    const knob = el.querySelector('b'), name = el.dataset.lever;
    let y0 = 0;
    const set = (v) => {
      knob.style.transform = `translateY(${(v * 38).toFixed(1)}px)`;
      const a = Math.abs(v), k = a < 0.12 ? 0 : Math.sign(v) * ((a - 0.12) / 0.88) ** 1.5;
      // tirer vers soi (vers le bas) = lever, incliner vers l'arrière ; positionneur : tirer = rapprocher
      T[name] = name === 'spread' ? -k : k;
    };
    capture(el, (e) => { y0 = e.clientY; el.classList.add('on'); }, (e) => set(clamp((e.clientY - y0) / 40, -1, 1)),
      () => { el.classList.remove('on'); set(0); });
  });

  // ---- inverseur de marche
  const gearBtns = root.querySelectorAll('#tg [data-g]');
  const setGear = (g) => {
    T.dir = g; T.gearName = g > 0 ? 'AV' : g < 0 ? 'AR' : 'N';
    gearBtns.forEach((b) => b.classList.toggle('on', +b.dataset.g === g));
  };
  gearBtns.forEach((b) => b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const g = +b.dataset.g;
    if (g && T.dir && g !== T.dir && Math.abs(app.fl.v) > 0.3) { app.toast('Avant de changer de sens, arrêtez le chariot.', 'info'); return; }
    setGear(g);
  }));

  // ---- pédales : enfoncement selon la hauteur du doigt sur la pédale (haut = 25 %, bas = 100 %)
  root.querySelectorAll('[data-pedal]').forEach((el) => {
    const name = el.dataset.pedal, fill = el.querySelector('i');
    const set = (e) => {
      const r = el.getBoundingClientRect();
      const v = e ? clamp(0.25 + 0.75 * (e.clientY - r.top) / r.height, 0.25, 1) : 0;
      T[name] = v;
      fill.style.height = `${Math.round(v * 100)}%`;
      if (name === 'accel' && v && !T.dir && app.fl.engineOn) {
        const g = root.querySelector('#tg');
        g.classList.remove('hint'); void g.offsetWidth; g.classList.add('hint');
      }
    };
    capture(el, (e) => { el.classList.add('on'); set(e); }, set, () => { el.classList.remove('on'); set(null); });
  });

  // ---- boutons
  root.querySelectorAll('[data-hold]').forEach((el) => {
    const name = el.dataset.hold;
    capture(el, () => { input.hold[name] = true; el.classList.add('pressed'); }, () => {}, () => { input.hold[name] = false; el.classList.remove('pressed'); });
  });
  root.querySelectorAll('[data-tap]').forEach((el) => {
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); input.fire(el.dataset.tap); });
  });

  // état des boutons (ceinture attachée, moteur en marche, frein serré) : vert quand c'est fait
  const btn = (a) => root.querySelector(`[data-tap="${a}"]`);
  T.reset = () => { setGear(0); wheelA = 0; T.steer = 0; drawWheel(); };
  T.refresh = () => {
    const fl = app.fl;
    btn('belt').classList.toggle('ok', !!fl.belt);
    btn('engine').classList.toggle('ok', !!fl.engineOn);
    btn('park').classList.toggle('ok', !!fl.parkBrake);
  };
  setGear(0);
}

window.installTactile = install;
