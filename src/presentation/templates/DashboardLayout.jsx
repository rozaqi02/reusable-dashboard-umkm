import React from "react";
import PropTypes from "prop-types";

/**
 * DashboardLayout — Template tata letak dashboard utama.
 * Menyediakan struktur layout yang konsisten dengan area konten utama.
 * Komponen SidebarNavigation dan TopbarHeader dapat ditambahkan oleh consumer.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.header] - Konten header atas (misal: TopbarHeader).
 * @param {React.ReactNode} [props.sidebar] - Konten sidebar (misal: SidebarNavigation).
 * @param {React.ReactNode} props.children - Konten utama dashboard.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function DashboardLayout({
  header = null,
  sidebar = null,
  children,
  className = "",
}) {
  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 ${className}`}>
      {header}
      <div className="flex">
        {sidebar}
        <main className="flex-1 container mx-auto px-4 py-3 space-y-4">
          {children}
        </main>
      </div>
    </div>
  );
}

DashboardLayout.propTypes = {
  /** Konten header atas. */
  header: PropTypes.node,
  /** Konten sidebar. */
  sidebar: PropTypes.node,
  /** Konten utama dashboard. */
  children: PropTypes.node.isRequired,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
