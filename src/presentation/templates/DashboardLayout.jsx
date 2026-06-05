import React from "react";
import PropTypes from "prop-types";

export default function DashboardLayout({ header = null, sidebar = null, children, className = "" }) {
  return (
    <div className={["rdb-layout", className].filter(Boolean).join(" ")}>
      {header}
      <div className="rdb-layout-body">
        {sidebar}
        <main className="rdb-layout-main">{children}</main>
      </div>
    </div>
  );
}

DashboardLayout.propTypes = {
  header: PropTypes.node,
  sidebar: PropTypes.node,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
