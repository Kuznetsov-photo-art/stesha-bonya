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
  <stop offset="0" stop-color="#a6d46e"/><stop offset="1" stop-color="#5c9b43"/>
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

<g id="ch-stesha">
  <path d="M-21,-96 Q-27,-66 -19,-50 L19,-50 Q27,-66 21,-96Z" fill="#6b3f24"/>
  <rect x="-11" y="-30" width="7" height="26" rx="3" fill="${SKIN2}"/><rect x="4" y="-30" width="7" height="26" rx="3" fill="${SKIN2}"/>
  <rect x="-11.5" y="-14" width="8" height="10" rx="2" fill="#fff"/><rect x="3.5" y="-14" width="8" height="10" rx="2" fill="#fff"/>
  <ellipse cx="-7.5" cy="-3" rx="7" ry="3.8" fill="#e5799a"/><ellipse cx="7.5" cy="-3" rx="7" ry="3.8" fill="#e5799a"/>
  <path d="M-13,-66 Q-23,-52 -20,-38M13,-66 Q23,-52 20,-38" stroke="${SKIN2}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
  <path d="M-13,-72 Q0,-75 13,-72 L25,-28 Q0,-22 -25,-28Z" fill="url(#p-dress)"/>
  <path d="M-25,-28 Q0,-22 25,-28 L26,-23 Q0,-16 -26,-23Z" fill="#fff"/>
  <circle cx="-14" cy="-67" r="7" fill="url(#p-dress)"/><circle cx="14" cy="-67" r="7" fill="url(#p-dress)"/>
  <rect x="-3.5" y="-78" width="7" height="6" fill="#ebbf9f"/>
  <path d="M-15,-73 Q-17,-62 -6,-60 Q0,-62 0,-70 Q0,-62 6,-60 Q17,-62 15,-73 Q0,-76 -15,-73Z" fill="#fff" stroke="#f3a3b8" stroke-width="2"/>
  <path d="M-3.5,-71 L0,-69 L3.5,-71 L3.5,-66 L0,-68.5 L-3.5,-66Z" fill="#ec8fab"/>
  <circle cx="-18.5" cy="-91" r="3.5" fill="${SKIN2}"/><circle cx="18.5" cy="-91" r="3.5" fill="${SKIN2}"/>
  <circle cx="0" cy="-93" r="19" fill="${SKIN}"/>
  <path d="M-20.5,-90 Q-23,-117 0,-115 Q23,-117 20.5,-90 Q19,-104 9,-107 Q3,-104 0,-109 Q-3,-104 -9,-107 Q-19,-104 -20.5,-90Z" fill="#6b3f24"/>
  <path d="M-20,-97 Q-25,-76 -17,-60 Q-15,-74 -16.5,-90Z M20,-97 Q25,-76 17,-60 Q15,-74 16.5,-90Z" fill="#6b3f24"/>
  <g transform="translate(17,-109) rotate(20)"><path d="M0,0 L-9,-7 L-9,7Z M0,0 L9,-7 L9,7Z" fill="#fff" stroke="#f3a3b8" stroke-width="1.2"/><circle r="2.5" fill="#f3a3b8"/></g>
  <path d="M-10,-98.5 Q-7,-100.5 -4,-98.5M4,-98.5 Q7,-100.5 10,-98.5" stroke="#5a3520" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <ellipse cx="-7" cy="-91" rx="3.2" ry="4" fill="#3a2418"/><ellipse cx="7" cy="-91" rx="3.2" ry="4" fill="#3a2418"/>
  <circle cx="-6" cy="-92.6" r="1.3" fill="#fff"/><circle cx="8" cy="-92.6" r="1.3" fill="#fff"/>
  <circle cx="-11.5" cy="-85" r="3.2" fill="#f49aa8" opacity=".45"/><circle cx="11.5" cy="-85" r="3.2" fill="#f49aa8" opacity=".45"/>
  <path d="M-1.2,-87.5 Q0,-86.3 1.2,-87.5" stroke="#d99a7e" stroke-width="1" fill="none" stroke-linecap="round"/>
  <path d="M-4,-82.5 Q0,-78.8 4,-82.5" stroke="#b5485e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</g>

<g id="ch-bonya"><g class="bob">
  <g class="tail"><circle cx="-27" cy="-37" r="7" fill="#e2a86e"/><circle cx="-31" cy="-45" r="6" fill="#e8b47c"/><circle cx="-26" cy="-50" r="5" fill="#eab983"/></g>
  <rect x="-22" y="-16" width="8" height="15" rx="4" fill="#d29656"/><rect x="-12" y="-16" width="8" height="15" rx="4" fill="#e2a86e"/>
  <rect x="9" y="-16" width="8" height="15" rx="4" fill="#d29656"/><rect x="18" y="-16" width="8" height="15" rx="4" fill="#e2a86e"/>
  <ellipse cx="-18" cy="-2" rx="5" ry="2.6" fill="#efc48e"/><ellipse cx="-8" cy="-2" rx="5" ry="2.6" fill="#f2cb98"/>
  <ellipse cx="13" cy="-2" rx="5" ry="2.6" fill="#efc48e"/><ellipse cx="22" cy="-2" rx="5" ry="2.6" fill="#f2cb98"/>
  <ellipse cx="0" cy="-23" rx="26" ry="14" fill="url(#p-sweater)"/>
  <path d="M-25,-19 Q0,-11 25,-19M-24,-28 Q0,-35 24,-28" stroke="#f3f3f6" stroke-width="1.3" fill="none" opacity=".85"/>
  <rect x="-22.5" y="-18" width="9" height="4" rx="2" fill="#1e1e24"/><rect x="17.5" y="-18" width="9" height="4" rx="2" fill="#1e1e24"/>
  <ellipse cx="17" cy="-32" rx="10" ry="7.5" fill="#2e2f37"/>
  <g transform="translate(21,-44)">
    <ellipse cx="-12" cy="4" rx="6" ry="11" fill="#c98a50" transform="rotate(15 -12 4)"/>
    <circle r="14" fill="#e6ad73"/>
    <circle cx="-8" cy="-9" r="7" fill="#e9b47c"/><circle cx="6" cy="-11" r="7.5" fill="#ebb880"/><circle cx="-1" cy="-13" r="7" fill="#edbd86"/>
    <ellipse cx="12" cy="4" rx="6" ry="11" fill="#d6995f" transform="rotate(-15 12 4)"/>
    <ellipse cx="1" cy="5" rx="8" ry="6.5" fill="#f3cfa0"/>
    <circle cx="-5" cy="-2" r="2.9" fill="#1b1410"/><circle cx="6" cy="-2" r="2.9" fill="#1b1410"/>
    <circle cx="-4.1" cy="-3" r="1" fill="#fff"/><circle cx="6.9" cy="-3" r="1" fill="#fff"/>
    <ellipse cx="1" cy="3" rx="3.4" ry="2.5" fill="#1b1410"/>
    <path d="M0.6,8 Q1.6,13 3,8Z" fill="#ef7d8f"/>
    <path d="M-2,7 Q1,9.5 4,7" stroke="#6b3a24" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <circle cx="1" cy="13.5" r="2" fill="#e8c35a"/>
  </g>
</g></g>

<g id="ch-dad">
  <rect x="-13" y="-62" width="11" height="58" rx="3" fill="#e2d6bf"/><rect x="2" y="-62" width="11" height="58" rx="3" fill="#d9ccb2"/>
  <ellipse cx="-8" cy="-3" rx="9" ry="4" fill="#3a3330"/><ellipse cx="8" cy="-3" rx="9" ry="4" fill="#3a3330"/>
  <path d="M20,-116 Q28,-100 26,-88" stroke="#a8c5e6" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="M26,-88 Q27,-76 22,-68" stroke="${SKIN2}" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M-21,-118 Q0,-123 21,-118 L19,-60 L-19,-60Z" fill="#a8c5e6"/>
  <rect x="-19" y="-64" width="38" height="5" fill="#3a3330"/>
  <circle cx="0" cy="-96" r="1.2" fill="#fff"/><circle cx="0" cy="-84" r="1.2" fill="#fff"/><circle cx="0" cy="-72" r="1.2" fill="#fff"/>
  <path d="M-7,-120 L0,-106 L7,-120Z" fill="${SKIN2}"/>
  <path d="M-3,-113 l3,2 l3,-2" stroke="#4a5a6a" fill="none" stroke-width="1"/>
  <path d="M-9,-121 L-2,-108 L-13,-113Z M9,-121 L2,-108 L13,-113Z" fill="#c3d8ef"/>
  <path d="M-20,-116 Q-30,-100 -30,-92" stroke="#a8c5e6" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="M-30,-92 Q-36,-84 -44,-86" stroke="${SKIN2}" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M-44,-86 L-60,-93" stroke="#5a5a5a" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="-71" y="-100" width="12" height="8" rx="1.5" fill="#9a9a9a" transform="rotate(-22 -65 -96)"/>
  <rect x="-5" y="-130" width="10" height="10" fill="#e9bc9a"/>
  <circle cx="-15.5" cy="-142" r="4" fill="#ebbd9b"/><circle cx="15.5" cy="-142" r="4" fill="#ebbd9b"/>
  <circle cx="0" cy="-143" r="16" fill="#f1c9aa"/>
  <path d="M-16,-145 Q-17,-163 0,-162 Q17,-163 16,-145 Q13,-155 0,-155 Q-13,-155 -16,-145Z" fill="#4a2f20"/>
  <path d="M-9,-149 Q-6,-151 -3,-149M3,-149 Q6,-151 9,-149" stroke="#4a2f20" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <circle cx="-6" cy="-144" r="2" fill="#2a1c14"/><circle cx="6" cy="-144" r="2" fill="#2a1c14"/>
  <circle cx="-10" cy="-138" r="3" fill="#f0a090" opacity=".4"/><circle cx="10" cy="-138" r="3" fill="#f0a090" opacity=".4"/>
  <path d="M-7,-136 Q0,-128.5 7,-136Z" fill="#fff" stroke="#9a4a3a" stroke-width="1.3" stroke-linejoin="round"/>
</g>

<g id="ch-mom">
  <path d="M-19,-142 Q-29,-110 -22,-84 Q-17,-78 -12,-86 Q-8,-80 0,-86 Q8,-80 12,-86 Q17,-78 22,-84 Q29,-110 19,-142Z" fill="url(#g-hair-mom)"/>
  <rect x="-10" y="-52" width="7" height="48" rx="3" fill="#f3d0b6"/><rect x="3" y="-52" width="7" height="48" rx="3" fill="#efc8ac"/>
  <ellipse cx="-6.5" cy="-3" rx="6.5" ry="3.2" fill="#1d1a20"/><ellipse cx="6.5" cy="-3" rx="6.5" ry="3.2" fill="#1d1a20"/>
  <path d="M-15,-118 Q0,-122 15,-118 L20,-50 Q0,-46 -20,-50Z" fill="#26222c"/>
  <path d="M-6,-119 L0,-104 L6,-119Z" fill="#f3d0b6"/>
  <rect x="-16" y="-86" width="32" height="4" fill="#111"/>
  <rect x="-3" y="-87" width="6" height="6" fill="none" stroke="#d9b45a" stroke-width="1.4"/>
  <path d="M-14,-116 Q-24,-110 -24,-102M14,-116 Q24,-110 24,-102" stroke="#26222c" stroke-width="8" stroke-linecap="round" fill="none"/>
  <g class="plaid"><rect x="-27" y="-104" width="54" height="40" rx="3" fill="url(#p-plaid)"/></g>
  <circle cx="-24" cy="-103" r="3.6" fill="#f3d0b6"/><circle cx="24" cy="-103" r="3.6" fill="#f3d0b6"/>
  <rect x="-4.5" y="-126" width="9" height="8" fill="#ecc3a8"/>
  <circle cx="0" cy="-138" r="15.5" fill="#f6d5bd"/>
  <path d="M-17,-140 Q-24,-122 -18,-106 Q-13,-118 -14.5,-132Z M17,-140 Q24,-122 18,-106 Q13,-118 14.5,-132Z" fill="url(#g-hair-mom)"/>
  <path d="M-17,-136 Q-18,-158 0,-157 Q18,-158 17,-136 Q11,-150 1,-151 Q-7,-148 -17,-136Z" fill="#9a4f26"/>
  <path d="M-8.5,-142.5 Q-5.5,-144.5 -2.5,-142.5M2.5,-142.5 Q5.5,-144.5 8.5,-142.5" stroke="#6b3a1e" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="-5.5" cy="-138" rx="2.3" ry="2.7" fill="#3d5a4a"/><ellipse cx="5.5" cy="-138" rx="2.3" ry="2.7" fill="#3d5a4a"/>
  <circle cx="-4.8" cy="-139" r=".9" fill="#fff"/><circle cx="6.2" cy="-139" r=".9" fill="#fff"/>
  <circle cx="-9.5" cy="-133" r="2.8" fill="#f2a0a0" opacity=".4"/><circle cx="9.5" cy="-133" r="2.8" fill="#f2a0a0" opacity=".4"/>
  <path d="M-4.5,-130.5 Q0,-127 4.5,-130.5 Q0,-128.6 -4.5,-130.5Z" fill="#d9707a"/>
</g>

<linearGradient id="g-night" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#141130"/><stop offset=".42" stop-color="#2c2560"/><stop offset=".56" stop-color="#2d4f5a"/><stop offset="1" stop-color="#1b3a33"/>
</linearGradient>
<linearGradient id="g-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c5a4c"/><stop offset="1" stop-color="#173329"/></linearGradient>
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
<linearGradient id="g-bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccc6a"/><stop offset="1" stop-color="#5f9a43"/></linearGradient>
<clipPath id="c-river"><rect y="404" width="360" height="132"/></clipPath>
<g id="it-scale"><circle cy="-10" r="18" fill="url(#g-halo)" class="glow"/><path d="M0,-22 Q12,-12 8,-2 Q0,4 -8,-2 Q-12,-12 0,-22Z" fill="#f2c13a" stroke="#c98a1e" stroke-width="1.2"/><path d="M-3,-16 Q0,-8 -4,-3" stroke="#fff6c8" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>

<g id="ch-star">
  <circle r="30" fill="#ffe9c9"/>
  <path d="M0,-17 L5,-5.5 L17,-5 L7.5,3 L11,15 L0,8 L-11,15 L-7.5,3 L-17,-5 L-5,-5.5Z" fill="#ffc94a" stroke="#e9a23a" stroke-width="1.5" stroke-linejoin="round"/>
</g>

<g id="it-ball"><circle cx="0" cy="-9" r="9" fill="#e8504a"/><path d="M-9,-9 Q0,-4 9,-9" stroke="#fff" stroke-width="2.4" fill="none"/><circle cx="-3" cy="-13" r="2" fill="#fff" opacity=".6"/></g>
<g id="it-slipper"><path d="M-14,-2 Q-16,-10 -6,-11 L10,-9 Q16,-7 14,-2Z" fill="#4a78c8"/><path d="M-4,-11 Q4,-16 10,-9" fill="#2f5aa6"/><circle cx="3" cy="-13" r="3" fill="#fff"/></g>
<g id="it-bone"><path d="M-12,-6 h24" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/><circle cx="-13" cy="-8" r="3.4" fill="#fffaf0"/><circle cx="-13" cy="-4" r="3.4" fill="#fffaf0"/><circle cx="13" cy="-8" r="3.4" fill="#fffaf0"/><circle cx="13" cy="-4" r="3.4" fill="#fffaf0"/></g>
<g id="it-hedgehog">
  <path d="M-15,0 Q-17,-10 -11,-15 L-9,-21 L-6,-16 L-3,-23 L0,-17 L3,-23 L5,-16 L9,-20 L10,-13 Q16,-8 14,0Z" fill="#7a5638"/>
  <path d="M8,0 Q8,-10 16,-8 Q22,-5 22,-1 Z" fill="#e6c49a"/><circle cx="16" cy="-5" r="1.3" fill="#222"/><circle cx="22" cy="-2" r="1.5" fill="#222"/>
</g>
<g id="it-stone">
  <circle cx="0" cy="-10" r="22" fill="url(#g-glow)" class="glow"/>
  <path d="M-8,-2 L-10,-10 L-4,-18 L5,-18 L10,-9 L7,-1Z" fill="#6fd6e8"/>
  <path d="M-4,-18 L-1,-9 L5,-18Z M-1,-9 L-10,-10 L-8,-2Z" fill="#b4f2fb"/><path d="M-1,-9 L10,-9 L7,-1Z" fill="#3fb2cc"/>
</g>
`;

// ——— сцена
function tree(x, h, c) {
  return `<path d="M${x},${336 - h} L${x - h * 0.32},336 L${x + h * 0.32},336Z" fill="${c}"/>`;
}
function bush(dark, light) {
  return `<circle cx="-22" cy="-14" r="15" fill="${dark}"/><circle cx="20" cy="-14" r="15" fill="${dark}"/><circle cx="0" cy="-24" r="20" fill="${light}"/>
  <circle cx="-12" cy="-30" r="12" fill="${light}"/><circle cx="12" cy="-28" r="12" fill="${light}"/>
  <circle cx="-6" cy="-34" r="4" fill="#ffffff" opacity=".18"/><circle cx="-26" cy="-10" r="2.2" fill="#f06a8a"/><circle cx="24" cy="-18" r="2.2" fill="#f7d34a"/><circle cx="8" cy="-12" r="2.2" fill="#fff"/>`;
}

function buildScene() {
  let forest = '';
  for (let x = -10, i = 0; x < 380; x += 19, i++) forest += tree(x, 46 + ((i * 37) % 30), i % 2 ? '#3f6e4b' : '#4b7d55');
  let tufts = '';
  for (let i = 0; i < 26; i++) {
    const x = (i * 83) % 350 + 5, y = 360 + ((i * 131) % 270);
    tufts += `<path d="M${x},${y} l2,-7 l2,7 l2,-5 l1,5" stroke="#4f8d3a" stroke-width="1.2" fill="none" opacity=".7"/>`;
  }
  return `
  <rect y="-600" width="360" height="600" fill="#7aa6e0"/><rect width="360" height="640" fill="url(#g-sky)"/>
  <g fill="#fff" opacity=".6"><ellipse cx="290" cy="-40" rx="30" ry="10"/><ellipse cx="60" cy="-140" rx="26" ry="9"/></g>
  <circle cx="300" cy="232" r="60" fill="url(#g-sun)"/><circle cx="300" cy="232" r="18" fill="#fff4cf"/>
  <g fill="#fff" opacity=".75"><ellipse cx="70" cy="90" rx="34" ry="11"/><ellipse cx="92" cy="82" rx="22" ry="12"/><ellipse cx="250" cy="130" rx="30" ry="9"/><ellipse cx="232" cy="124" rx="18" ry="10"/></g>
  <path d="M0,320 Q80,280 170,305 Q260,280 360,300 V340 H0Z" fill="#88b46f"/>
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
  </g>
  <rect y="330" width="360" height="310" fill="url(#g-lawn)"/>
  ${tufts}
  <g fill="#c9b79a"><ellipse cx="112" cy="372" rx="12" ry="4"/><ellipse cx="124" cy="392" rx="13" ry="4.5"/><ellipse cx="138" cy="416" rx="14" ry="5"/></g>

  <g id="house">
    <rect x="8" y="210" width="144" height="146" fill="#c98b5a"/>
    <g stroke="#a86d42" stroke-width="1">${[230, 250, 270, 290, 310, 330].map((y) => `<line x1="8" x2="152" y1="${y}" y2="${y}"/>`).join('')}</g>
    <path d="M-4,214 L80,150 L164,214Z" fill="#8a3b2e"/><path d="M-4,214 L80,150 L164,214" stroke="#6e2a20" stroke-width="5" fill="none"/>
    <rect x="62" y="172" width="36" height="28" fill="#ffe39a" stroke="#fff" stroke-width="3"/>
    <rect x="18" y="232" width="34" height="34" fill="#ffe39a" stroke="#fff" stroke-width="3"/><line x1="35" x2="35" y1="232" y2="266" stroke="#fff" stroke-width="2"/>
    <rect x="100" y="270" width="36" height="80" fill="#7a4a2c"/><circle cx="128" cy="312" r="2.4" fill="#e8c35a"/>
    <rect x="-2" y="348" width="164" height="10" fill="#a8734a"/>
    <rect x="128" y="120" width="12" height="40" fill="#7d3a2c"/>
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

  <g id="spots"></g>
  <g id="items"></g>
  <g id="actors"></g>
  <g id="fx"></g>`;
}

// места в саду, где Боня ищет; камень — в правом кусте
const SPOTS = [
  { id: 'bushL', x: 64, y: 468, item: 'it-ball', say: 'Мячик! Красивый, но не то', art: bush('#3f8a3c', '#56a64b') },
  { id: 'can', x: 186, y: 446, item: 'it-slipper', say: 'Папин тапок! Вот он где', art: `<path d="M-14,0 L-12,-22 H12 L14,0Z" fill="#4aa0b8"/><path d="M12,-18 L28,-30 L30,-26 L14,-12" fill="#3b8aa2"/><path d="M-12,-18 Q-24,-18 -20,-6" stroke="#3b8aa2" stroke-width="3" fill="none"/><ellipse cx="0" cy="-22" rx="12" ry="3" fill="#2f7890"/>` },
  { id: 'pot', x: 306, y: 470, item: 'it-bone', say: 'Косточка! Боня очень довольна', art: `<path d="M-14,-24 H14 L10,0 H-10Z" fill="#cf6b3e"/><rect x="-16" y="-28" width="32" height="6" rx="2" fill="#b85a30"/>
    <path d="M-6,-28 Q-8,-44 -12,-50M0,-28 V-56M6,-28 Q9,-42 13,-48" stroke="#4f8d3a" stroke-width="2" fill="none"/>
    <circle cx="-12" cy="-52" r="5" fill="#f06a8a"/><circle cx="0" cy="-58" r="5.5" fill="#f7d34a"/><circle cx="13" cy="-50" r="5" fill="#b38cf0"/><circle cx="0" cy="-58" r="2" fill="#e07a2a"/>` },
  { id: 'stump', x: 52, y: 584, item: 'it-hedgehog', say: 'Ой, ёжик! Боня, не трогай, он колючий', art: `<path d="M-20,0 V-24 H20 V0Z" fill="#8a5a36"/><ellipse cx="0" cy="-24" rx="20" ry="7" fill="#d8b07a"/><ellipse cx="0" cy="-24" rx="12" ry="4" fill="none" stroke="#b88c58"/><ellipse cx="0" cy="-24" rx="5" ry="1.8" fill="none" stroke="#b88c58"/><path d="M-20,-4 L-30,0 M20,-6 L30,0" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>` },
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
fetch('assets/voice/index.json?v=3').then((r) => r.json()).then((j) => (VOICE = j)).catch(() => {});
function loadVoice(f) {
  if (!vbuf.has(f)) vbuf.set(f, fetch('assets/voice/' + f + '?v=3').then((r) => r.arrayBuffer())
    .then((b) => new Promise((ok, no) => audio().decodeAudioData(b, ok, no))));
  return vbuf.get(f);
}
function preloadVoices() { Object.values(VOICE).forEach((f) => loadVoice(f).catch(() => {})); }
function stopVoice() { vtoken++; if (vsrc) { try { vsrc.stop(); } catch (e) {} vsrc = null; } }
async function playVoice(key) {
  stopVoice();
  const f = VOICE[key], my = vtoken;
  if (!f || muted || !audio()) return;
  try {
    const buf = await loadVoice(f);
    if (my !== vtoken || muted) return;
    const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(); vsrc = src;
  } catch (e) {}
}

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
  stesha: { name: 'Стеша', color: '#d2557a', vb: '-24 -119 48 48' },
  bonya: { name: 'Боня', color: '#b8742e', vb: '3 -63 36 36' },
  dad: { name: 'Папа Серёжа', color: '#3f6fa8', vb: '-22 -167 44 44' },
  mom: { name: 'Мама Вика', color: '#8a3e6a', vb: '-21 -161 42 42' },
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
function setWorld(html) { $('#world').innerHTML = html; fit(); }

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
  await say('story', 'Однажды в пятницу Стеша, папа Серёжа, мама Вика и собачка Боня приехали на дачу');
  await say('dad', 'Кто хочет шашлык? Через полчаса всё будет готово!');
  await say('mom', 'А я пока вытряхну пледы. Стеша, погуляй с Боней в саду');
  await say('stesha', 'Боня, гулять!');
  await walk(bonya, 186, 520, 500); face(bonya, 1);
  await say('story', 'Вдруг Боня замерла и начала принюхиваться. В саду что-то спрятано!');
  await say('story', 'Помоги Боне: нажимай на кусты и предметы в саду');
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
  for (let x = -12, i = 0; x < 380; x += 22, i++) { const h = 60 + ((i * 41) % 40); far += `<path d="M${x},${362 - h} L${x - h * 0.3},364 L${x + h * 0.3},364Z" fill="#26395a"/>`; }
  for (let x = 4, i = 0; x < 380; x += 52, i++) { const h = 120 + ((i * 53) % 50); mid += `<path d="M${x},${372 - h} L${x - h * 0.24},374 L${x + h * 0.24},374Z" fill="#1c2c44"/>`; }
  const mush = [[40, 470], [300, 560], [80, 540], [326, 440], [196, 628], [28, 620]].map(([x, y], i) =>
    `<g transform="translate(${x},${y}) scale(${0.8 + (i % 3) * 0.2})"><circle cy="-8" r="18" fill="url(#g-mush)" class="glow"/>
     <rect x="-1.6" y="-8" width="3.2" height="8" fill="#e6f3f5"/><path d="M-7,-8 Q0,-18 7,-8Z" fill="#6fd6e8"/>
     <rect x="5" y="-5" width="2.4" height="5" fill="#e6f3f5"/><path d="M2,-5 Q6.2,-11 10.4,-5Z" fill="#9b8cf0"/></g>`).join('');
  return `
  <rect y="-700" width="360" height="1340" fill="#141130"/>
  <rect width="360" height="640" fill="url(#g-night)"/>
  ${stars}
  <circle cx="84" cy="150" r="56" fill="url(#g-moon)"/><circle cx="84" cy="150" r="20" fill="#fff4d0"/>
  <circle cx="78" cy="146" r="3" fill="#efe0b4"/><circle cx="91" cy="156" r="4" fill="#efe0b4"/>
  ${far}${mid}
  <rect y="356" width="360" height="284" fill="url(#g-floor)"/>
  <path id="trail" d="M120,640 C168,566 100,486 168,410 L184,352 L194,352 C206,420 262,490 214,566 C200,600 246,640 252,640Z" fill="#e8d6a0" opacity=".22"/>
  ${mush}
  <g id="portal2" class="portal" style="opacity:1;transform:scale(1)">
    <ellipse cx="54" cy="560" rx="26" ry="40" fill="url(#g-portal)"/>
    <g class="spin"><path d="M54,522 Q76,560 54,598 Q32,560 54,522" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>
  </g>
  <g transform="translate(298,512)">
    <path d="M-24,0 V-30 H24 V0Z" fill="#4a3424"/><ellipse cy="-30" rx="24" ry="8" fill="#8a6a48"/>
    <ellipse cy="-30" rx="14" ry="4.5" fill="none" stroke="#6e5238"/>
    <g transform="translate(0,-32)"><use href="#ch-owl"/></g>
  </g>
  ${LAMPS.map(([x, y], i) => lamp(i, x, y)).join('')}
  <path d="M-30,640 L-30,-700 L20,-700 Q18,300 26,560 Q30,620 58,640Z" fill="#0d1620"/>
  <path d="M390,640 L390,-700 L342,-700 Q346,300 336,560 Q330,620 304,640Z" fill="#0d1620"/>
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
  await say('story', 'Стеша и Боня шагнули в дверь между деревьями… и оказались в волшебном лесу');
  await say('bonya', 'Ого! Пахнет приключениями. И немножко грибами');
  await say('owl', 'Ух-ху! Гости из большого мира! Я — Тётушка Сова');
  await say('owl', 'У нас беда: кто-то унёс волшебную звезду, которая исполняет добрые желания');
  await say('owl', 'Без неё в лесу гаснут фонари, и тропинку совсем не видно');
  await say('stesha', 'Мы поможем! Правда, Боня?');
  await say('bonya', 'Конечно! А что надо делать?');
  await say('owl', 'Поймайте светлячков. Они зажгут фонари на тропинке');
  hideDialog();
  for (let i = 0; i < FLY_TOTAL - 1; i++) spawnFly(i);
  hint(`Лови светлячков: 0 из ${FLY_TOTAL}`);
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
  hint(`Лови светлячков: ${caught} из ${FLY_TOTAL}`);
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
  hint(`Лови светлячков: ${caught} из ${FLY_TOTAL}`);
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
const SLOTS = [[180, 516, 108], [180, 490, 98], [180, 464, 90], [180, 438, 82]];
const LOGS0 = [[88, 606, -10], [176, 598, 6], [262, 612, -4], [318, 598, 10]];
let logs = [], placed = 0, splashed = false;

function buildRiver() {
  let waves = '';
  for (let i = 0; i < 9; i++) {
    const y = 414 + i * 13, w = 0.5 + i * 0.06;
    waves += `<path class="wave w${i % 3}" d="M-40,${y} q10,-${3 * w} 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0"
      fill="none" stroke="#e6f6ff" stroke-width="${0.8 + i * 0.12}" opacity="${0.35 + i * 0.04}"/>`;
  }
  let pines = '';
  for (let x = -10, i = 0; x < 380; x += 20, i++) { const h = 26 + ((i * 37) % 22); pines += `<path d="M${x},${404 - h} L${x - h * 0.3},406 L${x + h * 0.3},406Z" fill="${i % 2 ? '#4f7f63' : '#5c8e6c'}"/>`; }
  return `
  <rect y="-700" width="360" height="1340" fill="#8fa6e8"/>
  <rect width="360" height="640" fill="url(#g-dawn)"/>
  <g fill="#fff" opacity=".7"><ellipse cx="60" cy="-60" rx="34" ry="11"/><ellipse cx="280" cy="40" rx="30" ry="9"/><ellipse cx="90" cy="150" rx="26" ry="8"/></g>
  <path d="M60,372 L150,190 L178,214 L205,168 L300,372Z" fill="#8a7fb4"/>
  <path d="M150,190 L178,214 L205,168 L222,206 L190,232 L160,212Z" fill="#f2eefc"/>
  <g class="mist"><ellipse cx="120" cy="300" rx="90" ry="16" fill="#fff" opacity=".55"/><ellipse cx="250" cy="330" rx="100" ry="18" fill="#fff" opacity=".5"/><ellipse cx="180" cy="250" rx="60" ry="10" fill="#fff" opacity=".45"/></g>
  <path d="M0,360 Q90,340 180,356 Q270,340 360,358 V408 H0Z" fill="#7fb07a"/>
  ${pines}
  <rect y="404" width="360" height="132" fill="url(#g-river)"/>
  <g clip-path="url(#c-river)">${waves}</g>
  <path d="M0,520 Q60,512 120,524 Q180,532 240,520 Q300,512 360,524 V640 H0Z" fill="url(#g-bank)"/>
  <path d="M0,520 Q60,512 120,524 Q180,532 240,520 Q300,512 360,524" fill="none" stroke="#c9b07a" stroke-width="5"/>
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
  await say('mom', 'Только осторожно: вода холодная');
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

// ═══════════ главы, меню и награды
const CHAPTERS = [
  { title: 'Светящийся камень', setup: setupCh1, run: runCh1, card: ['assets/cards/bonya-2.jpg', 'Настоящая Боня', 'Боня в траве'], head: 'Ты нашла карточку!' },
  { title: 'Волшебный лес', setup: setupCh2, run: runCh2, card: ['assets/cards/bonya-1.jpg', 'Боня гуляет по снегу', 'Боня в зимнем комбинезоне'], head: 'Новая карточка!' },
  { title: 'Папин мост', setup: setupCh3, run: runCh3, card: ['assets/cards/bonya-3.jpg', 'Боня на пикнике', 'Боня на белом пледе'], head: 'Ещё одна карточка!' },
];
const SOON = 'Глава 4 «Мамины загадки» — скоро';
const done = (n) => localStorage.getItem('stesha.ch' + n) === '1';
let current = 0;

async function playChapter(n) {
  current = n;
  preloadVoices();
  resetChapter();
  $('#title').classList.add('hidden'); $('#end').classList.add('hidden');
  document.body.classList.add('playing');
  CHAPTERS[n - 1].setup();
  await wait(400);
  await CHAPTERS[n - 1].run();
}
// главы заканчиваются по-разному, поэтому финал вызывают сами главы через onChapterEnd
function finish(n) {
  document.body.classList.remove('playing');
  localStorage.setItem('stesha.ch' + n, '1');
  const c = CHAPTERS[n - 1];
  $('#end-kicker').textContent = `Глава ${n} пройдена`;
  $('#end-head').textContent = c.head;
  $('#card').classList.remove('open');
  $('#card-img').src = c.card[0]; $('#card-img').alt = c.card[2];
  $('#card-cap').textContent = c.card[1];
  const next = CHAPTERS[n];
  $('#next').classList.toggle('hidden', !next);
  if (next) $('#next').textContent = `Дальше: глава ${n + 1}`;
  $('#soon').classList.toggle('hidden', !!next);
  $('#soon').textContent = SOON;
  $('#end').classList.remove('hidden');
}
function showTitle() {
  resetChapter();
  document.body.classList.remove('playing');
  $('#end').classList.add('hidden');
  const first = CHAPTERS.findIndex((_, i) => !done(i + 1));
  const go = first < 0 ? 1 : first + 1;
  $('#start').textContent = go === 1 && !done(1) ? 'Начать сказку' : `Глава ${go}. ${CHAPTERS[go - 1].title}`;
  $('#start').dataset.ch = go;
  $('#chapters').innerHTML = CHAPTERS.map((c, i) =>
    `<button class="chip${done(i + 1) ? ' done' : ''}" data-ch="${i + 1}">${done(i + 1) ? '✓ ' : ''}Глава ${i + 1}. ${c.title}</button>`).join('');
  $('#title').classList.remove('hidden');
  setupCh1();
}

// сцена всегда во всю ширину; на высоких экранах (iPhone) сверху добавляется небо
function fit() {
  const st = $('#stage'), h = Math.max(640, 360 * st.clientHeight / st.clientWidth);
  $('#scene').setAttribute('viewBox', `0 ${640 - h} 360 ${h}`);
}
addEventListener('resize', fit);

// ——— запуск
$('#defs').innerHTML = DEFS;
// глава 1 заканчивается после foundStone, глава 2 — после trailLit
const _foundStone = foundStone; foundStone = async (...a) => { await _foundStone(...a); finish(1); };
const _trailLit = trailLit; trailLit = async () => { await _trailLit(); finish(2); };

$('#stage').addEventListener('click', () => { if (advance) advance(); });
$('#start').addEventListener('click', (e) => { e.stopPropagation(); audio(); sfx.tap(); playChapter(+e.currentTarget.dataset.ch); });
$('#chapters').addEventListener('click', (e) => { const b = e.target.closest('[data-ch]'); if (!b) return; e.stopPropagation(); audio(); sfx.tap(); playChapter(+b.dataset.ch); });
$('#next').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); playChapter(current + 1); });
$('#again').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); playChapter(current); });
$('#menu').addEventListener('click', (e) => { e.stopPropagation(); sfx.tap(); showTitle(); });
$('#card').addEventListener('click', (e) => { const c = e.currentTarget; if (!c.classList.contains('open')) sfx.card(); c.classList.toggle('open'); });
$('#mute').addEventListener('click', (e) => { e.stopPropagation(); muted = !muted; if (muted) stopVoice(); e.currentTarget.classList.toggle('off', muted); });

showTitle();
fit();
// для проверки: ?end=N — сразу финал главы N
const qEnd = +new URLSearchParams(location.search).get('end');
if (qEnd) { $('#title').classList.add('hidden'); current = qEnd; finish(qEnd); }
