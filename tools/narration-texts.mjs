// Liste toutes les phrases dites par la narration, avec leur clé d'enregistrement.
// Utilisé par .github/workflows/narration.yml (puis tools/gen-voices.py) pour générer les MP3.
// Usage : node tools/narration-texts.mjs > textes.json
import { THEORY } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { PARTS } from '../src/parts.js';
import { HOME_VOICE, STEPS, slideVoice, GOLDEN_RULES, VOICE_LINES, QUIZ_INVITE, DEMO_VOICE, partVoice, touchVoice, lessonVoice, predictVoice, demoOpenVoice } from '../src/course.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';

const texts = [
  HOME_VOICE,
  ...STEPS.map((s) => s.voice),
  ...THEORY.map((s) => slideVoice({ kind: 'theory', s })),
  ...PARTS.map(partVoice),
  ...PARTS.filter((p) => p.key).map(touchVoice),
  ...GOLDEN_RULES.map((g) => g.v),
  ...Object.values(VOICE_LINES),
  QUIZ_INVITE,
  ...Object.values(DEMO_VOICE),
  ...DEMOS.flatMap((d) => d.phases.flatMap((ph) => ph.segments.flatMap((sg) => [sg.cap, sg.replay]).filter(Boolean))),
  ...DEMOS.map(lessonVoice),
  ...DEMOS.map(predictVoice),
  ...DEMOS.map(demoOpenVoice),
];

const seen = new Map();
for (const t of texts) {
  const c = clean(t);
  if (!c) continue;
  const key = voiceKey(c);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(c) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1) + '\n');
