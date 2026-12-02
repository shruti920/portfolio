// A halftone band that dissolves one section colour into the next.
// Dots of the upper colour shrink row by row over the lower colour.
export default function Halftone({ from = "paper", to = "night", rows = 9, cols = 200, className = "" }) {
  const colors = {
    paper: "var(--color-paper)",
    night: "var(--color-night)",
  };
  const cell = 10;
  const w = cols * cell;
  const h = rows * cell;
  const dots = [];
  for (let r = 0; r < rows; r++) {
    const t = 1 - r / (rows - 1); // 1 at top, 0 at bottom
    const radius = (cell / 2) * 1.45 * t;
    if (radius < 0.4) continue;
    for (let c = 0; c < cols + 1; c++) {
      const x = c * cell + (r % 2 ? cell / 2 : 0);
      dots.push(<circle key={`${r}-${c}`} cx={x} cy={r * cell + cell / 2} r={radius} />);
    }
  }
  return (
    <div aria-hidden="true" className={`relative w-full ${className}`} style={{ background: colors[to] }}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid slice"
        className="block h-16 w-full md:h-24"
        fill={colors[from]}
      >
        <rect x="0" y="0" width={w} height="1" />
        {dots}
      </svg>
    </div>
  );
}
