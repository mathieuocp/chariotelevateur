import { icon } from './icons.js';
import { P_AXES, P_BUTTONS, defaultConfig } from './pupitre.js';
import { download, readFiles } from './records.js';
import { isGameController, findGamePad } from './gamepad.js';

// Écran « Pupitre de commande » : détection, moniteur en direct, assignation
// des commandes, calibration des axes, export / import de la configuration.

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export class PupitreUI {
  constructor(app) {
    this.app = app;
    this.p = app.input.pupitre;
    this.assigning = null;
    this.calib = null;
    this.build();
  }

  build() {
    const root = $('#pup-panel');
    const rows = [
      ...P_AXES.map((a) => `<tr data-k="axis" data-id="${a.id}"><td>${esc(a.label)}</td><td class="pup-src"></td><td><div class="pup-bar ${a.centered ? 'c' : ''}"><i></i></div></td>
        <td class="pup-val"></td><td><button class="mini" data-pup="assign">Assigner</button> <button class="mini" data-pup="inv" title="Inverser le sens" aria-label="Inverser le sens">${icon('swap')}</button></td></tr>`),
      ...P_BUTTONS.map((b) => `<tr data-k="btn" data-id="${b.id}"><td>${esc(b.label)}</td><td class="pup-src"></td><td><span class="pup-led"></span></td><td class="pup-val"></td>
        <td><button class="mini" data-pup="assign">Assigner</button></td></tr>`),
    ].join('');
    root.innerHTML = `
      <h3>Manette de jeu</h3>
      <p class="note">Manette Xbox, PlayStation ou compatible, branchée en USB ou en Bluetooth. Le navigateur ne la signale qu'après <b>un premier appui sur un de ses boutons</b>, une fois la page ouverte.</p>
      <p id="pad-status" class="pup-status"></p>
      <h3>Pupitre de commande physique</h3>
      <p class="note">Pour un pupitre fabriqué à l'école (volant, pédales, leviers…) branché en USB. Microcontrôleur prévu : <b>ESP32-S3</b> (vu comme une manette USB, sans pilote). Voir le dossier <code>pupitre/</code> du projet sur GitHub : cahier des charges, liste des pièces et micrologiciel. Le pupitre est reconnu par son nom, « Pupitre chariot CFP » pour le micrologiciel fourni. Pour un autre appareil, inscrivez une partie de son nom ci-dessous. Une manette Xbox reste utilisable en parallèle.</p>
      <label class="chk"><input type="checkbox" id="pup-enabled"> Utiliser le pupitre de commande</label>
      <label class="chk">Nom de l'appareil contient (facultatif) <input type="text" id="pup-match" placeholder="ex. : Leonardo" style="width:14em"></label>
      <p id="pup-status" class="pup-status"></p>
      <div class="hist-actions">
        <button id="pup-calib" class="primary">${icon('target')} Étalonner les axes</button>
        <button data-pup="preset">Préréglage du micrologiciel fourni (ESP32-S3)</button>
        <button data-pup="export">${icon('download')} Exporter la configuration</button>
        <button data-pup="import">${icon('folder')} Importer une configuration</button>
        <input type="file" id="pup-file" accept=".json" hidden>
      </div>
      <p id="pup-help" class="note"></p>
      <table class="hist-table pup-table"><tr><th>Fonction</th><th>Entrée</th><th>Valeur en direct</th><th></th><th></th></tr>${rows}</table>`;
    $('#pup-enabled').checked = this.p.cfg.enabled;
    $('#pup-match').value = this.p.cfg.match || '';
    $('#pup-enabled').addEventListener('change', (e) => { this.p.cfg.enabled = e.target.checked; this.p.save(); });
    $('#pup-match').addEventListener('input', (e) => { this.p.cfg.match = e.target.value.trim(); this.p.save(); });
    $('#pup-calib').addEventListener('click', () => this.toggleCalib());
    $('#pup-file').addEventListener('change', async (e) => {
      const [f] = await readFiles(e.target.files);
      e.target.value = '';
      if (!f || f.error || !f.data.axes || !f.data.buttons) { alert('Fichier de configuration invalide.'); return; }
      this.p.cfg = Object.assign(defaultConfig(), f.data);
      this.p.save();
      $('#pup-enabled').checked = this.p.cfg.enabled;
      $('#pup-match').value = this.p.cfg.match || '';
      alert('Configuration du pupitre importée.');
    });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pup]');
      if (!b) return;
      const tr = b.closest('tr');
      switch (b.dataset.pup) {
        case 'assign': this.startAssign(tr.dataset.k, tr.dataset.id); break;
        case 'inv': { const a = this.p.cfg.axes[tr.dataset.id]; a.inv = !a.inv; this.p.save(); break; }
        case 'preset':
          if (confirm('Rétablir le préréglage du micrologiciel fourni ? Les assignations et l\'étalonnage actuels seront remplacés.')) { this.p.reset(); $('#pup-enabled').checked = true; $('#pup-match').value = ''; }
          break;
        case 'export': download('configuration-pupitre-chariot.json', JSON.stringify(this.p.cfg, null, 2), 'application/json'); break;
        case 'import': $('#pup-file').click(); break;
      }
    });
  }

  gp() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    // pour l'assignation on accepte la manette trouvée par le pupitre, sinon la première non standard
    return this.p.find() || [...pads].find((g) => g && g.connected && g.mapping !== 'standard' && !isGameController(g)) || null;
  }

  startAssign(kind, id) {
    const gp = this.gp();
    if (!gp) { alert('Aucun pupitre détecté. Branchez-le, puis appuyez sur un de ses boutons.'); return; }
    this.calib = null;
    this.assigning = { kind, id, axes: [...gp.axes], buttons: gp.buttons.map((b) => b.pressed), t: performance.now() };
    const label = (kind === 'axis' ? P_AXES : P_BUTTONS).find((x) => x.id === id).label;
    $('#pup-help').innerHTML = `<b class="warn">Assignation : « ${esc(label)} »</b> — ${kind === 'axis' ? 'bougez cette commande à fond' : 'appuyez sur ce bouton / basculez cet interrupteur'} (10 s)…`;
  }

  toggleCalib() {
    const gp = this.gp();
    if (!this.calib) {
      if (!gp) { alert('Aucun pupitre détecté. Branchez-le, puis appuyez sur un de ses boutons.'); return; }
      this.assigning = null;
      this.calib = {};
      for (const a of P_AXES) {
        const c = this.p.cfg.axes[a.id];
        if (c.i == null || gp.axes[c.i] == null) continue;
        const v = gp.axes[c.i];
        this.calib[a.id] = { min: v, max: v, rest: v };
      }
      $('#pup-calib').textContent = '✔ Terminer l\'étalonnage';
      $('#pup-help').innerHTML = '<b class="warn">Étalonnage en cours.</b> Les commandes étaient au repos au moment du clic : pédales relâchées, leviers au centre, volant droit. <b>Bougez maintenant chaque pédale, chaque levier et le volant à fond dans tous les sens</b>. Cliquez ensuite sur « Terminer la calibration ».';
    } else {
      for (const [id, c] of Object.entries(this.calib)) {
        const a = this.p.cfg.axes[id];
        if (c.max - c.min < 0.2) continue; // commande non bougée : on garde l'ancienne calibration
        a.min = c.min; a.max = c.max;
        a.center = c.rest;
        // pédales : si la position de repos est en haut de la plage, le sens est inversé
        const def = P_AXES.find((x) => x.id === id);
        if (!def.centered) a.inv = Math.abs(c.rest - c.max) < Math.abs(c.rest - c.min);
      }
      this.p.save();
      this.calib = null;
      $('#pup-calib').innerHTML = `${icon('target')} Étalonner les axes`;
      $('#pup-help').innerHTML = '<b class="good">Étalonnage enregistré.</b> Vérifiez dans le tableau : pédales relâchées à 0 %, enfoncées à 100 % ; volant et leviers au centre à 0.';
    }
  }

  update() {
    // manette de jeu : nom, disposition, gâchettes en direct (pour vérifier qu'elle répond)
    const pad = findGamePad(this.p.find());
    const ps = $('#pad-status');
    if (ps) {
      const pct = (i) => Math.round((pad && pad.buttons[i] ? pad.buttons[i].value : 0) * 100);
      ps.innerHTML = pad ? `✔ Manette détectée : <b>${esc(pad.id)}</b>${pad.original ? ' (disposition non standard, adaptée automatiquement)' : ''} · gâchette D ${pct(7)} % · gâchette G ${pct(6)} % · manche gauche ${(pad.axes[0] || 0).toFixed(2)}`
        : 'Aucune manette détectée. Branchez-la, puis appuyez sur un de ses boutons.';
      ps.className = 'pup-status ' + (pad ? 'good' : 'bad');
    }
    const gp = this.gp();
    const st = $('#pup-status');
    const isPup = !!this.p.find();
    st.innerHTML = isPup ? `✔ Pupitre détecté : <b>${esc(gp.id)}</b> (${gp.axes.length} axes, ${gp.buttons.length} boutons)`
      : gp ? `Appareil non standard : <b>${esc(gp.id)}</b>, utilisé comme manette de jeu. Pour l'utiliser comme pupitre, inscrivez une partie de son nom ci-dessus.`
      : 'Aucun pupitre détecté. Branchez-le en USB, puis appuyez sur un de ses boutons (exigence du navigateur).';
    st.className = 'pup-status ' + (isPup ? 'good' : gp ? '' : 'bad');
    if (!gp) return;
    // assignation automatique : première entrée qui change franchement
    const as = this.assigning;
    if (as) {
      if (performance.now() - as.t > 10000) { this.assigning = null; $('#pup-help').textContent = 'Assignation annulée (aucun mouvement détecté).'; }
      else if (as.kind === 'axis') {
        const i = gp.axes.findIndex((v, k) => Math.abs(v - as.axes[k]) > 0.5);
        if (i >= 0) { this.p.cfg.axes[as.id].i = i; this.p.save(); this.assigning = null; $('#pup-help').innerHTML = `<b class="good">Axe ${i} assigné.</b> Pensez à étalonner les axes.`; }
      } else {
        const i = gp.buttons.findIndex((b, k) => b.pressed !== as.buttons[k]);
        if (i >= 0) { this.p.cfg.buttons[as.id] = i; this.p.save(); this.assigning = null; $('#pup-help').innerHTML = `<b class="good">Bouton ${i} assigné.</b>`; }
      }
    }
    if (this.calib) {
      for (const [id, c] of Object.entries(this.calib)) {
        const v = gp.axes[this.p.cfg.axes[id].i];
        c.min = Math.min(c.min, v); c.max = Math.max(c.max, v);
      }
    }
    const s = this.p.read(gp);
    for (const tr of document.querySelectorAll('.pup-table tr[data-id]')) {
      const id = tr.dataset.id;
      if (tr.dataset.k === 'axis') {
        const a = this.p.cfg.axes[id];
        tr.querySelector('.pup-src').textContent = a.i == null ? '—' : `Axe ${a.i}${a.inv ? ' (inversé)' : ''}`;
        const v = s[id];
        const def = P_AXES.find((x) => x.id === id);
        const bar = tr.querySelector('.pup-bar i');
        if (def.centered) { bar.style.left = `${50 + Math.min(0, v) * 50}%`; bar.style.width = `${Math.abs(v) * 50}%`; }
        else { bar.style.left = '0'; bar.style.width = `${v * 100}%`; }
        tr.querySelector('.pup-val').textContent = def.centered ? v.toFixed(2) : `${Math.round(v * 100)} %`;
      } else {
        const i = this.p.cfg.buttons[id];
        tr.querySelector('.pup-src').textContent = i == null ? '—' : `Bouton ${i}`;
        tr.querySelector('.pup-led').classList.toggle('on', s[id]);
        tr.querySelector('.pup-val').textContent = s[id] ? 'ACTIF' : '';
      }
      tr.classList.toggle('assigning', !!(this.assigning && this.assigning.id === id));
    }
  }
}
