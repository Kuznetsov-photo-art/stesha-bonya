// «Стеша и Боня: тайна волшебного леса» — глава 1 «Светящийся камень»
// Всё нарисовано в SVG прямо здесь: герои лежат в <defs>, сцена собирается из них.
'use strict';

const $ = (s) => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ——— краски
const SKIN = '#f6d3b9', SKIN2 = '#efc4a4';

// ——— герои: у каждого начало координат — между ступнями
const DEFS = `
<linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#7aa6e0"/><stop offset=".55" stop-color="#f4c7b0"/><stop offset="1" stop-color="#ffd9a0"/>
</linearGradient>
<linearGradient id="g-lawn" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f6f9ff"/><stop offset="1" stop-color="#cfdcf0"/>
</linearGradient>
<linearGradient id="g-hair-mom" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#9a4f26"/><stop offset=".6" stop-color="#b8692f"/><stop offset="1" stop-color="#ddaa64"/>
</linearGradient>
<radialGradient id="g-glow"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#9ff3ff" stop-opacity=".9"/><stop offset="1" stop-color="#7be0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="g-portal"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#c79bff"/><stop offset=".8" stop-color="#6a4bd6"/><stop offset="1" stop-color="#6a4bd6" stop-opacity="0"/></radialGradient>
<radialGradient id="g-sun"><stop offset="0" stop-color="#fff6d6"/><stop offset=".5" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<pattern id="p-dress" width="7" height="7" patternUnits="userSpaceOnUse">
  <rect width="7" height="7" fill="#fff8f5"/><circle cx="2" cy="2" r="1.1" fill="#f19ab0"/><circle cx="5.5" cy="5.5" r="1" fill="#f6b6c6"/>
</pattern>
<pattern id="p-sweater" width="8" height="8" patternUnits="userSpaceOnUse">
  <rect width="8" height="8" fill="#3d3e47"/>
  <path d="M4,1.5V6.5M1.5,4H6.5M2.3,2.3L5.7,5.7M5.7,2.3L2.3,5.7" stroke="#e9e9ee" stroke-width=".7"/>
</pattern>
<pattern id="p-plaid" width="10" height="10" patternUnits="userSpaceOnUse">
  <rect width="10" height="10" fill="#f7cdd6"/><rect width="5" height="10" fill="#fbe2e8"/><rect width="10" height="3" fill="#e996aa" opacity=".55"/>
</pattern>

<g id="ch-stesha"><g transform="scale(.231) translate(-95,-528)">
  <image href="assets/heroes/stesha.png" width="191" height="528"/>
  <path d="M54,452 h40 v66 q-20,10 -42,4 Z" fill="#f4eef8" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><path d="M98,452 h50 l10,70 q-32,8 -60,-4 Z" fill="#f4eef8" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M54,462 h40 M98,462 h40" stroke="#e57a98" stroke-width="5"/>
  <path d="M48,178 Q95,168 144,178 L156,232 Q186,320 184,408 Q95,428 10,408 Q6,320 36,232 Z" fill="#ef7f9f" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M14,404 Q95,424 180,404" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none"/>
  <path d="M95,182 V412" stroke="#d9668a" stroke-width="3"/>
  <circle cx="84" cy="230" r="5" fill="#fff"/><circle cx="84" cy="280" r="5" fill="#fff"/><circle cx="84" cy="330" r="5" fill="#fff"/>
  <path d="M42,192 Q22,270 26,336" stroke="#3b2a22" stroke-width="36" stroke-linecap="round" fill="none"/><path d="M42,192 Q22,270 26,336" stroke="#ef7f9f" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M150,192 Q172,270 168,336" stroke="#3b2a22" stroke-width="36" stroke-linecap="round" fill="none"/><path d="M150,192 Q172,270 168,336" stroke="#ef7f9f" stroke-width="30" stroke-linecap="round" fill="none"/>
  <path d="M14,330 h26 M156,330 h26" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path d="M62,158 Q95,174 130,158 L134,186 Q95,200 58,186 Z" fill="#ffd34d" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><path d="M108,184 L126,184 L130,250 L110,250 Z" fill="#f5c331" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M110,236 h20 M110,244 h20" stroke="#e9a91f" stroke-width="3"/>
  <path d="M44,86 Q38,18 95,14 Q152,18 148,86 Z" fill="#e94f6f" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M68,24 V80 M95,16 V80 M122,24 V80" stroke="#d63c5d" stroke-width="4"/>
  <path d="M38,70 Q95,60 154,70 L154,94 Q95,84 38,94 Z" fill="#fff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><circle cx="95" cy="10" r="20" fill="#fff" stroke="#3b2a22" stroke-width="3"/>
</g></g>

<g id="ch-bonya"><g class="bob"><g transform="scale(-.204,.204) translate(-182,-323)">
  <image href="assets/heroes/bonya.png" width="311" height="323"/>
  <path d="M58,148 Q118,182 196,142 L204,170 Q120,212 56,176 Z" fill="#e23b3b" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M62,162 Q118,194 198,156" stroke="#2f8a4a" stroke-width="6" fill="none"/>
  <path d="M60,40 Q80,-34 170,-26 Q150,0 166,36 Z" fill="#e23b3b" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M52,30 Q112,14 176,30 L174,54 Q112,38 54,56 Z" fill="#fff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><circle cx="172" cy="-26" r="16" fill="#fff" stroke="#3b2a22" stroke-width="3"/>
</g></g></g>

<g id="ch-dad"><g transform="scale(.242) translate(-109,-694)">
  <image href="assets/heroes/dad.png" width="218" height="694"/>
  <path d="M38,626 h64 v44 q0,22 -20,22 h-48 q-10,0 -6,-16 Z" fill="#5a3b2a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><path d="M122,626 h64 l26,48 q4,20 -10,20 h-68 q-12,0 -12,-14 Z" fill="#5a3b2a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M38,640 h64 M122,640 h64" stroke="#e9dccb" stroke-width="10"/>
  <path d="M44,190 Q22,290 34,388" stroke="#3b2a22" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M44,190 Q22,290 34,388" stroke="#3f6fb0" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M176,190 Q200,290 194,388" stroke="#3b2a22" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M176,190 Q200,290 194,388" stroke="#3f6fb0" stroke-width="44" stroke-linecap="round" fill="none"/>
  <path d="M26,250 h36 M24,320 h36 M168,250 h36 M174,320 h36" stroke="#2c4f82" stroke-width="3"/>
  <path d="M36,170 Q109,148 184,170 L204,404 Q109,420 16,404 Z" fill="#3f6fb0" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M24,240 Q109,252 196,240 M20,310 Q109,322 200,310 M18,370 Q109,382 202,370" stroke="#2c4f82" stroke-width="3" fill="none"/>
  <path d="M109,160 V412" stroke="#2c4f82" stroke-width="4"/>
  
  <path d="M70,132 Q109,150 152,132 L156,170 Q109,186 66,170 Z" fill="#c8423a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><path d="M120,170 L144,170 L150,262 L124,262 Z" fill="#b3362f" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M124,248 h26 M124,256 h26" stroke="#8a2620" stroke-width="3"/>
  <path d="M58,58 Q54,-10 109,-12 Q164,-10 160,58 Z" fill="#c8423a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M52,40 Q109,30 166,40 L166,64 Q109,54 52,64 Z" fill="#a8322c" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><circle cx="109" cy="-14" r="18" fill="#f4efe8" stroke="#3b2a22" stroke-width="3"/>
</g></g>

<g id="ch-mom"><g transform="scale(.2415) translate(-105,-679)">
  <image href="assets/heroes/mom.png" width="210" height="679"/>
  <path d="M50,524 h48 l-2,140 q-6,14 -30,14 q-18,0 -16,-14 Z" fill="#d9c3a5" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><path d="M102,524 h48 l-6,140 q2,14 -16,14 q-24,0 -28,-14 Z" fill="#d9c3a5" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M50,532 Q74,540 98,532 M102,532 Q126,540 150,532" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>
  <path d="M68,268 Q60,286 72,300 L88,288 L104,300 Q116,286 108,268 L88,280 Z" fill="#d63c4f" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" /><circle cx="88" cy="284" r="8" fill="#ffd34d" stroke="#3b2a22" stroke-width="3"/>
  
  <path d="M48,56 Q44,-14 105,-16 Q166,-14 162,56 Z" fill="#f4efe8" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round" />
  <path d="M60,30 q10,-8 20,0 q10,-8 20,0 q10,-8 20,0 q10,-8 20,0 q10,-8 20,0" stroke="#ddd5ca" stroke-width="3" fill="none"/>
  <g><circle class="bulb b0" cx="40" cy="214" r="6" fill="#ff5a5a"/><circle class="bulb b1" cx="70" cy="226" r="6" fill="#ffd34d"/><circle class="bulb b2" cx="105" cy="230" r="6" fill="#5ab4ff"/><circle class="bulb b0" cx="140" cy="226" r="6" fill="#7de07a"/><circle class="bulb b1" cx="170" cy="214" r="6" fill="#ff8ad0"/></g>
</g></g>

<linearGradient id="g-night" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#141130"/><stop offset=".42" stop-color="#2c2560"/><stop offset=".56" stop-color="#2d4f5a"/><stop offset="1" stop-color="#1b3a33"/>
</linearGradient>
<linearGradient id="g-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b8de"/><stop offset="1" stop-color="#6a7cae"/></linearGradient>
<radialGradient id="g-moon"><stop offset="0" stop-color="#fff6d6" stop-opacity=".7"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>
<radialGradient id="g-fly"><stop offset="0" stop-color="#fffbd0"/><stop offset=".3" stop-color="#e8ff7a" stop-opacity=".8"/><stop offset="1" stop-color="#c8ff5a" stop-opacity="0"/></radialGradient>
<radialGradient id="g-halo"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<radialGradient id="g-mush"><stop offset="0" stop-color="#9ff3ff" stop-opacity=".7"/><stop offset="1" stop-color="#7be0ff" stop-opacity="0"/></radialGradient>

<g id="ch-owl">
  <path d="M-12,-4 l-4,4 M-5,-4 l0,5 M5,-4 l0,5 M12,-4 l4,4" stroke="#e8a33a" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="0" cy="-26" rx="22" ry="25" fill="#8a6a4a"/>
  <path d="M-21,-36 Q-31,-18 -17,-5 Q-15,-22 -21,-36Z M21,-36 Q31,-18 17,-5 Q15,-22 21,-36Z" fill="#6e5238"/>
  <ellipse cx="0" cy="-20" rx="14" ry="16" fill="#e9d3ac"/>
  <path d="M-8,-26 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 M-8,-18 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 M-6,-10 q2,3 4,0 q2,3 4,0 q2,3 4,0" stroke="#c9a878" fill="none" stroke-width="1.2"/>
  <path d="M-17,-60 L-23,-76 L-8,-65Z M17,-60 L23,-76 L8,-65Z" fill="#6e5238"/>
  <ellipse cx="0" cy="-52" rx="21" ry="16" fill="#9a7854"/>
  <circle cx="-8.5" cy="-53" r="8" fill="#fff"/><circle cx="8.5" cy="-53" r="8" fill="#fff"/>
  <g class="look"><circle cx="-8" cy="-53" r="4.6" fill="#f0a830"/><circle cx="9" cy="-53" r="4.6" fill="#f0a830"/>
  <circle cx="-8" cy="-53" r="2.5" fill="#1b1410"/><circle cx="9" cy="-53" r="2.5" fill="#1b1410"/>
  <circle cx="-7" cy="-54.4" r="1" fill="#fff"/><circle cx="10" cy="-54.4" r="1" fill="#fff"/></g>
  <circle cx="-8.5" cy="-53" r="9.4" fill="none" stroke="#d4a83e" stroke-width="1.5"/><circle cx="8.5" cy="-53" r="9.4" fill="none" stroke="#d4a83e" stroke-width="1.5"/>
  <path d="M-1,-54 Q0,-56 1,-54" stroke="#d4a83e" stroke-width="1.5" fill="none"/>
  <path d="M-3.4,-45.5 L3.4,-45.5 L0,-39Z" fill="#f0a030"/>
</g>
<g id="it-fly"><circle r="11" fill="url(#g-fly)"/><circle r="2.6" fill="#fffbd0"/><ellipse cx="-2.5" cy="-2.5" rx="2.6" ry="1.4" fill="#ffffff" opacity=".55" transform="rotate(-30)"/></g>

<linearGradient id="g-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa6e8"/><stop offset=".45" stop-color="#f3c4d2"/><stop offset=".62" stop-color="#ffe2b6"/></linearGradient>
<linearGradient id="g-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb7dc"/><stop offset="1" stop-color="#3f86b8"/></linearGradient>
<linearGradient id="g-bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9ff"/><stop offset="1" stop-color="#cfdcf0"/></linearGradient>
<clipPath id="c-river"><rect y="404" width="360" height="132"/></clipPath>
<g id="it-scale"><circle cy="-10" r="18" fill="url(#g-halo)" class="glow"/><path d="M0,-22 Q12,-12 8,-2 Q0,4 -8,-2 Q-12,-12 0,-22Z" fill="#f2c13a" stroke="#c98a1e" stroke-width="1.2"/><path d="M-3,-16 Q0,-8 -4,-3" stroke="#fff6c8" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>

<g id="ch-star">
  <circle r="30" fill="#ffe9c9"/>
  <path d="M0,-17 L5,-5.5 L17,-5 L7.5,3 L11,15 L0,8 L-11,15 L-7.5,3 L-17,-5 L-5,-5.5Z" fill="#ffc94a" stroke="#e9a23a" stroke-width="1.5" stroke-linejoin="round"/>
</g>

<g id="it-ball"><circle cx="0" cy="-9" r="9" fill="#e8504a"/><path d="M-9,-9 Q0,-4 9,-9" stroke="#fff" stroke-width="2.4" fill="none"/><circle cx="-3" cy="-13" r="2" fill="#fff" opacity=".6"/></g>
<g id="it-mitten"><path d="M-8,-2 V-16 Q-8,-24 0,-24 Q8,-24 8,-16 V-2Z" fill="#3f6fb0"/><path d="M8,-14 Q14,-16 13,-9 Q12,-6 8,-7" fill="#3f6fb0"/><rect x="-9" y="-4" width="18" height="5" rx="2" fill="#f4efe8"/><path d="M-4,-18 l2,2 l2,-2 l2,2" stroke="#fff" stroke-width="1" fill="none"/></g>
<g id="it-bone"><path d="M-12,-6 h24" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/><circle cx="-13" cy="-8" r="3.4" fill="#fffaf0"/><circle cx="-13" cy="-4" r="3.4" fill="#fffaf0"/><circle cx="13" cy="-8" r="3.4" fill="#fffaf0"/><circle cx="13" cy="-4" r="3.4" fill="#fffaf0"/></g>
<g id="it-hedgehog-old">
  <path d="M-15,0 Q-17,-10 -11,-15 L-9,-21 L-6,-16 L-3,-23 L0,-17 L3,-23 L5,-16 L9,-20 L10,-13 Q16,-8 14,0Z" fill="#7a5638"/>
  <path d="M8,0 Q8,-10 16,-8 Q22,-5 22,-1 Z" fill="#e6c49a"/><circle cx="16" cy="-5" r="1.3" fill="#222"/><circle cx="22" cy="-2" r="1.5" fill="#222"/>
</g>
<g id="it-tit"><ellipse cx="0" cy="-9" rx="10" ry="7.5" fill="#f2d03a"/><path d="M0,-11 V-3" stroke="#222" stroke-width="2.2"/>
  <circle cx="7" cy="-17" r="6" fill="#222"/><ellipse cx="8" cy="-16" rx="3.4" ry="2.6" fill="#fff"/><circle cx="9.5" cy="-18" r="1" fill="#fff"/><path d="M13,-17 L16,-16 L13,-15Z" fill="#333"/>
  <path d="M-9,-12 Q-14,-6 -6,-4Z" fill="#6f8fb0"/><path d="M-10,-8 L-20,-12 L-18,-6Z" fill="#4a6688"/><path d="M-2,-2 v2 M2,-2 v2" stroke="#7a6a5a" stroke-width="1"/></g>
<g id="it-tree"><rect x="-2" y="-4" width="4" height="4" fill="#6b4a32"/><path d="M0,-28 L-8,-18 L-5,-18 L-11,-10 L-7,-10 L-13,-3 L13,-3 L7,-10 L11,-10 L5,-18 L8,-18Z" fill="#2f7a46"/><circle cx="-3" cy="-15" r="1.6" fill="#ff5a5a"/><circle cx="4" cy="-9" r="1.6" fill="#ffd34d"/><circle cx="-5" cy="-6" r="1.6" fill="#5ab4ff"/><path d="M0,-32 l1.2,3 h3 l-2.4,2 l1,3 l-2.8,-1.8 l-2.8,1.8 l1,-3 l-2.4,-2 h3Z" fill="#ffd34d"/></g>
<g id="it-snowman"><circle cy="-8" r="8" fill="#fff" stroke="#c9d6ea"/><circle cy="-21" r="6" fill="#fff" stroke="#c9d6ea"/><circle cx="-2" cy="-22" r=".9" fill="#222"/><circle cx="2" cy="-22" r=".9" fill="#222"/><path d="M0,-20 l5,1 l-5,1Z" fill="#f08a2c"/><path d="M-5,-15 Q0,-12 5,-15" stroke="#e94f6f" stroke-width="2" fill="none"/><path d="M-4,-26 h8 l-1,-5 h-6Z" fill="#4a78c8"/></g>
<g id="it-ornament"><rect x="-2.5" y="-25" width="5" height="4" rx="1" fill="#d9b45a"/><circle cy="-12" r="10" fill="#e94f6f"/><path d="M-10,-12 Q0,-8 10,-12" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="-4" cy="-16" r="2.4" fill="#fff" opacity=".6"/></g>
<g id="it-flake"><g transform="translate(0,-13)" stroke="#6fc3f0" stroke-width="2.2" stroke-linecap="round">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0,-12 V12 M0,-7 l-4,-4 M0,-7 l4,-4 M0,7 l-4,4 M0,7 l4,4"/></g>`).join('')}</g></g>
<g id="it-mandarin"><circle cy="-11" r="11" fill="#ff9a2a"/><circle cx="-4" cy="-15" r="3" fill="#ffc06a" opacity=".7"/><path d="M0,-22 q4,-6 10,-4 q-4,5 -10,4Z" fill="#3f9a4a"/><circle cy="-21" r="1.4" fill="#6b4a32"/></g>
<g id="it-stone">
  <circle cx="0" cy="-10" r="22" fill="url(#g-glow)" class="glow"/>
  <path d="M-8,-2 L-10,-10 L-4,-18 L5,-18 L10,-9 L7,-1Z" fill="#6fd6e8"/>
  <path d="M-4,-18 L-1,-9 L5,-18Z M-1,-9 L-10,-10 L-8,-2Z" fill="#b4f2fb"/><path d="M-1,-9 L10,-9 L7,-1Z" fill="#3fb2cc"/>
</g>
`;

// ——— сцена
function tree(x, h, c) {
  return `<path d="M${x},${336 - h} L${x - h * 0.32},336 L${x + h * 0.32},336Z" fill="${c}"/><path d="M${x},${336 - h} L${x - h * 0.13},${336 - h * 0.6} Q${x},${336 - h * 0.66} ${x + h * 0.13},${336 - h * 0.6}Z" fill="#fff"/>`;
}
function bush(dark, light) {
  return `<circle cx="-22" cy="-14" r="15" fill="${dark}"/><circle cx="20" cy="-14" r="15" fill="${dark}"/><circle cx="0" cy="-24" r="20" fill="${light}"/>
  <circle cx="-12" cy="-30" r="12" fill="${light}"/><circle cx="12" cy="-28" r="12" fill="${light}"/>
  <ellipse cx="0" cy="-40" rx="17" ry="6" fill="#fff"/><ellipse cx="-14" cy="-38" rx="9" ry="4" fill="#fff"/><ellipse cx="14" cy="-36" rx="9" ry="4" fill="#fff"/><ellipse cx="-24" cy="-26" rx="9" ry="3.5" fill="#fff"/><ellipse cx="22" cy="-26" rx="9" ry="3.5" fill="#fff"/><circle cx="-26" cy="-10" r="2.2" fill="#f06a8a"/><circle cx="24" cy="-18" r="2.2" fill="#f7d34a"/><circle cx="8" cy="-12" r="2.2" fill="#fff"/>`;
}

function buildScene() {
  let forest = '';
  for (let x = -10, i = 0; x < 380; x += 19, i++) forest += tree(x, 46 + ((i * 37) % 30), i % 2 ? '#3f6e4b' : '#4b7d55');
  let tufts = '';
  for (let i = 0; i < 26; i++) {
    const x = (i * 83) % 350 + 5, y = 360 + ((i * 131) % 270);
    tufts += `<path d="M${x},${y} l2,-7 l2,7 l2,-5 l1,5" stroke="#b6c8e4" stroke-width="1.2" fill="none" opacity=".8"/>`;
  }
  return `
  <rect y="-600" width="360" height="600" fill="#7aa6e0"/><rect width="360" height="640" fill="url(#g-sky)"/>
  <g fill="#fff" opacity=".6"><ellipse cx="290" cy="-40" rx="30" ry="10"/><ellipse cx="60" cy="-140" rx="26" ry="9"/></g>
  <circle cx="300" cy="232" r="60" fill="url(#g-sun)"/><circle cx="300" cy="232" r="18" fill="#fff4cf"/>
  <g fill="#fff" opacity=".75"><ellipse cx="70" cy="90" rx="34" ry="11"/><ellipse cx="92" cy="82" rx="22" ry="12"/><ellipse cx="250" cy="130" rx="30" ry="9"/><ellipse cx="232" cy="124" rx="18" ry="10"/></g>
  <path d="M0,320 Q80,280 170,305 Q260,280 360,300 V340 H0Z" fill="#e3ecf8"/>
  ${forest}
  <g id="ptrees">
    <rect x="252" y="270" width="9" height="70" fill="#6b4a32"/><rect x="326" y="266" width="9" height="74" fill="#6b4a32"/>
    <g id="portal" class="portal" style="opacity:0;transform:scale(.1)">
      <ellipse cx="293" cy="300" rx="30" ry="44" fill="url(#g-portal)"/>
      <g class="spin"><path d="M293,262 Q318,300 293,338 Q268,300 293,262" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>
      <circle cx="279" cy="282" r="1.8" fill="#fff"/><circle cx="309" cy="316" r="1.6" fill="#fff"/><circle cx="300" cy="276" r="1.2" fill="#fff"/></g>
    </g>
    <circle cx="256" cy="262" r="26" fill="#2f5d3d"/><circle cx="240" cy="276" r="16" fill="#35664a"/>
    <circle cx="331" cy="256" r="28" fill="#2f5d3d"/><circle cx="349" cy="272" r="18" fill="#35664a"/>
    <ellipse cx="254" cy="242" rx="20" ry="8" fill="#fff"/><ellipse cx="330" cy="234" rx="22" ry="8" fill="#fff"/><ellipse cx="238" cy="264" rx="10" ry="4" fill="#fff"/>
  </g>
  <rect y="330" width="360" height="310" fill="url(#g-lawn)"/>
  ${tufts}
  <g fill="#c3d2ea"><ellipse cx="112" cy="372" rx="12" ry="4"/><ellipse cx="124" cy="392" rx="13" ry="4.5"/><ellipse cx="138" cy="416" rx="14" ry="5"/></g>

  <g id="house">
    <rect x="8" y="210" width="144" height="146" fill="#c98b5a"/>
    <g stroke="#a86d42" stroke-width="1">${[230, 250, 270, 290, 310, 330].map((y) => `<line x1="8" x2="152" y1="${y}" y2="${y}"/>`).join('')}</g>
    <path d="M-4,214 L80,150 L164,214Z" fill="#8a3b2e"/><path d="M-4,214 L80,150 L164,214" stroke="#6e2a20" stroke-width="5" fill="none"/>
    <rect x="62" y="172" width="36" height="28" fill="#ffe39a" stroke="#fff" stroke-width="3"/>
    <rect x="18" y="232" width="34" height="34" fill="#ffe39a" stroke="#fff" stroke-width="3"/><line x1="35" x2="35" y1="232" y2="266" stroke="#fff" stroke-width="2"/>
    <rect x="100" y="270" width="36" height="80" fill="#7a4a2c"/><circle cx="128" cy="312" r="2.4" fill="#e8c35a"/>
    <rect x="-2" y="348" width="164" height="10" fill="#a8734a"/>
    <path d="M128,120 H140 V196 L128,187Z" fill="#7d3a2c"/><path d="M128,132 h12 M128,150 h12 M128,168 h12" stroke="#6a3024" stroke-width="1"/><rect x="125" y="116" width="18" height="7" rx="3.5" fill="#fff"/>
    <path d="M-6,216 L80,146 L166,216 L158,220 L80,158 L2,220Z" fill="#fff"/>
    <path d="M6,214 L80,156 L154,214" stroke="#2f5d36" stroke-width="1.2" fill="none"/>
    ${[...Array(11)].map((_, i) => { const t = i / 10, x = 6 + 148 * t, y = 214 - 58 * (1 - Math.abs(t - 0.5) * 2); return `<circle class="bulb b${i % 3}" cx="${x}" cy="${y + 3}" r="2.6" fill="${['#ff5a5a', '#ffd34d', '#5ab4ff', '#7de07a'][i % 4]}"/>`; }).join('')}
    <rect x="-2" y="344" width="164" height="6" rx="3" fill="#fff"/>
  </g>
  <g transform="translate(66,352) scale(.6)"><use href="#ch-mom"/></g>

  <g id="grill" transform="translate(222,392)">
    <circle class="smoke" cx="0" cy="-30" r="7" fill="#fff"/><circle class="smoke s2" cx="-6" cy="-30" r="6" fill="#fff"/><circle class="smoke s3" cx="5" cy="-30" r="6" fill="#fff"/>
    <path d="M-20,-14 L-24,0M20,-14 L24,0" stroke="#333" stroke-width="2.4"/>
    <path d="M-26,-28 H26 L22,-12 H-22Z" fill="#2e2e33"/>
    <rect x="-24" y="-31" width="48" height="4" rx="1" fill="#ff7a3a" opacity=".9"/>
    ${[-14, -2, 10].map((x) => `<g transform="translate(${x},-33)"><line x1="-10" x2="12" stroke="#bbb" stroke-width="1.2"/><circle cx="-4" r="2.6" fill="#8a3e24"/><circle cx="1" r="2.6" fill="#b5552f"/><circle cx="6" r="2.6" fill="#8a3e24"/></g>`).join('')}
  </g>
  <g transform="translate(266,398) scale(.6)"><use href="#ch-dad"/></g>
  <g transform="translate(336,432)">
    <rect x="-4" y="-14" width="8" height="14" fill="#6b4a32"/>
    <path d="M0,-96 L-20,-62 L-12,-62 L-28,-36 L-18,-36 L-34,-12 L34,-12 L18,-36 L28,-36 L12,-62 L20,-62Z" fill="#2f7a46"/>
    <path d="M-20,-62 Q0,-56 20,-62 M-28,-36 Q0,-29 28,-36 M-34,-12 Q0,-5 34,-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[-8, -70, '#ff5a5a'], [7, -52, '#ffd34d'], [-14, -44, '#5ab4ff'], [12, -28, '#ff8ad0'], [-20, -22, '#ffd34d'], [2, -20, '#ff5a5a'], [22, -16, '#5ab4ff']].map(([x, y, c], i) => `<circle class="bulb b${i % 3}" cx="${x}" cy="${y}" r="3.4" fill="${c}"/>`).join('')}
    <path d="M0,-108 L3,-100 L11,-100 L5,-95 L7,-87 L0,-92 L-7,-87 L-5,-95 L-11,-100 L-3,-100Z" fill="#ffd34d" stroke="#e9a23a" stroke-width="1"/>
  </g>

  <g id="spots"></g>
  <g id="items"></g>
  <g id="actors"></g>
  <g id="fx"></g>`;
}

// места в саду, где Боня ищет; камень — в правом кусте
const SPOTS = [
  { id: 'bushL', x: 64, y: 468, item: 'it-ball', say: 'Мячик! Красивый, но не то', art: bush('#3f8a3c', '#56a64b') },
  { id: 'can', x: 186, y: 446, item: 'it-mitten', say: 'Папина варежка! Вот она где', art: `<path d="M-24,-2 H24 Q30,-2 30,-10" stroke="#8a5a36" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-18,-2 V-10 M18,-2 V-10" stroke="#8a5a36" stroke-width="2.4"/><rect x="-22" y="-18" width="44" height="9" rx="3" fill="#d9443c"/><path d="M-18,-14 H18" stroke="#ff8a80" stroke-width="1.4"/><ellipse cx="0" cy="-19" rx="20" ry="3" fill="#fff"/><path d="M30,-10 Q36,-22 26,-26" stroke="#c9a070" stroke-width="1.4" fill="none"/>` },
  { id: 'pot', x: 306, y: 470, item: 'it-bone', say: 'Косточка! Боня очень довольна', art: `<circle cy="-13" r="15" fill="#fbfdff" stroke="#d6e2f2"/><circle cy="-36" r="11" fill="#fbfdff" stroke="#d6e2f2"/><circle cy="-54" r="8" fill="#fbfdff" stroke="#d6e2f2"/>
    <circle cx="-3" cy="-56" r="1.3" fill="#222"/><circle cx="3" cy="-56" r="1.3" fill="#222"/><path d="M0,-53 L9,-51 L0,-50Z" fill="#f08a2c"/>
    <path d="M-7,-60 L7,-60 L5,-70 L-5,-70Z" fill="#4a78c8"/><circle cy="-38" r="1.4" fill="#222"/><circle cy="-31" r="1.4" fill="#222"/>
    <path d="M-10,-38 L-22,-46 M10,-38 L22,-46" stroke="#8a5a36" stroke-width="1.8" stroke-linecap="round"/><path d="M-8,-46 Q0,-41 8,-46" stroke="#e94f6f" stroke-width="3" fill="none"/>` },
  { id: 'stump', x: 52, y: 584, item: 'it-tit', say: 'Синичка! Боня, не пугай её', art: `<path d="M-20,0 V-24 H20 V0Z" fill="#8a5a36"/><ellipse cx="0" cy="-24" rx="20" ry="7" fill="#d8b07a"/><ellipse cx="0" cy="-28" rx="21" ry="6" fill="#fff"/><ellipse cx="0" cy="-24" rx="12" ry="4" fill="none" stroke="#b88c58"/><ellipse cx="0" cy="-24" rx="5" ry="1.8" fill="none" stroke="#b88c58"/><path d="M-20,-4 L-30,0 M20,-6 L30,0" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>` },
  { id: 'bushR', x: 300, y: 590, item: 'it-stone', stone: true, art: bush('#3a7f37', '#4f9c45') },
];

// ——— звук: короткие ноты WebAudio, без синтеза речи
let ac = null, muted = false;
function audio() {
  // iPhone: звук игры слышен, даже если включён беззвучный режим
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(f, d = 0.15, type = 'sine', v = 0.12, at = 0, f2 = null) {
  const c = audio(); if (!c || muted) return;
  const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
}
const sfx = {
  tap: () => tone(700, 0.07, 'triangle', 0.08),
  step: () => { tone(520, 0.06, 'sine', 0.05); tone(620, 0.06, 'sine', 0.05, 0.12); },
  miss: () => { tone(520, 0.12, 'triangle', 0.1); tone(392, 0.2, 'triangle', 0.1, 0.12); },
  find: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.1, i * 0.09)),
  magic: () => { tone(220, 1.4, 'sine', 0.08, 0, 880); for (let i = 0; i < 12; i++) tone(1000 + Math.random() * 1400, 0.18, 'sine', 0.05, 0.1 + i * 0.09); },
  card: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.3, 'sine', 0.09, i * 0.07)),
};

// ——— озвучка: файлы из assets/voice (делает tools/voice.py), играем через WebAudio — так работает и на iPhone
let VOICE = {}, vtoken = 0, vsrc = null;
const vbuf = new Map();
fetch('assets/voice/index.json?v=7').then((r) => r.json()).then((j) => (VOICE = j)).catch(() => {});
function loadVoice(f) {
  if (!vbuf.has(f)) {
    const p = fetch('assets/voice/' + f + '?v=7').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((b) => new Promise((ok, no) => audio().decodeAudioData(b, ok, no)));
    p.catch(() => vbuf.delete(f)); // сбой сети не запоминаем: при показе реплики файл запросится снова
    vbuf.set(f, p);
  }
  return vbuf.get(f);
}
// предзагрузка по очереди, по 4 файла: телефону со слабым интернетом так легче
let preloading = false;
function preloadVoices() {
  if (preloading) return; preloading = true;
  const q = [...new Set(Object.values(VOICE))];
  const next = () => { const f = q.shift(); if (f) loadVoice(f).catch(() => {}).finally(next); else preloading = false; };
  for (let i = 0; i < 4; i++) next();
}
function stopVoice() { vtoken++; if (vsrc) { try { vsrc.stop(); } catch (e) {} vsrc = null; musicLevel(MUSIC_VOL, 900); } }
async function playVoice(key) {
  stopVoice();
  const f = VOICE[key], my = vtoken;
  if (!f || muted || !audio()) return;
  try {
    const buf = await loadVoice(f);
    if (my !== vtoken || muted) return;
    const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(); vsrc = src;
    musicLevel(MUSIC_DUCK, 200); src.onended = () => { if (vsrc === src) musicLevel(MUSIC_VOL, 900); };
  } catch (e) {}
}


// ——— фоновая музыка: своя тихая новогодняя мелодия (музыкальная шкатулка + бубенцы), вальс 3/4
const MUSIC_VOL = 0.035, MUSIC_DUCK = 0.014, BEAT = 0.62;
const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // midi → Гц
// аккорды по тактам и мелодия: [нота midi, длительность в долях]; 0 — пауза
const M_CHORDS = [[48, 64, 67], [45, 64, 69], [41, 65, 69], [43, 62, 67], [48, 64, 67], [45, 64, 69], [50, 65, 69], [48, 64, 67],
                  [41, 65, 69], [48, 64, 67], [50, 65, 69], [43, 62, 67], [48, 64, 67], [45, 64, 69], [43, 65, 71], [48, 64, 67]];
const M_TUNE = [[76, 2], [79, 1], [81, 1], [79, 1], [76, 1], [77, 2], [81, 1], [79, 3], [76, 1], [79, 1], [84, 1], [81, 2], [79, 1], [77, 1], [76, 1], [74, 1], [72, 3],
                [81, 2], [77, 1], [79, 2], [76, 1], [77, 1], [76, 1], [74, 1], [74, 3], [76, 1], [79, 1], [84, 1], [84, 2], [81, 1], [79, 1], [77, 1], [74, 1], [72, 3]];
let mus = null;
function musicBox(c, out, f, t, v, d = 1.6) {
  [[1, 1], [2, 0.28], [3.01, 0.1]].forEach(([h, a]) => {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = f * h;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d / h);
    o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.05);
  });
}
function sleigh(c, out, t, v) {
  if (!mus.noise) {
    const b = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    mus.noise = b;
  }
  const s = c.createBufferSource(), hp = c.createBiquadFilter(), g = c.createGain();
  s.buffer = mus.noise; hp.type = 'highpass'; hp.frequency.value = 7000;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  s.connect(hp).connect(g).connect(out); s.start(t); s.stop(t + 0.2);
}
function startMusic() {
  const c = audio(); if (!c || mus) return;
  const out = c.createGain(); out.gain.value = muted ? 0 : MUSIC_VOL; out.connect(c.destination);
  // мелодия в долях от начала цикла
  const tune = []; let b = 0; M_TUNE.forEach(([n, d]) => { tune.push([b, n]); b += d; });
  const LOOP = M_CHORDS.length * 3;
  mus = { out, beat: 0, t0: c.currentTime + 0.3, tune, LOOP };
  mus.timer = setInterval(() => {
    const now = c.currentTime;
    while (mus.t0 + mus.beat * BEAT < now + 1.2) {
      const i = mus.beat % LOOP, bar = Math.floor(i / 3), k = i % 3, t = mus.t0 + mus.beat * BEAT, ch = M_CHORDS[bar];
      if (k === 0) musicBox(c, out, N(ch[0] + 12), t, 0.5, 2.2);
      else musicBox(c, out, N(ch[k] ), t, 0.28, 1.2), musicBox(c, out, N(ch[k === 1 ? 2 : 1]), t + 0.01, 0.2, 1.2);
      mus.tune.filter(([at]) => at === i).forEach(([, n]) => musicBox(c, out, N(n), t, 0.6, 2));
      if (bar % 2 === 1 && k) sleigh(c, out, t, 0.25), sleigh(c, out, t + BEAT / 2, 0.15);
      mus.beat++;
    }
  }, 250);
}
function musicLevel(v, ms = 300) {
  if (!mus) return;
  const g = mus.out.gain, t = ac.currentTime;
  g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(muted ? 0 : v, t + ms / 1000);
}
document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume(); });

// ——— герои на сцене
function actor(id, href, x, y, s = 1) {
  const g = document.createElementNS(NS, 'g');
  g.id = id; g.classList.add('mover');
  g.innerHTML = `<g class="hopper"><g class="flipx"><use href="#${href}" transform="scale(${s})"/></g></g>`;
  $('#actors').appendChild(g);
  const a = { el: g, x, y, face: 1, s, k: 1 };
  place(a, x, y, true);
  return a;
}
function place(a, x, y, instant) {
  if (instant) a.el.style.transition = 'none';
  a.x = x; a.y = y;
  a.el.style.transform = `translate(${x}px,${y}px) scale(${a.k || 1})`;
  if (instant) { a.el.getBoundingClientRect(); a.el.style.transition = ''; }
  sortActors();
}
function face(a, dir) { a.face = dir; a.el.querySelector('.flipx').style.transform = `scaleX(${dir})`; }
async function walk(a, x, y, ms = 1000, k) {
  if (k) a.k = k;
  if (Math.abs(x - a.x) > 2) face(a, x > a.x ? 1 : -1);
  a.el.style.transitionDuration = ms + 'ms';
  a.el.querySelector('.hopper').classList.add('hop');
  place(a, x, y);
  await wait(ms);
  a.el.querySelector('.hopper').classList.remove('hop');
}
function sortActors() {
  const list = [...$('#actors').children].sort((p, q) => (actorsY.get(p.id) ?? 0) - (actorsY.get(q.id) ?? 0));
  list.forEach((n) => $('#actors').appendChild(n));
}
const actorsY = new Map();
const _place = place;
place = function (a, x, y, instant) { actorsY.set(a.el.id, y); _place(a, x, y, instant); };

// ——— реплики
const CAST = {
  stesha: { name: 'Стеша', color: '#d2557a', vb: '-22 -127 44 44' },
  bonya: { name: 'Боня', color: '#b8742e', vb: '-6 -78 46 46' },
  dad: { name: 'Папа Серёжа', color: '#3f6fa8', vb: '-22 -176 44 44' },
  mom: { name: 'Мама Вика', color: '#8a3e6a', vb: '-22 -170 44 44' },
  owl: { name: 'Тётушка Сова', color: '#7a5a2e', vb: '-24 -80 48 48' },
  story: { name: 'Сказка', color: '#9a6a1e', vb: '-30 -30 60 60', href: 'ch-star' },
};
let advance = null;
let typing = null;
function say(who, text) {
  const c = CAST[who];
  const box = $('#dialog'), av = $('#avatar'), line = $('#line');
  $('#hint').classList.add('hidden');
  box.classList.remove('hidden');
  av.setAttribute('viewBox', c.vb);
  av.innerHTML = `<use href="#${c.href || 'ch-' + who}"/>`;
  $('#who').textContent = c.name; $('#who').style.color = c.color;
  line.textContent = '';
  playVoice(who + '|' + text);
  let i = 0;
  return new Promise((resolve) => {
    clearInterval(typing);
    typing = setInterval(() => { i++; line.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(typing); typing = null; } }, 28);
    const opened = performance.now();
    advance = () => {
      if (performance.now() - opened < 250) return;
      if (typing) { clearInterval(typing); typing = null; line.textContent = text; return; }
      advance = null; stopVoice(); sfx.tap(); resolve();
    };
  });
}
function hideDialog() { $('#dialog').classList.add('hidden'); }
function hint(text) { const h = $('#hint'); if (!text) return h.classList.add('hidden'); h.textContent = text; h.classList.remove('hidden'); h.style.animation = 'none'; h.offsetWidth; h.style.animation = ''; }

function bubble(x, y, text) {
  const w = text.length * 5.6 + 20;
  const g = document.createElementNS(NS, 'g');
  g.classList.add('bubble', 'pop');
  const bx = Math.max(6, Math.min(354 - w, x - w / 2));
  g.innerHTML = `<rect x="${bx}" y="${y - 30}" width="${w}" height="24" rx="12" fill="#fff" stroke="#2b214022"/>
    <path d="M${x - 5},${y - 7} L${x},${y} L${x + 5},${y - 7}Z" fill="#fff"/>
    <text x="${bx + w / 2}" y="${y - 14}" text-anchor="middle" fill="#3a2350">${text}</text>`;
  $('#fx').appendChild(g);
  setTimeout(() => { g.classList.add('fadeout'); setTimeout(() => g.remove(), 600); }, 1900);
}

// ——— общее состояние главы
let stesha, bonya, dad, mom, busy = false, playing = false, timers = [], raf = 0;
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
function resetChapter() {
  timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf);
  playing = false; busy = false; advance = null; clearInterval(typing); typing = null; stopVoice();
  hint(''); hideDialog(); actorsY.clear();
  $('#flash').classList.remove('on');
}
function snowLayer(n = 56) {
  let f = '';
  for (let i = 0; i < n; i++) {
    const x = (i * 67 + (i % 7) * 13) % 360, r = 0.8 + (i % 4) * 0.5, d = 7 + (i % 6) * 1.6, sx = ((i % 5) - 2) * 14;
    f += `<circle class="flake" cx="${x}" cy="0" r="${r}" fill="#fff" opacity="${0.55 + (i % 3) * 0.15}" style="animation-duration:${d}s;animation-delay:-${(i * 0.73) % d}s;--sx:${sx}px"/>`;
  }
  return `<g id="snow" pointer-events="none">${f}</g>`;
}
function setWorld(html) { $('#world').innerHTML = html + snowLayer(); fit(); }

// ═══════════ Глава 1. Светящийся камень
let found = 0;
function setupCh1() {
  found = 0; SPOTS.forEach((s) => (s.done = false));
  setWorld(buildScene());
  const spots = $('#spots');
  SPOTS.forEach((s) => {
    const g = document.createElementNS(NS, 'g');
    g.classList.add('spot'); g.id = 'spot-' + s.id;
    g.setAttribute('transform', `translate(${s.x},${s.y})`);
    g.innerHTML = `<g class="wob">${s.art}</g><rect x="-34" y="-62" width="68" height="70" fill="transparent"/>`;
    if (s.stone) g.innerHTML += `<path class="glint" d="M10,-30 l2,-6 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2Z" fill="#fff" style="display:none"/>`;
    g.addEventListener('click', (e) => { e.stopPropagation(); search(s, g); });
    spots.appendChild(g);
  });
  stesha = actor('a-stesha', 'ch-stesha', 150, 528);
  bonya = actor('a-bonya', 'ch-bonya', 206, 530, 0.95);
}

async function runCh1() {
  await say('story', 'Однажды перед самым Новым годом Стеша, папа Серёжа, мама Вика и собачка Боня приехали на дачу');
  await say('dad', 'Кто хочет шашлык? Через полчаса всё будет готово!');
  await say('mom', 'А я пока повешу гирлянду. Стеша, погуляй с Боней в саду');
  await say('stesha', 'Боня, гулять!');
  await walk(bonya, 186, 520, 500); face(bonya, 1);
  await say('story', 'Вдруг Боня замерла и начала принюхиваться. В снегу что-то спрятано!');
  await say('story', 'Помоги Боне: нажимай на сугробы и предметы в саду');
  hideDialog();
  hint('Найди светящийся камень');
  playing = true;
  later(() => { const gl = $('#spot-bushR .glint'); if (gl) gl.style.display = ''; }, 12000);
}

async function search(s, g) {
  if (!playing || busy || s.done) return;
  busy = true; sfx.tap();
  g.classList.remove('tap'); g.offsetWidth; g.classList.add('tap');
  const side = s.x > 180 ? -1 : 1;
  sfx.step();
  walk(stesha, s.x + side * 70, Math.min(s.y + 8, 600), 1100);
  await walk(bonya, s.x + side * 38, s.y + 4, 800);
  face(bonya, -side);
  await wait(450);
  s.done = true;
  const it = document.createElementNS(NS, 'g');
  it.setAttribute('transform', `translate(${s.x - side * 4},${s.y - 4})`);
  it.innerHTML = `<g class="pop"><use href="#${s.item}"/></g>`;
  $(s.stone ? '#fx' : '#items').appendChild(it);
  if (s.stone) return foundStone(s, it);
  sfx.miss(); found++;
  bubble(s.x, s.y - 60, s.say);
  if (found >= 2) $('#spot-bushR .glint').style.display = '';
  await wait(700);
  busy = false;
}

async function foundStone(s, it) {
  playing = false; timers.forEach(clearTimeout); hint('');
  sfx.find();
  await wait(800);
  await say('stesha', 'Ух ты… Камень светится!');
  await say('bonya', 'Гав! Гав-гав!');
  await say('story', 'Нажми на камень, чтобы Стеша взяла его в руки');
  hideDialog();
  hint('Нажми на светящийся камень');
  await new Promise((r) => it.addEventListener('click', r, { once: true }));
  hint(''); sfx.tap();
  await walk(stesha, s.x - 40, s.y + 2, 700);
  face(stesha, 1);
  it.classList.add('fadeout');
  await magicFlash();
  await say('bonya', 'Стеша… Стеш! Ты меня слышишь?');
  await say('stesha', 'Боня?! Ты разговариваешь?!');
  await say('bonya', 'Сама в шоке! Слушай, а шашлык уже готов?');
  await say('stesha', 'Боня! Камень тянет меня куда-то…');
  hideDialog();
  sfx.magic();
  const p = $('#portal'); p.style.opacity = 1; p.style.transform = 'scale(1)';
  walk(stesha, 196, 530, 1200);
  await walk(bonya, 250, 524, 1000);
  face(stesha, 1); face(bonya, -1);
  await wait(900);
  await say('bonya', 'Смотри! Между деревьями — дверь!');
  await say('story', 'Так началось их приключение в волшебном лесу…');
  await say('story', 'Но об этом — в следующей главе');
  hideDialog();
}

async function magicFlash() {
  sfx.magic();
  $('#flash').classList.add('on');
  await wait(700);
  $('#flash').classList.remove('on');
  await wait(500);
}

// ═══════════ Глава 2. Волшебный лес
// фонари вдоль тропинки: чем дальше, тем меньше
const LAMPS = [[112, 612], [256, 572], [122, 514], [240, 476], [146, 436], [220, 404], [168, 376]];
const FLY_TOTAL = LAMPS.length;
let flies = [], caught = 0, sneezed = false;

function lamp(i, x, y) {
  const s = 0.45 + ((y - 352) / 288) * 0.65;
  return `<g class="lamp" id="lamp-${i}" transform="translate(${x},${y}) scale(${s})">
    <circle class="halo" cy="-52" r="30" fill="url(#g-halo)"/>
    <rect x="-2" y="-46" width="4" height="46" fill="#2a2230"/>
    <path d="M-8,-46 H8 L6,-62 H-6Z" fill="#2a2230"/>
    <circle class="glass" cy="-54" r="6"/>
    <path d="M-9,-62 H9 L0,-70Z" fill="#2a2230"/>
  </g>`;
}

function buildForest() {
  let stars = '';
  for (let i = 0; i < 46; i++) {
    const x = (i * 97) % 360, y = -580 + ((i * 173) % 760), r = 0.5 + (i % 3) * 0.45;
    stars += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.35 + (i % 4) * 0.15}"/>`;
  }
  let far = '', mid = '';
  for (let x = -12, i = 0; x < 380; x += 22, i++) { const h = 60 + ((i * 41) % 40); far += `<path d="M${x},${362 - h} L${x - h * 0.3},364 L${x + h * 0.3},364Z" fill="#26395a"/><path d="M${x},${362 - h} L${x - h * 0.1},${362 - h * 0.66} L${x + h * 0.1},${362 - h * 0.66}Z" fill="#c9d6f0"/>`; }
  for (let x = 4, i = 0; x < 380; x += 52, i++) { const h = 120 + ((i * 53) % 50); mid += `<path d="M${x},${372 - h} L${x - h * 0.24},374 L${x + h * 0.24},374Z" fill="#1c2c44"/><path d="M${x},${372 - h} L${x - h * 0.09},${372 - h * 0.62} L${x + h * 0.09},${372 - h * 0.62}Z" fill="#dfe8fb"/><path d="M${x - h * 0.17},${372 - h * 0.3} Q${x},${372 - h * 0.26} ${x + h * 0.17},${372 - h * 0.3}" stroke="#dfe8fb" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  const mush = [[40, 470], [300, 560], [80, 540], [326, 440], [196, 628], [28, 620]].map(([x, y], i) =>
    `<g transform="translate(${x},${y}) scale(${0.8 + (i % 3) * 0.2})"><circle cy="-8" r="18" fill="url(#g-mush)" class="glow"/>
     <path d="M0,0 L-4,-10 L0,-20 L4,-10Z" fill="#bff4ff"/><path d="M0,-20 L4,-10 L0,0Z" fill="#7fd8f0"/>
     <path d="M6,0 L4,-7 L7,-12 L10,-7Z" fill="#d4c8ff"/><path d="M-6,0 L-9,-6 L-6,-10 L-3,-6Z" fill="#9fe8ff"/></g>`).join('');
  return `
  <rect y="-700" width="360" height="1340" fill="#141130"/>
  <rect width="360" height="640" fill="url(#g-night)"/>
  ${stars}
  <circle cx="84" cy="150" r="56" fill="url(#g-moon)"/><circle cx="84" cy="150" r="20" fill="#fff4d0"/>
  <circle cx="78" cy="146" r="3" fill="#efe0b4"/><circle cx="91" cy="156" r="4" fill="#efe0b4"/>
  ${far}${mid}
  <rect y="356" width="360" height="284" fill="url(#g-floor)"/>
  <path d="M0,362 Q60,350 120,360 Q190,370 250,356 Q310,346 360,360 V372 H0Z" fill="#a9b8de"/>
  <path id="trail" d="M120,640 C168,566 100,486 168,410 L184,352 L194,352 C206,420 262,490 214,566 C200,600 246,640 252,640Z" fill="#e8d6a0" opacity=".22"/>
  ${mush}
  <g id="portal2" class="portal" style="opacity:1;transform:scale(1)">
    <ellipse cx="54" cy="560" rx="26" ry="40" fill="url(#g-portal)"/>
    <g class="spin"><path d="M54,522 Q76,560 54,598 Q32,560 54,522" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>
  </g>
  <g transform="translate(298,512)">
    <path d="M-24,0 V-30 H24 V0Z" fill="#4a3424"/><ellipse cy="-30" rx="24" ry="8" fill="#8a6a48"/><path d="M-26,-30 Q-24,-38 0,-38 Q24,-38 26,-30 Q14,-34 0,-33 Q-14,-34 -26,-30Z" fill="#eef3fd"/>
    <ellipse cy="-30" rx="14" ry="4.5" fill="none" stroke="#6e5238"/>
    <g transform="translate(0,-32)"><use href="#ch-owl"/></g>
  </g>
  ${LAMPS.map(([x, y], i) => lamp(i, x, y)).join('')}
<g transform="translate(-14,620) scale(1,1)"><rect x="-5" y="-14" width="10" height="16" fill="#3a2a22"/>
    <path d="M0,-190 L-42,-118 L-23,-118 L-61,-57 L-34,-57 L-80,-12 L80,-12 L34,-57 L61,-57 L23,-118 L42,-118Z" fill="#1d3a3a"/>
    <path d="M-42,-118 Q0,-110 42,-118 M-61,-57 Q0,-48 61,-57 M-80,-12 Q0,-6 80,-12" stroke="#eef3fd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M0,-190 L-15,-156 L15,-156Z" fill="#eef3fd"/></g>
  <g transform="translate(374,600) scale(-1,1)"><rect x="-5" y="-14" width="10" height="16" fill="#3a2a22"/>
    <path d="M0,-170 L-37,-105 L-20,-105 L-54,-51 L-31,-51 L-71,-12 L71,-12 L31,-51 L54,-51 L20,-105 L37,-105Z" fill="#1d3a3a"/>
    <path d="M-37,-105 Q0,-99 37,-105 M-54,-51 Q0,-42 54,-51 M-71,-12 Q0,-6 71,-12" stroke="#eef3fd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M0,-170 L-14,-139 L14,-139Z" fill="#eef3fd"/></g>
  <g id="items"></g><g id="actors"></g><g id="flies"></g><g id="fx"></g>`;
}

function setupCh2() {
  caught = 0; sneezed = false; flies = [];
  setWorld(buildForest());
  stesha = actor('a-stesha', 'ch-stesha', 70, 582);
  bonya = actor('a-bonya', 'ch-bonya', 84, 588, 0.95);
  stesha.el.style.opacity = 0; bonya.el.style.opacity = 0;
}

async function runCh2() {
  $('#flash').classList.add('on'); sfx.magic();
  await wait(500);
  stesha.el.style.opacity = 1; bonya.el.style.opacity = 1;
  $('#flash').classList.remove('on');
  walk(stesha, 150, 566, 1000);
  await walk(bonya, 206, 572, 1000);
  const p = $('#portal2'); p.style.opacity = 0; p.style.transform = 'scale(.2)';
  face(stesha, 1); face(bonya, 1);
  await say('story', 'Стеша и Боня шагнули в дверь между деревьями… и оказались в зимнем волшебном лесу');
  await say('bonya', 'Ого! Пахнет приключениями. И немножко мандаринами');
  await say('owl', 'Ух-ху! Гости из большого мира! Я — Тётушка Сова');
  await say('owl', 'У нас беда: кто-то унёс волшебную звезду с главной ёлки леса. Она исполняет добрые желания');
  await say('owl', 'Без неё гаснут фонари, а Новый год может не наступить!');
  await say('stesha', 'Мы поможем! Правда, Боня?');
  await say('bonya', 'Конечно! А что надо делать?');
  await say('owl', 'Поймайте волшебные огоньки. Они зажгут фонари на тропинке');
  hideDialog();
  for (let i = 0; i < FLY_TOTAL - 1; i++) spawnFly(i);
  hint(`Лови огоньки: 0 из ${FLY_TOTAL}`);
  playing = true;
  let t0 = performance.now();
  const loop = (t) => { moveFlies((t - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
}

function spawnFly(i) {
  const g = document.createElementNS(NS, 'g');
  g.classList.add('fly');
  g.innerHTML = `<g class="glow"><use href="#it-fly"/></g><circle r="30" fill="transparent"/>`;
  const f = {
    el: g, cx: 70 + ((i * 71) % 220), cy: 420 + ((i * 53) % 160), ax: 26 + (i % 3) * 14, ay: 16 + (i % 2) * 14,
    w1: 0.5 + (i % 4) * 0.16, w2: 0.8 + (i % 3) * 0.2, p: i * 1.7, caught: false,
  };
  g.addEventListener('pointerdown', (e) => { e.stopPropagation(); catchFly(f); });
  $('#flies').appendChild(g);
  flies.push(f);
  return f;
}
function moveFlies(t) {
  flies.forEach((f) => {
    if (f.caught || f.pinned) return;
    f.x = f.cx + f.ax * Math.sin(t * f.w1 + f.p); f.y = f.cy + f.ay * Math.sin(t * f.w2 + f.p * 1.3);
    f.el.style.transform = `translate(${f.x}px,${f.y}px)`;
  });
}

async function catchFly(f) {
  if (!playing || f.caught) return;
  f.caught = true;
  const i = caught++;
  tone(880 + i * 90, 0.18, 'triangle', 0.1); tone(1320 + i * 120, 0.22, 'sine', 0.06, 0.08);
  hint(`Лови огоньки: ${caught} из ${FLY_TOTAL}`);
  await flyToLamp(f, i);
  if (caught === 3 && !sneezed) return sneeze();
  if (caught === FLY_TOTAL) return trailLit();
}
async function flyToLamp(f, i) {
  const [x, y] = LAMPS[i], s = 0.45 + ((y - 352) / 288) * 0.65;
  f.el.style.transition = 'transform .9s cubic-bezier(.5,0,.3,1)';
  f.el.style.transform = `translate(${x}px,${y - 54 * s}px) scale(.6)`;
  await wait(900);
  f.el.remove();
  $('#lamp-' + i).classList.add('lit');
  tone(660 + i * 70, 0.3, 'sine', 0.07);
}

// смешная сцена: светлячок садится Боне на нос
async function sneeze() {
  sneezed = true; playing = false;
  await wait(300);
  const f = spawnFly(FLY_TOTAL);
  f.pinned = true; f.caught = true;
  const nose = () => [bonya.x + 22 * bonya.face, bonya.y - 40];
  f.el.style.transform = `translate(${bonya.x + 80}px,${bonya.y - 110}px)`;
  f.el.getBoundingClientRect();
  f.el.style.transition = 'transform 1.4s ease-in-out';
  const [nx, ny] = nose();
  f.el.style.transform = `translate(${nx}px,${ny}px) scale(.8)`;
  await wait(1500);
  await say('bonya', 'Ой… щекотно… а-а-а…');
  hideDialog();
  bubble(bonya.x + 10, bonya.y - 58, 'Апчхи!');
  tone(1200, 0.05, 'square', 0.05); tone(300, 0.25, 'sawtooth', 0.06, 0.08, 120);
  const hop = bonya.el.querySelector('.hopper'); hop.classList.add('hop'); await wait(600); hop.classList.remove('hop');
  await say('bonya', 'Он сел мне прямо на нос! Это считается?');
  await say('stesha', 'Считается! Боня, ты умница');
  hideDialog();
  caught++;
  hint(`Лови огоньки: ${caught} из ${FLY_TOTAL}`);
  await flyToLamp(f, caught - 1);
  playing = true;
}

async function trailLit() {
  playing = false; cancelAnimationFrame(raf); hint('');
  sfx.find();
  $('#trail').style.transition = 'opacity 1.5s'; $('#trail').style.opacity = '.55';
  await wait(1200);
  await say('story', 'Все фонари зажглись, и тропинка засияла!');
  hideDialog();
  // родители приходят через ту же дверь
  sfx.magic();
  const p = $('#portal2'); p.style.opacity = 1; p.style.transform = 'scale(1)';
  await wait(900);
  dad = actor('a-dad', 'ch-dad', 54, 600, 0.78);
  mom = actor('a-mom', 'ch-mom', 54, 600, 0.76);
  dad.el.style.opacity = 0; mom.el.style.opacity = 0;
  await wait(50);
  dad.el.style.opacity = 1;
  await walk(dad, 92, 626, 800);
  mom.el.style.opacity = 1;
  await walk(mom, 262, 626, 1300);
  face(mom, -1); face(dad, 1);
  p.style.opacity = 0; p.style.transform = 'scale(.2)';
  await say('dad', 'Стеша! Боня! Вот вы где! Мы вас по всему саду искали');
  await say('mom', 'Какой красивый лес… Подождите. А почему Боня светится?');
  await say('bonya', 'Это светлячок. Здравствуйте, мама Вика! Шашлык взяли?');
  await say('mom', 'Серёжа… Наша собака разговаривает');
  await say('dad', 'Ха! Даже здесь про шашлык помнит. Значит, точно наша Боня');
  await say('owl', 'Звезду унесли за быструю реку, к Туманной горе. Идите по светлой тропинке');
  await say('stesha', 'Пап, мам, пойдёмте вместе!');
  await say('story', 'И вся семья отправилась в путь. А впереди шумела быстрая река…');
  hideDialog();
}

// ═══════════ Глава 3. Папин мост
// доски моста: от нашего берега к дальнему, дальние — уже (перспектива)
const SLOTS = [[180, 516, 108], [180, 490, 98], [180, 464, 90], [180, 438, 82], [180, 413, 74]];
const LOGS0 = [[88, 606, -10], [176, 598, 6], [262, 612, -4], [318, 598, 10], [134, 630, 4]];
let logs = [], placed = 0, splashed = false;

function buildRiver() {
  let waves = '';
  for (let i = 0; i < 9; i++) {
    const y = 414 + i * 13, w = 0.5 + i * 0.06;
    waves += `<path class="wave w${i % 3}" d="M-40,${y} q10,-${3 * w} 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0"
      fill="none" stroke="#e6f6ff" stroke-width="${0.8 + i * 0.12}" opacity="${0.35 + i * 0.04}"/>`;
  }
  let pines = '';
  for (let x = -10, i = 0; x < 380; x += 20, i++) { const h = 26 + ((i * 37) % 22); pines += `<path d="M${x},${404 - h} L${x - h * 0.3},406 L${x + h * 0.3},406Z" fill="${i % 2 ? '#4f7f63' : '#5c8e6c'}"/><path d="M${x},${404 - h} L${x - h * 0.12},${404 - h * 0.6} L${x + h * 0.12},${404 - h * 0.6}Z" fill="#fff"/>`; }
  return `
  <rect y="-700" width="360" height="1340" fill="#8fa6e8"/>
  <rect width="360" height="640" fill="url(#g-dawn)"/>
  <g fill="#fff" opacity=".7"><ellipse cx="60" cy="-60" rx="34" ry="11"/><ellipse cx="280" cy="40" rx="30" ry="9"/><ellipse cx="90" cy="150" rx="26" ry="8"/></g>
  <path d="M60,372 L150,190 L178,214 L205,168 L300,372Z" fill="#8a7fb4"/>
  <path d="M150,190 L178,214 L205,168 L222,206 L190,232 L160,212Z" fill="#f2eefc"/>
  <g class="mist"><ellipse cx="120" cy="300" rx="90" ry="16" fill="#fff" opacity=".55"/><ellipse cx="250" cy="330" rx="100" ry="18" fill="#fff" opacity=".5"/><ellipse cx="180" cy="250" rx="60" ry="10" fill="#fff" opacity=".45"/></g>
  <path d="M0,360 Q90,340 180,356 Q270,340 360,358 V408 H0Z" fill="#eef3fb"/>
  ${pines}
  <rect y="404" width="360" height="132" fill="url(#g-river)"/>
  <g clip-path="url(#c-river)">${waves}</g>
  <path d="M0,520 Q60,512 120,524 Q180,532 240,520 Q300,512 360,524 V640 H0Z" fill="url(#g-bank)"/>
  <path d="M0,520 Q60,512 120,524 Q180,532 240,520 Q300,512 360,524" fill="none" stroke="#ffffff" stroke-width="6"/>
  <g class="floes"><ellipse cx="40" cy="430" rx="16" ry="4" fill="#f2f8ff"/><ellipse cx="300" cy="476" rx="20" ry="5" fill="#f2f8ff"/><ellipse cx="90" cy="500" rx="12" ry="3.5" fill="#f2f8ff"/></g>
  <path d="M0,408 Q40,414 80,408 T160,410 M200,410 Q260,415 360,408" stroke="#f2f8ff" stroke-width="6" fill="none"/>
  <g fill="#7a6a5a"><ellipse cx="30" cy="532" rx="10" ry="5"/><ellipse cx="336" cy="536" rx="12" ry="5"/><ellipse cx="96" cy="470" rx="9" ry="4" fill="#8a8aa0"/><ellipse cx="272" cy="456" rx="11" ry="4.5" fill="#8a8aa0"/></g>
  <g id="bridge">
    <path d="M126,530 L150,404 M234,530 L210,404" stroke="#6b4a32" stroke-width="3" opacity=".9"/>
    <rect x="122" y="506" width="9" height="30" rx="2" fill="#6b4a32"/><rect x="229" y="506" width="9" height="30" rx="2" fill="#6b4a32"/>
    <rect x="146" y="396" width="6" height="18" rx="2" fill="#6b4a32"/><rect x="208" y="396" width="6" height="18" rx="2" fill="#6b4a32"/>
    ${SLOTS.map(([x, y, w], i) => `<rect class="slot" id="slot-${i}" x="${x - w / 2}" y="${y - 6}" width="${w}" height="12" rx="3"/>`).join('')}
  </g>
  <g id="farbank"></g>
  <g id="items"></g><g id="actors"></g><g id="logs"></g><g id="fx"></g>`;
}

function logArt() {
  return `<rect x="-35" y="-7" width="70" height="14" rx="7" fill="#a0713f"/><rect x="-35" y="-7" width="70" height="5" rx="2.5" fill="#b98550"/>
    <path d="M-18,-2 h10 M4,2 h12" stroke="#7d5530" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="35" cy="0" rx="4.5" ry="7" fill="#d8b07a"/><ellipse cx="35" cy="0" rx="2" ry="3.4" fill="none" stroke="#a0713f"/>`;
}

function setupCh3() {
  placed = 0; splashed = false; logs = [];
  setWorld(buildRiver());
  dad = actor('a-dad', 'ch-dad', 262, 556, 0.8);
  mom = actor('a-mom', 'ch-mom', 326, 552, 0.78);
  stesha = actor('a-stesha', 'ch-stesha', 58, 562);
  bonya = actor('a-bonya', 'ch-bonya', 116, 568, 0.95);
  face(dad, -1); face(mom, -1);
}

function makeLogs() {
  const svg = $('#scene');
  const toSvg = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  LOGS0.forEach(([x, y, r], i) => {
    const g = document.createElementNS(NS, 'g');
    g.classList.add('log', 'pop');
    g.innerHTML = `<g>${logArt()}</g><rect x="-44" y="-22" width="88" height="44" fill="transparent"/>`;
    const L = { el: g, x, y, r, home: [x, y, r], done: false };
    const set = (px, py, rot, sc = 1, sy = sc) => { L.x = px; L.y = py; g.style.transform = `translate(${px}px,${py}px) rotate(${rot}deg) scale(${sc},${sy})`; };
    L.set = set; set(x, y, r);
    let drag = null;
    g.addEventListener('pointerdown', (e) => {
      if (!playing || L.done) return;
      e.stopPropagation(); e.preventDefault();
      g.setPointerCapture(e.pointerId);
      const p = toSvg(e);
      drag = { dx: p.x - L.x, dy: p.y - L.y, sx: p.x, sy: p.y, moved: false };
      g.style.transition = 'none'; g.classList.add('lift');
      sfx.tap();
    });
    g.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const p = toSvg(e);
      if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 6) drag.moved = true;
      set(p.x - drag.dx, p.y - drag.dy, 0, 1.08);
    });
    const up = () => {
      if (!drag) return;
      const moved = drag.moved; drag = null;
      g.classList.remove('lift');
      g.style.transition = 'transform .45s cubic-bezier(.3,1.3,.5,1)';
      const free = SLOTS.map((s, i) => i).filter((i) => !$('#slot-' + i).classList.contains('full'));
      let best = free[0];
      if (moved) {
        best = free.sort((a, b) => Math.hypot(SLOTS[a][0] - L.x, SLOTS[a][1] - L.y) - Math.hypot(SLOTS[b][0] - L.x, SLOTS[b][1] - L.y))[0];
        if (Math.hypot(SLOTS[best][0] - L.x, SLOTS[best][1] - L.y) > 70) { sfx.miss(); return set(...L.home); }
      }
      placeLog(L, best);
    };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    g.addEventListener('click', (e) => e.stopPropagation());
    $('#logs').appendChild(g);
    logs.push(L);
  });
}

async function placeLog(L, i) {
  L.done = true;
  const [x, y, w] = SLOTS[i];
  $('#slot-' + i).classList.add('full');
  L.el.style.transition = 'transform .6s cubic-bezier(.4,1.4,.5,1)';
  L.set(x, y, 0, w / 70, 0.85 - i * 0.08);
  L.el.classList.add('placed');
  setTimeout(() => $('#bridge').appendChild(L.el), 650); // доски — под героями
  tone(392 + placed * 98, 0.12, 'square', 0.05); tone(196, 0.1, 'triangle', 0.08, 0.05);
  placed++;
  hint(`Брёвна на мосту: ${placed} из ${SLOTS.length}`);
  if (placed === 2 && !splashed) return bonyaSplash();
  if (placed === SLOTS.length) return bridgeDone();
}

// Боня не дождалась и прыгнула на недостроенный мост
async function bonyaSplash() {
  splashed = true; playing = false;
  await wait(700);
  await say('bonya', 'Я первая! Я самая смелая!');
  hideDialog();
  await walk(bonya, 180, 520, 600);
  await walk(bonya, 180, 474, 500);
  bonya.el.style.transition = 'transform .35s ease-in, opacity .2s .25s';
  place(bonya, 196, 488); bonya.el.style.opacity = 0;
  await wait(300);
  splash(192, 482);
  await wait(900);
  bonya.el.style.transition = 'none'; place(bonya, 150, 532, true);
  bonya.el.style.opacity = 1;
  await wait(50);
  await walk(bonya, 214, 566, 700);
  face(bonya, 1);
  await wait(200);
  drops(bonya.x + 10, bonya.y - 30, dad.x, dad.y - 90);
  bubble(bonya.x, bonya.y - 66, 'Брр-р-р!');
  await wait(900);
  await say('dad', 'Боня! Теперь и я мокрый!');
  await say('mom', 'Ха-ха! Зато у папы теперь есть свой душ');
  await say('bonya', 'Я проверяла, тёплая ли вода. Не тёплая');
  await say('story', 'Давай достроим мост, пока Боня сохнет');
  hideDialog();
  hint(`Брёвна на мосту: ${placed} из ${SLOTS.length}`);
  playing = true;
}

function splash(x, y) {
  tone(180, 0.35, 'sine', 0.12, 0, 60); tone(900, 0.15, 'triangle', 0.04, 0.05, 300);
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = [...Array(9)].map((_, i) => { const a = Math.PI * (0.15 + i * 0.087), r = 26 + (i % 3) * 8;
    return `<circle class="drop" cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#dff4ff" style="--dx:${Math.cos(a) * r}px;--dy:${-Math.sin(a) * r}px"/>`; }).join('') +
    `<ellipse class="ring" cx="${x}" cy="${y + 4}" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="2"/>`;
  $('#fx').appendChild(g);
  setTimeout(() => g.remove(), 1400);
}
function drops(x1, y1, x2, y2) {
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = [...Array(8)].map((_, i) =>
    `<circle class="fling" cx="${x1}" cy="${y1}" r="${1.6 + (i % 3)}" fill="#bfe8ff" style="--dx:${x2 - x1 + (i - 4) * 5}px;--dy:${y2 - y1 + (i % 4) * 7}px;animation-delay:${i * 40}ms"/>`).join('');
  $('#fx').appendChild(g);
  setTimeout(() => g.remove(), 1600);
}

async function runCh3() {
  await say('story', 'Светлая тропинка привела семью к быстрой реке. А старый мостик унесло водой');
  await say('dad', 'Так, команда! Мосты строить я умею. Нужны брёвна');
  await say('mom', 'Только осторожно: вода ледяная');
  await say('stesha', 'Пап, я помогу! Вон сколько брёвен на берегу');
  await say('story', 'Перетащи брёвна на мост. Или просто нажми на бревно — папа положит его сам');
  hideDialog();
  makeLogs();
  hint(`Брёвна на мосту: 0 из ${SLOTS.length}`);
  playing = true;
}

async function bridgeDone() {
  playing = false; hint('');
  sfx.find();
  await wait(700);
  await say('dad', 'Готово! Самый крепкий мост в волшебном лесу');
  await say('stesha', 'Папа, ты лучший строитель!');
  hideDialog();
  // семья переходит на тот берег: чем дальше, тем меньше
  const cross = (a, x, ms) => walk(a, x, 396, ms, 0.55);
  walk(stesha, 180, 530, 600); await wait(200); walk(bonya, 190, 534, 600);
  await wait(500);
  cross(stesha, 168, 1700); await wait(250); cross(bonya, 194, 1600);
  await wait(300); walk(dad, 180, 530, 700); walk(mom, 200, 532, 900);
  await wait(900);
  cross(dad, 140, 1800); await wait(200); cross(mom, 222, 1800);
  await wait(2000);
  // золотая чешуйка на том берегу
  const it = document.createElementNS(NS, 'g');
  it.setAttribute('transform', 'translate(258,398) scale(.8)');
  it.innerHTML = `<g class="pop"><use href="#it-scale"/></g>`;
  $('#fx').appendChild(it);
  sfx.find();
  await wait(700);
  await say('mom', 'Смотрите, золотая чешуйка! Кто же её обронил?');
  await say('bonya', 'Пахнет дымом… и немножко печеньем');
  await say('stesha', 'Может, это тот, кто забрал звезду?');
  await say('story', 'Дорога к Туманной горе вела дальше. А у мамы Вики уже был план…');
  hideDialog();
  finish(3);
}


// ═══════════ Глава 4. Мамины загадки
// V(кто, текст) — реплика вне say(), её тоже находит скрипт озвучки
const V = (who, t) => t;
const RIDDLES = [
  { q: V('mom', 'Загадка первая: зимой и летом одним цветом'), opts: ['it-tree', 'it-snowman', 'it-ornament'], ok: 0, say: V('stesha', 'Это ёлка!') },
  { q: V('mom', 'Загадка вторая: белое одеяло землю одело. Солнце припекло — одеяло потекло'), opts: ['it-mandarin', 'it-mitten', 'it-flake'], ok: 2, say: V('stesha', 'Это снег!') },
  { q: V('mom', 'Загадка третья: оранжевый, круглый, пахнет Новым годом, а внутри долька к дольке'), opts: ['it-ball', 'it-mandarin', 'it-bone'], ok: 1, say: V('stesha', 'Мандарин!') },
];
const OPT_X = [100, 190, 280], OPT_Y = 596;
const OPT_K = { 'it-ball': 2.2, 'it-bone': 2.6, 'it-mitten': 2, 'it-tree': 1.7, 'it-snowman': 1.7, 'it-ornament': 1.8, 'it-flake': 1.8, 'it-mandarin': 1.9 };
const PRAISE = [V('mom', 'Правильно!'), V('mom', 'Верно, умница!'), V('mom', 'Точно! Все три загадки отгаданы!')];
const NOPE = ['Не-а! Ещё разок', 'Почти! Думай ещё', 'Холодно! Как на улице'];
let riddle = 0, nope = 0, boneJoke = false;

function buildGate() {
  let pines = '';
  for (let x = -10, i = 0; x < 380; x += 22, i++) { const h = 30 + ((i * 41) % 26); pines += `<path d="M${x},${430 - h} L${x - h * 0.3},432 L${x + h * 0.3},432Z" fill="${i % 2 ? '#3f6f58' : '#4a7c63'}"/><path d="M${x},${430 - h} L${x - h * 0.12},${430 - h * 0.6} L${x + h * 0.12},${430 - h * 0.6}Z" fill="#fff"/>`; }
  return `
  <rect y="-700" width="360" height="1340" fill="#6f7fc8"/>
  <linearGradient id="g-eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7fc8"/><stop offset=".5" stop-color="#c7a6d8"/><stop offset=".7" stop-color="#f6cfc0"/></linearGradient>
  <rect width="360" height="640" fill="url(#g-eve)"/>
  <circle cx="300" cy="80" r="22" fill="#fff6d6" opacity=".9"/>
  <path d="M-20,440 L120,120 L150,150 L190,70 L240,140 L270,110 L380,440Z" fill="#7d74ac"/>
  <path d="M120,120 L150,150 L190,70 L240,140 L270,110 L282,140 L246,170 L214,150 L190,186 L160,166 L132,180 L110,146Z" fill="#f2eefc"/>
  <g class="mist"><ellipse cx="110" cy="250" rx="90" ry="14" fill="#fff" opacity=".5"/><ellipse cx="260" cy="300" rx="100" ry="16" fill="#fff" opacity=".45"/></g>
  ${pines}
  <path d="M0,428 Q90,410 180,424 Q270,410 360,426 V640 H0Z" fill="url(#g-bank)"/>
  <g id="gate">
    <ellipse cx="180" cy="494" rx="92" ry="10" fill="#b9c8e2"/>
    <rect id="gate-glow" x="142" y="318" width="76" height="176" fill="#fff3c4" opacity="0"/>
    <g id="door-l" class="door"><rect x="142" y="318" width="38" height="176" fill="#bfe6ff" stroke="#8ec8ef" stroke-width="2"/><path d="M150,340 l10,14 l-6,10 l12,18 M152,420 l14,-10 l6,16" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/><circle cx="174" cy="410" r="3" fill="#8ec8ef"/></g>
    <g id="door-r" class="door"><rect x="180" y="318" width="38" height="176" fill="#bfe6ff" stroke="#8ec8ef" stroke-width="2"/><path d="M210,346 l-10,14 l6,10 l-12,18 M206,430 l-14,-10 l-4,14" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/><circle cx="186" cy="410" r="3" fill="#8ec8ef"/></g>
    <rect x="110" y="296" width="32" height="200" rx="4" fill="#8f9bb8"/><rect x="218" y="296" width="32" height="200" rx="4" fill="#8f9bb8"/>
    <path d="M116,330 h20 M116,380 h20 M116,430 h20 M224,330 h20 M224,380 h20 M224,430 h20" stroke="#7a86a4" stroke-width="2"/>
    <path d="M104,300 Q180,226 256,300" stroke="#8f9bb8" stroke-width="22" fill="none"/>
    <path d="M100,294 Q180,216 260,294" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="106" y="290" width="40" height="10" rx="5" fill="#fff"/><rect x="214" y="290" width="40" height="10" rx="5" fill="#fff"/>
    ${[[134, 278], [180, 254], [226, 278]].map(([x, y], i) => `<circle class="halo4" id="halo4-${i}" cx="${x}" cy="${y}" r="20" fill="url(#g-halo)" opacity="0"/><circle class="lamp4" id="lamp4-${i}" cx="${x}" cy="${y}" r="8" fill="#5d6a8a" stroke="#fff" stroke-width="2"/>`).join('')}
  </g>
  <g fill="#fff"><ellipse cx="40" cy="560" rx="26" ry="7"/><ellipse cx="330" cy="610" rx="30" ry="8"/></g>
  <g id="items"></g><g id="actors"></g><g id="opts"></g><g id="fx"></g>`;
}

function setupCh4() {
  riddle = 0; nope = 0; boneJoke = false;
  setWorld(buildGate());
  stesha = actor('a-stesha', 'ch-stesha', 62, 548);
  bonya = actor('a-bonya', 'ch-bonya', 112, 556, 0.95);
  mom = actor('a-mom', 'ch-mom', 262, 540, 0.82);
  dad = actor('a-dad', 'ch-dad', 318, 546, 0.84);
  face(mom, -1); face(dad, -1);
}

function showOpts(r) {
  const box = $('#opts'); box.innerHTML = '';
  r.opts.forEach((id, i) => {
    const g = document.createElementNS(NS, 'g');
    g.classList.add('opt'); g.dataset.i = i;
    g.setAttribute('transform', `translate(${OPT_X[i]},${OPT_Y})`);
    g.innerHTML = `<g class="pop"><g class="opt-in"><circle r="31" fill="#fff" stroke="#c9b8e8" stroke-width="3"/><use href="#${id}" transform="translate(0,${13 * OPT_K[id] / 1.8}) scale(${OPT_K[id]})"/></g></g>`;
    box.appendChild(g);
  });
}
// ждём нажатия на одну из картинок
function pick(r) {
  return new Promise((resolve) => {
    const box = $('#opts');
    const h = (e) => {
      const g = e.target.closest('.opt'); e.stopPropagation();
      if (!g || !playing || busy) return;
      box.removeEventListener('click', h);
      resolve({ i: +g.dataset.i, g, id: r.opts[+g.dataset.i] });
    };
    box.addEventListener('click', h);
  });
}

async function askRiddle(r, n) {
  await say('mom', r.q);
  hideDialog();
  hint('Выбери картинку-отгадку');
  showOpts(r);
  playing = true;
  for (;;) {
    const { i, g, id } = await pick(r);
    busy = true;
    if (i === r.ok) {
      g.classList.add('right'); sfx.find(); hint('');
      $('#lamp4-' + n).classList.add('on'); $('#halo4-' + n).setAttribute('opacity', '1');
      await wait(600);
      playing = false;
      await say('stesha', r.say);
      await say('mom', PRAISE[n]);
      $('#opts').innerHTML = '';
      busy = false;
      return;
    }
    sfx.miss();
    const inner = g.querySelector('.opt-in');
    inner.classList.remove('shake'); inner.offsetWidth; inner.classList.add('shake');
    if (id === 'it-bone' && !boneJoke) {
      boneJoke = true; playing = false;
      await say('bonya', 'Косточка — всегда правильный ответ! Но, кажется, не сегодня');
      hideDialog(); playing = true;
    } else bubble(bonya.x, bonya.y - 62, NOPE[nope++ % NOPE.length]);
    await wait(500);
    busy = false;
  }
}
async function runCh4() {
  await say('story', 'Дорога привела семью к подножию Туманной горы. Путь наверх закрывали ледяные ворота');
  await say('stesha', 'Смотрите, на воротах что-то написано!');
  await say('mom', 'Это загадки. Я их обожаю! Отгадаем три — и ворота откроются');
  await say('story', 'Слушай мамину загадку и нажимай на картинку-отгадку');
  for (let n = 0; n < RIDDLES.length; n++) {
    await askRiddle(RIDDLES[n], n);
    if (n === 1) {
      await say('bonya', 'А можно загадку про шашлык?');
      await say('mom', 'Можно. Что исчезает быстрее всего, когда рядом Боня?');
      await say('bonya', 'Шашлык! Ой… Это я про себя отгадала');
    }
  }
  hideDialog();
  await gateOpen();
}

async function gateOpen() {
  playing = false; hint('');
  sfx.find();
  $('#door-l').classList.add('open'); $('#door-r').classList.add('open');
  $('#gate-glow').setAttribute('opacity', '.9');
  await wait(1400);
  await say('dad', 'Вот это мама! Ни одна загадка не устоит');
  await say('mom', 'Это вы с Боней мне подсказывали');
  await say('bonya', 'Я подсказывала носом. Мандарины пахнут на весь лес');
  hideDialog();
  walk(stesha, 170, 500, 1300, 0.8); await wait(200); walk(bonya, 196, 504, 1200, 0.78);
  await wait(300); walk(mom, 214, 498, 1300, 0.68); walk(dad, 150, 498, 1400, 0.7);
  await wait(1700);
  // развязка: звезда нашлась и вернулась на ёлку
  const star = document.createElementNS(NS, 'g');
  star.setAttribute('transform', 'translate(180,190)');
  star.innerHTML = '<g class="star-rise"><circle r="70" fill="url(#g-halo)"/><path d="M0,-34 L9,-11 L33,-10 L14,5 L21,28 L0,15 L-21,28 L-14,5 L-33,-10 L-9,-11Z" fill="#ffd34d" stroke="#e9a23a" stroke-width="2.5" stroke-linejoin="round"/></g>';
  $('#fx').appendChild(star); sfx.find();
  await wait(1500);
  await say('story', 'За воротами сияла волшебная звезда. Она нашлась!');
  await say('stesha', 'Ура! Мы нашли звезду!');
  hideDialog();
  const tree = document.createElementNS(NS, 'g');
  tree.setAttribute('transform', 'translate(180,500)');
  tree.innerHTML = `<g class="pop"><use href="#it-tree" transform="scale(8)"/>${[[-22, -160, "#ff5a5a"], [20, -150, "#5ab4ff"], [-48, -92, "#ffd34d"], [50, -96, "#ff8ad0"], [-78, -34, "#ff8ad0"], [80, -36, "#ff5a5a"], [0, -118, "#ffd34d"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}</g>`;
  $('#items').appendChild(tree); // за героями
  star.firstChild.classList.add('on-tree'); sfx.card();
  await wait(1400);
  await say('story', 'Семья вернула звезду на главную ёлку, и в волшебном лесу наступил Новый год!');
  hideDialog();
  finish(4);
}

// ═══════════ главы, меню и награды
const CHAPTERS = [
  { title: 'Светящийся камень', setup: setupCh1, run: runCh1, card: ['assets/cards/bonya-2.jpg', 'Настоящая Боня', 'Боня в траве'], head: 'Ты нашла карточку!' },
  { title: 'Волшебный лес', setup: setupCh2, run: runCh2, card: ['assets/cards/bonya-1.jpg', 'Боня гуляет по снегу', 'Боня в зимнем комбинезоне'], head: 'Новая карточка!' },
  { title: 'Папин мост', setup: setupCh3, run: runCh3, card: ['assets/cards/bonya-3.jpg', 'Боня на пикнике', 'Боня на белом пледе'], head: 'Ещё одна карточка!' },
  { title: 'Мамины загадки', setup: setupCh4, run: runCh4, card: ['assets/cards/bonya-4.jpg', 'Боня-капитан', 'Боня в голубой кофточке на катере'], head: 'Карточка капитана!' },
];
const done = (n) => localStorage.getItem('stesha.ch' + n) === '1';
let current = 0;

async function playChapter(n) {
  current = n;
  preloadVoices();
  resetChapter();
  $('#title').classList.add('hidden'); $('#end').classList.add('hidden'); $('#win').classList.add('hidden');
  document.body.classList.add('playing');
  CHAPTERS[n - 1].setup();
  await wait(400);
  await CHAPTERS[n - 1].run();
}
// главы заканчиваются по-разному, поэтому финал вызывают сами главы через onChapterEnd
function finish(n) {
  document.body.classList.remove('playing');
  localStorage.setItem('stesha.ch' + n, '1');
  if (!CHAPTERS[n]) { showWin(); return; } // последняя глава — сразу поздравление, без лишних нажатий
  const c = CHAPTERS[n - 1];
  $('#end-kicker').textContent = `Глава ${n} пройдена`;
  $('#end-head').textContent = c.head;
  $('#card').classList.remove('open');
  $('#card-img').src = c.card[0]; $('#card-img').alt = c.card[2];
  $('#card-cap').textContent = c.card[1];
  $('#next').textContent = `Дальше: глава ${n + 1}`;
  calm($('#end'));
  $('#end').classList.remove('hidden');
}
function showTitle() {
  resetChapter();
  document.body.classList.remove('playing');
  $('#end').classList.add('hidden'); $('#win').classList.add('hidden');
  // главы открываются по порядку; прогресс хранится в браузере (localStorage)
  const first = CHAPTERS.findIndex((_, i) => !done(i + 1));
  const all = first < 0, go = all ? 1 : first + 1;
  $('#start').innerHTML = all ? 'Сыграть ещё раз' : go === 1 ? 'Начать сказку' : `Продолжить<small>Глава ${go}. ${CHAPTERS[go - 1].title}</small>`;
  $('#start').dataset.ch = go;
  $('#chapters').innerHTML = CHAPTERS.map((c, i) => {
    const n = i + 1;
    if (done(n)) return `<button class="dot done" data-ch="${n}" aria-label="Глава ${n}. ${c.title} — пройдена, сыграть снова">★</button>`;
    if (n === go) return `<span class="dot now" aria-label="Глава ${n} — следующая">${n}</span>`;
    return `<span class="dot lock" aria-label="Глава ${n} — закрыта">🔒</span>`;
  }).join('');
  $('#gift2').classList.toggle('hidden', !all);
  $('#path-note').textContent = all ? 'Сказка пройдена! Звёздочки — главы, их можно сыграть снова' : first > 0 ? 'Звёздочки — пройденные главы, их можно сыграть снова' : '';
  $('#title').classList.remove('hidden');
  setupCh1();
}

// сцена всегда во всю ширину; на высоких экранах (iPhone) сверху добавляется небо
function fit() {
  const st = $('#stage'), h = Math.max(640, 360 * st.clientHeight / st.clientWidth);
  $('#scene').setAttribute('viewBox', `0 ${640 - h} 360 ${h}`);
}
addEventListener('resize', fit);

// ═══════════ финал: подарок
const WIN_LINE = V('bonya', 'Ура! Ты прошла всю сказку! А теперь беги к маме и папе — у них для тебя сюрприз!');
// первые мгновения экран не слушает нажатия: кто быстро жал на реплики, не проскочит его
function calm(el, ms = 900) { el.classList.add('calm'); setTimeout(() => el.classList.remove('calm'), ms); }
let winT = 0;
function showWin() {
  resetChapter();
  document.body.classList.remove('playing');
  $('#title').classList.add('hidden'); $('#end').classList.add('hidden');
  $('#box').classList.remove('open'); $('#win-open').classList.add('hidden'); $('#confetti').innerHTML = '';
  $('#win-cards').innerHTML = CHAPTERS.map((c, i) => `<img src="${c.card[0]}" alt="${c.card[2]}" style="--r:${[-8, 4, -3, 7, -5, 3][i % 6]}deg;animation-delay:${0.6 + i * 0.15}s">`).join('');
  $('#win').classList.remove('hidden');
  calm($('#win'), 4500);
  clearTimeout(winT); winT = setTimeout(openGift, 1800); // подарок открывается сам
}
function openGift() {
  clearTimeout(winT); if ($('#win').classList.contains('hidden')) return;
  const b = $('#box'); if (b.classList.contains('open')) return;
  b.classList.add('open'); audio(); sfx.card(); setTimeout(() => sfx.find(), 350);
  const colors = ['#ff5a5a', '#ffd34d', '#5ab4ff', '#7de07a', '#ff8ad0', '#fff'];
  $('#confetti').innerHTML = [...Array(70)].map((_, i) => `<i style="left:${(i * 37) % 100}%;background:${colors[i % 6]};--dx:${((i * 53) % 60) - 30}vw;--rot:${(i * 97) % 720}deg;animation-duration:${2.4 + (i % 7) * 0.35}s;animation-delay:${(i % 10) * 0.06}s"></i>`).join('');
  setTimeout(() => { if ($('#win').classList.contains('hidden')) return; $('#win-open').classList.remove('hidden'); playVoice('bonya|' + WIN_LINE); }, 700);
}

// ——— запуск
$('#defs').innerHTML = DEFS;
// глава 1 заканчивается после foundStone, глава 2 — после trailLit
const _foundStone = foundStone; foundStone = async (...a) => { await _foundStone(...a); finish(1); };
const _trailLit = trailLit; trailLit = async () => { await _trailLit(); finish(2); };

$('#stage').addEventListener('click', () => { if (advance) advance(); });
$('#start').addEventListener('click', (e) => { e.stopPropagation(); audio(); startMusic(); sfx.tap(); playChapter(+e.currentTarget.dataset.ch); });
$('#chapters').addEventListener('click', (e) => { const b = e.target.closest('[data-ch]'); if (!b) return; e.stopPropagation(); audio(); startMusic(); sfx.tap(); playChapter(+b.dataset.ch); });
$('#next').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); playChapter(current + 1); });
$('#again').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); playChapter(current); });
$('#gift2').addEventListener('click', (e) => { e.stopPropagation(); audio(); startMusic(); sfx.tap(); showWin(); });
$('#box').addEventListener('click', (e) => { e.stopPropagation(); openGift(); });
$('#win-menu').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); stopVoice(); $('#win').classList.add('hidden'); showTitle(); });
$('#menu').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); showTitle(); });
$('#card').addEventListener('click', (e) => { const c = e.currentTarget; if (!c.classList.contains('open')) sfx.card(); c.classList.toggle('open'); });
$('#mute').addEventListener('click', (e) => { e.stopPropagation(); muted = !muted; if (muted) stopVoice(); audio(); startMusic(); musicLevel(MUSIC_VOL, 200); e.currentTarget.classList.toggle('off', muted); });

showTitle();
fit();
// для проверки: ?end=N — сразу финал главы N
const qEnd = +new URLSearchParams(location.search).get('end');
if (qEnd) { $('#title').classList.add('hidden'); current = qEnd; finish(qEnd); }
// для проверки: ?ch=N — кнопка на титуле сразу запускает главу N
const qCh = +new URLSearchParams(location.search).get('ch');
if (qCh && CHAPTERS[qCh - 1]) { $('#start').dataset.ch = qCh; $('#start').textContent = `Глава ${qCh} (проверка)`; }
