// Liste toutes les phrases dites par la narration, avec leur clé d'enregistrement.
// Utilisé par .github/workflows/narration.yml (puis tools/gen-voices.py) pour générer les MP3.
// Usage : node tools/narration-texts.mjs > textes.json
import { THEORY } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { PARTS } from '../src/parts.js';
import { HOME_VOICE, STEPS, slideVoice, slideVoiceParts, GOLDEN_RULES, VOICE_LINES, QUIZ_INVITE, DEMO_VOICE, partVoice, touchVoice, lessonVoice, demoOpenVoice } from '../src/course.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';
import { tourTexts } from '../src/tour.js';
import { pilotTexts } from '../src/pilote.js';

const texts = [
  ...HOME_VOICE,
  ...STEPS.flatMap((s) => [s.voice, s.voiceWide]),
  ...THEORY.map((s) => slideVoice({ kind: 'theory', s })),
  ...THEORY.flatMap((s) => slideVoiceParts({ kind: 'theory', s })),
  ...PARTS.map(partVoice),
  ...PARTS.filter((p) => p.key).map(touchVoice),
  ...GOLDEN_RULES.map((g) => g.v),
  ...Object.values(VOICE_LINES),
  QUIZ_INVITE,
  ...Object.values(DEMO_VOICE),
  // démonstrations : présentation, légendes, arrêts sur image (moments clés), à retenir
  ...DEMOS.flatMap((d) => d.phases.flatMap((ph) => ph.segments.map((sg) => sg.cap).filter(Boolean))),
  ...DEMOS.flatMap((d) => (d.stops || []).map((s) => s.say)),
  ...DEMOS.map(lessonVoice),
  ...DEMOS.map(demoOpenVoice),
  // visite guidée de l'écran de conduite
  ...tourTexts(),
  ...pilotTexts(),
  'Démonstration terminée.',
  // test de positionnement, toutes les réponses bonnes (src/main.js, placementResult ; demande 275 : sans pointage)
  'Test terminé. Toutes vos réponses sont bonnes.',
];

const seen = new Map();
for (const t of texts) {
  const c = clean(t);
  if (!c) continue;
  const key = voiceKey(c);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(c) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1) + '\n');
