import React from "react";
import PropTypes from "prop-types";

export default function TopbarHeader({ title = "", actions = null, leading = null, className = "" }) {
  return (
    <header className={["rdb-topbar", className].filter(Boolean).join(" ")}>
      <div className="rdb-topbar-left">
        {leading}
        {title ? <span className="rdb-h2" style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{title}</span> : null}
      </div>
      {actions ? <div className="rdb-topbar-right">{actions}</div> : null}
    </header>
  );
}

TopbarHeader.propTypes = {
  title: PropTypes.string,
  actions: PropTypes.node,
  leading: PropTypes.node,
  className: PropTypes.string,
};
