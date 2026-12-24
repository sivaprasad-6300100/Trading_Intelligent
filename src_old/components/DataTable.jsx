const label = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())

export default function DataTable({ columns, rows }) {
  return (
    <div className="scroll">
      <table>
        <thead><tr>{columns.map((c) => <th key={c}>{label(c)}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i}>
              {columns.map((c) => (
                <td key={c} className={typeof row[c] === 'number' ? 'num' : undefined}>
                  {c === 'signal'
                    ? <span className={`tag ${String(row[c]).replace(/\s/g, '_')}`}>{row[c]}</span>
                    : row[c] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
