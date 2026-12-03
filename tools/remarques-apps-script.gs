/**
 * Service des remarques du simulateur (Google Apps Script lié à une feuille Google Sheets).
 *
 * Installation (une seule fois, environ 5 minutes) :
 *  1. Créer une feuille Google Sheets nommée « Remarques — simulateur chariot ».
 *  2. Menu Extensions → Apps Script. Remplacer le contenu de Code.gs par ce fichier. Enregistrer.
 *  3. Paramètres du projet (roue dentée) → Propriétés du script → ajouter CLE_LECTURE = une longue
 *     phrase secrète (elle sert à la tâche du soir pour lire et mettre à jour les remarques).
 *  4. Déployer → Nouveau déploiement → type « Application Web » ; Exécuter en tant que : Moi ;
 *     Qui a accès : Tout le monde. Autoriser. Copier l'adresse qui se termine par /exec.
 *
 * Le simulateur envoie (POST, texte JSON) : { id, cree, section, lieu, texte, version, appareil }.
 * La tâche du soir lit : GET ?cle=…&statut=nouvelle  → { ok, remarques: [...] }
 * et met à jour : POST { action: "maj", cle, id, statut, reponse, lien }.
 */
const COLS = ['id', 'cree', 'section', 'lieu', 'texte', 'version', 'appareil', 'statut', 'reponse', 'lien'];

function feuille_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Remarques');
  if (!sh) {
    sh = ss.insertSheet('Remarques');
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function cleOk_(cle) {
  const k = PropertiesService.getScriptProperties().getProperty('CLE_LECTURE');
  return !!k && cle === k;
}

const txt_ = (v, n) => String(v == null ? '' : v).slice(0, n);

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, erreur: 'json' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = feuille_();
    if (d.action === 'maj') {
      if (!cleOk_(d.cle)) return json_({ ok: false, erreur: 'cle' });
      if (sh.getLastRow() < 2) return json_({ ok: false, erreur: 'introuvable' });
      const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map((r) => String(r[0]));
      const i = ids.indexOf(String(d.id));
      if (i < 0) return json_({ ok: false, erreur: 'introuvable' });
      const row = i + 2;
      if (d.statut) sh.getRange(row, 8).setValue(txt_(d.statut, 20));
      if (d.reponse != null) sh.getRange(row, 9).setValue(txt_(d.reponse, 2000));
      if (d.lien != null) sh.getRange(row, 10).setValue(txt_(d.lien, 300));
      return json_({ ok: true });
    }
    // nouvelle remarque ; un même id n'est enregistré qu'une fois (renvoi après une coupure réseau)
    const id = txt_(d.id, 40);
    if (!id || !String(d.texte || '').trim()) return json_({ ok: false, erreur: 'vide' });
    const last = sh.getLastRow();
    if (last > 1) {
      const recent = sh.getRange(Math.max(2, last - 200), 1, Math.min(last - 1, 201), 1).getValues().map((r) => String(r[0]));
      if (recent.indexOf(id) >= 0) return json_({ ok: true, deja: true });
    }
    // une cellule qui commence par = + - @ serait lue comme une formule : on la préfixe d'une apostrophe
    const cell = (v, n) => { const s = txt_(v, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    sh.appendRow([id, cell(d.cree, 40), cell(d.section, 120), cell(d.lieu, 300), cell(d.texte, 5000),
      cell(d.version, 20), cell(d.appareil, 200), 'nouvelle', '', '']);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!cleOk_(p.cle)) return json_({ ok: false, erreur: 'cle' });
  const sh = feuille_();
  const n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, COLS.length).getValues() : [];
  let out = rows.map((r) => Object.fromEntries(COLS.map((c, i) => [c, r[i] instanceof Date ? r[i].toISOString() : r[i]])));
  if (p.statut) out = out.filter((r) => r.statut === p.statut);
  return json_({ ok: true, remarques: out });
}
