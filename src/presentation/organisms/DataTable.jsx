import React, { useMemo, useState, useCallback } from "react";
import PropTypes from "prop-types";
import SearchBar from "../molecules/SearchBar.jsx";
import Badge from "../atoms/Badge.jsx";
import Icon from "../atoms/Icon.jsx";
import { formatDate, formatIDR } from "../../utils/formatters.js";

export default function DataTable({
  columns, data = [], labels = {}, dateLocale = "id-ID",
  searchable = true, sortable = true, pageSize: rawPageSize = 10,
  emptyLabel = "No data", searchPlaceholder = "Search...", className = "",
}) {
  const pageSize = Math.min(Math.max(rawPageSize, 5), 50);
  const [searchQuery,   setSearchQuery]   = useState("");
  const [sortField,     setSortField]     = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage,   setCurrentPage]   = useState(1);

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const q = searchQuery.toLowerCase();
    return data.filter(row =>
      columns.some(col => {
        const v = row[col.accessor];
        return v != null && String(v).toLowerCase().includes(q);
      })
    );
  }, [data, searchQuery, columns]);

  const sortedData = useMemo(() => {
    if (!sortField) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aV = a[sortField] ?? "";
      const bV = b[sortField] ?? "";
      if (typeof aV === "number" && typeof bV === "number")
        return sortDirection === "asc" ? aV - bV : bV - aV;
      const cmp = String(aV).localeCompare(String(bV), undefined, { numeric: true });
      return sortDirection === "asc" ? cmp : -cmp;
    });
  }, [filteredData, sortField, sortDirection]);

  const totalPages   = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage     = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safePage, pageSize]);

  const handleSearch  = useCallback(v => { setSearchQuery(v); setCurrentPage(1); }, []);
  const handleSort    = useCallback(acc => {
    if (!sortable) return;
    if (sortField === acc) setSortDirection(p => p === "asc" ? "desc" : "asc");
    else { setSortField(acc); setSortDirection("asc"); }
    setCurrentPage(1);
  }, [sortable, sortField]);
  const handlePrev = useCallback(() => setCurrentPage(p => Math.max(1, p-1)), []);
  const handleNext = useCallback(() => setCurrentPage(p => Math.min(totalPages, p+1)), [totalPages]);

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }} className={className}>
      {searchable ? (
        <SearchBar value={searchQuery} onSearch={handleSearch} placeholder={searchPlaceholder} />
      ) : null}

      <div className="rdb-table-wrapper">
        <table className="rdb-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.id} onClick={() => handleSort(col.accessor)}>
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <span>{labels[col.label] || col.label}</span>
                    {sortable && sortField === col.accessor ? (
                      <Icon name={sortDirection === "asc" ? "ArrowUp" : "ArrowDown"} size={13}
                        style={{ color: "var(--rdb-blue-500)" }} />
                    ) : null}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map(row => (
              <tr key={row.id}>
                {columns.map(col => (
                  <td key={`${row.id}-${col.id}`}>{renderCell(col, row, dateLocale)}</td>
                ))}
              </tr>
            ))}
            {paginatedData.length === 0 ? (
              <tr>
                <td className="rdb-table-empty" colSpan={columns.length}>{emptyLabel}</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {sortedData.length > pageSize ? (
        <div className="rdb-pagination">
          <span className="rdb-pagination-info">
            {(safePage-1)*pageSize+1}–{Math.min(safePage*pageSize, sortedData.length)} of {sortedData.length}
          </span>
          <div className="rdb-pagination-controls">
            <button type="button" className="rdb-page-btn" onClick={handlePrev} disabled={safePage <= 1} aria-label="Previous">
              <Icon name="ChevronLeft" size={16} />
            </button>
            <span className="rdb-pagination-page">{safePage} / {totalPages}</span>
            <button type="button" className="rdb-page-btn" onClick={handleNext} disabled={safePage >= totalPages} aria-label="Next">
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function renderCell(column, row, dateLocale) {
  const value = row[column.accessor];
  if (column.type === "date")        return formatDate(value, dateLocale);
  if (column.type === "currency")    return `Rp ${formatIDR(value)}`;
  if (column.type === "statusBadge") {
    const status = row[column.statusAccessor] || "pending";
    return <Badge status={status}>{value}</Badge>;
  }
  return value || "-";
}

DataTable.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    accessor: PropTypes.string.isRequired,
    type: PropTypes.oneOf(["date","currency","statusBadge"]),
    statusAccessor: PropTypes.string,
  })).isRequired,
  data: PropTypes.arrayOf(PropTypes.object),
  labels: PropTypes.object,
  dateLocale: PropTypes.string,
  searchable: PropTypes.bool,
  sortable: PropTypes.bool,
  pageSize: PropTypes.number,
  emptyLabel: PropTypes.string,
  searchPlaceholder: PropTypes.string,
  className: PropTypes.string,
};
