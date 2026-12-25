// Gabarit « Pratique » : avec aide, puis sans aide. Il ne connaît pas la machine : les commandes, leurs dessins et leurs
// noms viennent de la formation ; la scène et les étapes viennent de machine/pratique.js.
import { ICONES, TOURNER_APPAREIL } from './dessins.js';
import { ech, txt } from './texte.js';

export function pratique(e, ctx) {
  const ui = ctx.ui, id = ctx.module?.id || 'libre', tactile = matchMedia('(pointer: coarse)').matches;
  let machine = null, ouvert = true, avecAide = !e.libre, etat = 'attente', gestes = [], dites = new Set(), revele = 0;
  ctx.zone.innerHTML = `<h1 tabindex="-1" class="cache">${txt(e.titre)}</h1><div class="scene"></div>
    <div class="consigne" role="status" hidden></div><button class="rondbouton" data-pause aria-label="${ui.pause}" hidden>${ICONES.pause}</button>
    <div class="commandes"></div><div class="carte" hidden></div>
    <div class="tourner">${TOURNER_APPAREIL}<p>${ui.tournerAppareil}</p></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const consigne = $('.consigne'), carte = $('.carte'), bPause = $('[data-pause]'), zoneCmd = $('.commandes');
  const portrait = matchMedia('(orientation: portrait) and (max-width: 700px)');

  const montrer = (html) => { carte.innerHTML = html; carte.hidden = !html; };
  const boutons = (l) => {
    for (const [cle, f] of l) $(`.carte [data-${cle}]`).onclick = f;
    $('.carte .principal')?.focus({ preventScroll: true });
  };
  const direConsigne = (t) => { consigne.innerHTML = txt(t); consigne.hidden = !t; };
  const ajuster = () => {
    if (!machine || etat !== 'conduite') return;
    if (!portrait.matches && !document.hidden) { machine.reprendre(); ctx.voix.reprendre(); } else { machine.pause(); ctx.voix.suspendre(); }
  };
  const fermerPause = () => { montrer(''); etat = 'conduite'; ajuster(); };
  const pause = () => {
    if (etat !== 'conduite') return;
    etat = 'pause';
    machine.pause();
    ctx.voix.suspendre();
    montrer(`<h2>${ui.pause}</h2><button class="principal" data-c>${ui.continuer}</button><button class="second" data-r>${ui.recommencer}</button>
      ${e.libre ? '' : `<button class="second" data-a>${ui.revoirAide}</button>`}<button class="second" data-q>${ui.quitter}</button>`);
    boutons([['c', fermerPause], ['r', () => lancer(avecAide)], ...(e.libre ? [] : [['a', () => lancer(true)]]), ['q', ctx.accueil]]);
  };

  // ---------------------------------------------------------------- Commandes : seulement celles de la pratique
  const noms = ctx.commandes, dessins = ctx.pictos;
  function poserCommandes(liste) {
    const picto = (c) => `<button data-c="${c}" aria-label="${ech(noms[c].nom)}" title="${ech(noms[c].nom)}"${noms[c].type === 'appui' ? ' aria-pressed="false"' : ''}>${dessins[c]}${tactile ? '' : `<kbd>${noms[c].touches[0]}</kbd>`}</button>`;
    const actions = liste.filter((c) => dessins[c]), conduite = Object.keys(noms).filter((c) => liste.includes(c) && !dessins[c]);   // ordre de la formation : frein à gauche de l'accélérateur
    const rangee = actions.length ? `<div class="actions" data-n="${actions.length}">${actions.map(picto).join('')}</div>` : '';
    if (tactile) {
      zoneCmd.innerHTML = `${conduite.includes('tourner') ? `<div class="volant" data-c="tourner" role="slider" aria-label="${ech(noms.tourner.nom)}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">${ctx.volant}</div>` : ''}
        <div class="droite">${rangee}<div class="pedales">${conduite.filter((c) => c !== 'tourner').map((c) => `<div class="pedale${c === 'avancer' ? ' grande' : ''}" data-c="${c}">${noms[c].nom}</div>`).join('')}</div></div>`;
    } else {
      const touche = (c, t) => `<button data-c="${c}" tabindex="-1" aria-label="${ech(noms[c === 'gauche' || c === 'droite' ? 'tourner' : c].nom)} ${t}"><kbd>${t}</kbd></button>`;
      zoneCmd.innerHTML = `<div class="touches">${rangee}${conduite.map((c) => `<div data-g="${c}">${c === 'tourner' ? touche('gauche', '←') + touche('droite', '→') : touche(c, noms[c].touches[0])}<span>${noms[c].nom}</span></div>`).join('')}</div>`;
    }
    for (const b of zoneCmd.querySelectorAll('[data-c]')) {
      const c = b.dataset.c;
      if (c === 'tourner') { volant(b); continue; }
      if (noms[c]?.type === 'appui') { b.onclick = () => machine?.commandes.appuyer(c); continue; }
      const mettre = (x) => { b.classList.toggle('on', x); if (machine) machine.commandes.tenus[c] = x; };
      b.onpointerdown = (ev) => { b.setPointerCapture(ev.pointerId); if (etat === 'conduite') mettre(true); };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => mettre(false);
    }
    machine.surEtat = etats;
    etats();
  }
  function etats() {
    const a = machine.actives();
    for (const b of zoneCmd.querySelectorAll('[aria-pressed]')) b.setAttribute('aria-pressed', !!a[b.dataset.c]);
  }
  // volant : le doigt tourne autour du centre ; relâché, le volant revient au centre
  function volant(v) {
    const dessin = v.querySelector('svg');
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
  }

  // ---------------------------------------------------------------- Déroulement
  function lancer(aide) {
    montrer('');
    avecAide = aide && !e.libre;
    etat = 'conduite';
    gestes = [];
    dites = new Set();
    bPause.hidden = false;
    direConsigne('');
    ctx.voix.couper();
    if (e.bonEtat) { machine.demarrer(id, avecAide); inspecter(); } else {
      poserCommandes(machine.liste(id));
      machine.demarrer(id, avecAide, { surEtape, surFin: fini });
      etats();
      if (e.libre) ctx.dire([e.narration, tactile ? ctx.phraseVolant : '']);
    }
    ajuster();
  }
  function surEtape(etape, action) {
    etats();
    for (const b of zoneCmd.querySelectorAll('.encours')) b.classList.remove('encours');
    if (!avecAide) return;
    zoneCmd.querySelector(`[data-g="${action}"]`)?.classList.add('encours');
    zoneCmd.querySelector(`[data-c="${action}"]`)?.classList.add('encours');
    const t = e.etapes.find((x) => x.id === etape).texte, premiere = !dites.size;
    direConsigne(t);
    // la voix nomme la touche, une fois par commande
    const commande = !tactile && !dites.has(action) ? noms[action].clavier : '';
    dites.add(action);
    ctx.ensuite([t, commande, tactile && premiere && machine.liste(id).includes('tourner') ? ctx.phraseVolant : '']);
  }

  // Inspection : la caméra va d'un point à l'autre ; deux réponses possibles
  function inspecter(i = 0) {
    machine.point(i);
    const p = e.etapes[i];
    direConsigne(avecAide ? p.texte : '');
    if (avecAide) ctx.ensuite(p.texte);
    zoneCmd.innerHTML = `<div class="reponses"><button class="second" data-bon>${txt(e.bonEtat)}</button><button class="second" data-defaut>${txt(e.aSignaler)}</button></div>`;
    const repondre = (signaler) => {
      if (etat !== 'conduite') return;
      if (!machine.juste(signaler)) {
        if (avecAide) { const c = signaler ? e.corrections.bon : e.corrections.defaut; direConsigne(c); ctx.dire(c); return; }
        gestes.push(p.id);
      }
      if (i + 1 < e.etapes.length) inspecter(i + 1); else fini({ cause: 'arrivee', gestes });
    };
    zoneCmd.querySelector('[data-bon]').onclick = () => repondre(false);
    zoneCmd.querySelector('[data-defaut]').onclick = () => repondre(true);
  }

  function fini(r) {
    if (!ouvert) return;
    etat = 'fin';
    machine.pause();
    bPause.hidden = true;
    direConsigne('');
    clearTimeout(revele);
    if (avecAide && r.cause === 'arrivee') {
      montrer(`<h2>${txt(e.transition)}</h2><button class="principal" data-c>${ui.commencer}</button>`);
      boutons([['c', () => lancer(false)]]);
      ctx.ensuite(e.transition);
      return;
    }
    // le geste le plus important, tout de suite ; la liste complète est dans le bilan final
    ctx.noter(id, r.gestes);
    const g = r.gestes[0];
    montrer(`${g ? `<p>${ui.ameliorer}</p>` : ''}<h2>${txt(g ? e.gestes[g] : e.reussi)}</h2>
      <button class="${g ? 'principal' : 'second'}" data-r>${ui.refaire}</button><button class="${g ? 'second' : 'principal'}" data-c>${ui.continuer}</button>`);
    boutons([['r', () => lancer(true)], ['c', ctx.apresPratique]]);
    ctx.ensuite(g ? e.gestes[g] : e.reussi);
  }

  // Appareil sans 3D : la vidéo du geste remplace la pratique
  const secours = () => {
    if (!ouvert) return;
    if (e.libre) { ctx.accueil(); return; }
    const s = e.secours;
    etat = 'secours';
    try { machine?.arreter(); } catch { /* contexte perdu */ }
    document.body.dataset.gabarit = 'demonstration';
    ctx.zone.innerHTML = `<div class="image film"><video playsinline muted controls src="${ctx.film(id)}#t=${s.de},${s.a}"></video></div>
      <div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1><p>${txt(ui.secours)}</p><div class="pied"><button class="principal" data-suite>${ui.continuer}</button></div></div>`;
    ctx.zone.querySelector('[data-suite]').onclick = ctx.apresPratique;
    ctx.zone.querySelector('video').play().catch(() => {});
    ctx.dire(ui.secours);
  };

  bPause.onclick = pause;
  const clavier = (ev) => {
    if (ev.key === 'Escape') { if (etat === 'conduite') pause(); else if (etat === 'pause') fermerPause(); }
    if (e.bonEtat && etat === 'conduite' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) machine.tourner(ev.key === 'ArrowLeft' ? -6 : 6);
  };
  addEventListener('keydown', clavier);
  portrait.addEventListener('change', ajuster);
  document.addEventListener('visibilitychange', ajuster);
  ctx.zone.oncontextmenu = (ev) => ev.preventDefault();

  montrer(`<p>${ui.preparation}</p>`);
  const canvas = ctx.canvas;
  canvas.setAttribute('aria-label', e.titre);
  $('.scene').append(canvas);
  canvas.addEventListener('webglcontextlost', secours);
  // glisser le doigt ou la souris : regarder autour du point inspecté
  let x0 = null;
  canvas.onpointerdown = (ev) => { if (e.bonEtat) { x0 = ev.clientX; canvas.setPointerCapture(ev.pointerId); } };
  canvas.onpointermove = (ev) => { if (x0 !== null) { machine.tourner((x0 - ev.clientX) * 0.3); x0 = ev.clientX; } };
  canvas.onpointerup = canvas.onpointercancel = () => { x0 = null; };
  ctx.machine().then((m) => { if (!ouvert) return; machine = m; lancer(true); }).catch((err) => { console.warn(err); secours(); });

  return () => {
    ouvert = false;
    canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = null;
    canvas.removeEventListener('webglcontextlost', secours);
    removeEventListener('keydown', clavier);
    portrait.removeEventListener('change', ajuster);
    document.removeEventListener('visibilitychange', ajuster);
    ctx.zone.oncontextmenu = null;
    machine?.arreter();
  };
}
