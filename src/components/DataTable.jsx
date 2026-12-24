export default function DataTable({ columns, rows = [], empty }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td className="empty" colSpan={columns.length}>{empty}</td></tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i}>{columns.map((c) => <td key={c}>{row[c]}</td>)}</tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
