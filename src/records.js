// ---------------------------------------------------------------------------
// Suivi des résultats : enregistrement local, DOSSIER DE SUIVI exportable (.json)
// que l'élève garde et réimporte pour continuer, et vue « classe » pour
// l'enseignant (import de plusieurs dossiers, export CSV, rapport imprimable).
// Aucune donnée n'est envoyée sur Internet : tout reste dans le navigateur
// ou dans les fichiers que l'élève télécharge.
// ---------------------------------------------------------------------------

import { VERSION } from './version.js';

export const FILE_FORMAT = 'simulateur-chariot-dossier';
export const POSTE_FORMAT = 'simulateur-chariot-poste';   // sauvegarde de tous les élèves d'un poste
const SALT = 'chariot-cfp-v1';

const store = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); return true; } catch { return false; } },
};

// Empreinte simple (FNV-1a 32 bits ×2) : détecte une modification à la main
// du fichier. Ce n'est PAS une protection forte (le code est public).
function fingerprint(str) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 2246822519) >>> 0;
  }
  return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const normName = (s) => String(s || '').trim().replace(/\s+/g, ' ');
const sameName = (a, b) => normName(a).toLowerCase() === normName(b).toLowerCase();

export class Records {
  constructor() {
    this.list = store.get('history', []);
    // migration : anciens résultats sans identifiant
    let changed = false;
    for (const r of this.list) if (!r.id) { r.id = uid(); changed = true; }
    if (changed) store.set('history', this.list);
    this.exported = new Set(store.get('exported', []));
    this.cls = store.get('classe', []); // dossiers importés par l'enseignant
  }

  save() {
    if (!store.set('history', this.list.slice(0, 2000))) return false;
    store.set('exported', [...this.exported]);
    return true;
  }

  add(r) {
    r.id = r.id || uid();
    r.version = r.version || VERSION;
    this.list.unshift(r);
    this.save();
    return r;
  }

  forStudent(name) {
    return this.list.filter((r) => sameName(r.name, name));
  }

  unexported(name) {
    return this.forStudent(name).filter((r) => !this.exported.has(r.id));
  }

  // Résumé par activité : nombre d'essais, meilleur score, dernier score, réussite
  summary(attempts, activities) {
    return activities.map((a) => {
      const tries = attempts.filter((r) => r.activityId === a.id || r.activity === a.title);
      const scored = tries.filter((r) => typeof r.score === 'number');
      const last = tries.slice().sort((x, y) => (x.date < y.date ? 1 : -1))[0];
      return {
        ...a,
        tries: tries.length,
        best: scored.length ? Math.max(...scored.map((r) => r.score)) : null,
        last: last ? last.score : null,
        lastDate: last ? last.date : null,
        passed: tries.some((r) => r.passed),
      };
    });
  }

  buildFile(name) {
    const attempts = this.forStudent(name).slice().sort((a, b) => (a.date < b.date ? -1 : 1));
    const body = { student: normName(name), attempts };
    return {
      format: FILE_FORMAT,
      formatVersion: 1,
      appVersion: VERSION,
      exportedAt: new Date().toISOString(),
      ...body,
      checksum: fingerprint(JSON.stringify(body) + SALT),
    };
  }

  markExported(name) {
    for (const r of this.forStudent(name)) this.exported.add(r.id);
    this.save();
  }

  static verify(data) {
    if (!data || data.format !== FILE_FORMAT || !Array.isArray(data.attempts)) return 'invalid';
    const body = { student: data.student, attempts: data.attempts };
    return fingerprint(JSON.stringify(body) + SALT) === data.checksum ? 'ok' : 'modified';
  }

  // Import par l'élève : fusionne les essais du fichier dans ce poste (sans doublons)
  importStudent(data) {
    const status = Records.verify(data);
    if (status === 'invalid') throw new Error('Ce fichier n\'est pas un dossier de suivi du simulateur.');
    const ids = new Set(this.list.map((r) => r.id));
    let added = 0;
    for (const r of data.attempts) {
      if (!r.id || ids.has(r.id)) { if (r.id) this.exported.add(r.id); continue; }
      this.list.push({ ...r, name: data.student });
      this.exported.add(r.id);
      ids.add(r.id);
      added++;
    }
    this.list.sort((a, b) => (a.date < b.date ? 1 : -1));
    this.save();
    return { added, total: data.attempts.length, status, student: data.student };
  }

  // Import par l'enseignant : dossiers de toute la classe (gardés séparément)
  importClass(data) {
    const status = Records.verify(data);
    if (status === 'invalid') throw new Error('fichier non reconnu');
    const i = this.cls.findIndex((d) => sameName(d.student, data.student));
    const entry = { student: normName(data.student), exportedAt: data.exportedAt, appVersion: data.appVersion, status, attempts: data.attempts };
    if (i >= 0) {
      // on garde l'union des essais (un élève peut remettre plusieurs fichiers)
      const ids = new Set(this.cls[i].attempts.map((r) => r.id));
      entry.attempts = [...this.cls[i].attempts, ...data.attempts.filter((r) => !ids.has(r.id))];
      if (this.cls[i].status === 'modified') entry.status = 'modified';
      this.cls[i] = entry;
    } else this.cls.push(entry);
    this.cls.sort((a, b) => a.student.localeCompare(b.student, 'fr'));
    store.set('classe', this.cls);
    return entry;
  }

  clearClass() { this.cls = []; store.set('classe', []); }

  // Élèves dont des résultats sont enregistrés sur ce poste (regroupés par nom)
  localStudents() {
    const map = new Map();
    for (const r of this.list) {
      const n = normName(r.name) || '(sans nom)';
      const k = n.toLowerCase();
      if (!map.has(k)) map.set(k, { student: n, attempts: [], status: 'ok' });
      map.get(k).attempts.push(r);
    }
    return [...map.values()].sort((a, b) => a.student.localeCompare(b.student, 'fr'));
  }

  // Sauvegarde du poste : un dossier signé par élève, dans un seul fichier
  buildPoste() {
    const students = this.localStudents().filter((d) => d.student !== '(sans nom)').map((d) => this.buildFile(d.student));
    return { format: POSTE_FORMAT, formatVersion: 1, appVersion: VERSION, exportedAt: new Date().toISOString(), students };
  }

  clearLocal() {
    this.list = [];
    this.exported = new Set();
    this.save();
  }
}

export function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function readFiles(files) {
  return Promise.all([...files].map((f) => f.text().then((t) => {
    try { return { name: f.name, data: JSON.parse(t) }; } catch { return { name: f.name, error: 'JSON illisible' }; }
  })));
}

export function slug(s) {
  return normName(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'eleve';
}

export function csvLine(arr) {
  return arr.map((s) => `"${String(s ?? '').replace(/"/g, '""')}"`).join(';');
}
