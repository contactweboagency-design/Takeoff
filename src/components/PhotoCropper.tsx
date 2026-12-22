import { useEffect, useRef, useState } from 'react';
import { clampCrop, coverSize, cropPhoto, MAX_ZOOM, type Crop } from '../engine/photo';
import { Icon } from './Icon';

/** Recadrage de la photo : glisser pour la placer, curseur ou deux doigts pour zoomer. */
export function PhotoCropper({ source, onDone, onCancel }: { source: HTMLCanvasElement; onDone: (photo: string) => void; onCancel: () => void }) {
  const sheet = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLCanvasElement>(null);
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const [crop, setCrop] = useState<Crop>({ zoom: 1, x: 0, y: 0 });
  const [error, setError] = useState<string | null>(null);
  const change = (fn: (c: Crop) => Crop) => setCrop((c) => clampCrop(source.width, source.height, fn(c)));
  const size = coverSize(source.width, source.height, crop.zoom);

  useEffect(() => {
    view.current?.getContext('2d')?.drawImage(source, 0, 0);
  }, [source]);

  const cancel = useRef(onCancel);
  cancel.current = onCancel;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    sheet.current?.focus();
    const close = () => cancel.current();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', close);
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  const move = (e: React.PointerEvent) => {
    const prev = fingers.current.get(e.pointerId);
    const box = stage.current?.clientWidth;
    if (!prev || !box) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
    fingers.current.set(e.pointerId, now);
    const n = fingers.current.size;
    const gap = (p: { x: number; y: number }) => (other ? Math.hypot(p.x - other.x, p.y - other.y) : 0);
    const ratio = other && gap(prev) > 0 ? gap(now) / gap(prev) : 1;
    // À deux doigts, chacun compte pour moitié dans le déplacement.
    change((c) => ({ zoom: c.zoom * ratio, x: c.x * ratio + (now.x - prev.x) / box / n, y: c.y * ratio + (now.y - prev.y) / box / n }));
  };
  const release = (e: React.PointerEvent) => fingers.current.delete(e.pointerId);

  const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, -0.03], ArrowDown: [0, 0.03] };

  return (
    <div className="sheet-back">
      <div ref={sheet} className="sheet" role="dialog" aria-modal="true" aria-label="Recadrer la photo" tabIndex={-1}>
        <div className="spread">
          <h2>Recadre ta photo</h2>
          <button className="icon-btn bare" onClick={onCancel} aria-label="Annuler">
            <Icon name="close" size={24} />
          </button>
        </div>
        <div
          ref={stage}
          className="crop-stage"
          tabIndex={0}
          role="group"
          aria-label="Photo à placer : glisse-la, ou utilise les flèches du clavier"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          }}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(e) => {
            const d = ARROWS[e.key];
            if (!d) return;
            e.preventDefault();
            change((c) => ({ ...c, x: c.x + d[0], y: c.y + d[1] }));
          }}
        >
          <canvas
            ref={view}
            width={source.width}
            height={source.height}
            style={{ width: `${size.w * 100}%`, height: `${size.h * 100}%`, left: `${(0.5 + crop.x - size.w / 2) * 100}%`, top: `${(0.5 + crop.y - size.h / 2) * 100}%` }}
          />
          <span className="crop-ring" />
        </div>
        <label className="crop-zoom">
          <span className="small">Zoom</span>
          <input
            type="range"
            min={1}
            max={MAX_ZOOM}
            step={0.01}
            value={crop.zoom}
            onChange={(e) => {
              const zoom = Number(e.target.value);
              change((c) => ({ zoom, x: (c.x * zoom) / c.zoom, y: (c.y * zoom) / c.zoom }));
            }}
          />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button
          className="btn signature wide"
          onClick={() => {
            try {
              onDone(cropPhoto(source, crop));
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          Utiliser cette photo
        </button>
      </div>
    </div>
  );
}
