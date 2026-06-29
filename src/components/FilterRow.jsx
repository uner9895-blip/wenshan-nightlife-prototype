import React from "react";

// 横向筛选条：不裁切、首尾安全内距、小屏可滑。
export default function FilterRow({ options, value, onChange }) {
  return (
    <div className="filter-row" role="tablist">
      {options.map((opt) => {
        const key = typeof opt === "string" ? opt : opt.value;
        const label = typeof opt === "string" ? opt : opt.label;
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={active}
            className={`filter-chip ${active ? "is-active" : ""}`}
            onClick={() => onChange(key)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
