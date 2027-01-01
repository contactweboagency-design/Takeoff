/** Petit tableau de formes (I, me, my, mine…). Une case vide s'affiche avec un tiret. */
export function FormsTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="forms">
      <table>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c || '–'}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
