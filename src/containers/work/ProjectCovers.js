import React from "react";

const MONO = {fontFamily: "JetBrains Mono, monospace", fontWeight: 700};

const Svg = ({label, children}) => (
  <svg viewBox="0 0 400 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
    {children}
  </svg>
);

const NODES = [
  {name: "RAG", fill: "#FF5A00", text: "#0D0E11"},
  {name: "STT", fill: "#FFFFFF", text: "#0D0E11"},
  {name: "TTS", fill: "#0D0E11", text: "#F5F3EE"},
  {name: "API", fill: "#FFFFFF", text: "#0D0E11"},
  {name: "DB", fill: "#FF5A00", text: "#0D0E11"}
];

const AgentsCover = () => {
  const pts = NODES.map((_, k) => {
    const a = ((-90 + 72 * k) * Math.PI) / 180;
    return [200 + 125 * Math.cos(a), 200 + 125 * Math.sin(a)];
  });
  return (
    <Svg label="Network of agents around an LLM">
      {pts.map(([x, y], k) => (
        <line key={k} className="cv-dash" x1="200" y1="200" x2={x} y2={y} stroke="#0D0E11" strokeWidth="2" />
      ))}
      {pts.map(([x, y], k) => (
        <g key={NODES[k].name} className="cv-node" style={{animationDelay: `${-k * 0.6}s`}}>
          <circle cx={x} cy={y} r="26" fill={NODES[k].fill} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fill={NODES[k].text} style={MONO}>
            {NODES[k].name}
          </text>
        </g>
      ))}
      <g className="cv-node">
        <circle cx="200" cy="200" r="42" fill="#0D0E11" />
        <text x="200" y="206" textAnchor="middle" fontSize="16" fill="#F5F3EE" style={MONO}>
          LLM
        </text>
      </g>
    </Svg>
  );
};

const BAR_HEIGHTS = [30, 56, 90, 64, 120, 84, 150, 110, 70, 130, 160, 100, 76, 124, 92, 58, 104, 66, 44, 34, 24];

const CallCover = () => (
  <Svg label="Call waveform">
    {BAR_HEIGHTS.map((h, i) => (
      <rect key={i} className="cv-bar" x={52 + i * 15} y={200 - h / 2} width="8" height={h} rx="4" fill="#0D0E11" />
    ))}
    <rect x="40" y="46" width="104" height="38" rx="19" fill="#F5F3EE" />
    <text x="92" y="70" textAnchor="middle" fontSize="14" fill="#0D0E11" style={MONO}>
      SIP 200 OK
    </text>
    <rect x="262" y="316" width="100" height="38" rx="19" fill="#0D0E11" />
    <text x="312" y="340" textAnchor="middle" fontSize="14" fill="#F5F3EE" style={MONO}>
      +120 ms
    </text>
  </Svg>
);

const GridCover = () => (
  <Svg label="Grid of endpoints lighting up">
    {Array.from({length: 81}, (_, n) => {
      const i = n % 9;
      const j = Math.floor(n / 9);
      return <circle key={n} className={`cv-dot${(i + j) % 9 < 3 ? " cv-dot--lit" : ""}`} cx={52 + i * 37} cy={52 + j * 37} r="7" style={{animationDelay: `${-((i * 0.23 + j * 0.31) % 3.4).toFixed(2)}s`}} />;
    })}
  </Svg>
);

const ClaimCover = () => (
  <Svg label="Insurance claim document with approval stamp">
    <rect x="112" y="62" width="184" height="252" rx="18" fill="#F5F3EE" transform="rotate(-8 200 200)" />
    <rect x="104" y="58" width="184" height="252" rx="18" fill="#fff" />
    <rect x="126" y="88" width="84" height="12" rx="6" fill="#0D0E11" />
    {[140, 128, 140, 100, 134].map((w, k) => (
      <rect key={k} x="126" y={124 + k * 24} width={w} height="9" rx="4.5" fill="#E1DED6" />
    ))}
    <circle cx="268" cy="290" r="48" fill="#E3E1DB" />
    <circle cx="268" cy="290" r="42" fill="none" stroke="#FF5A00" strokeWidth="7" />
    <path className="cv-check" d="M248 292l14 14 26-30" fill="none" stroke="#0D0E11" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const hexPoints = (cx, cy, r) =>
  Array.from({length: 6}, (_, k) => {
    const a = ((30 + 60 * k) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

const HEX_CELLS = [
  [200, 200],
  [123.8, 200],
  [276.2, 200],
  [161.9, 134],
  [238.1, 134],
  [161.9, 266],
  [238.1, 266]
];

const HoneycombCover = () => (
  <Svg label="Honeycomb with a pollinator orbiting">
    {HEX_CELLS.map(([x, y], k) => (
      <polygon key={k} points={hexPoints(x, y, 42)} fill={k === 0 ? "#FF5A00" : "#fff"} stroke="#0D0E11" strokeWidth="3" strokeLinejoin="round" />
    ))}
    <g className="cv-orbit">
      <circle cx="352" cy="200" r="9" fill="#0D0E11" />
      <ellipse cx="346" cy="190" rx="7" ry="4" fill="#FF5A00" />
      <ellipse cx="358" cy="190" rx="7" ry="4" fill="#FF5A00" />
    </g>
  </Svg>
);

const MapCover = () => (
  <Svg label="Map with location pins">
    <g fill="none" stroke="#0D0E11" strokeWidth="2" opacity=".5">
      <path d="M-10 120L410 90M-10 250L410 300M90 -10L130 410M270 -10L240 410" />
    </g>
    <path d="M-10 190C120 170 240 230 410 180" fill="none" stroke="#FF5A00" strokeWidth="12" strokeLinecap="round" />
    {[
      [130, 150, 0],
      [262, 120, -0.8],
      [240, 268, -1.6]
    ].map(([x, y, d]) => (
      <g key={`${x}-${y}`}>
        <circle className="cv-ring" cx={x} cy={y} r="16" fill="none" stroke="#FF5A00" strokeWidth="3" style={{animationDelay: `${d}s`}} />
        <circle cx={x} cy={y} r="11" fill="#0D0E11" />
        <circle cx={x} cy={y} r="4.5" fill="#FF5A00" />
      </g>
    ))}
    <rect x="36" y="320" width="86" height="36" rx="18" fill="#0D0E11" />
    <text x="79" y="343" textAnchor="middle" fontSize="14" fill="#F5F3EE" style={MONO}>
      Pune
    </text>
  </Svg>
);

const LedgerCover = () => (
  <Svg label="Message turning into a spending breakdown">
    <path d="M46 60h176a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18H96l-26 22v-22H46a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18z" fill="#0D0E11" />
    <rect x="54" y="84" width="130" height="9" rx="4.5" fill="#F5F3EE" />
    <rect x="54" y="104" width="86" height="9" rx="4.5" fill="#FF5A00" />
    <g className="cv-donut">
      <circle cx="260" cy="262" r="62" fill="none" stroke="#FF5A00" strokeWidth="28" strokeDasharray="156 400" />
      <circle cx="260" cy="262" r="62" fill="none" stroke="#0D0E11" strokeWidth="28" strokeDasharray="117 400" strokeDashoffset="-156" />
      <circle cx="260" cy="262" r="62" fill="none" stroke="#fff" strokeWidth="28" strokeDasharray="104 400" strokeDashoffset="-273" />
    </g>
    {[120, 92, 70].map((w, k) => (
      <rect key={w} className="cv-grow" x="40" y={250 + k * 34} width={w} height="16" rx="8" fill="#fff" style={{animationDelay: `${k * 0.3}s`}} />
    ))}
  </Svg>
);

// keyed by project idx in portfolio.js
export const covers = {
  "01": {bg: "#FBCBA8", art: <AgentsCover />},
  "02": {bg: "#FF5A00", art: <CallCover />},
  "03": {bg: "#0D0E11", art: <GridCover />},
  "04": {bg: "#E3E1DB", art: <ClaimCover />},
  "05": {bg: "#FFE2CF", art: <HoneycombCover />},
  "06": {bg: "#FFE6D5", art: <MapCover />},
  "07": {bg: "#FBCBA8", art: <LedgerCover />}
};
