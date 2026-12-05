/**
 * The south elevation of an office tower, drawn inline in the opening plates
 * (home hero, inner-page hero, 404) wherever no film or photograph fills them.
 * Elements with class "d" are drawn on (stroke) by the hero animation; class
 * "t" fades in; class "w" are window panes that glow at blue hour (globals.css).
 * The labels are part of a decorative, aria-hidden drawing; they are set at
 * 14-16 units so they read at 12px or more wherever the plate is full height.
 * (The plan and section sheets for other slots live in public/blueprints.)
 */

const S = 'stroke="#9cbcff" fill="none" vector-effect="non-scaling-stroke"';
// A style attribute (not the font-family presentation attribute) so the
// site's own Manrope variable resolves; Arial if it has not loaded.
const T = 'fill="#9cbcff" style="font-family:var(--font-text),Arial,sans-serif" letter-spacing="3"';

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
/**
 * Twelve lit offices: [bay, floor] on the tower's 32 x 49 grid (bays from
 * x 744, floors from y 200), each with its own start (0-8s) in the 9s glow.
 */
const WINDOWS: [number, number, number][] = [
  [2, 1, 0], [5, 0, 4.2], [9, 2, 1.6], [13, 1, 6.8], [3, 4, 3.1], [7, 3, 7.5],
  [11, 5, 0.9], [14, 4, 5.4], [1, 7, 2.4], [6, 6, 6.1], [10, 8, 3.8], [12, 7, 8],
];

const rawElevationSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1" stroke-opacity="0.22" class="t">
    ${AXES.map((x) => `<line x1="${x}" y1="138" x2="${x}" y2="830" stroke-dasharray="4 10"/>`).join("")}
    ${AXES.map((x) => `<circle cx="${x}" cy="120" r="16"/>`).join("")}
  </g>
  <g ${T} font-size="16" fill-opacity="0.6" class="t" text-anchor="middle">
    ${["A", "B", "C", "D", "E"].map((l, i) => `<text x="${AXES[i]}" y="125" letter-spacing="0">${l}</text>`).join("")}
  </g>

  <g>
    ${WINDOWS.map(([bay, floor, wd]) => `<rect class="w" x="${747 + bay * 32}" y="${205 + floor * 49}" width="26" height="39" style="--wd:${wd}s"/>`).join("")}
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
  <g ${T} font-size="15" fill-opacity="0.75" class="t">
    <text x="1000" y="56" text-anchor="middle">64.00 M</text>
    <text x="1512" y="480" transform="rotate(90 1512 480)" text-anchor="middle">55.50 M</text>
    ${LEVELS.map(([l, y]) => `<text x="130" y="${y - 10}">${l}</text>`).join("")}
    <text x="1000" y="766" text-anchor="middle" font-size="14" fill-opacity="0.6">LOBBY</text>
  </g>

  <g class="t">
    <rect x="60" y="832" width="440" height="62" ${S} stroke-opacity="0.5"/>
    <line x1="60" y1="860" x2="500" y2="860" ${S} stroke-opacity="0.5"/>
    <text x="76" y="852" ${T} font-size="15">HUIZAR BUILDERS</text>
    <text x="76" y="884" ${T} font-size="14" letter-spacing="2" fill-opacity="0.6">SOUTH ELEVATION · 1:200 · HB-01</text>
  </g>
</svg>`;

export const elevationSvg = withDrawDelays(rawElevationSvg);
