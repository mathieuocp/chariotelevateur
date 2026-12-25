// Gabarits communs. Un gabarit reçoit l'écran (contenu) et l'application (ctx) ; il rend une fonction de sortie, ou rien.
import { ICONES, calque } from './dessins.js';
import { ech, txt } from './texte.js';
import { pratique } from './pratique.js';

const image = (e, ctx) => `<div class="image"><img src="${ctx.image(e.image)}" alt="${ech(e.description)}" width="1200" height="900" decoding="async">${calque(e, ctx.points)}</div>`;
const source = (e, ctx) => (e.source ? `<button class="lien" data-source="${e.source}">${ctx.ui.source}</button>` : '');
const suite = (e, ctx, cachee) => `<div class="pied">${source(e, ctx)}<button class="principal" data-suite${cachee ? ' hidden' : ''}>${txt(ctx.bouton(e))}</button></div>`;

// Accueil : le but, le parcours et sa durée, un bouton principal ; puis tous les modules, par partie
function accueil(e, ctx) {
  const ui = ctx.ui, reprise = ctx.reprise(), parties = Object.entries(ctx.formation.parties);
  const carte = (id, titre, image, fait) => `<li><a href="#${id}" data-module="${id}"><img src="${ctx.image(image)}" alt="" width="1200" height="900" loading="lazy" decoding="async"><span>${txt(titre)}</span>${fait ? `<i role="img" aria-label="${ui.termine}">${ICONES.oui}</i>` : ''}</a></li>`;
  ctx.zone.innerHTML = `<section class="tete">${image({ image: e.image, description: e.description }, ctx)}<div class="texte"><h1 tabindex="-1">${txt(ctx.formation.titre)}</h1>
      <p>${txt(e.texte)}</p>
      <ol class="parcours">${parties.map(([, p], i) => `<li><span class="rond" aria-hidden="true">${i + 1}</span><span><b>${txt(p.titre)}</b> ${txt(p.texte)}</span><span class="duree">${txt(p.duree)}</span></li>`).join('')}</ol>
      <p class="rappel">${txt(e.rappel)}</p><div class="pied">${source(e, ctx)}<button class="principal" data-suite>${reprise ? ui.reprendre : ui.commencer}</button></div></div></section>
    <nav class="menu" aria-label="${ui.modules}">${parties.map(([p, t]) => `<h2>${txt(t.titre)}</h2><ol>${ctx.modules.filter((m) => m.partie === p).map((m) => carte(m.id, m.titre, m.carte, ctx.fait(m.id))).join('')}</ol>`).join('')}
      <ul>${carte('libre', ctx.formation.libre.titre, ctx.formation.libre.image)}</ul>
      <button class="second" data-bilan>${ui.ameliorer}</button></nav>
    <footer>${ctx.formation.logos.map((l) => `<img src="images/${l.fichier.split('/').at(-1)}" alt="${ech(l.nom)}" loading="lazy">`).join('')}</footer>`;
  ctx.zone.querySelector('[data-bilan]').onclick = () => ctx.ouvrir('bilan');
  ctx.zone.querySelector('[data-suite]').onclick = () => ctx.commencer();
  for (const a of ctx.zone.querySelectorAll('[data-module]')) a.onclick = (ev) => { ev.preventDefault(); ctx.ouvrir(a.dataset.module, 0); };
  ctx.texteLu(e.narration);
}

function fiche(e, ctx) {
  const numero = e.reperes.some((r) => r.point);
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <ol class="reperes${numero ? '' : ' points'}">${e.reperes.map((r, i) => `<li><span class="rond" aria-hidden="true">${numero ? i + 1 : ''}</span><span>${txt(r.texte)}</span></li>`).join('')}</ol>
    <p class="raison">${txt(e.raison)}</p>${suite(e, ctx)}</div>`;
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  ctx.dire(e.narration);
}

// Pièce : l'image, puis la même vue en 3D dès que la machine est prête ; on la tourne du doigt, à la souris ou au clavier
function piece(e, ctx) {
  const ui = ctx.ui;
  let ouvert = true, x = null, y = 0, machine = null;
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1><p>${txt(e.texte)}</p>${suite(e, ctx)}</div>`;
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  ctx.dire(e.narration);
  const cadre = ctx.zone.querySelector('.image'), canvas = ctx.canvas;
  // le texte et l'image s'affichent d'abord ; la vue 3D vient à l'image suivante
  const apresAffichage = () => new Promise((f) => { requestAnimationFrame(() => setTimeout(f)); });
  apresAffichage().then(ctx.machine).then((m) => {
    if (!ouvert) return;
    machine = m;
    canvas.setAttribute('aria-label', e.description);
    canvas.classList.add('tourne');
    cadre.append(canvas);
    m.piece(e.piece);
    cadre.insertAdjacentHTML('beforeend', `<div class="tourneurs"><button class="rondbouton" data-g aria-label="${ui.tournerGauche}">${ICONES.tournerGauche}</button><button class="rondbouton" data-d aria-label="${ui.tournerDroite}">${ICONES.tournerDroite}</button></div>`);
    cadre.querySelector('[data-g]').onclick = () => m.tourner(-20);
    cadre.querySelector('[data-d]').onclick = () => m.tourner(20);
    canvas.onpointerdown = (ev) => { x = ev.clientX; y = ev.clientY; canvas.setPointerCapture(ev.pointerId); };
    canvas.onpointermove = (ev) => { if (x === null) return; m.tourner((x - ev.clientX) * 0.5, (ev.clientY - y) * 0.3); x = ev.clientX; y = ev.clientY; };
    canvas.onpointerup = canvas.onpointercancel = () => { x = null; };
  }).catch(() => { /* sans 3D, l'image reste */ });
  return () => {
    ouvert = false;
    canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = null;
    canvas.classList.remove('tourne');
    machine?.arreter();
  };
}

function demonstration(e, ctx) {
  // animations réduites : l'image finale de chaque plan, sans mouvement
  const ui = ctx.ui, fixe = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ctx.zone.innerHTML = `<div class="image film"><video playsinline muted preload="auto" poster="${ctx.image(`film-${e.film}`)}" aria-label="${ech(e.description)}"></video>
    <button class="rondbouton" data-pause aria-label="${ui.pause}">${ICONES.pause}</button></div>
    <div class="texte"><h1 tabindex="-1" class="cache">${txt(e.titre)}</h1><p class="legende" aria-live="polite"></p>
    <div class="pied"><button class="second" data-revoir hidden>${ui.revoir}</button><button class="principal" data-suite>${txt(ctx.bouton(e))}</button></div></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const video = $('video'), legende = $('.legende'), bPause = $('[data-pause]'), revoir = $('[data-revoir]');
  let fini = false, enPause = false, boucle = 0, i = -1, phrase = null, ouvert = true, adresse = null, garde = 0;
  video.src = ctx.film(e.film);
  // certains hébergements ne servent pas les vidéos par morceaux (exigé par Safari) : on charge alors le fichier entier
  video.onerror = () => {
    video.onerror = null;
    fetch(ctx.film(e.film)).then((r) => r.blob()).then((b) => {
      if (!ouvert) return;
      video.src = adresse = URL.createObjectURL(b);
      video.currentTime = e.segments[Math.max(0, i)].de;
      if (!enPause && !fixe) video.play().catch(() => {});
    }).catch(() => {});
  };

  const segment = (n) => {
    i = n;
    const s = e.segments[n];
    legende.innerHTML = txt(s.texte);
    legende.classList.toggle('risque', !!s.risque);
    let dite = false;
    phrase = { finie: () => dite };
    ctx.dire(s.texte).then((ok) => { dite = true; if (ok && ouvert) suivre(); });
    if (fixe) video.currentTime = s.a - 0.08; else if (Math.abs(video.currentTime - s.de) > 0.3) video.currentTime = s.de;
    garde = performance.now();
    if (!enPause && !fixe) video.play().catch(() => {});
  };
  // le film attend la fin de la phrase avant de passer au segment suivant
  const suivre = () => {
    if (!ouvert || enPause || fini) return;
    const s = e.segments[i];
    // vidéo impossible à lire : les légendes continuent, au rythme prévu
    const bloquee = video.readyState < 2 && performance.now() - garde > (s.a - s.de) * 1000 + 4000;
    if (fixe && performance.now() - garde < Math.max(3000, (s.a - s.de) * 1000)) return;
    if (!s || !fixe && video.currentTime < s.a - 0.04 && !video.ended && !bloquee) return;
    if (!phrase.finie()) { video.pause(); return; }
    if (i + 1 < e.segments.length) segment(i + 1);
    else { fini = true; video.pause(); revoir.hidden = false; bPause.hidden = true; }
  };
  const tic = () => { suivre(); boucle = requestAnimationFrame(tic); };
  const dessin = () => {
    bPause.innerHTML = enPause ? ICONES.lecture : ICONES.pause;
    bPause.setAttribute('aria-label', enPause ? ui.lecture : ui.pause);
  };
  const lancer = () => { fini = enPause = false; revoir.hidden = true; bPause.hidden = false; dessin(); video.currentTime = 0; segment(0); };
  bPause.onclick = () => {
    enPause = !enPause;
    dessin();
    if (enPause) { video.pause(); ctx.voix.suspendre(); } else { ctx.voix.reprendre(); if (!fixe) video.play().catch(() => {}); }
  };
  revoir.onclick = lancer;
  $('[data-suite]').onclick = ctx.suivant;
  lancer();
  tic();
  return () => { ouvert = false; cancelAnimationFrame(boucle); video.pause(); video.onerror = null; video.removeAttribute('src'); video.load(); if (adresse) URL.revokeObjectURL(adresse); };
}

function question(e, ctx) {
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <div class="choix" role="group">${e.choix.map((c, i) => `<button data-i="${i}">${e.lettres ? `<span class="rond" aria-hidden="true">${e.lettres[i]}</span>` : ''}<span>${txt(c.texte)}</span><i aria-hidden="true"></i></button>`).join('')}</div>
    <p class="retour" role="status"></p>${suite(e, ctx, true)}</div>`;
  const boutons = [...ctx.zone.querySelectorAll('.choix button')], retour = ctx.zone.querySelector('.retour');
  const bSuite = ctx.zone.querySelector('[data-suite]');
  bSuite.onclick = ctx.suivant;
  for (const b of boutons) {
    b.onclick = () => {
      const c = e.choix[+b.dataset.i];
      b.classList.add(c.bon ? 'bon' : 'autre');
      b.querySelector('i').innerHTML = c.bon ? ICONES.oui : ICONES.non;
      retour.innerHTML = txt(c.retour);
      retour.className = `retour ${c.bon ? 'bon' : 'autre'}`;
      if (c.bon) { b.parentElement.classList.add('trouve'); for (const x of boutons) x.disabled = true; } else b.disabled = true;
      // l'explication suit la réponse touchée : les deux se lisent ensemble
      b.after(retour);
      bSuite.hidden = false;
      ctx.dire(c.retour);
      (c.bon ? bSuite.parentElement : retour).scrollIntoView({ block: 'nearest' });
    };
  }
  ctx.dire(e.narration);
}

// Équilibre : une situation à la fois ; la scène 3D montre où va le poids. Sans 3D, l'image et les phrases restent.
function equilibre(e, ctx) {
  const ui = ctx.ui, fixe = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ouvert = true, x = null, y = 0, machine = null, choisie = null;
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <div class="situations" role="group">${e.situations.map((s, i) => `<button data-i="${i}" aria-pressed="false">${txt(s.texte)}</button>`).join('')}</div>
    <p class="retour" role="status"></p>${suite(e, ctx)}</div>`;
  const retour = ctx.zone.querySelector('.retour'), boutons = [...ctx.zone.querySelectorAll('[data-i]')];
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  for (const b of boutons) {
    b.onclick = () => {
      choisie = e.situations[+b.dataset.i];
      for (const o of boutons) o.setAttribute('aria-pressed', o === b);
      machine?.situation(choisie.id, fixe);
      retour.innerHTML = txt(choisie.retour);
      retour.className = `retour ${choisie.risque ? 'risque' : 'bon'}`;
      ctx.dire(choisie.retour);
    };
  }
  ctx.dire(e.narration);
  const cadre = ctx.zone.querySelector('.image'), canvas = ctx.canvas;
  new Promise((f) => { requestAnimationFrame(() => setTimeout(f)); }).then(ctx.machine).then((m) => {
    if (!ouvert) return;
    machine = m;
    canvas.setAttribute('aria-label', e.description);
    canvas.classList.add('tourne');
    cadre.append(canvas);
    m.equilibre((choisie || e.situations[0]).id);
    canvas.onpointerdown = (ev) => { x = ev.clientX; y = ev.clientY; canvas.setPointerCapture(ev.pointerId); };
    canvas.onpointermove = (ev) => { if (x === null) return; m.tourner((x - ev.clientX) * 0.5, (ev.clientY - y) * 0.3); x = ev.clientX; y = ev.clientY; };
    canvas.onpointerup = canvas.onpointercancel = () => { x = null; };
  }).catch(() => { /* sans 3D, l'image reste */ });
  return () => {
    ouvert = false;
    canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = null;
    canvas.classList.remove('tourne');
    machine?.arreter();
  };
}

// Bilan unique, à la fin : au plus trois gestes, chacun avec sa pratique à refaire
function bilan(e, ctx) {
  const ui = ctx.ui, l = ctx.aAmeliorer().slice(0, 3), manque = ctx.modules.find((m) => !ctx.fait(m.id));
  const titre = l.length ? e.titre : manque ? e.titreReste : e.titreReussi, phrase = l.length ? '' : manque ? e.reste : e.reussi;
  ctx.zone.innerHTML = `<div class="texte"><h1 tabindex="-1">${txt(titre)}</h1>
    ${l.length ? `<ul class="gestes">${l.map((g, i) => `<li><span>${txt(g.texte)}</span><button class="second" data-i="${i}" aria-label="${ui.refaire} : ${ech(g.texte)}">${ui.refaire}</button></li>`).join('')}</ul>` : `<p>${txt(phrase)}</p>`}
    <p class="rappel">${txt(e.rappel)}</p><div class="pied">${source(e, ctx)}<button class="principal" data-suite>${manque ? ui.continuer : ui.accueil}</button></div></div>`;
  for (const b of ctx.zone.querySelectorAll('[data-i]')) b.onclick = () => ctx.refaire(l[+b.dataset.i].module);
  ctx.zone.querySelector('[data-suite]').onclick = () => (manque ? ctx.ouvrir(manque.id, 0) : ctx.accueil());
  ctx.dire([titre + '.', ...(l.length ? l.map((g) => g.texte) : [phrase]), e.rappel]);
}

export const GABARITS = { accueil, piece, fiche, demonstration, question, equilibre, pratique, bilan };
