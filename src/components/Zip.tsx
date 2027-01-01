/** La progression d'une séance : la fermeture éclair de la valise se ferme de gauche à droite. */
export function Zip({ value }: { value: number }) {
  const W = 270;
  const x = 12 + (Math.min(100, value) / 100) * (W - 42);
  const teeth = [];
  for (let i = 0; i < 29; i++) {
    const t = 4 + i * 9;
    const closed = t < x - 6;
    const gap = closed ? 0 : 6 * Math.min(1, Math.max(0, (t - x) / (W - x)) * 2.2);
    if (closed) teeth.push(<rect key={i} x={t} y={i % 2 ? 11 : 15} width="5" height="6" rx="1.5" />);
    else if (t > x + 12) teeth.push(<g key={i} opacity="0.4"><rect x={t} y={9 - gap} width="5" height="6" rx="1.5" /><rect x={t} y={17 + gap} width="5" height="6" rx="1.5" /></g>);
  }
  return (
    <svg className="zip" viewBox={`0 0 ${W} 32`} role="img" aria-label={`Progression ${value} %`}>
      <g fill="currentColor">{teeth}</g>
      <g className="zip-pull" style={{ transform: `translateX(${x}px)` }}>
        <rect x="-10" y="6" width="20" height="20" rx="7" fill="var(--cta)" />
        <rect x="6" y="12" width="17" height="8" rx="4" fill="var(--berry)" />
      </g>
    </svg>
  );
}
