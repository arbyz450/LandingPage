/**
 * Architectural line drawings of an office building, used as placeholder art
 * until real photography is supplied. Elements with class "d" are drawn on
 * (stroke) by the hero animation; elements with class "t" fade in.
 */

const S = 'stroke="#9cbcff" fill="none" vector-effect="non-scaling-stroke"';
const T = 'fill="#9cbcff" font-family="Archivo, Arial, sans-serif" letter-spacing="3"';

const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v <= to + 0.001; v += step) out.push(Math.round(v * 10) / 10);
  return out;
};

/** Gives each drawable line its own start time (stable between server and client). */
function withDrawDelays(svg: string) {
  let n = 0;
  return svg.replace(/class="d"/g, () => {
    const delay = (((n++ * 37) % 100) / 100) * 0.9; // 0–0.9s, scattered
    return `class="d" style="--dd:${delay.toFixed(2)}s"`;
  });
}

const line = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
  `<line class="d" pathLength="1" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const rect = (x: number, y: number, w: number, h: number, extra = "") =>
  `<rect class="d" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;

/* ---------- South elevation: ten office floors over a double-height lobby podium ---------- */
const AXES = [680, 840, 1000, 1160, 1320];
const FLOORS = range(200, 690, 49); // tower floor lines
const LEVELS: [string, number][] = [["+0.00", 800], ["+11.00", 690], ["+31.00", 445], ["+51.00", 200], ["+55.50", 160]];

const rawElevationSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1" stroke-opacity="0.22" class="t">
    ${AXES.map((x) => `<line x1="${x}" y1="138" x2="${x}" y2="830" stroke-dasharray="4 10"/>`).join("")}
    ${AXES.map((x) => `<circle cx="${x}" cy="120" r="16"/>`).join("")}
  </g>
  <g ${T} font-size="13" fill-opacity="0.6" class="t" text-anchor="middle">
    ${["A", "B", "C", "D", "E"].map((l, i) => `<text x="${AXES[i]}" y="125" letter-spacing="0">${l}</text>`).join("")}
  </g>

  <g ${S} stroke-width="1.4">
    ${line(0, 800, 1600, 800)}
    ${range(20, 520, 40).map((x) => line(x, 802, x - 18, 822, 'stroke-opacity="0.45"')).join("")}
    ${range(1480, 1590, 40).map((x) => line(x, 802, x - 18, 822, 'stroke-opacity="0.45"')).join("")}

    <!-- podium and lobby -->
    ${rect(560, 690, 880, 110)}
    ${line(560, 730, 1440, 730, 'stroke-opacity="0.6"')}
    ${range(600, 1400, 40).map((x) => line(x, 690, x, 800, 'stroke-opacity="0.55"')).join("")}
    ${rect(900, 716, 200, 8)}
    ${rect(960, 740, 80, 60)}
    ${line(1000, 740, 1000, 800)}

    <!-- tower -->
    ${rect(680, 200, 640, 490)}
    ${FLOORS.map((y) => line(680, y, 1320, y)).join("")}
    ${range(712, 1288, 32).map((x) => line(x, 200, x, 690, 'stroke-opacity="0.38"')).join("")}
    ${rect(1268, 200, 52, 490)}
    ${rect(680, 200, 52, 490)}

    <!-- crown and rooftop screen -->
    ${rect(720, 160, 560, 40)}
    ${range(740, 1260, 20).map((x) => line(x, 160, x, 200, 'stroke-opacity="0.45"')).join("")}
    ${rect(700, 196, 600, 6)}

    <!-- street trees -->
    <circle class="d" pathLength="1" cx="450" cy="716" r="48"/>
    ${line(450, 764, 450, 800)}
    <circle class="d" pathLength="1" cx="1530" cy="728" r="38"/>
    ${line(1530, 766, 1530, 800)}
  </g>

  <g ${S} stroke-width="1" stroke-opacity="0.6">
    ${line(560, 70, 1440, 70)}
    ${line(560, 58, 560, 82)}
    ${line(1440, 58, 1440, 82)}
    ${line(1490, 160, 1490, 800)}
    ${line(1478, 160, 1502, 160)}
    ${line(1478, 800, 1502, 800)}
    ${LEVELS.map(([, y]) => `${line(130, y, 230, y)}<path class="d" pathLength="1" d="M230 ${y} l-10 -10 h20 z"/>`).join("")}
  </g>
  <g ${T} font-size="13" fill-opacity="0.75" class="t">
    <text x="1000" y="58" text-anchor="middle">64.00 M</text>
    <text x="1512" y="480" transform="rotate(90 1512 480)" text-anchor="middle">55.50 M</text>
    ${LEVELS.map(([l, y]) => `<text x="130" y="${y - 10}">${l}</text>`).join("")}
    <text x="1000" y="765" text-anchor="middle" font-size="11" fill-opacity="0.6">LOBBY</text>
  </g>

  <g class="t">
    <rect x="60" y="836" width="360" height="56" ${S} stroke-opacity="0.5"/>
    <line x1="60" y1="862" x2="420" y2="862" ${S} stroke-opacity="0.5"/>
    <text x="76" y="855" ${T} font-size="12">HUIZAR BUILDERS</text>
    <text x="76" y="882" ${T} font-size="11" fill-opacity="0.6">SOUTH ELEVATION · 1:200 · HB-01</text>
  </g>
</svg>`;

export const elevationSvg = withDrawDelays(rawElevationSvg);

/* ---------- Typical office floor plate around a central core ---------- */
const COLS_X = range(180, 1020, 168);
const COLS_Y = range(170, 730, 140);

export const planSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1.4">
    <rect x="140" y="130" width="920" height="640" stroke-width="3"/>
    <rect x="150" y="140" width="900" height="620" stroke-opacity="0.35"/>
    <!-- core: lifts, stairs, services -->
    <rect x="470" y="330" width="260" height="240" stroke-width="2"/>
    ${range(482, 640, 40).map((x) => `<rect x="${x}" y="342" width="32" height="36" stroke-opacity="0.7"/><line x1="${x}" y1="342" x2="${x + 32}" y2="378" stroke-opacity="0.4"/>`).join("")}
    <rect x="482" y="510" width="70" height="48" stroke-opacity="0.7"/>
    ${range(486, 548, 8).map((x) => `<line x1="${x}" y1="510" x2="${x}" y2="558" stroke-opacity="0.35"/>`).join("")}
    <rect x="648" y="510" width="70" height="48" stroke-opacity="0.7"/>
    ${range(652, 714, 8).map((x) => `<line x1="${x}" y1="510" x2="${x}" y2="558" stroke-opacity="0.35"/>`).join("")}
    <!-- boardroom and executive suite -->
    <line x1="760" y1="130" x2="760" y2="320"/>
    <line x1="760" y1="320" x2="1060" y2="320"/>
    <rect x="820" y="200" width="180" height="56" rx="28" stroke-opacity="0.6"/>
    <line x1="140" y1="560" x2="360" y2="560"/>
    <line x1="360" y1="560" x2="360" y2="770"/>
    <path d="M360 640 a40 40 0 0 1 -40 40" stroke-opacity="0.5"/>
    <rect x="200" y="640" width="90" height="44" stroke-opacity="0.6"/>
    <!-- open office benching -->
    ${range(200, 400, 64).map((y) => `<rect x="190" y="${y}" width="240" height="28" stroke-opacity="0.45"/>`).join("")}
    ${range(410, 680, 68).map((y) => `<rect x="790" y="${y}" width="230" height="28" stroke-opacity="0.45"/>`).join("")}
    <!-- reception -->
    <path d="M500 640 q100 -50 200 0" stroke-opacity="0.6"/>
  </g>
  <g fill="#9cbcff" fill-opacity="0.55">
    ${COLS_X.flatMap((x) => COLS_Y.map((y) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10"/>`)).join("")}
  </g>
  <g ${T} font-size="13" fill-opacity="0.7">
    <text x="210" y="470">OPEN OFFICE</text>
    <text x="840" y="290">BOARDROOM</text>
    <text x="180" y="740">EXECUTIVE SUITE</text>
    <text x="566" y="460">CORE</text>
    <text x="540" y="700">RECEPTION</text>
    <text x="820" y="740">OPEN OFFICE</text>
  </g>
  <g ${S} stroke-opacity="0.35" stroke-dasharray="4 10">
    <line x1="140" y1="70" x2="140" y2="880"/>
    <line x1="1060" y1="70" x2="1060" y2="880"/>
  </g>
</svg>`;

/* ---------- Building section: floors, core and the foundation below grade ---------- */
export const sectionSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1.4">
    <line x1="0" y1="620" x2="1200" y2="620" stroke-width="2"/>
    ${range(10, 1190, 36).map((x) => `<line x1="${x}" y1="624" x2="${x - 16}" y2="642" stroke-opacity="0.35"/>`).join("")}
    <rect x="300" y="120" width="600" height="500"/>
    ${range(170, 570, 50).map((y) => `<line x1="300" y1="${y}" x2="900" y2="${y}"/><line x1="300" y1="${y + 8}" x2="900" y2="${y + 8}" stroke-opacity="0.35"/>`).join("")}
    <rect x="540" y="120" width="120" height="500" stroke-opacity="0.8"/>
    ${range(140, 600, 25).map((y) => `<line x1="560" y1="${y}" x2="640" y2="${y + 18}" stroke-opacity="0.25"/>`).join("")}
    <!-- parking levels and mat foundation -->
    <rect x="260" y="620" width="680" height="150" stroke-dasharray="6 6"/>
    <line x1="260" y1="695" x2="940" y2="695" stroke-dasharray="6 6" stroke-opacity="0.6"/>
    <rect x="250" y="770" width="700" height="22"/>
    ${range(290, 910, 62).map((x) => `<rect x="${x}" y="792" width="18" height="80" stroke-opacity="0.7"/>`).join("")}
    <!-- rooftop plant -->
    <rect x="380" y="86" width="140" height="34" stroke-opacity="0.7"/>
    <rect x="700" y="96" width="110" height="24" stroke-opacity="0.7"/>
  </g>
  <g ${T} font-size="13" fill-opacity="0.7">
    <text x="320" y="200">OFFICE L10</text>
    <text x="320" y="600">LOBBY</text>
    <text x="320" y="680">P1</text>
    <text x="320" y="755">P2</text>
    <text x="960" y="860">CAISSONS</text>
  </g>
  <g ${S} stroke-opacity="0.35" stroke-dasharray="4 10">
    <line x1="300" y1="40" x2="300" y2="890"/>
    <line x1="900" y1="40" x2="900" y2="890"/>
  </g>
</svg>`;
