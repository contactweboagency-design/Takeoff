import { useId } from 'react';

/** La marque Takeoff : un T dont la barre est une trajectoire qui décolle en avion en papier. */
export function Mark({ size = 32, mono }: { size?: number; mono?: string }) {
  const id = useId().replace(/:/g, '');
  const fill = mono ?? `url(#g${id})`;
  return (
    <svg className="mark" width={size} height={size} viewBox="60 80 430 380" aria-hidden="true">
      {!mono && (
        <defs>
          <linearGradient id={`g${id}`} x1="80" y1="440" x2="440" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB03A" />
            <stop offset="1" stopColor="#FF4B23" />
          </linearGradient>
        </defs>
      )}
      <circle cx="88" cy="344" r="14" fill={mono ?? '#FFB03A'} />
      <circle cx="130" cy="304" r="18" fill={mono ?? '#FFA537'} />
      <path d="M170 268 C 222 216, 296 180, 372 160" stroke={fill} strokeWidth="60" strokeLinecap="round" fill="none" />
      <path
        d="M286 222 C 282 286, 272 346, 250 402 C 240 430, 214 444, 184 436"
        stroke={fill}
        strokeWidth="60"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M470 118 L 336 104 L 382 152 L 384 214 Z" fill={mono ?? '#FF4B23'} stroke={mono ?? '#FF4B23'} strokeWidth="16" strokeLinejoin="round" />
      {!mono && <path d="M470 118 L 382 152 L 384 214 Z" fill="#E23A14" />}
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
