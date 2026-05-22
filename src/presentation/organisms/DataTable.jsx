import React, { useMemo, useState, useCallback } from "react";
import PropTypes from "prop-types";
import SearchBar from "../molecules/SearchBar.jsx";
import Badge from "../atoms/Badge.jsx";
import Icon from "../atoms/Icon.jsx";
import { formatDate, formatIDR } from "../../utils/formatters.js";

/**
 * DataTable — Organism tabel data interaktif dengan fitur pencarian,
 * pengurutan (sorting), dan paginasi.
 *
 * @param {object} props
 * @param {Array<object>} props.columns - Definisi kolom tabel.
 * @param {Array<object>} props.data - Array data baris.
 * @param {object} props.labels - Objek label i18n.
 * @param {string} [props.dateLocale="id-ID"] - Locale untuk format tanggal.
 * @param {boolean} [props.searchable=true] - Apakah tabel mendukung pencarian.
 * @param {boolean} [props.sortable=true] - Apakah tabel mendukung pengurutan.
 * @param {number} [props.pageSize=10] - Jumlah baris per halaman.
 * @param {string} [props.emptyLabel="No data"] - Label saat data kosong.
 * @param {string} [props.searchPlaceholder="Search..."] - Placeholder pencarian.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function DataTable({
  columns,
  data = [],
  labels = {},
  dateLocale = "id-ID",
  searchable = true,
  sortable = true,
  pageSize = 10,
  emptyLabel = "No data",
  searchPlaceholder = "Search...",
  className = "",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);

  // --- Pencarian ---
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const query = searchQuery.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const value = row[col.accessor];
        return value != null && String(value).toLowerCase().includes(query);
      })
    );
  }, [data, searchQuery, columns]);

  // --- Pengurutan ---
  const sortedData = useMemo(() => {
    if (!sortField) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      const aVal = a[sortField] ?? "";
      const bVal = b[sortField] ?? "";

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      const comparison = String(aVal).localeCompare(String(bVal), undefined, {
        numeric: true,
      });
      return sortDirection === "asc" ? comparison : -comparison;
    });
    return sorted;
  }, [filteredData, sortField, sortDirection]);

  // --- Paginasi ---
  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safePage, pageSize]);

  // --- Handlers ---
  const handleSearch = useCallback((value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  const handleSort = useCallback(
    (accessor) => {
      if (!sortable) return;
      if (sortField === accessor) {
        setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortField(accessor);
        setSortDirection("asc");
      }
      setCurrentPage(1);
    },
    [sortable, sortField]
  );

  const handlePrevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  }, [totalPages]);

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Search Bar */}
      {searchable ? (
        <SearchBar
          value={searchQuery}
          onSearch={handleSearch}
          placeholder={searchPlaceholder}
          className="max-w-sm"
        />
      ) : null}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 text-left">
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={[
                    "p-3",
                    sortable ? "cursor-pointer select-none hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" : "",
                  ].join(" ")}
                  onClick={() => handleSort(column.accessor)}
                >
                  <div className="flex items-center gap-1">
                    <span>{labels[column.label] || column.label}</span>
                    {sortable && sortField === column.accessor ? (
                      <Icon
                        name={sortDirection === "asc" ? "ArrowUp" : "ArrowDown"}
                        size={14}
                        className="text-blue-500"
                      />
                    ) : null}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => (
              <tr
                key={row.id}
                className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                {columns.map((column) => (
                  <td key={`${row.id}-${column.id}`} className="p-3">
                    {renderCell(column, row, dateLocale)}
                  </td>
                ))}
              </tr>
            ))}
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  className="p-6 text-center text-slate-500"
                  colSpan={columns.length}
                >
                  {emptyLabel}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {sortedData.length > pageSize ? (
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-slate-500">
            {(safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, sortedData.length)} of{" "}
            {sortedData.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              onClick={handlePrevPage}
              disabled={safePage <= 1}
              aria-label="Previous page"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            <span className="text-xs text-slate-600 dark:text-slate-300 min-w-[60px] text-center">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              onClick={handleNextPage}
              disabled={safePage >= totalPages}
              aria-label="Next page"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Merender nilai sel berdasarkan tipe kolom.
 * @param {object} column - Definisi kolom.
 * @param {object} row - Data baris.
 * @param {string} dateLocale - Locale untuk format tanggal.
 * @returns {React.ReactNode} Konten sel.
 */
function renderCell(column, row, dateLocale) {
  const value = row[column.accessor];

  if (column.type === "date") return formatDate(value, dateLocale);
  if (column.type === "currency") return `Rp ${formatIDR(value)}`;
  if (column.type === "statusBadge") {
    const status = row[column.statusAccessor] || "pending";
    return <Badge status={status}>{value}</Badge>;
  }
  return value || "-";
}

DataTable.propTypes = {
  /** Definisi kolom tabel. */
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      accessor: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["date", "currency", "statusBadge"]),
      statusAccessor: PropTypes.string,
    })
  ).isRequired,
  /** Array data baris. */
  data: PropTypes.arrayOf(PropTypes.object),
  /** Objek label i18n. */
  labels: PropTypes.object,
  /** Locale untuk format tanggal. */
  dateLocale: PropTypes.string,
  /** Apakah tabel mendukung pencarian. */
  searchable: PropTypes.bool,
  /** Apakah tabel mendukung pengurutan. */
  sortable: PropTypes.bool,
  /** Jumlah baris per halaman. */
  pageSize: PropTypes.number,
  /** Label saat data kosong. */
  emptyLabel: PropTypes.string,
  /** Placeholder pencarian. */
  searchPlaceholder: PropTypes.string,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
