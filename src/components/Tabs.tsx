import { useState } from 'react';

// Onglet choisi par page, gardé en mémoire pendant la session (on retrouve le même en revenant).
const remembered: Record<string, string> = {};

export function useTab<T extends string>(page: string, initial: T): [T, (t: T) => void] {
  const [tab, setTab] = useState<T>(() => (remembered[page] as T) ?? initial);
  return [
    tab,
    (t: T) => {
      remembered[page] = t;
      setTab(t);
    }
  ];
}

/** Onglets en pilule (segmented control) pour couper une longue page en rubriques. */
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: { id: T; label: string; count?: number | string }[]; value: T; onChange: (t: T) => void; label: string }) {
  return (
    <div className="seg" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} className={`seg-btn ${value === t.id ? 'on' : ''}`} onClick={() => onChange(t.id)}>
          {t.label}
          {t.count !== undefined && <span className="seg-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
