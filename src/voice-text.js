// Texte de narration : nettoyage, prononciation et clé de l'enregistrement préenregistré.
// Partagé par l'application (lecture) et par tools/narration-texts.mjs (génération des MP3) :
// une même phrase donne toujours la même clé, donc le même fichier assets/voix/<clé>.mp3.

// Texte lisible : sans emojis ni symboles décoratifs
export function clean(t) {
  return String(t || '').replace(/\*\*/g, '').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '')
    .replace(/≈/g, 'environ').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

const LETTRE = { A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'e', F: 'èffe', G: 'jé', H: 'ache', I: 'i', J: 'ji', K: 'ka', L: 'èle', M: 'ème', N: 'ène', O: 'o', P: 'pé', Q: 'ku', R: 'èrre', S: 'èsse', T: 'té', U: 'u', V: 'vé', W: 'double vé', X: 'ixe', Y: 'i grec', Z: 'zède' };

// Pour la synthèse : unités en toutes lettres, MAJUSCULES d'insistance en minuscules
export function forVoice(t) {
  return t
    // références de loi entre parenthèses (RSST, CSA, CSTC = Code de sécurité pour les travaux de construction) :
    // affichées à l'écran, pas dites par la voix
    .replace(/\s*\((?:RSST|LSST|CSA|CSTC|art\.|article)[^)]*\)/gi, '')
    // « plus » de comparaison (plus votre charge…, plus le chariot…, plus haut) se dit « plu » : la voix disait « pluss »
    .replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g, '$1lu ')
    // « retenu(e) » : la voix avalait le e (« rtenu ») ; « reu » garde la syllabe
    .replace(/\b([Rr])etenu(e?s?)\b/g, '$1eutenu$2')
    // « bon état » se dit avec la liaison (« bon-n-état ») : c'est la prononciation normale. L'ancien
    // remplacement par « bonne condition » faisait dire un calque de l'anglais (critique du 12 décembre) : retiré.
    .replace(/\bdans le bon ordre\b/g, 'dans l\'ordre')
    // km/h se lit « kilomètres à l'heure » (et non « kilomètres-heure », critique du 12 décembre)
    .replace(/(\d)\s*km\/h/g, '$1 kilomètres à l\'heure')
    .replace(/(\d)\s*m\/s²/g, '$1 mètres par seconde carrée')
    // « 3,0 m » (valeur de la plaque, affichée telle quelle) se dit « 3 mètres », pas « trois virgule zéro mètres »
    .replace(/(\d),0(?=\s*(?:kg|cm|mm|m)(?![\wÀ-ÿ]))/g, '$1')
    // norme dite hors parenthèses (Cadre légal) : « CSA bé 335 », pas « CSA B335 » lu d'un bloc
    .replace(/\bCSA B335\b/g, 'CSA bé 335')
    // accueil (texte dicté, demande 142) : une pause après le nom du choix, pour l'entendre comme un nom
    // (« Je découvre », présente… ; « J'utilise déjà », commence…). L'affichage ne change pas.
    .replace(/(« (?:Je découvre|J'utilise déjà) »)(?= [a-zà-ÿ])/g, '$1,')
    .replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g, (x, d, u) => `${d} ${{ kg: 'kilos', cm: 'centimètres', mm: 'millimètres', m: 'mètres' }[u]}`)
    // sigles dits lettre par lettre, sans pause : CNESST (la voix disait « CNES ») ; le E se dit « e », jamais « é » (demande 235)
    .replace(/\bCNESST\b/g, 'cé-ène-euh-esse-esse-té')
    // lettres des touches (« touche M », « touches B, M et P ») : dites par leur nom (la voix lisait « M. » « monsieur »)
    .replace(/\b(touches?) ([A-Z](?:(?:, | et | ou )[A-Z])*)(?![\wÀ-ÿ])/g, (x, w, ls) => `${w} ${ls.replace(/[A-Z]/g, (c) => LETTRE[c])}`)
    .replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g, (w) => (/^(RSST|CSA|CSTC|ÉPI|SIMDUT|CNESST)$/.test(w) ? w : w.toLowerCase()))
    .replace(/…/g, '.');
}

// Clé stable (FNV-1a 32 bits) de la phrase telle qu'elle est DITE (texte nettoyé puis adapté à la voix) :
// si la façon de dire une phrase change, sa clé change et son enregistrement est refait.
export function voiceKey(t) {
  const s = forVoice(clean(t));
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
