export default function DataTable({ columns, rows, onDelete, onEdit, emptyIcon = '📋', emptyText = 'No records yet.' }) {
  if (!rows || rows.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">{emptyIcon}</div>
        <div>{emptyText}</div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map(col => <th key={col.key}>{col.label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i}>
              {columns.map(col => (
                <td
                  key={col.key}
                  className={col.key === 'id' ? 'td-id' : col.key === 'name' ? 'td-name' : ''}
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                </td>
              ))}
              <td>
                <div style={{ display: 'flex', gap: 6 }}>
                  {onEdit && (
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(row)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                  )}
                  <button
                    className="btn btn-danger"
                    onClick={() => onDelete(row.id || i)}
                    title="Delete"
                  >
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
