import { useMemo } from 'react';
import { bagouSvg, type BagouOptions } from '../art/bagou';
import { ghostSvg, objectSvg, type ObjectName } from '../art/objects';

/** Bagou, la valise. Sans `title`, le dessin est décoratif. */
export function Bagou({ size = 200, title, className, mood, open, inside, stickers, label }: BagouOptions & { size?: number | string; title?: string; className?: string }) {
  const key = `${inside?.join()}|${stickers?.join()}`;
  const html = useMemo(() => bagouSvg({ mood, open, inside, stickers, label }), [mood, open, key, label]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <svg
      className={`bagou ${className ?? ''}`}
      width={size}
      viewBox="0 0 240 244"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Un objet de la valise : en couleur, ou en silhouette quand il manque encore. */
export function Obj({ name, size = 48, ghost, creased, className }: { name: ObjectName; size?: number; ghost?: boolean; creased?: boolean; className?: string }) {
  return (
    <svg
      className={`obj ${ghost ? 'ghost' : ''} ${creased ? 'creased' : ''} ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ghost ? ghostSvg(name) : objectSvg(name) }}
    />
  );
}

/** Le décor : nuages, colline et piste. La nuit, les couleurs changent en CSS. */
export function Sky({ ground }: { ground?: boolean }) {
  const cloud = (x: number, y: number, s: number) => <path className="sky-cloud" transform={`translate(${x} ${y}) scale(${s})`} d="M20 46a20 20 0 0 1 2-40 28 28 0 0 1 52-2 22 22 0 0 1 34 18 13 13 0 0 1-4 24z" />;
  return (
    <div className="sky" aria-hidden="true">
      <svg className="sky-air" viewBox="0 0 640 400" preserveAspectRatio="xMidYMax slice">
        <g className="sky-night">
          {[[150, 60], [500, 40], [470, 150], [172, 190], [330, 24], [80, 120], [566, 210]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />)}
          <path d="M172 96a24 24 0 1 0 22 34 20 20 0 0 1-22-34z" />
        </g>
        {cloud(70, 150, 1.15)}
        {cloud(444, 176, 0.95)}
        {cloud(190, 232, 0.5)}
        {cloud(560, 60, 0.7)}
        {cloud(-40, 40, 0.8)}
        {cloud(-420, 130, 1.2)}
        {cloud(-250, 250, 0.6)}
        {cloud(800, 210, 1.1)}
        {cloud(1020, 90, 0.8)}
      </svg>
      {ground && (
        <svg className="sky-ground" viewBox="0 0 640 170" preserveAspectRatio="xMidYMin slice">
          <path className="sky-hill" d="M-1400 50Q-1100 0 -760 48T-300 30T0 60Q160 8 330 54T640 32T1020 50T1500 20T2040 50V90H-1400z" />
          <path className="sky-tarmac" d="M-1400 88H2040V170H-1400z" />
          <path className="sky-line" strokeDasharray="54 40" d="M-1430 114H2040" />
        </svg>
      )}
    </div>
  );
}
