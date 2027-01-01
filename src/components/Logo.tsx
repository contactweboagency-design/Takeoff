/** La marque Takeoff : un T dont la barre est une trajectoire qui décolle en avion en papier. */
export function Mark({ size = 32, mono }: { size?: number; mono?: string }) {
  const line = mono ?? 'currentColor';
  return (
    <svg className="mark" width={size} height={size} viewBox="60 80 430 380" aria-hidden="true">
      <circle cx="88" cy="344" r="14" fill={mono ?? '#FFD23F'} />
      <circle cx="130" cy="304" r="18" fill={mono ?? '#FFD23F'} />
      <path d="M170 268 C 222 216, 296 180, 372 160" stroke={line} strokeWidth="60" strokeLinecap="round" fill="none" />
      <path
        d="M286 222 C 282 286, 272 346, 250 402 C 240 430, 214 444, 184 436"
        stroke={line}
        strokeWidth="60"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M470 118 L 336 104 L 382 152 L 384 214 Z" fill={mono ?? '#F4457A'} stroke={mono ?? '#F4457A'} strokeWidth="16" strokeLinejoin="round" />
      {!mono && <path d="M470 118 L 382 152 L 384 214 Z" fill="#D92E64" />}
    </svg>
  );
}

export function Logo({ size = 28, inverse }: { size?: number; inverse?: boolean }) {
  return (
    <span className={`logo ${inverse ? 'inverse' : ''}`} style={{ fontSize: Math.round(size * 0.82) }}>
      <Mark size={size} />
      <span className="wordmark">takeoff</span>
    </span>
  );
}
