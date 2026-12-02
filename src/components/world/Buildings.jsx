// Flat Bauhaus buildings for the hero world. Each one stands for a section of the site.
// viewBox 200 x 240; the ground is y = 240.

const INK = "var(--color-ink)";
const PAPER = "var(--color-paper)";
const RED = "var(--color-red)";
const YELLOW = "var(--color-yellow)";
const BLUE = "var(--color-blue)";
const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" };

export function Studio() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-auto overflow-visible">
      <rect x="30" y="92" width="140" height="148" fill={YELLOW} {...s} />
      <path d="M30 92 A70 70 0 0 1 170 92 Z" fill={RED} {...s} />
      <circle cx="100" cy="148" r="30" fill={BLUE} {...s} />
      <path d="M100 118 V178 M70 148 H130" stroke={INK} strokeWidth="3" />
      <rect x="84" y="194" width="32" height="46" fill={INK} />
      <circle cx="108" cy="218" r="3" fill={YELLOW} />
    </svg>
  );
}

export function Workshop() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-auto overflow-visible">
      <g className="world-smoke">
        <circle cx="160" cy="18" r="9" fill="#d9d2c3" />
        <circle cx="172" cy="2" r="12" fill="#e4ddcf" />
        <circle cx="186" cy="-18" r="15" fill="#ece6da" />
      </g>
      <rect x="150" y="34" width="22" height="70" fill={INK} />
      <rect x="14" y="110" width="172" height="130" fill={PAPER} {...s} />
      <path d="M14 110 V78 L57 110 V78 L100 110 V78 L143 110 V78 L186 110 Z" fill={RED} {...s} />
      {[RED, BLUE, YELLOW, PAPER].map((c, i) => (
        <circle key={i} cx={40 + i * 40} cy="146" r="14" fill={c} {...s} strokeWidth="3" />
      ))}
      <rect x="74" y="182" width="52" height="58" fill={INK} />
      <path d="M74 196 H126 M74 210 H126 M74 224 H126" stroke="#3a3936" strokeWidth="3" />
    </svg>
  );
}

export function Toolshed() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-auto overflow-visible">
      <rect x="40" y="120" width="120" height="120" fill={BLUE} {...s} />
      <path d="M28 124 L100 58 L172 124 Z" fill={YELLOW} {...s} />
      <g className="world-spin">
        <circle cx="100" cy="174" r="26" fill="none" stroke={INK} strokeWidth="11" strokeDasharray="8 6.3" />
        <circle cx="100" cy="174" r="20" fill={PAPER} {...s} strokeWidth="3" />
        <circle cx="100" cy="174" r="6" fill={INK} />
      </g>
      <rect x="150" y="150" width="8" height="34" rx="2" fill={RED} transform="rotate(20 154 167)" />
    </svg>
  );
}

export function Tower() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-auto overflow-visible">
      <path d="M100 4 V62" stroke={INK} strokeWidth="4" />
      <path className="world-flag" d="M102 6 L140 16 L102 28 Z" fill={RED} {...s} strokeWidth="3" />
      <rect x="62" y="62" width="76" height="40" fill={PAPER} {...s} />
      <rect x="56" y="102" width="88" height="44" fill={RED} {...s} />
      <rect x="50" y="146" width="100" height="46" fill={YELLOW} {...s} />
      <rect x="44" y="192" width="112" height="48" fill={INK} {...s} />
      <rect x="88" y="72" width="24" height="20" fill={BLUE} />
      <rect x="86" y="206" width="28" height="34" fill={PAPER} />
    </svg>
  );
}

export function Mailbox() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-auto overflow-visible">
      <g className="world-bob">
        <rect x="64" y="18" width="72" height="46" fill={PAPER} {...s} strokeWidth="3" />
        <path d="M64 18 L100 46 L136 18" fill="none" {...s} strokeWidth="3" />
      </g>
      <rect x="90" y="150" width="20" height="90" fill={INK} />
      <path d="M44 154 V112 A56 44 0 0 1 156 112 V154 Z" fill={RED} {...s} />
      <rect x="72" y="118" width="56" height="8" rx="2" fill={INK} />
      <rect x="156" y="86" width="9" height="46" fill={YELLOW} {...s} strokeWidth="3" />
      <rect x="156" y="86" width="26" height="16" fill={YELLOW} {...s} strokeWidth="3" />
    </svg>
  );
}
