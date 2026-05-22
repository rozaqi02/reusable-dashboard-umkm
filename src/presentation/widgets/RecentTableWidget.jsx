import React from "react";
import { formatDate, formatIDR } from "../../utils/formatters.js";
import { resolveIcon } from "../iconRegistry.js";

function statusClass(status) {
  if (status === "confirmed") {
    return "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200";
  }
  if (status === "pending") {
    return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200";
  }
  return "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200";
}

function renderCell(column, row, dateLocale) {
  const value = row[column.accessor];

  if (column.type === "date") return formatDate(value, dateLocale);
  if (column.type === "currency") return `Rp ${formatIDR(value)}`;
  if (column.type === "statusBadge") {
    const status = row[column.statusAccessor] || "pending";
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${statusClass(status)}`}>
        {value}
      </span>
    );
  }
  return value || "-";
}

export default function RecentTableWidget({
  tableConfig,
  labels,
  loading,
  rows,
  dateLocale,
  skeleton,
}) {
  const Icon = resolveIcon(tableConfig.icon);

  return (
    <div className="card p-4">
      <h2 className="font-semibold mb-2 flex items-center gap-2">
        <Icon size={18} /> {labels[tableConfig.label] || tableConfig.label}
      </h2>

      {loading ? (
        skeleton
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                {tableConfig.columns.map((column) => (
                  <th key={column.id} className="p-3">
                    {labels[column.label] || column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  {tableConfig.columns.map((column) => (
                    <td key={`${row.id}-${column.id}`} className="p-3">
                      {renderCell(column, row, dateLocale)}
                    </td>
                  ))}
                </tr>
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td className="p-3 text-center text-slate-500" colSpan={tableConfig.columns.length}>
                    {labels[tableConfig.emptyLabel] || tableConfig.emptyLabel}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
