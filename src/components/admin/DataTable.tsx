import * as React from 'react';

export interface Column<T> {
  header: string;
  accessor: (item: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
  isLoading?: boolean;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = 'No records found',
  isLoading = false
}: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-card border border-slate-100 dark:border-white/5 bg-white dark:bg-brand-surface-dark shadow-card">
      <table className="w-full text-xs text-left rtl:text-right border-collapse">
        <thead className="bg-slate-50 dark:bg-white/[0.01] border-b border-slate-100 dark:border-white/5 text-slate-400 font-bold uppercase tracking-wider">
          <tr>
            {columns.map((col, idx) => (
              <th 
                key={idx} 
                className={`px-4 py-3.5 ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-700 dark:text-slate-300 font-medium">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr key={rIdx} className="animate-pulse">
                {columns.map((_, cIdx) => (
                  <td key={cIdx} className="px-4 py-4 align-middle">
                    <div className="h-3.5 bg-slate-200 dark:bg-white/10 rounded w-2/3" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td 
                colSpan={columns.length} 
                className="px-4 py-8 text-center text-slate-400 font-medium italic"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr 
                key={keyExtractor(item)} 
                className="hover:bg-slate-50/50 dark:hover:bg-white/[0.01] transition-colors"
              >
                {columns.map((col, idx) => (
                  <td 
                    key={idx} 
                    className={`px-4 py-3.5 align-middle ${col.className || ''}`}
                  >
                    {col.accessor(item)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
