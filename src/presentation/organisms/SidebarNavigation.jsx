import React from "react";
import PropTypes from "prop-types";
import { resolveIcon } from "../atoms/Icon.jsx";

/**
 * SidebarNavigation — Organism navigasi sidebar dengan daftar menu
 * dan indikator halaman aktif.
 *
 * Dapat digunakan langsung atau dijadikan referensi bagi consumer
 * untuk membuat sidebar navigasi kustom pada aplikasi mereka.
 *
 * @param {object}   props
 * @param {Array}    props.items           - Daftar item menu navigasi.
 * @param {string}   props.items[].id      - ID unik item.
 * @param {string}   props.items[].label   - Label teks item.
 * @param {string}   [props.items[].icon]  - Nama ikon Lucide (opsional).
 * @param {string}   [props.activeItem]    - ID item yang sedang aktif.
 * @param {Function} [props.onItemClick]   - Callback saat item diklik (id).
 * @param {React.ReactNode} [props.logo]   - Konten logo/brand di atas sidebar.
 * @param {string}   [props.className=""] - ClassName tambahan.
 */
export default function SidebarNavigation({
  items = [],
  activeItem = "",
  onItemClick,
  logo = null,
  className = "",
}) {
  return (
    <aside
      className={`flex flex-col w-60 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 ${className}`}
    >
      {/* Logo / Brand */}
      {logo ? (
        <div className="px-4 py-4 border-b border-slate-100 dark:border-slate-800">
          {logo}
        </div>
      ) : null}

      {/* Navigation Items */}
      <nav className="flex-1 px-2 py-3 space-y-0.5" aria-label="Sidebar navigation">
        {items.map((item) => {
          const isActive = item.id === activeItem;
          const ItemIcon = item.icon ? resolveIcon(item.icon) : null;

          return (
            <button
              key={item.id}
              type="button"
              id={`sidebar-nav-${item.id}`}
              onClick={() => onItemClick?.(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={[
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left",
                isActive
                  ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100",
              ].join(" ")}
            >
              {ItemIcon ? (
                <ItemIcon
                  size={18}
                  className={
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-400 dark:text-slate-500"
                  }
                />
              ) : null}
              <span>{item.label}</span>
              {isActive ? (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />
              ) : null}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

SidebarNavigation.propTypes = {
  /** Daftar item menu navigasi. */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.string,
    })
  ),
  /** ID item yang sedang aktif. */
  activeItem: PropTypes.string,
  /** Callback saat item diklik, menerima id item sebagai argumen. */
  onItemClick: PropTypes.func,
  /** Konten logo/brand di atas sidebar. */
  logo: PropTypes.node,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
