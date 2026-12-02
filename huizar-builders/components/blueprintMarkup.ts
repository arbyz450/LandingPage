/**
 * Architectural line drawings used as placeholder art until real photography
 * is supplied. Elements with class "d" are drawn on (stroke) by the hero
 * animation; elements with class "t" fade in.
 */

const S = 'stroke="#9cbcff" fill="none" vector-effect="non-scaling-stroke"';
const T = 'fill="#9cbcff" font-family="Inter Tight, Arial, sans-serif" letter-spacing="3"';

const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
};

/** Gives each drawable line its own start time (stable between server and client). */
function withDrawDelays(svg: string) {
  let n = 0;
  return svg.replace(/class="d"/g, () => {
    const delay = ((n++ * 37) % 100) / 100 * 0.9; // 0–0.9s, scattered
    return `class="d" style="--dd:${delay.toFixed(2)}s"`;
  });
}

const rawElevationSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1" stroke-opacity="0.22" class="t">
    ${[300, 700, 1060, 1240].map((x) => `<line x1="${x}" y1="160" x2="${x}" y2="820" stroke-dasharray="4 10"/>`).join("")}
    ${[300, 700, 1060, 1240].map((x) => `<circle cx="${x}" cy="138" r="16"/>`).join("")}
  </g>
  <g ${T} font-size="13" fill-opacity="0.6" class="t" text-anchor="middle">
    ${["A", "B", "C", "D"].map((l, i) => `<text x="${[300, 700, 1060, 1240][i]}" y="143" letter-spacing="0">${l}</text>`).join("")}
  </g>

  <g ${S} stroke-width="1.4">
    <path class="d" pathLength="1" d="M0 770 L420 770 C560 770 640 742 760 722 L1000 690 C1150 670 1300 622 1600 560"/>
    ${range(20, 400, 40).map((x) => `<line class="d" pathLength="1" x1="${x}" y1="772" x2="${x - 18}" y2="792" stroke-opacity="0.5"/>`).join("")}

    <rect class="d" pathLength="1" x="420" y="602" width="520" height="163"/>
    <rect class="d" pathLength="1" x="470" y="636" width="140" height="92"/>
    <rect class="d" pathLength="1" x="650" y="636" width="240" height="92"/>
    <line class="d" pathLength="1" x1="730" y1="636" x2="730" y2="728"/>
    <line class="d" pathLength="1" x1="810" y1="636" x2="810" y2="728"/>

    <rect class="d" pathLength="1" x="290" y="590" width="960" height="12"/>
    <rect class="d" pathLength="1" x="300" y="420" width="940" height="170"/>
    <rect class="d" pathLength="1" x="340" y="442" width="860" height="126"/>
    ${range(410, 1130, 72).map((x) => `<line class="d" pathLength="1" x1="${x}" y1="442" x2="${x}" y2="568" stroke-opacity="0.7"/>`).join("")}
    <rect class="d" pathLength="1" x="270" y="400" width="1000" height="20"/>

    <line class="d" pathLength="1" x1="1060" y1="602" x2="1060" y2="684"/>
    <line class="d" pathLength="1" x1="1180" y1="602" x2="1180" y2="664"/>

    <line class="d" pathLength="1" x1="282" y1="370" x2="612" y2="370"/>
    ${range(282, 612, 55).map((x) => `<line class="d" pathLength="1" x1="${x}" y1="370" x2="${x}" y2="400" stroke-opacity="0.6"/>`).join("")}

    <rect class="d" pathLength="1" x="640" y="270" width="460" height="130"/>
    <rect class="d" pathLength="1" x="670" y="296" width="180" height="80"/>
    <rect class="d" pathLength="1" x="880" y="296" width="190" height="80"/>
    <line class="d" pathLength="1" x1="960" y1="296" x2="960" y2="376"/>
    <rect class="d" pathLength="1" x="610" y="252" width="520" height="18"/>

    <circle class="d" pathLength="1" cx="1455" cy="532" r="52"/>
    <line class="d" pathLength="1" x1="1455" y1="584" x2="1455" y2="596"/>
    <circle class="d" pathLength="1" cx="1540" cy="510" r="36"/>
    <line class="d" pathLength="1" x1="1540" y1="546" x2="1540" y2="572"/>
  </g>

  <g ${S} stroke-width="1" stroke-opacity="0.6">
    <line class="d" pathLength="1" x1="270" y1="206" x2="1270" y2="206"/>
    <line class="d" pathLength="1" x1="270" y1="194" x2="270" y2="218"/>
    <line class="d" pathLength="1" x1="1270" y1="194" x2="1270" y2="218"/>
    <line class="d" pathLength="1" x1="1340" y1="252" x2="1340" y2="770"/>
    <line class="d" pathLength="1" x1="1328" y1="252" x2="1352" y2="252"/>
    <line class="d" pathLength="1" x1="1328" y1="770" x2="1352" y2="770"/>
    ${[770, 602, 400, 252].map((y) => `<line class="d" pathLength="1" x1="130" y1="${y}" x2="230" y2="${y}"/><path class="d" pathLength="1" d="M230 ${y} l-10 -10 h20 z"/>`).join("")}
  </g>
  <g ${T} font-size="13" fill-opacity="0.75" class="t">
    <text x="770" y="192" text-anchor="middle">29.40 M</text>
    <text x="1362" y="516" transform="rotate(90 1362 516)" text-anchor="middle">11.20 M</text>
    ${[["+0.00", 770], ["+3.40", 602], ["+6.60", 400], ["+9.90", 252]].map(([l, y]) => `<text x="130" y="${Number(y) - 10}">${l}</text>`).join("")}
  </g>

  <g class="t">
    <rect x="60" y="812" width="330" height="62" ${S} stroke-opacity="0.5"/>
    <line x1="60" y1="842" x2="390" y2="842" ${S} stroke-opacity="0.5"/>
    <text x="76" y="833" ${T} font-size="12">HUIZAR BUILDERS</text>
    <text x="76" y="864" ${T} font-size="11" fill-opacity="0.6">WEST ELEVATION · 1:100 · HB-01</text>
  </g>
</svg>`;

export const elevationSvg = withDrawDelays(rawElevationSvg);

export const planSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
  <g ${S} stroke-width="1.4">
    <rect x="200" y="160" width="800" height="560" stroke-width="3"/>
    <line x1="520" y1="160" x2="520" y2="460"/>
    <line x1="200" y1="460" x2="700" y2="460"/>
    <line x1="760" y1="460" x2="1000" y2="460"/>
    <line x1="760" y1="160" x2="760" y2="400"/>
    <line x1="520" y1="560" x2="520" y2="720"/>
    <path d="M700 460 a60 60 0 0 1 60 -60" stroke-opacity="0.6"/>
    <path d="M520 400 a60 60 0 0 0 -60 60" stroke-opacity="0.6"/>
    ${range(560, 740, 20).map((x) => `<line x1="${x}" y1="560" x2="${x}" y2="720" stroke-opacity="0.45"/>`).join("")}
    <rect x="280" y="760" width="560" height="90" stroke-opacity="0.8"/>
    <rect x="292" y="772" width="536" height="66" stroke-opacity="0.35"/>
    <rect x="820" y="220" width="120" height="70" stroke-opacity="0.6"/>
    <circle cx="360" cy="300" r="70" stroke-opacity="0.5"/>
    <rect x="590" y="230" width="120" height="50" stroke-opacity="0.6"/>
  </g>
  <g ${T} font-size="13" fill-opacity="0.7">
    <text x="300" y="420">LIVING</text>
    <text x="560" y="420">DINING</text>
    <text x="800" y="420">KITCHEN</text>
    <text x="240" y="600">LIBRARY</text>
    <text x="800" y="600">PRIMARY SUITE</text>
    <text x="480" y="812" fill-opacity="0.5">POOL</text>
  </g>
  <g ${S} stroke-opacity="0.35" stroke-dasharray="4 10">
    <line x1="200" y1="100" x2="200" y2="880"/>
    <line x1="1000" y1="100" x2="1000" y2="880"/>
  </g>
</svg>`;
