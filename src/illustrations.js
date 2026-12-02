// Illustrations (SVG intégré, animé en CSS) des rubriques de la section Sécurité.
// Une illustration par rubrique de THEORY, dans le même ordre (clé = titre de la rubrique).

const Y = '#f5b800', DK = '#2b2f35', GR = '#7d848c', LT = '#c9d3dd', CY = '#00e5ff', RD = '#e74c3c', GN = '#2ecc71', WD = '#b0814f';

// Chariot vu de côté, tourné vers la droite ; origine = sol, arrière du chariot.
// forkY : hauteur des fourches (px) ; load : boîte sur les fourches ; cls : classe du groupe des fourches.
function forklift({ forkY = 4, load = true, loadH = 22, tilt = 0, forkCls = '', loadColor = WD } = {}) {
  return `
    <circle cx="18" cy="-12" r="11" fill="#1d1f22"/><circle cx="18" cy="-12" r="4.5" fill="${Y}"/>
    <rect x="0" y="-46" width="22" height="32" rx="3" fill="#3a3f45"/>
    <rect x="18" y="-42" width="64" height="28" rx="3" fill="${Y}"/>
    <rect x="34" y="-58" width="13" height="16" rx="2" fill="${DK}"/>
    <path d="M30 -42 L30 -88 M76 -42 L72 -88 M26 -88 L78 -88" stroke="${Y}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="-14" r="14" fill="#1d1f22"/><circle cx="70" cy="-14" r="6" fill="${Y}"/>
    <rect x="84" y="-96" width="7" height="92" fill="${GR}"/>
    <g class="${forkCls}"><g transform="translate(0 ${-forkY}) rotate(${-tilt} 91 -4)">
      <rect x="90" y="-34" width="4" height="30" fill="${DK}"/>
      <rect x="90" y="-6" width="38" height="4" fill="${LT}"/>
      ${load ? `<rect x="96" y="${-6 - loadH}" width="30" height="${loadH}" rx="1.5" fill="${loadColor}" stroke="#7a5630"/>
` : ''}
    </g></g>`;
}

const svg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 160" role="img" aria-label="${label}">${body}</svg>`;

export const THEORY_ILLUS = {
  'Cadre légal (Québec)': svg(`
    <rect x="22" y="18" width="120" height="82" rx="8" fill="#26313e" stroke="${Y}" stroke-width="2"/>
    <rect x="34" y="30" width="26" height="30" rx="3" fill="#3b4652"/>
    <circle cx="47" cy="40" r="6" fill="${LT}"/><path d="M37 58 Q47 46 57 58" fill="${LT}"/>
    <text x="68" y="40" fill="${LT}" font-size="10" font-weight="700">CARISTE</text>
    <text x="68" y="53" fill="${LT}" font-size="8">Formation</text>
    <text x="68" y="63" fill="${LT}" font-size="8">théorie + pratique</text>
    <text x="34" y="88" fill="${Y}" font-size="9" font-weight="700">RSST art. 256.3</text>
    <path class="th-draw" d="M112 78 l8 8 l16 -18" stroke="${GN}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(156 104)">
      <rect x="-8" y="-6" width="30" height="12" rx="2" fill="#ff7a00"/>
      <rect class="th-buckle" x="22" y="-8" width="16" height="16" rx="3" fill="${GR}" stroke="${LT}"/>
      <rect x="38" y="-6" width="30" height="12" rx="2" fill="#ff7a00"/>
      <text x="-8" y="26" fill="${LT}" font-size="9">Ceinture : art. 256.1</text>
    </g>
    <text x="22" y="150" fill="${LT}" font-size="9">CSA B335-15 : formation, inspection</text>`, 'Carte de formation du cariste et ceinture de sécurité'),

  'Stabilité': svg(`
    <text x="4" y="12" fill="${LT}" font-size="8">Vue de dessus</text>
    <text x="4" y="24" fill="${GN}" font-size="9" font-weight="700">Triangle de</text><text x="4" y="35" fill="${GN}" font-size="9" font-weight="700">stabilité</text>
    <rect x="101" y="6" width="8" height="26" fill="${LT}"/><rect x="131" y="6" width="8" height="26" fill="${LT}"/>
    <text x="146" y="16" fill="${LT}" font-size="8">AVANT</text>
    <rect x="70" y="32" width="100" height="106" rx="10" fill="rgba(245,184,0,.08)" stroke="${Y}" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="60" y="38" width="14" height="24" rx="3" fill="#3a3f45" stroke="${LT}"/><rect x="166" y="38" width="14" height="24" rx="3" fill="#3a3f45" stroke="${LT}"/>
    <!-- sculptures des pneus avant qui défilent : le chariot roule -->
    <path class="th-tread" d="M67 40 V60 M173 40 V60" stroke="#9aa3ad" stroke-width="9" stroke-dasharray="2 3"/>
    <!-- roue arrière directrice qui braque : c'est le virage qui déplace le centre de gravité -->
    <g class="th-steer"><rect x="113" y="116" width="14" height="20" rx="3" fill="#3a3f45" stroke="${LT}"/>
      <path class="th-tread" d="M120 118 V134" stroke="#9aa3ad" stroke-width="9" stroke-dasharray="2 3"/></g>
    <g class="th-turn">
      <path d="M44 134 Q42 108 24 96" stroke="${CY}" stroke-width="2.5" fill="none" marker-end="url(#th-turnarr)"/>
      <text x="4" y="144" fill="${CY}" font-size="8" font-weight="700">virage à</text><text x="4" y="153" fill="${CY}" font-size="8" font-weight="700">gauche</text>
    </g>
    <defs><marker id="th-turnarr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker></defs>
    <path d="M67 50 L173 50 L120 126 Z" fill="rgba(46,204,113,.16)" stroke="${GN}" stroke-width="2"/>
    <text x="40" y="76" fill="${LT}" font-size="7" text-anchor="middle">roue</text><text x="40" y="84" fill="${LT}" font-size="7" text-anchor="middle">avant</text>
    <text x="120" y="152" fill="${LT}" font-size="8" text-anchor="middle">pivot de l'essieu arrière</text>
    <g class="th-cg"><circle cx="0" cy="0" r="7" fill="${Y}" stroke="${DK}" stroke-width="2"/><path d="M-7 0 H7 M0 -7 V7" stroke="${DK}" stroke-width="2"/></g>
    <text x="184" y="90" fill="${Y}" font-size="8">centre de</text><text x="184" y="100" fill="${Y}" font-size="8">gravité</text>`, 'Triangle de stabilité et centre de gravité'),

  'Centre de gravité et renversement': svg(`
    <line x1="0" y1="140" x2="240" y2="140" stroke="${GR}" stroke-width="2"/>
    <g transform="translate(40 140)">${forklift({ forkY: 6, forkCls: 'th-lift' })}
      <g class="th-cgup"><circle cx="60" cy="-46" r="6" fill="${Y}" stroke="${DK}" stroke-width="2"/><path d="M54 -46 H66 M60 -52 V-40" stroke="${DK}" stroke-width="2"/></g>
    </g>
    <path d="M18 128 V40" stroke="${CY}" stroke-width="2" marker-end="url(#th-arr)"/>
    <defs><marker id="th-arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker></defs>
    <text x="6" y="30" fill="${CY}" font-size="9">h ↑</text>
    <text x="140" y="18" fill="${LT}" font-size="9">Lever la charge</text><text x="140" y="29" fill="${LT}" font-size="9">fait monter le</text><text x="140" y="40" fill="${LT}" font-size="9">centre de gravité :</text><text x="140" y="51" fill="${RD}" font-size="9" font-weight="700">moins stable</text>`, 'Centre de gravité qui monte quand on lève la charge'),

  'Quai de chargement et remorque': svg(`
    <rect x="0" y="96" width="92" height="64" fill="#4a525c"/>
    <text x="8" y="152" fill="${LT}" font-size="8">QUAI</text>
    <rect x="128" y="52" width="112" height="56" fill="#cfd4da" stroke="#9aa3ad"/>
    <text x="150" y="80" fill="${DK}" font-size="9" font-weight="700">REMORQUE</text>
    <line x1="92" y1="132" x2="240" y2="132" stroke="${GR}" stroke-width="2"/>
    <!-- remorque réelle : essieux tandem près de l'arrière (porte à ~1,5 m du premier essieu), cale du côté opposé au quai -->
    <rect x="146" y="108" width="50" height="6" fill="#5b6672"/>
    <circle cx="159" cy="120" r="11" fill="#2b2f35" stroke="${LT}" stroke-width="1.5"/><circle cx="159" cy="120" r="4" fill="${GR}"/>
    <circle cx="184" cy="120" r="11" fill="#2b2f35" stroke="${LT}" stroke-width="1.5"/><circle cx="184" cy="120" r="4" fill="${GR}"/>
    <path d="M195 131 L207 131 L195 121 Z" fill="${Y}" stroke="${DK}"/>
    <text x="203" y="146" fill="${Y}" font-size="7">cale</text>
    <rect x="128" y="108" width="8" height="18" fill="${GR}"/><path d="M128 112 h-10 v8 h10" stroke="${RD}" stroke-width="4" fill="none"/>
    <g class="th-leveler"><rect x="88" y="94" width="44" height="5" rx="1" fill="${GR}"/></g>
    <rect x="54" y="40" width="26" height="40" rx="3" fill="${DK}" stroke="${GR}"/>
    <circle cx="67" cy="52" r="6" fill="#5a1e1e"/><circle class="th-blink" cx="67" cy="68" r="6" fill="${GN}"/>
    <text x="4" y="22" fill="${LT}" font-size="9">Retenue engagée + voyant VERT,</text><text x="4" y="33" fill="${LT}" font-size="9">niveleur appuyé, puis entrer</text>`, 'Remorque retenue au quai, voyant vert et niveleur'),

  'Pentes et rampes': svg(`
    <path d="M0 150 L240 150 L240 74 Z" fill="#4a525c"/>
    <!-- le chariot reste tourné vers le haut de la pente (charge en amont) : il monte en avançant
         (flèche derrière lui, qui le pousse vers le haut), puis redescend en reculant (flèche devant,
         qui le pousse vers le bas) ; seule la flèche et la ligne de la phase en cours sont visibles -->
    <g class="th-climb">
      <g transform="translate(46 141) rotate(-17.6) scale(.72)">${forklift({ forkY: 4 })}</g>
      <path class="th-up" d="M8 136 l24 -8" stroke="${GN}" stroke-width="3" marker-end="url(#th-upm)"/>
      <path class="th-down" d="M176 88 l-24 8" stroke="${CY}" stroke-width="3" marker-end="url(#th-dnm)"/>
    </g>
    <defs>
      <marker id="th-upm" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${GN}"/></marker>
      <marker id="th-dnm" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker>
    </defs>
    <text x="4" y="16" fill="${Y}" font-size="10" font-weight="700">Charge toujours EN AMONT</text>
    <text class="th-up" x="4" y="30" fill="${GN}" font-size="9" font-weight="700">▲ Montée : marche avant</text>
    <text class="th-down" x="4" y="42" fill="${CY}" font-size="9" font-weight="700">▼ Descente : marche arrière</text>`, 'Chariot chargé qui monte une rampe, charge en amont'),

  'Charges longues, instables et accessoires': svg(`
    <text x="4" y="12" fill="${LT}" font-size="9" font-weight="700">Charge longue</text>
    <text x="4" y="23" fill="${LT}" font-size="7">vue de dessus</text>
    <rect x="112" y="24" width="10" height="30" fill="${GR}"/><rect x="112" y="112" width="10" height="30" fill="${GR}"/>
    <text x="108" y="152" fill="${LT}" font-size="7">porte</text>
    <g class="th-swing">
      <rect x="20" y="66" width="44" height="34" rx="5" fill="${Y}"/>
      <rect x="64" y="70" width="22" height="5" fill="${LT}"/><rect x="64" y="91" width="22" height="5" fill="${LT}"/>
      <rect x="78" y="32" width="10" height="102" rx="2" fill="${WD}" stroke="#7a5630"/>
      <path d="M83 32 l10 -6 v10 Z M83 134 l10 6 v-10 Z" fill="${RD}"/>
    </g>
    <path d="M96 83 h10" stroke="${CY}" stroke-width="2" marker-end="url(#th-go)"/>
    <defs><marker id="th-go" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker></defs>
    <line x1="130" y1="4" x2="130" y2="156" stroke="${GR}" stroke-width="1" opacity=".4"/>
    <text x="140" y="12" fill="${LT}" font-size="9" font-weight="700">Charge instable</text>
    <line x1="132" y1="140" x2="236" y2="140" stroke="${GR}" stroke-width="2"/>
    <rect x="150" y="134" width="70" height="6" fill="${WD}"/>
    <g class="th-wobble">
      <rect x="154" y="112" width="28" height="22" fill="#c49a63" stroke="#7a5630"/><rect x="184" y="112" width="28" height="22" fill="#c49a63" stroke="#7a5630"/>
      <rect x="160" y="90" width="28" height="22" fill="#c49a63" stroke="#7a5630"/><rect x="186" y="90" width="26" height="22" fill="#c49a63" stroke="#7a5630"/>
      <rect x="168" y="68" width="30" height="22" fill="#c49a63" stroke="#7a5630"/>
    </g>
    <text x="140" y="56" fill="${RD}" font-size="8" font-weight="700">non filmée : à refaire</text>`, 'Charge longue avec drapeaux et charge instable qui oscille'),

  'Propane, batteries et levage de personnes': svg(`
    <g transform="translate(10 30)">
      <rect x="6" y="14" width="44" height="74" rx="18" fill="#e8e8e8"/><rect x="20" y="4" width="16" height="12" rx="2" fill="${GR}"/>
      <circle cx="28" cy="2" r="5" fill="${RD}"/>
      <text x="0" y="104" fill="${LT}" font-size="8">Propane : aire</text><text x="0" y="114" fill="${LT}" font-size="8">désignée, gants</text>
    </g>
    <g transform="translate(84 46)">
      <rect x="0" y="16" width="64" height="44" rx="4" fill="#2e86c1"/><rect x="10" y="8" width="10" height="8" fill="${GR}"/><rect x="44" y="8" width="10" height="8" fill="${GR}"/>
      <text x="16" y="44" fill="#fff" font-size="12" font-weight="700">+ −</text>
      <circle class="th-bubble" cx="22" cy="0" r="4" fill="none" stroke="${CY}"/><circle class="th-bubble b2" cx="44" cy="0" r="3" fill="none" stroke="${CY}"/>
      <text x="0" y="78" fill="${LT}" font-size="8">Batterie : poste</text><text x="0" y="88" fill="${LT}" font-size="8">ventilé (hydrogène)</text>
    </g>
    <!-- plateforme de travail posée sur les fourches, personne debout, harnais attaché au point d'ancrage -->
    <g transform="translate(166 14)">
      <rect x="0" y="0" width="5" height="104" fill="${GR}"/>
      <rect x="5" y="100" width="62" height="3" fill="${LT}"/>
      <!-- personne : jambes et bottes sur le plancher, corps avec harnais, bras au garde-corps, tête et casque -->
      <rect x="31" y="52" width="5" height="40" rx="1.5" fill="#2c4a7a"/><rect x="37" y="52" width="5" height="40" rx="1.5" fill="#2c4a7a"/>
      <rect x="30" y="90" width="7" height="4" rx="1" fill="#1d1f22"/><rect x="36" y="90" width="7" height="4" rx="1" fill="#1d1f22"/>
      <rect x="30" y="28" width="13" height="25" rx="3" fill="#ff7a00"/>
      <path d="M31 30 L42 50 M42 30 L31 50" stroke="#1d1f22" stroke-width="1.6"/>
      <path d="M31 31 L22 42 M42 31 L51 42" stroke="#ff7a00" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="36.5" cy="20" r="6" fill="#e0b98f"/><path d="M30 18 Q36.5 9 43 18 Z" fill="${Y}" stroke="#b08000"/>
      <!-- longe : du dos du harnais au point d'ancrage de la plateforme -->
      <path d="M42 30 Q56 26 60 38" stroke="${RD}" stroke-width="2" fill="none"/><circle cx="60" cy="40" r="2.5" fill="none" stroke="${RD}" stroke-width="1.5"/>
      <!-- plateforme : plancher, plinthe, montants, garde-corps et lisse intermédiaire -->
      <rect x="8" y="94" width="58" height="6" fill="${Y}"/>
      <rect x="8" y="86" width="58" height="8" fill="none" stroke="${Y}" stroke-width="2"/>
      <rect x="8" y="40" width="3" height="54" fill="${Y}"/><rect x="63" y="40" width="3" height="54" fill="${Y}"/>
      <rect x="8" y="40" width="58" height="3" fill="${Y}"/><rect x="8" y="63" width="58" height="2.5" fill="${Y}"/>
      <text x="-2" y="116" fill="${LT}" font-size="8">Personnes : plate-</text><text x="-2" y="126" fill="${LT}" font-size="8">forme + harnais</text>
    </g>`, 'Bouteille de propane, batterie qui dégage de l\'hydrogène, plateforme de travail avec harnais'),

  'Circulation': svg(`
    <line x1="0" y1="140" x2="240" y2="140" stroke="${GR}" stroke-width="2"/>
    <path class="th-road" d="M0 146 H240" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/>
    <g transform="translate(28 140)">${forklift({ forkY: 8, tilt: 6 })}
      <g class="th-horn"><path d="M84 -70 q8 8 0 16 M90 -74 q12 12 0 24" stroke="${CY}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
      <path d="M140 -2 V-14" stroke="${CY}" stroke-width="1.5"/><text x="143" y="-4" fill="${CY}" font-size="8">10–15 cm</text>
    </g>
    <circle cx="214" cy="34" r="20" fill="#fff" stroke="${RD}" stroke-width="5"/><text x="214" y="38" fill="${DK}" font-size="12" font-weight="800" text-anchor="middle">8</text>
    <text x="198" y="66" fill="${LT}" font-size="8">km/h</text>
    <text x="4" y="16" fill="${LT}" font-size="9">Charge basse, inclinée</text><text x="4" y="27" fill="${LT}" font-size="9">vers l'arrière ; klaxon</text><text x="4" y="38" fill="${LT}" font-size="9">aux intersections</text>`, 'Chariot qui circule charge basse et inclinée vers l\'arrière, klaxon, limite de 8 km/h'),
};
