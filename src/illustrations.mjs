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

export const illustration = (name) => (SCENES[name] || SCENES.protection)();
export default SCENES;
