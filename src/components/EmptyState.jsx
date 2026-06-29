import React from "react";
import Icon from "./Icon";

// 空状态：中性文案 + 图标槽位（后续 Codex 可替换为插画）。
// inline 变体用于列表内嵌；block 变体用于整页。
export default function EmptyState({
  title = "暂无内容",
  hint,
  icon = "info",
  inline = false,
  illustration = null,
  children,
}) {
  if (inline) {
    return (
      <div className="empty-inline">
        {title}
        {hint && (
          <div className="state-block__hint" style={{ marginTop: 6 }}>
            {hint}
          </div>
        )}
        {children}
      </div>
    );
  }
  return (
    <div className="state-block">
      <div className="state-block__icon">
        {illustration || <Icon name={icon} size={28} />}
      </div>
      <div className="state-block__title">{title}</div>
      {hint && <div className="state-block__hint">{hint}</div>}
      {children}
    </div>
  );
}
