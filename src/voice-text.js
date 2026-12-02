// Texte de narration : nettoyage, prononciation et clé de l'enregistrement préenregistré.
// Partagé par l'application (lecture) et par tools/narration-texts.mjs (génération des MP3) :
// une même phrase donne toujours la même clé, donc le même fichier assets/voix/<clé>.mp3.

// Texte lisible : sans emojis ni symboles décoratifs
export function clean(t) {
  return String(t || '').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '')
    .replace(/≈/g, 'environ').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

// Pour la synthèse : unités en toutes lettres, MAJUSCULES d'insistance en minuscules
export function forVoice(t) {
  return t
    .replace(/(\d)\s*km\/h/g, '$1 kilomètres-heure')
    .replace(/(\d)\s*m\/s²/g, '$1 mètres par seconde carrée')
    .replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g, (x, d, u) => `${d} ${{ kg: 'kilos', cm: 'centimètres', mm: 'millimètres', m: 'mètres' }[u]}`)
    .replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g, (w) => (/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(w) ? w : w.toLowerCase()))
    .replace(/…/g, '.');
}

// Clé stable (FNV-1a 32 bits) du texte nettoyé
export function voiceKey(t) {
  const s = clean(t);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
