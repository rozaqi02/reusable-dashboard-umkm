import React from "react";
import { formatIDR } from "../../utils/formatters.js";
import { resolveIcon } from "../iconRegistry.js";

function renderValue(format, value) {
  if (format === "currency") return `Rp ${formatIDR(value)}`;
  if (format === "percent") return `${Number(value) || 0}%`;
  return Number(value) || 0;
}

export default function StatCardWidget({ widget, labels, value }) {
  const Icon = resolveIcon(widget.icon);

  return (
    <div className="card p-4 flex flex-col justify-between">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon size={20} /> {labels[widget.label] || widget.label}
      </div>
      <div className="text-3xl font-bold">{renderValue(widget.format, value)}</div>
    </div>
  );
}
