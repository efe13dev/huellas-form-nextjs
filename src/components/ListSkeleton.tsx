interface ListSkeletonProps {
  thumbClassName: string;
  rows: number;
}

export function ListSkeleton({ thumbClassName, rows }: ListSkeletonProps) {
  return (
    <div aria-busy="true">
      <span role="status" className="sr-only">
        Cargando
      </span>
      <table className="w-full table-fixed">
        <thead>
          <tr className="border-b border-border">
            <th className="py-2 text-sm">&nbsp;</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              <td className="py-2">
                <div className="flex items-center gap-3">
                  <div className={`${thumbClassName} shrink-0 rounded-md bg-muted`} />
                  <div className="h-4 w-40 rounded-md bg-muted" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
