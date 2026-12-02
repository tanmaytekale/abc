/* ABG illustrations, drawn in the abc visual system.
   ink 3px strokes, hard shadows, brand palette only. No logo is redrawn here. */
const INK = "#121433", PAPER = "#F3F0E8", BLUE = "#233589";
const C = { volt:"#4844EA", mint:"#2FF0A0", pink:"#F43DAE", violet:"#9001E8", orange:"#FF6A1F", yellow:"#FFD21F" };
const SPARK = "M0,-100 C30.5,-17 17,-30.5 100,0 C17,30.5 30.5,17 0,100 C-30.5,17 -17,30.5 -100,0 C-17,-30.5 -30.5,-17 0,-100Z";
let uid = 0;

const spark = (x, y, s, fill = C.yellow, extra = "") =>
  `<path d="${SPARK}" transform="translate(${x} ${y}) scale(${s / 100})" fill="${fill}" stroke="${INK}" stroke-width="${3 / (s / 100)}" stroke-linejoin="round" ${extra}/>`;

function sphere(cx, cy, r, color, face = "smile") {
  const id = "sg" + (++uid), k = r / 46;
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="${4.2 * k}" fill="${INK}"/>`;
  const faces = {
    smile: eye(-14 * k, -6 * k) + eye(14 * k, -6 * k) + `<path d="M${-14 * k} ${10 * k} Q0 ${24 * k} ${14 * k} ${10 * k}" stroke="${INK}" stroke-width="${3.4 * k}" fill="none" stroke-linecap="round"/>`,
    grin: eye(-14 * k, -6 * k) + eye(14 * k, -6 * k) + `<path d="M${-16 * k} ${8 * k} H${16 * k} Q${16 * k} ${26 * k} 0 ${26 * k} Q${-16 * k} ${26 * k} ${-16 * k} ${8 * k}Z" fill="${INK}"/>`,
    focus: `<path d="M${-20 * k} ${-6 * k} H${-7 * k} M${7 * k} ${-6 * k} H${20 * k}" stroke="${INK}" stroke-width="${4 * k}" stroke-linecap="round"/><path d="M${-8 * k} ${16 * k} H${8 * k}" stroke="${INK}" stroke-width="${3.4 * k}" stroke-linecap="round"/>`,
    wow: eye(-14 * k, -8 * k) + eye(14 * k, -8 * k) + `<ellipse cx="0" cy="${16 * k}" rx="${6 * k}" ry="${8 * k}" fill="${INK}"/>`
  };
  return `<defs><radialGradient id="${id}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="color-mix(in srgb, ${color} 70%, white)"/><stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="color-mix(in srgb, ${color} 80%, ${INK})"/></radialGradient></defs>
  <g transform="translate(${cx} ${cy})"><circle r="${r}" fill="url(#${id})" stroke="${INK}" stroke-width="3"/>${faces[face] || faces.smile}</g>`;
}

const wrap = (vb, body, label) =>
  `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

/* ---------- hero: the grant machine ---------- */
function machine() {
  const body = `
  <!-- blueprint dimension lines -->
  <g stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 5" fill="none" opacity=".55">
    <path d="M52 134 V352"/><path d="M44 134 H62 M44 352 H62"/>
    <path d="M92 410 H308"/><path d="M92 402 V418 M308 402 V418"/>
  </g>
  <text x="40" y="250" fill="${BLUE}" opacity=".6" font-family="Space Mono,monospace" font-size="11" font-weight="700" transform="rotate(-90 40 250)" text-anchor="middle">ABG-01</text>

  <g class="mc-rig">
    <!-- hopper -->
    <path d="M118 84 L282 84 L256 138 L144 138Z" fill="${C.yellow}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M132 100 H268" stroke="${INK}" stroke-width="3" opacity=".25"/>
    <!-- body shadow + body -->
    <rect x="98" y="146" width="212" height="214" rx="24" fill="${INK}"/>
    <rect x="90" y="138" width="212" height="214" rx="24" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <!-- screen -->
    <rect x="112" y="160" width="168" height="76" rx="12" fill="${INK}"/>
    <text x="196" y="215" text-anchor="middle" fill="${C.yellow}" font-family="Space Mono,monospace" font-weight="700" font-size="46" letter-spacing="2">ABG</text>
    <rect class="mc-cur" x="244" y="170" width="6" height="10" fill="${C.mint}"/>
    <!-- knobs -->
    <g stroke="${INK}" stroke-width="3">
      <circle cx="136" cy="262" r="12" fill="${C.orange}"/><circle cx="172" cy="262" r="12" fill="${C.mint}"/><circle cx="208" cy="262" r="12" fill="${C.pink}"/>
    </g>
    <path d="M136 256 V262 M172 256 L176 261 M208 256 V262" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M236 256 H278"/><path d="M236 268 H266"/></g>
    <!-- chute -->
    <rect x="132" y="296" width="128" height="42" rx="10" fill="${INK}"/>
  </g>

  <!-- tray + legs -->
  <rect x="116" y="352" width="160" height="14" rx="6" fill="${C.violet}" stroke="${INK}" stroke-width="3.4"/>
  <path d="M120 366 V380 M272 366 V380" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>

  <!-- coin drops in -->
  <g class="mc-coin"><circle cx="200" cy="40" r="22" fill="${C.yellow}" stroke="${INK}" stroke-width="3.4"/>${spark(200, 40, 20, PAPER)}</g>

  <!-- project block pops out -->
  <g class="mc-block">
    <rect x="166" y="314" width="64" height="64" rx="12" fill="${C.volt}" stroke="${INK}" stroke-width="3.6"/>
    <path d="M178 336 H218 M178 350 H206" stroke="${PAPER}" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    <path d="M178 366 L190 358 L200 364 L218 350" stroke="${C.mint}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g class="mc-pop">${spark(246, 318, 34, C.yellow)}${spark(150, 330, 18, C.pink)}</g>

  <!-- crew -->
  <g class="mc-crew1">${sphere(52, 340, 38, C.mint, "grin")}</g>
  <g class="mc-crew2">${sphere(344, 330, 34, C.pink, "focus")}</g>`;
  return wrap("0 0 400 430", body, "A grant machine: a coin goes in, a student project block pops out");
}

/* ---------- how it works: 4 steps ---------- */
const sheet = (x, y, w, h, extra = "") =>
  `<rect x="${x + 5}" y="${y + 5}" width="${w}" height="${h}" rx="7" fill="${INK}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>${extra}`;
const lines = (x, y, n, w) => Array.from({ length: n }, (_, i) =>
  `<path d="M${x} ${y + i * 11} H${x + (i % 2 ? w - 14 : w)}" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".28"/>`).join("");

const STEPS = {
  apply: () => wrap("0 0 160 110", `
    ${sheet(40, 10, 74, 90, `<rect x="40" y="10" width="74" height="20" rx="7" fill="${C.yellow}" stroke="${INK}" stroke-width="3"/>${lines(52, 44, 4, 50)}<rect x="52" y="86" width="12" height="9" rx="2" fill="${C.mint}" stroke="${INK}" stroke-width="2.4"/>`)}
    <g transform="translate(118 78) rotate(42)"><rect x="-6" y="-44" width="12" height="52" rx="3" fill="${C.orange}" stroke="${INK}" stroke-width="3"/><rect x="-6" y="-52" width="12" height="9" rx="3" fill="${C.pink}" stroke="${INK}" stroke-width="3"/><path d="M-6 8 L0 22 L6 8Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-2.4 17 L0 22 L2.4 17Z" fill="${INK}"/></g>`, "A form with a pencil"),
  review: () => wrap("0 0 160 110", `
    ${sheet(34, 10, 74, 90, `${lines(46, 24, 6, 50)}`)}
    <circle cx="104" cy="58" r="26" fill="${C.mint}" fill-opacity=".35" stroke="${INK}" stroke-width="4"/>
    <path d="M86 46 Q92 38 102 37" stroke="${PAPER}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M123 78 L142 98" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M123 78 L142 98" stroke="${C.violet}" stroke-width="3.4" stroke-linecap="round"/>
    ${spark(104, 58, 12, C.yellow)}`, "A magnifier reading a written application"),
  pitch: () => wrap("0 0 160 110", `
    ${sphere(62, 36, 24, C.pink, "grin")}
    <rect x="30" y="62" width="64" height="40" rx="6" fill="${INK}" transform="translate(5 5)"/><rect x="30" y="62" width="64" height="40" rx="6" fill="${C.volt}" stroke="${INK}" stroke-width="3"/>
    <path d="M44 76 H80" stroke="${PAPER}" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    <circle cx="124" cy="64" r="22" fill="${PAPER}" stroke="${INK}" stroke-width="3.4"/><rect x="118" y="34" width="12" height="8" rx="2" fill="${INK}"/>
    <path d="M124 64 V50 M124 64 L134 70" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M124 42 A22 22 0 0 1 143 53" stroke="${C.orange}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${spark(100, 20, 11, C.yellow)}`, "A student pitching at a podium next to a stopwatch"),
  decision: () => wrap("0 0 160 110", `
    ${sheet(24, 30, 86, 68, `${lines(36, 46, 3, 54)}<path d="M36 82 H72" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".28"/>`)}
    <g transform="translate(106 44) rotate(-12)"><rect x="-34" y="-18" width="68" height="36" rx="8" fill="none" stroke="${C.pink}" stroke-width="5"/><text x="0" y="9" text-anchor="middle" fill="${C.pink}" font-family="Space Mono,monospace" font-weight="700" font-size="26">GO</text></g>
    <g transform="translate(120 20) rotate(-12)"><rect x="-9" y="-12" width="18" height="16" rx="5" fill="${C.orange}" stroke="${INK}" stroke-width="3"/><rect x="-14" y="4" width="28" height="8" rx="3" fill="${C.violet}" stroke="${INK}" stroke-width="3"/></g>`, "A GO stamp landing on an application")
};

/* ---------- who can apply: 4 tiles ---------- */
const TILES = {
  students: () => wrap("0 0 160 90", `
    <path d="M10 80 H150" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".25"/>
    ${sphere(62, 48, 30, C.mint, "smile")}${sphere(104, 54, 26, C.pink, "grin")}${spark(132, 20, 11, C.yellow)}`, "Two students"),
  grad: () => wrap("0 0 160 90", `
    <path d="M52 50 V66 Q80 82 108 66 V50" fill="${C.volt}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M80 18 L136 40 L80 60 L24 40Z" fill="${INK}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M80 18 L136 40 L80 60 L24 40Z" fill="${BLUE}"/>
    <path d="M136 40 V64" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><circle cx="136" cy="68" r="6" fill="${C.yellow}" stroke="${INK}" stroke-width="3"/>
    ${spark(36, 18, 11, C.yellow)}`, "A graduation cap"),
  proof: () => wrap("0 0 160 90", `
    <path d="M18 78 H144 M18 78 V10" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="30" y="56" width="22" height="22" rx="4" fill="${C.mint}" stroke="${INK}" stroke-width="3"/>
    <rect x="62" y="40" width="22" height="38" rx="4" fill="${C.volt}" stroke="${INK}" stroke-width="3"/>
    <rect x="94" y="22" width="22" height="56" rx="4" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="5 5"/>
    ${spark(105, 14, 11, C.yellow)}<path d="M36 50 L68 34 L100 16" stroke="${C.pink}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>`, "Evidence rising toward a project that is not built yet"),
  method: () => wrap("0 0 160 90", `
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <rect x="12" y="14" width="30" height="30" rx="7" fill="${C.yellow}"/><rect x="48" y="14" width="30" height="30" rx="7" fill="${C.mint}"/>
      <rect x="84" y="14" width="30" height="30" rx="7" fill="${C.pink}"/><rect x="120" y="14" width="28" height="30" rx="7" fill="${C.volt}"/>
      <circle cx="27" cy="29" r="6.5" fill="none"/><path d="M27 18 V21 M27 37 V40 M16 29 H19 M35 29 H38 M19 21 L21 23 M33 35 L35 37 M35 21 L33 23 M21 35 L19 37" fill="none"/>
      <path d="M58 22 L53 29 L58 36 M68 22 L73 29 L68 36 M65 20 L61 38" fill="none"/>
      <path d="M99 20 H105 M101 20 V28 L94 38 H110 L103 28 V20" fill="none"/>
      <path d="M134 22 L126 38 H142Z" fill="none" stroke="${PAPER}"/>
    </g>
    <path d="M12 66 H148" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8" opacity=".5"/>
    ${spark(80, 66, 10, C.orange)}`, "Hardware, software, experiments and theory")
};


/* ---------- grant range gauge ---------- */
function gauge() {
  const a = 15 * Math.PI / 180, cx = 210, cy = 200, r = 140;
  const ex = (cx + r * Math.cos(a)).toFixed(1), ey = (cy - r * Math.sin(a)).toFixed(1);
  const body = `
  <path d="M38 200 A172 172 0 0 1 382 200" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 12"/>
  <path class="gg-arc" pathLength="100" d="M70 200 A${r} ${r} 0 0 1 ${ex} ${ey}" fill="none" stroke="${BLUE}" stroke-width="34"/>
  ${spark(374, 92, 24, C.yellow)}
  <g class="gg-needle"><path d="M210 200 L${(cx + 128 * Math.cos(a)).toFixed(1)} ${(cy - 128 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>
  <circle cx="210" cy="200" r="22" fill="${C.yellow}" stroke="${INK}" stroke-width="4"/>
  <g font-family="Space Mono,monospace" font-weight="700" fill="${BLUE}">
    <text x="30" y="240" font-size="24" letter-spacing="1">\u20B920,000</text>
    <text x="394" y="240" font-size="24" letter-spacing="1" text-anchor="end">\u20B91,00,000</text>
  </g>
  <text x="210" y="272" text-anchor="middle" font-family="Space Mono,monospace" font-weight="700" font-size="15" letter-spacing="2.5" fill="${INK}">PER PROJECT</text>`;
  return wrap("0 0 424 282", body, "Grant range: from 20,000 to 1,00,000 rupees per project");
}

/* ---------- "four things we do" scenes ---------- */
function gearPath(cx, cy, rp, n, phi) {
  const step = 360 / n, rr = rp - 7, rt = rp + 7, pts = [];
  const P = (r, a) => { const t = a * Math.PI / 180; return [(cx + r * Math.cos(t)).toFixed(1), (cy + r * Math.sin(t)).toFixed(1)]; };
  for (let k = 0; k < n; k++) {
    const a = phi + k * step;
    pts.push(P(rr, a - step * .36), P(rt, a - step * .15), P(rt, a + step * .15), P(rr, a + step * .36));
  }
  return "M" + pts.map(p => p.join(" ")).join(" L") + "Z";
}
const gear = (cx, cy, rp, n, phi, fill, dir) => `
  <g class="gr ${dir}" style="transform-origin:${cx}px ${cy}px">
    <path d="${gearPath(cx, cy, rp, n, phi)}" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="${rp * .5}" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${rp * .16}" fill="${INK}"/>
  </g>`;

function pBuild() {
  const ghost = `<g fill="none" stroke="${PAPER}" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" opacity=".85">
    <rect x="30" y="100" width="62" height="46" rx="8"/><rect x="40" y="62" width="42" height="32" rx="8"/><circle cx="46" cy="150" r="11"/><circle cx="78" cy="150" r="11"/><path d="M61 62 V44"/></g>
    <g stroke="${PAPER}" stroke-width="2" fill="none" opacity=".85"><path d="M30 38 H92 M30 32 V44 M92 32 V44"/></g>
    <text x="61" y="30" text-anchor="middle" font-family="Space Mono,monospace" font-size="10" font-weight="700" fill="${PAPER}" opacity=".9">62 mm</text>`;
  const bot = `
    <g class="pb-bot">
      <rect x="196" y="102" width="86" height="48" rx="12" fill="${C.mint}" stroke="${INK}" stroke-width="3.4"/>
      <rect x="210" y="114" width="34" height="9" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="258" cy="118" r="5" fill="${C.orange}" stroke="${INK}" stroke-width="2.6"/><circle cx="270" cy="118" r="5" fill="${C.yellow}" stroke="${INK}" stroke-width="2.6" opacity="0"/>
      <path d="M212 134 H266" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".3"/>
      <rect x="229" y="94" width="20" height="9" rx="2" fill="${INK}"/>
      <path d="M282 122 L300 136" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="303" cy="139" r="7" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
      <circle cx="214" cy="152" r="13" fill="${C.yellow}" stroke="${INK}" stroke-width="3.4"/><circle cx="214" cy="152" r="3.5" fill="${INK}"/>
      <circle cx="264" cy="152" r="13" fill="${C.yellow}" stroke="${INK}" stroke-width="3.4"/><circle cx="264" cy="152" r="3.5" fill="${INK}"/>
    </g>
    <g class="pb-head">
      <rect x="204" y="52" width="70" height="42" rx="12" fill="${C.pink}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="224" cy="72" r="8.5" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/><circle cx="254" cy="72" r="8.5" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="226" cy="73" r="3.4" fill="${INK}"/><circle cx="256" cy="73" r="3.4" fill="${INK}"/>
      <path d="M239 52 V36" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <g class="pb-spark">${spark(239, 30, 15, C.yellow)}</g>
    </g>`;
  return wrap("0 0 320 190", `
    <rect x="8" y="162" width="304" height="9" rx="4.5" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    ${ghost}${bot}`, "A small robot being built next to its blueprint");
}

function pMeet() {
  const plug = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>`;
  const cab1 = "M93 105 C100 140 122 128 129 89", cab2 = "M191 91 C198 128 220 136 227 108";
  const badge = (x, y, icon, cls) => `<g class="pm-badge ${cls}"><rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="9" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>${icon}</g>`;
  const gearIcon = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${x} ${y - 11} V${y - 8} M${x} ${y + 8} V${y + 11} M${x - 11} ${y} H${x - 8} M${x + 8} ${y} H${x + 11} M${x - 8} ${y - 8} l2 2 M${x + 8} ${y + 8} l-2 -2 M${x + 8} ${y - 8} l-2 2 M${x - 8} ${y + 8} l2 -2" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const codeIcon = (x, y) => `<path d="M${x - 4} ${y - 8} L${x - 11} ${y} L${x - 4} ${y + 8} M${x + 4} ${y - 8} L${x + 11} ${y} L${x + 4} ${y + 8} M${x + 2} ${y - 10} L${x - 2} ${y + 10}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const flaskIcon = (x, y) => `<path d="M${x - 4} ${y - 11} H${x + 4} M${x - 3} ${y - 11} V${y - 2} L${x - 10} ${y + 9} H${x + 10} L${x + 3} ${y - 2} V${y - 11}" fill="${C.mint}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  return wrap("0 0 320 190", `
    <path d="M12 176 H308" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".4"/>
    <path d="${cab1}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path class="pm-flow" d="${cab1}" fill="none" stroke="${PAPER}" stroke-width="2" stroke-dasharray="3 11" stroke-linecap="round"/>
    <path d="${cab2}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path class="pm-flow" d="${cab2}" fill="none" stroke="${PAPER}" stroke-width="2" stroke-dasharray="3 11" stroke-linecap="round"/>
    ${plug(93, 105)}${plug(129, 89)}${plug(191, 91)}${plug(227, 108)}
    <g class="pm-b1">${sphere(62, 124, 34, C.pink, "smile")}</g>
    <g class="pm-b2">${sphere(160, 80, 34, C.volt, "grin")}</g>
    <g class="pm-b3">${sphere(258, 126, 34, C.orange, "wow")}</g>
    ${badge(62, 66, gearIcon(62, 66), "pm-t1")}${badge(160, 24, codeIcon(160, 24), "pm-t2")}${badge(258, 68, flaskIcon(258, 68), "pm-t3")}
    <g class="pm-sp">${spark(112, 122, 14, C.yellow)}${spark(209, 126, 14, C.yellow)}</g>`, "Three crew members from different disciplines joined by cables");
}

function pTeam() {
  return wrap("0 0 320 190", `
    ${gear(96, 80, 32, 10, 0, C.yellow, "cw")}
    ${gear(160, 80, 32, 10, 18, C.volt, "ccw")}
    ${gear(76, 141, 32, 10, 18, C.mint, "ccw")}
    ${gear(160, 144, 32, 10, 0, PAPER, "cw")}
    <g class="pt-crew">${sphere(262, 118, 36, C.orange, "grin")}</g>
    ${spark(236, 40, 15, C.yellow)}${spark(296, 60, 9, PAPER)}`, "Four gears of different colours meshing, with a crew member cheering");
}

function pBacked() {
  const a = "M24 134 A68 68 0 0 1 160 134";
  const ticks = Array.from({ length: 9 }, (_, i) => {
    const t = (180 + i * 22.5) * Math.PI / 180;
    return `<path d="M${(92 + 56 * Math.cos(t)).toFixed(1)} ${(134 + 56 * Math.sin(t)).toFixed(1)} L${(92 + 49 * Math.cos(t)).toFixed(1)} ${(134 + 49 * Math.sin(t)).toFixed(1)}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  }).join("");
  return wrap("0 0 320 190", `
    <path d="${a}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="butt"/>
    <path d="${a}" fill="none" stroke="${PAPER}" stroke-width="15"/>
    <path class="pk-fill" pathLength="100" d="${a}" fill="none" stroke="${C.volt}" stroke-width="15"/>
    ${ticks}
    <g class="pk-needle"><path d="M92 134 V80" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    <circle cx="92" cy="134" r="10" fill="${C.pink}" stroke="${INK}" stroke-width="3.4"/>
    <text x="24" y="158" font-family="Space Mono,monospace" font-weight="700" font-size="11" fill="${INK}" text-anchor="middle">₹0</text>
    <g transform="translate(236 98) rotate(4)">
      <rect x="-48" y="-44" width="104" height="92" rx="9" fill="${INK}" transform="translate(5 5)"/>
      <rect x="-52" y="-48" width="104" height="92" rx="9" fill="${PAPER}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="-30" cy="-24" r="13" fill="${C.volt}" stroke="${INK}" stroke-width="3"/>
      <text x="-30" y="-19" text-anchor="middle" font-family="Space Mono,monospace" font-weight="700" font-size="15" fill="${PAPER}">₹</text>
      <path d="M-8 -28 H40 M-8 -18 H26" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".3"/>
      <path d="M-40 4 H40 M-40 16 H24" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".3"/>
      <g class="pk-go" transform="translate(16 26) rotate(-12)"><rect x="-26" y="-14" width="52" height="28" rx="6" fill="none" stroke="${C.pink}" stroke-width="4.4"/><text x="0" y="8" text-anchor="middle" font-family="Space Mono,monospace" font-weight="700" font-size="20" fill="${C.pink}">GO</text></g>
    </g>
    <g class="pk-stamp"><g transform="translate(252 108) rotate(-12)"><rect x="-8" y="-50" width="16" height="18" rx="5" fill="${C.orange}" stroke="${INK}" stroke-width="3"/><rect x="-26" y="-32" width="52" height="12" rx="4" fill="${C.violet}" stroke="${INK}" stroke-width="3"/><rect x="-22" y="-20" width="44" height="7" rx="2" fill="${INK}"/></g></g>`, "A gauge filling to full while a GO stamp lands on a grant letter");
}

const ILL = { machine, gauge, "p-build": pBuild, "p-meet": pMeet, "p-team": pTeam, "p-backed": pBacked, "s-apply": STEPS.apply, "s-review": STEPS.review, "s-pitch": STEPS.pitch, "s-decision": STEPS.decision,
  "t-students": TILES.students, "t-grad": TILES.grad, "t-proof": TILES.proof, "t-method": TILES.method };

export function paintIllustrations(root = document) {
  root.querySelectorAll("[data-ill]").forEach(el => {
    const f = ILL[el.dataset.ill];
    if (f) el.innerHTML = f();
  });
}
