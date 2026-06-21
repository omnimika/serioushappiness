type TableBlockProps = {
  headers: string[];
  rows: string[][];
};

export function TableBlock({ headers, rows }: TableBlockProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/60">
      <table className="min-w-full text-sm">
        <thead className="bg-muted/40">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3 text-left font-medium text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
