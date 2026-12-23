// Les cinq gabarits du pilote. Un gabarit reçoit l'écran (contenu) et l'application (ctx) ; il rend une fonction de sortie.
import { ICONES, VOLANT, TOURNER_APPAREIL, calque } from './dessins.js';

const ech = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// typographie québécoise : espace insécable avant « : », « ? » et « ! »
const txt = (t) => ech(t).replace(/ ([:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

const image = (e, ctx) => `<div class="image"><img src="${ctx.image(e.image)}" alt="${ech(e.description)}" width="1200" height="900" decoding="async">${calque(e, ctx.points)}</div>`;
const source = (e, ctx) => (e.source ? `<button class="lien" data-source="${e.source}">${ctx.ui.source}</button>` : '');

function fiche(e, ctx) {
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <ol class="reperes">${e.reperes.map((r, i) => `<li><span class="rond" aria-hidden="true">${i + 1}</span>${txt(r.texte)}</li>`).join('')}</ol>
    <p>${txt(e.raison)}</p><div class="pied">${source(e, ctx)}<button class="principal" data-suite>${txt(e.bouton)}</button></div></div>`;
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  ctx.dire(e.narration);
}

function demonstration(e, ctx) {
  const ui = ctx.ui;
  ctx.zone.innerHTML = `<div class="image film"><video playsinline muted preload="auto" poster="${ctx.image(e.affiche)}" aria-label="${ech(e.description)}"></video>
    <button class="rondbouton" data-pause aria-label="${ui.pause}">${ICONES.pause}</button></div>
    <div class="texte"><h1 tabindex="-1" class="cache">${txt(e.titre)}</h1><p class="legende" aria-live="polite"></p>
    <div class="pied"><button class="second" data-revoir hidden>${ui.revoir}</button><button class="principal" data-suite>${txt(e.bouton)}</button></div></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const video = $('video'), legende = $('.legende'), bPause = $('[data-pause]'), revoir = $('[data-revoir]');
  let fini = false, enPause = false, boucle = 0, i = -1, phrase = null, ouvert = true;
  video.src = ctx.film(e.film);
  // certains hébergements ne servent pas les vidéos par morceaux (exigé par Safari) : on charge alors le fichier entier
  video.onerror = () => {
    video.onerror = null;
    fetch(ctx.film(e.film)).then((r) => r.blob()).then((b) => {
      if (!ouvert) return;
      video.src = URL.createObjectURL(b);
      video.currentTime = e.segments[Math.max(0, i)].de;
      if (!enPause) video.play().catch(() => {});
    }).catch(() => {});
  };

  const segment = (n) => {
    i = n;
    const s = e.segments[n];
    legende.textContent = s.texte;
    legende.classList.toggle('risque', !!s.risque);
    let dite = false;
    phrase = { finie: () => dite };
    ctx.dire(s.texte).then((ok) => { dite = true; if (ok && ouvert) suivre(); });
    if (Math.abs(video.currentTime - s.de) > 0.3) video.currentTime = s.de;
    video.play().catch(() => {});
  };
  // le film attend la fin de la phrase avant de passer au segment suivant
  const suivre = () => {
    if (!ouvert || enPause || fini) return;
    const s = e.segments[i];
    if (!s || video.currentTime < s.a - 0.04 && !video.ended) return;
    if (!phrase.finie()) { video.pause(); return; }
    if (i + 1 < e.segments.length) segment(i + 1);
    else { fini = true; video.pause(); revoir.hidden = false; bPause.hidden = true; }
  };
  const tic = () => { suivre(); boucle = requestAnimationFrame(tic); };
  const lancer = () => { fini = enPause = false; revoir.hidden = true; bPause.hidden = false; dessin(); video.currentTime = 0; segment(0); };
  const dessin = () => {
    bPause.innerHTML = enPause ? ICONES.lecture : ICONES.pause;
    bPause.setAttribute('aria-label', enPause ? ui.lecture : ui.pause);
  };
  bPause.onclick = () => {
    enPause = !enPause;
    dessin();
    if (enPause) { video.pause(); ctx.voix.suspendre(); } else { ctx.voix.reprendre(); video.play().catch(() => {}); }
  };
  revoir.onclick = lancer;
  $('[data-suite]').onclick = ctx.suivant;
  lancer();
  tic();
  return () => { ouvert = false; cancelAnimationFrame(boucle); video.pause(); video.removeAttribute('src'); video.load(); };
}

function question(e, ctx) {
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <div class="choix" role="group">${e.choix.map((c, i) => `<button data-i="${i}">${e.lettres ? `<span class="rond" aria-hidden="true">${e.lettres[i]}</span>` : ''}<span>${txt(c.texte)}</span><i aria-hidden="true"></i></button>`).join('')}</div>
    <p class="retour" role="status"></p><div class="pied">${source(e, ctx)}<button class="principal" data-suite hidden>${txt(e.bouton)}</button></div></div>`;
  const boutons = [...ctx.zone.querySelectorAll('.choix button')], retour = ctx.zone.querySelector('.retour');
  const suite = ctx.zone.querySelector('[data-suite]');
  suite.onclick = ctx.suivant;
  for (const b of boutons) {
    b.onclick = () => {
      const c = e.choix[+b.dataset.i];
      b.classList.add(c.bon ? 'bon' : 'autre');
      b.querySelector('i').innerHTML = c.bon ? ICONES.oui : ICONES.non;
      retour.textContent = c.retour;
      retour.className = `retour ${c.bon ? 'bon' : 'autre'}`;
      if (c.bon) for (const x of boutons) x.disabled = true; else b.disabled = true;
      suite.hidden = false;
      ctx.dire(c.retour);
      suite.parentElement.scrollIntoView({ block: 'nearest' });
    };
  }
  ctx.dire(e.narration);
}

function pratique(e, ctx) {
  const ui = ctx.ui, tactile = matchMedia('(pointer: coarse)').matches;
  let machine = null, ouvert = true, avecAide = true, etat = 'attente', gestes = [];
  ctx.zone.innerHTML = `<h1 tabindex="-1" class="cache">${txt(e.titre)}</h1><canvas aria-label="${ech(e.titre)}"></canvas>
    <div class="consigne" role="status"></div><button class="rondbouton" data-pause aria-label="${ui.pause}" hidden>${ICONES.pause}</button>
    ${tactile ? `<div class="volant" role="slider" aria-label="${ui.volant}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">${VOLANT}</div>
      <div class="pedales"><div class="pedale" data-p="freiner">${ui.freiner}</div><div class="pedale grande" data-p="avancer">${ui.avancer}</div></div>`
    : `<div class="touches"><div><kbd>↑</kbd><span>${ui.avancer}</span></div><div><kbd>${ui.espace}</kbd><span>${ui.freiner}</span></div><div><kbd>←</kbd><kbd>→</kbd><span>${ui.tourner}</span></div></div>`}
    <div class="carte" hidden></div>
    <div class="tourner">${TOURNER_APPAREIL}<p>${ui.tournerAppareil}</p></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const consigne = $('.consigne'), carte = $('.carte'), bPause = $('[data-pause]');
  const portrait = matchMedia('(orientation: portrait) and (max-width: 700px)');

  const montrer = (html) => { carte.innerHTML = html; carte.hidden = !html; };
  const jouable = () => etat === 'conduite' && !portrait.matches && !document.hidden;
  const ajuster = () => {
    if (!machine || etat !== 'conduite') return;
    if (jouable()) { machine.reprendre(); ctx.voix.reprendre(); } else { machine.pause(); ctx.voix.suspendre(); }
  };
  const fermerPause = () => { montrer(''); etat = 'conduite'; ajuster(); $('canvas').focus?.(); };
  const pause = () => {
    if (etat !== 'conduite') return;
    etat = 'pause';
    machine.pause();
    ctx.voix.suspendre();
    montrer(`<h2>${ui.pause}</h2><button class="principal" data-c>${ui.continuer}</button><button class="second" data-r>${ui.recommencer}</button>`);
    $('[data-c]').onclick = fermerPause;
    $('[data-r]').onclick = () => conduire();
    $('[data-c]').focus();
  };
  const conduire = () => {
    montrer('');
    etat = 'conduite';
    consigne.textContent = avecAide ? e.consigne : '';
    consigne.hidden = !avecAide;
    bPause.hidden = false;
    machine.demarrer(avecAide, fini);
    ctx.dire(avecAide ? `${e.narration} ${tactile ? e.narrationTactile : e.narrationClavier}` : '');
    ajuster();
  };
  const fini = (r) => {
    etat = 'fin';
    machine.pause();
    bPause.hidden = true;
    gestes = [...new Set([...gestes, ...r.gestes])];
    // un accident pendant l'essai avec aide mène au bilan : le geste à améliorer d'abord
    if (!avecAide || r.cause !== 'arrivee') { ctx.resultat = { gestes: gestes.slice(0, 3) }; setTimeout(() => ouvert && ctx.suivant(), 500); return; }
    avecAide = false;
    gestes = [];
    machine.preparer(false);
    consigne.hidden = true;
    montrer(`<h2>${txt(e.transition)}</h2><button class="principal" data-c>${ui.commencer}</button>`);
    $('[data-c]').onclick = conduire;
    $('[data-c]').focus();
    ctx.dire(e.transition);
  };
  const secours = () => {
    if (!ouvert) return;
    const s = e.secours;
    etat = 'secours';
    machine?.arreter();
    ctx.zone.className = 'ecran';
    ctx.zone.innerHTML = `<div class="image film"><video playsinline muted controls src="${ctx.film(s.film)}#t=${s.de},${s.a}"></video></div>
      <div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1><p>${txt(s.texte)}</p><div class="pied"><button class="principal" data-suite>${ui.continuer}</button></div></div>`;
    ctx.resultat = { gestes: [] };
    ctx.zone.querySelector('[data-suite]').onclick = () => ctx.aller(0);
    ctx.zone.querySelector('video').play().catch(() => {});
    ctx.dire(s.texte);
  };

  bPause.onclick = pause;
  const clavier = (ev) => { if (ev.key === 'Escape') { if (etat === 'conduite') pause(); else if (etat === 'pause') fermerPause(); } };
  addEventListener('keydown', clavier);
  portrait.addEventListener('change', ajuster);
  document.addEventListener('visibilitychange', ajuster);

  if (tactile) {
    // volant : le doigt tourne autour du centre ; relâché, le volant revient au centre
    const v = $('.volant'), dessin = v.querySelector('svg');
    let angle = 0, prec = null;
    const lire = (ev) => { const r = v.getBoundingClientRect(); return Math.atan2(ev.clientY - r.top - r.height / 2, ev.clientX - r.left - r.width / 2); };
    const appliquer = () => {
      dessin.style.transform = `rotate(${angle}rad)`;
      v.setAttribute('aria-valuenow', Math.round(angle / 2.4 * 100));
      if (machine) machine.commandes.volant = prec === null ? null : -angle / 2.4;
    };
    v.onpointerdown = (ev) => { v.setPointerCapture(ev.pointerId); prec = lire(ev); appliquer(); };
    v.onpointermove = (ev) => {
      if (prec === null) return;
      const a = lire(ev);
      angle = Math.max(-2.4, Math.min(2.4, angle + Math.atan2(Math.sin(a - prec), Math.cos(a - prec))));
      prec = a;
      appliquer();
    };
    v.onpointerup = v.onpointercancel = () => { prec = null; angle = 0; appliquer(); };
    for (const p of ctx.zone.querySelectorAll('.pedale')) {
      const mettre = (x) => { p.classList.toggle('on', !!x); if (machine) machine.commandes[p.dataset.p] = x; };
      p.onpointerdown = (ev) => { p.setPointerCapture(ev.pointerId); mettre(1); };
      p.onpointerup = p.onpointercancel = () => mettre(0);
    }
    ctx.zone.oncontextmenu = (ev) => ev.preventDefault();
  }

  montrer(`<p>${ui.preparation}</p>`);
  const canvas = $('canvas');
  canvas.addEventListener('webglcontextlost', secours);
  ctx.chargerPratique().then((P) => {
    if (!ouvert) return;
    machine = P.ouvrir(canvas);
    ctx.machine = machine;
    conduire();
  }).catch((err) => { console.warn(err); secours(); });

  return () => {
    ouvert = false;
    canvas.removeEventListener('webglcontextlost', secours);
    removeEventListener('keydown', clavier);
    portrait.removeEventListener('change', ajuster);
    document.removeEventListener('visibilitychange', ajuster);
    machine?.fermer();
    ctx.machine = null;
  };
}

function bilan(e, ctx) {
  const g = ctx.resultat?.gestes || [], ui = ctx.ui;
  ctx.zone.classList.add('seul');
  const phrases = g.map((k) => e.gestes[k]);
  ctx.zone.innerHTML = `<div class="texte"><h1 tabindex="-1">${txt(g.length ? e.titre : e.titreReussi)}</h1>
    ${g.length ? `<ul class="gestes">${phrases.map((p) => `<li>${txt(p)}</li>`).join('')}</ul>` : `<p>${txt(e.reussi)}</p>`}
    <div class="pied"><button class="${g.length ? 'second' : 'principal'}" data-debut>${ui.revoirModule}</button><button class="${g.length ? 'principal' : 'second'}" data-refaire>${ui.refaire}</button></div></div>`;
  ctx.zone.querySelector('[data-refaire]').onclick = ctx.precedent;
  ctx.zone.querySelector('[data-debut]').onclick = () => ctx.aller(0);
  ctx.dire(g.length ? `${e.titre} : ${phrases.join(' ')}` : `${e.titreReussi}. ${e.reussi}`);
}

export const GABARITS = { fiche, demonstration, question, pratique, bilan };
