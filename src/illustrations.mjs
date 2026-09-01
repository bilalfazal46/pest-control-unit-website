/* =============================================================
   Branded SVG illustrations
   Used to fill the media panels so pages are not walls of text.
   They sit behind the photo slots — the moment a real photo is
   dropped into assets/img/ it renders on top instead.
   ============================================================= */
import { icon } from './icons.mjs';

/* Place one of the 24x24 line icons inside a scene */
const at = (name, x, y, size, color = '#7fbaff', opacity = 1) =>
  icon(name).replace(
    '<svg ',
    `<svg x="${x}" y="${y}" width="${size}" height="${size}" opacity="${opacity}" color="${color}" style="color:${color}" `
  );

/* Small label chip with a leader line */
const chip = (x, y, text, lx, ly) => `
  <line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}" stroke="#7fbaff" stroke-width="1.6" stroke-dasharray="4 4" opacity=".75"/>
  <circle cx="${lx}" cy="${ly}" r="4.5" fill="#28d17c"/>
  <g transform="translate(${x},${y})">
    <rect x="-6" y="-15" width="${8.2 * text.length + 22}" height="30" rx="15"
          fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.22)"/>
    <text x="8" y="5" font-family="'Plus Jakarta Sans','Segoe UI',sans-serif" font-weight="700"
          font-size="15" fill="#e8f1fb">${text}</text>
  </g>`;

const defs = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b3a66"/>
      <stop offset="1" stop-color="#0a1a2b"/>
    </linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgba(255,255,255,.10)"/>
      <stop offset="1" stop-color="rgba(255,255,255,.03)"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgba(63,149,245,.35)"/>
      <stop offset="1" stop-color="rgba(63,149,245,0)"/>
    </linearGradient>
  </defs>`;

/* ---------- 1. Where we treat a house (cutaway) ---------------------- */
const houseZones = () => `
<svg class="illo" viewBox="0 0 760 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${defs}
  <rect width="760" height="570" fill="url(#sky)"/>
  <g opacity=".18" stroke="#7fbaff" stroke-width="1">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="760" y2="${i * 70}"/>`).join('')}
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 76}" y1="0" x2="${i * 76}" y2="570"/>`).join('')}
  </g>

  <!-- ground -->
  <path d="M0 470h760v100H0Z" fill="rgba(18,160,94,.16)"/>
  <line x1="0" y1="470" x2="760" y2="470" stroke="#28d17c" stroke-width="2.5" opacity=".7"/>

  <!-- roof + roof void -->
  <path d="M380 78 90 262v10h580v-10Z" fill="url(#wall)" stroke="#9fc9ff" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="150" y1="262" x2="610" y2="262" stroke="#9fc9ff" stroke-width="2.5" opacity=".8"/>

  <!-- walls + floor -->
  <path d="M150 262h460v168H150Z" fill="url(#wall)" stroke="#9fc9ff" stroke-width="3.5"/>
  <line x1="380" y1="262" x2="380" y2="430" stroke="#9fc9ff" stroke-width="2" opacity=".55"/>

  <!-- subfloor -->
  <path d="M150 430h460v40H150Z" fill="rgba(255,255,255,.04)" stroke="#9fc9ff" stroke-width="2.5"/>
  <g stroke="#9fc9ff" stroke-width="2" opacity=".5">
    <line x1="210" y1="430" x2="210" y2="470"/><line x1="290" y1="430" x2="290" y2="470"/>
    <line x1="470" y1="430" x2="470" y2="470"/><line x1="550" y1="430" x2="550" y2="470"/>
  </g>

  <!-- kitchen units -->
  <rect x="176" y="352" width="120" height="58" rx="7" fill="rgba(255,255,255,.09)" stroke="#9fc9ff" stroke-width="2"/>
  <line x1="236" y1="352" x2="236" y2="410" stroke="#9fc9ff" stroke-width="1.6" opacity=".6"/>
  <rect x="316" y="368" width="42" height="42" rx="6" fill="rgba(255,255,255,.07)" stroke="#9fc9ff" stroke-width="1.8"/>

  <!-- perimeter barrier -->
  <path d="M96 470v-24h568v24" fill="none" stroke="#28d17c" stroke-width="3" stroke-dasharray="9 8"/>

  <!-- pests in their zones -->
  ${at('rodent', 300, 180, 46, '#9fc9ff')}
  ${at('cockroach', 430, 350, 40, '#9fc9ff')}
  ${at('spider', 596, 286, 36, '#9fc9ff')}
  ${at('termite', 344, 430, 34, '#9fc9ff')}
  ${at('ant', 664, 432, 34, '#28d17c')}

  <!-- labels -->
  ${chip(470, 140, 'Roof void', 344, 200)}
  ${chip(40, 330, 'Kitchen', 176, 366)}
  ${chip(602, 248, 'Wall cavity', 610, 330)}
  ${chip(40, 402, 'Subfloor', 300, 448)}
</svg>`;

/* ---------- 2. Commercial premises ------------------------------------ */
const commercialZones = () => `
<svg class="illo" viewBox="0 0 760 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${defs}
  <rect width="760" height="570" fill="url(#sky)"/>
  <g opacity=".16" stroke="#7fbaff" stroke-width="1">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="760" y2="${i * 70}"/>`).join('')}
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 76}" y1="0" x2="${i * 76}" y2="570"/>`).join('')}
  </g>

  <path d="M0 486h760v84H0Z" fill="rgba(18,160,94,.14)"/>
  <line x1="0" y1="486" x2="760" y2="486" stroke="#28d17c" stroke-width="2.5" opacity=".7"/>

  <!-- building -->
  <path d="M150 120h380v366H150Z" fill="url(#wall)" stroke="#9fc9ff" stroke-width="3.5"/>
  <path d="M150 120h380v46H150Z" fill="rgba(63,149,245,.22)" stroke="#9fc9ff" stroke-width="3"/>
  <g stroke="#9fc9ff" stroke-width="2" opacity=".65">
    <line x1="150" y1="250" x2="530" y2="250"/>
    <line x1="150" y1="368" x2="530" y2="368"/>
  </g>
  <!-- windows -->
  <g fill="rgba(255,255,255,.08)" stroke="#9fc9ff" stroke-width="1.8">
    <rect x="180" y="198" width="72" height="34" rx="5"/>
    <rect x="272" y="198" width="72" height="34" rx="5"/>
    <rect x="364" y="198" width="72" height="34" rx="5"/>
    <rect x="180" y="292" width="72" height="46" rx="5"/>
    <rect x="272" y="292" width="72" height="46" rx="5"/>
  </g>
  <!-- entry -->
  <rect x="386" y="404" width="86" height="82" rx="6" fill="rgba(255,255,255,.1)" stroke="#9fc9ff" stroke-width="2.4"/>
  <!-- bins / waste area -->
  <g fill="rgba(255,255,255,.07)" stroke="#9fc9ff" stroke-width="2.2">
    <rect x="576" y="396" width="62" height="90" rx="8"/>
    <rect x="650" y="416" width="56" height="70" rx="8"/>
  </g>
  <line x1="576" y1="420" x2="638" y2="420" stroke="#9fc9ff" stroke-width="2"/>

  ${at('cockroach', 292, 400, 40, '#9fc9ff')}
  ${at('rodent', 596, 340, 44, '#9fc9ff')}
  ${at('ant', 196, 424, 32, '#28d17c')}

  ${chip(40, 176, 'Storeroom', 180, 214)}
  ${chip(580, 190, 'Roof &amp; voids', 530, 150)}
  ${chip(40, 398, 'Kitchen', 292, 418)}
  ${chip(576, 352, 'Waste area', 606, 400)}
</svg>`;

/* ---------- 3. Inspection / protection ------------------------------- */
const protectionScene = () => `
<svg class="illo" viewBox="0 0 760 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${defs}
  <rect width="760" height="570" fill="url(#sky)"/>
  <circle cx="380" cy="290" r="230" fill="url(#glow)" opacity=".55"/>
  <g opacity=".16" stroke="#7fbaff" stroke-width="1">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="760" y2="${i * 70}"/>`).join('')}
  </g>

  <!-- shield -->
  <path d="M380 118 236 178v128c0 82 58 144 144 172 86-28 144-90 144-172V178Z"
        fill="rgba(255,255,255,.06)" stroke="#9fc9ff" stroke-width="4" stroke-linejoin="round"/>
  <!-- house inside shield -->
  <path d="M300 320 380 258l80 62v96H300Z" fill="rgba(63,149,245,.2)" stroke="#e8f1fb" stroke-width="3.4" stroke-linejoin="round"/>
  <rect x="352" y="368" width="56" height="48" fill="rgba(255,255,255,.14)" stroke="#e8f1fb" stroke-width="2.4"/>

  <!-- orbit of pests kept outside -->
  <circle cx="380" cy="300" r="268" fill="none" stroke="#28d17c" stroke-width="2.5" stroke-dasharray="10 10" opacity=".65"/>
  ${at('ant', 96, 176, 40, '#7fbaff', '.85')}
  ${at('cockroach', 630, 148, 42, '#7fbaff', '.85')}
  ${at('spider', 92, 430, 40, '#7fbaff', '.85')}
  ${at('rodent', 626, 452, 44, '#7fbaff', '.85')}
  ${at('termite', 366, 40, 38, '#7fbaff', '.85')}
</svg>`;

/* ---------- 4. Melbourne coverage ------------------------------------- */
const melbourneMap = () => `
<svg class="illo" viewBox="0 0 760 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${defs}
  <rect width="760" height="570" fill="url(#sky)"/>
  <g opacity=".2" stroke="#7fbaff" stroke-width="1">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="760" y2="${i * 70}"/>`).join('')}
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 76}" y1="0" x2="${i * 76}" y2="570"/>`).join('')}
  </g>

  <!-- bay -->
  <path d="M300 570c-10-120 40-190 120-236 62-36 120-40 178-24v260Z" fill="rgba(63,149,245,.18)" stroke="#7fbaff" stroke-width="2" opacity=".8"/>

  <!-- rings from the centre -->
  <g fill="none" stroke="#7fbaff" stroke-width="1.8" opacity=".45">
    <circle cx="360" cy="270" r="90"/><circle cx="360" cy="270" r="160"/><circle cx="360" cy="270" r="234"/>
  </g>

  <!-- roads -->
  <g stroke="#9fc9ff" stroke-width="3" opacity=".55" stroke-linecap="round">
    <path d="M360 270 120 96"/><path d="M360 270 640 120"/><path d="M360 270 132 420"/>
    <path d="M360 270 636 400"/><path d="M360 270 360 40"/>
  </g>

  <!-- centre pin -->
  <circle cx="360" cy="270" r="15" fill="#28d17c"/>
  <circle cx="360" cy="270" r="27" fill="none" stroke="#28d17c" stroke-width="3" opacity=".7"/>

  <!-- suburb dots -->
  <g fill="#9fc9ff">
    <circle cx="120" cy="96" r="8"/><circle cx="640" cy="120" r="8"/><circle cx="132" cy="420" r="8"/>
    <circle cx="636" cy="400" r="8"/><circle cx="360" cy="40" r="8"/><circle cx="500" cy="480" r="8"/>
    <circle cx="222" cy="250" r="6"/><circle cx="520" cy="230" r="6"/><circle cx="300" cy="440" r="6"/>
  </g>

  ${chip(30, 140, 'North', 120, 96)}
  ${chip(560, 96, 'East', 640, 120)}
  ${chip(28, 398, 'West', 132, 418)}
  ${chip(556, 372, 'South East', 636, 398)}
  ${chip(268, 392, 'Bayside', 500, 470)}
</svg>`;

const SCENES = {
  house: houseZones,
  commercial: commercialZones,
  protection: protectionScene,
  map: melbourneMap
};


/* ---------- 5. Per-pest scenes ---------------------------------------
   Each service page gets its own picture: the pest itself, large, in the
   setting it is actually found in.
   ------------------------------------------------------------------- */
const B = '#9fc9ff';      // line work
const G = '#28d17c';      // accent

const backdrop = `
  <rect width="760" height="570" fill="url(#sky)"/>
  <circle cx="380" cy="280" r="250" fill="url(#glow)" opacity=".5"/>
  <g opacity=".15" stroke="#7fbaff" stroke-width="1">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="760" y2="${i * 70}"/>`).join('')}
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 76}" y1="0" x2="${i * 76}" y2="570"/>`).join('')}
  </g>`;

/* the setting behind each pest */
const CONTEXTS = {
  ants: `
    <g stroke="${B}" stroke-width="2.6" fill="rgba(255,255,255,.05)">
      <rect x="60" y="392" width="150" height="76" rx="4"/><rect x="216" y="392" width="150" height="76" rx="4"/>
      <rect x="372" y="392" width="150" height="76" rx="4"/><rect x="528" y="392" width="150" height="76" rx="4"/>
    </g>
    <path d="M70 356c120-34 250 26 360-14 70-26 130-10 170 22" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="7 9"/>
    <path d="M556 392c14-26 44-34 66-14" fill="none" stroke="${B}" stroke-width="2.6"/>`,
  cockroach: `
    <g stroke="${B}" stroke-width="2.8" fill="rgba(255,255,255,.06)">
      <rect x="70" y="330" width="230" height="140" rx="8"/><line x1="185" y1="330" x2="185" y2="470"/>
      <rect x="470" y="300" width="220" height="170" rx="8"/>
      <circle cx="580" cy="386" r="42" fill="rgba(255,255,255,.04)"/>
    </g>
    <line x1="40" y1="330" x2="720" y2="330" stroke="${B}" stroke-width="3"/>
    <path d="M300 470h170" stroke="${G}" stroke-width="3" stroke-dasharray="8 8"/>`,
  spider: `
    <path d="M60 96h640" stroke="${B}" stroke-width="3"/>
    <path d="M60 96 200 250 60 250M700 96 560 250 700 250" fill="none" stroke="${B}" stroke-width="2.4" opacity=".7"/>
    <g fill="none" stroke="${B}" stroke-width="1.8" opacity=".8">
      <path d="M60 96 300 300M120 96 300 300M180 96 300 300M60 150 300 300M60 210 300 300"/>
      <path d="M104 140c40 30 74 64 100 108M148 140c30 34 56 70 78 112M84 190c46 26 84 60 116 100"/>
    </g>`,
  rodent: `
    <g stroke="${B}" stroke-width="3" fill="none">
      <path d="M40 190 380 60l340 130"/><path d="M110 190h540v96H110Z" fill="rgba(255,255,255,.05)"/>
      <path d="M180 286v92M320 286v92M460 286v92M600 286v92"/>
      <path d="M60 440h640" stroke-width="3.4"/>
    </g>
    <path d="M602 190v-26h56v26" fill="none" stroke="${G}" stroke-width="3.4"/>`,
  flea: `
    <g stroke="${B}" stroke-width="2.6" fill="rgba(255,255,255,.05)">
      <rect x="440" y="330" width="250" height="120" rx="46"/>
      <rect x="474" y="360" width="182" height="62" rx="28" fill="rgba(255,255,255,.04)"/>
    </g>
    <g stroke="${B}" stroke-width="2" opacity=".65">
      ${Array.from({ length: 16 }, (_, i) => `<line x1="${40 + i * 26}" y1="470" x2="${40 + i * 26}" y2="440"/>`).join('')}
    </g>
    <line x1="30" y1="470" x2="730" y2="470" stroke="${B}" stroke-width="3"/>
    <path d="M60 300c60-16 120-16 180 0" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="7 8"/>`,
  bedbug: `
    <g stroke="${B}" stroke-width="3" fill="rgba(255,255,255,.06)">
      <rect x="90" y="300" width="580" height="130" rx="16"/>
      <rect x="90" y="300" width="580" height="34" rx="16" fill="rgba(63,149,245,.16)"/>
      <path d="M130 430v52M630 430v52"/>
    </g>
    <g stroke="${G}" stroke-width="2.6" stroke-dasharray="7 7">
      <line x1="90" y1="334" x2="670" y2="334"/><line x1="90" y1="398" x2="670" y2="398"/>
    </g>`,
  wasp: `
    <path d="M40 120h680" stroke="${B}" stroke-width="3.4"/>
    <path d="M300 120 380 60l80 60" fill="none" stroke="${B}" stroke-width="3"/>
    <g fill="rgba(255,255,255,.06)" stroke="${B}" stroke-width="2.6">
      <ellipse cx="200" cy="200" rx="66" ry="74"/>
      <path d="M200 126v148M134 200h132" opacity=".55"/>
      <ellipse cx="200" cy="200" rx="34" ry="40" opacity=".5"/>
    </g>
    <path d="M200 274c0 44 20 76 46 104" fill="none" stroke="${G}" stroke-width="2.6" stroke-dasharray="7 8"/>`,
  bee: `
    <g stroke="${B}" stroke-width="3" fill="rgba(255,255,255,.05)">
      <rect x="70" y="150" width="240" height="300" rx="10"/>
      <path d="M70 230h240M70 310h240M70 390h240"/>
    </g>
    <g fill="none" stroke="${G}" stroke-width="2.6">
      <path d="M310 260c60-30 120-30 180 0"/><circle cx="322" cy="238" r="12"/>
    </g>
    <g stroke="${B}" stroke-width="2.4" fill="none" opacity=".8">
      <path d="M520 330c30-52 96-52 126 0-30 52-96 52-126 0Z"/>
    </g>`,
  termite: `
    <g stroke="${B}" stroke-width="3" fill="rgba(255,255,255,.05)">
      <rect x="80" y="120" width="90" height="350" rx="4"/>
      <rect x="600" y="120" width="90" height="350" rx="4"/>
      <rect x="80" y="120" width="610" height="72" rx="4"/>
    </g>
    <path d="M124 470c0-90 8-160 8-236" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <path d="M646 470c0-70-6-120-6-180" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    <line x1="30" y1="470" x2="730" y2="470" stroke="${B}" stroke-width="3.4"/>`,
  possum: `
    <g stroke="${B}" stroke-width="3" fill="none">
      <path d="M40 250 380 100l340 150"/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${130 + i * 76} 214l40-18"/>`).join('')}
      <path d="M110 250h540v70H110Z" fill="rgba(255,255,255,.05)"/>
    </g>
    <path d="M470 250v-30h64v30" fill="none" stroke="${G}" stroke-width="3.6"/>
    <path d="M700 120c-40 60-40 120 0 180" fill="none" stroke="${B}" stroke-width="2.6" opacity=".7"/>`,
  key: `
    <g stroke="${B}" stroke-width="3" fill="rgba(255,255,255,.05)">
      <rect x="90" y="150" width="250" height="310" rx="10"/>
      <path d="M126 220h178M126 280h178M126 340h120"/>
      <rect x="430" y="200" width="240" height="180" rx="12"/>
      <path d="M470 260h160M470 310h100"/>
    </g>
    <circle cx="600" cy="430" r="26" fill="none" stroke="${G}" stroke-width="3.4"/>
    <path d="M622 448 690 512" stroke="${G}" stroke-width="3.4"/>`,
  spray: `
    <g stroke="${B}" stroke-width="3" fill="rgba(255,255,255,.05)">
      <path d="M120 200 380 70l260 130v270H120Z"/>
      <rect x="330" y="330" width="100" height="140" rx="6"/>
    </g>
    <path d="M70 470v-40h620v40" fill="none" stroke="${G}" stroke-width="3.4" stroke-dasharray="9 8"/>`
};

/* scene = backdrop + setting + the pest, large, plus two labels */
const pestScene = (ctxKey, iconName, label1, l1x, l1y, l1tx, l1ty, label2, l2x, l2y, l2tx, l2ty) => () => `
<svg class="illo" viewBox="0 0 760 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${defs}
  ${backdrop}
  ${CONTEXTS[ctxKey] || ''}
  ${at(iconName, 250, 130, 260, '#e8f1fb')}
  ${at(iconName, 90, 90, 70, '#7fbaff', '.55')}
  ${at(iconName, 620, 430, 84, '#7fbaff', '.5')}
  ${chip(l1x, l1y, label1, l1tx, l1ty)}
  ${chip(l2x, l2y, label2, l2tx, l2ty)}
</svg>`;

Object.assign(SCENES, {
  'ant-control':       pestScene('ants', 'ant', 'Trails', 40, 300, 300, 350, 'Nest treated', 470, 402, 620, 430),
  'cockroach-control': pestScene('cockroach', 'cockroach', 'Harbourage', 40, 250, 180, 360, 'Gel baiting', 500, 402, 590, 386),
  'spider-control':    pestScene('spider', 'spider', 'Eaves &amp; webs', 40, 300, 200, 250, 'Redback zones', 470, 402, 620, 456),
  'rodent-control':    pestScene('rodent', 'rodent', 'Roof void', 40, 250, 300, 230, 'Entry points', 470, 402, 630, 176),
  'flea-treatment':    pestScene('flea', 'flea', 'Carpet &amp; bedding', 40, 300, 120, 452, 'Pet areas', 500, 260, 560, 380),
  'bed-bug-treatment': pestScene('bedbug', 'bedbug', 'Seams &amp; frame', 40, 300, 140, 334, 'Follow-up visit', 490, 402, 630, 398),
  'wasp-control':      pestScene('wasp', 'wasp', 'Nest removed', 40, 330, 200, 200, 'Eaves &amp; cavities', 470, 402, 400, 120),
  'bee-removal':       pestScene('bee', 'bee', 'Hive in cavity', 40, 300, 180, 300, 'Relocation first', 470, 402, 580, 330),
  'termite-inspection-treatment': pestScene('termite', 'termite', 'Mud tubes', 40, 300, 128, 380, 'Subfloor &amp; frame', 470, 402, 646, 380),
  'possum-removal':    pestScene('possum', 'possum', 'Roof void', 40, 300, 300, 280, 'Proofing', 500, 402, 500, 226),
  'end-of-lease-pest-control': pestScene('key', 'key', 'Receipt for your agent', 40, 300, 200, 280, 'After the clean', 470, 402, 600, 430),
  'general-pest-control': pestScene('spray', 'spray', 'Inside &amp; out', 40, 300, 300, 250, 'Full perimeter', 470, 402, 640, 440),
  'residential-pest-control': houseZones,
  'commercial-pest-control': commercialZones
});

/* Small motif panel used as a thumbnail on service cards */
export const pestMotif = (iconName) => `
<svg class="motif" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="m-${iconName}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f6fd1"/><stop offset="1" stop-color="#0a2540"/>
    </linearGradient>
  </defs>
  <rect width="320" height="150" fill="url(#m-${iconName})"/>
  <g opacity=".2" stroke="#cfe3fb" stroke-width="1">
    ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${i * 34}" x2="320" y2="${i * 34}"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<line x1="${i * 34}" y1="0" x2="${i * 34}" y2="150"/>`).join('')}
  </g>
  <circle cx="160" cy="76" r="58" fill="rgba(255,255,255,.07)"/>
  ${at(iconName, 108, 24, 104, '#ffffff')}
  ${at(iconName, 22, 96, 40, '#9fc9ff', '.5')}
  ${at(iconName, 262, 16, 34, '#9fc9ff', '.45')}
</svg>`;

export const illustration = (name) => (SCENES[name] || SCENES.protection)();
export default SCENES;
