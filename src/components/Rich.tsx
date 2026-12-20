import { Fragment } from 'react';

/** Affiche un texte avec **gras** et retours à la ligne. */
export function Rich({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith('**') && part.endsWith('**') ? <strong key={j}>{part.slice(2, -2)}</strong> : <Fragment key={j}>{part}</Fragment>
          )}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  );
}
