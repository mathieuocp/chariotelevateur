// Correcteur : le formateur touche un texte, propose une correction, puis exporte un fichier. Rien ne se publie ici.
import { ech, txt } from './texte.js';

export function correcteur({ ui, formation, donnees, lire, garder, ouvrirDialogue, fermerDialogue, endroit }) {
  // chaque texte du contenu, avec son chemin dans les fichiers de la langue
  const chemins = new Map();
  const normal = (t) => t.replace(/\s+/g, ' ').trim();
  const parcourir = (o, chemin) => {
    if (typeof o === 'string') { const k = normal(o); if (/\s|\p{L}{4}/u.test(k) && !chemins.has(k)) chemins.set(k, chemin); return; }
    if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['id', 'image', 'source', 'carte', 'film', 'plan', 'gabarit', 'point', 'piece'].includes(k)) parcourir(v, `${chemin}.${k}`);
  };
  for (const [k, v] of Object.entries(donnees)) parcourir(v, k);

  const barre = document.createElement('div');
  barre.id = 'correcteur';
  barre.hidden = true;
  document.body.append(barre);
  let actif = false;

  const dessiner = () => {
    const n = lire().length;
    barre.innerHTML = `<p>${ui.corrigerAide} ${ui.corrections} : ${n}</p><button class="second" data-e ${n ? '' : 'disabled'}>${ui.exporter}</button><button class="second" data-t>${ui.terminer}</button>`;
    barre.querySelector('[data-e]').onclick = exporter;
    barre.querySelector('[data-t]').onclick = () => activer(false);
  };
  const fichier = () => {
    const l = lire(), date = new Date().toLocaleDateString('fr-CA');
    return { nom: `corrections-${formation.id}-${formation.version}-${date}.md`,
      texte: `# Corrections proposées : ${formation.titre}\n\nVersion ${formation.version}, ${date}\n\n${l.map((c, i) => `## ${i + 1}. ${c.ecran}\n\nEndroit : \`${c.chemin}\`\n\n**Avant** : ${c.avant}\n\n**Après** : ${c.apres}\n`).join('\n')}\n\`\`\`json\n${JSON.stringify({ formation: formation.id, version: formation.version, corrections: l }, null, 1)}\n\`\`\`\n` };
  };
  const exporter = () => {
    const f = fichier(), adresse = URL.createObjectURL(new Blob([f.texte], { type: 'text/markdown' }));
    ouvrirDialogue(`<h2>${ui.corrections}</h2><textarea readonly rows="8" aria-label="${ui.corrections}">${ech(f.texte)}</textarea>
      <div class="options"><a class="principal" download="${f.nom}" href="${adresse}">${ui.exporter}</a><button data-copie>${ui.copier}</button></div>`);
    const b = document.querySelector('[data-copie]'), z = document.querySelector('dialog textarea');
    b.onclick = async () => { z.select(); try { await navigator.clipboard.writeText(f.texte); } catch { document.execCommand('copy'); } b.textContent = ui.copie; };
  };
  const toucher = (ev) => {
    if (!actif || ev.target.closest('[data-suite], #barre, #correcteur, dialog, .rondbouton, [data-c]')) return;
    let el = ev.target;
    while (el && el !== document.body && !chemins.has(normal(el.textContent))) el = el.parentElement;
    if (!el || el === document.body) return;
    ev.preventDefault(); ev.stopPropagation();
    const avant = normal(el.textContent), chemin = chemins.get(avant), dejaLa = lire().find((c) => c.chemin === chemin);
    ouvrirDialogue(`<h2>${ui.corriger}</h2><h3>${ui.avant}</h3><p>${txt(avant)}</p><h3><label for="correction">${ui.apres}</label></h3><textarea id="correction" rows="4">${ech(dejaLa?.apres || avant)}</textarea>
      <div class="options"><button class="principal" data-ok>${ui.enregistrer}</button>${dejaLa ? `<button data-non>${ui.retirer}</button>` : ''}</div>`);
    const noter = (apres) => {
      garder([...lire().filter((c) => c.chemin !== chemin), ...(apres && apres !== avant ? [{ chemin, ecran: endroit(), avant, apres }] : [])]);
      fermerDialogue();
      dessiner();
    };
    document.querySelector('[data-ok]').onclick = () => noter(document.querySelector('#correction').value.trim());
    const non = document.querySelector('[data-non]');
    if (non) non.onclick = () => noter('');
    document.querySelector('#correction').focus();
  };
  document.addEventListener('click', toucher, true);
  function activer(oui) { actif = oui; barre.hidden = !oui; document.body.classList.toggle('correction', oui); if (oui) dessiner(); }
  return { activer, actif: () => actif, fichier };
}
