import React from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";

export default function SidebarNavigation({ items = [], activeItem = "", onItemClick, logo = null, className = "" }) {
  return (
    <aside className={["rdb-sidebar", className].filter(Boolean).join(" ")}>
      {logo ? <div className="rdb-sidebar-logo">{logo}</div> : null}
      <nav className="rdb-sidebar-nav" aria-label="Sidebar navigation">
        {items.map(item => {
          const isActive = item.id === activeItem;
          return (
            <button key={item.id} type="button"
              onClick={() => onItemClick?.(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={["rdb-nav-item", isActive ? "rdb-nav-item-active" : ""].filter(Boolean).join(" ")}>
              {item.icon ? (
                <Icon name={item.icon} size={18}
                  style={{ color: isActive ? "var(--rdb-blue-600)" : "var(--rdb-text-subtle)" }} />
              ) : null}
              <span>{item.label}</span>
              {isActive ? <span className="rdb-nav-dot" /> : null}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

SidebarNavigation.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired, label: PropTypes.string.isRequired, icon: PropTypes.string })),
  activeItem: PropTypes.string,
  onItemClick: PropTypes.func,
  logo: PropTypes.node,
  className: PropTypes.string,
};
