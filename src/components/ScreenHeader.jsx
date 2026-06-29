import React from "react";
import Icon from "./Icon";

// 详情页统一返回型顶部栏（sticky，非绝对定位），替代 0.1 中三处复制的内联顶部栏。
// 右侧 action 可选（如收藏、安全操作）。
export default function ScreenHeader({
  title,
  onBack,
  backLabel = "返回",
  backIcon = "back",
  action = null,
}) {
  return (
    <div className="screen-header">
      <button type="button" className="screen-header__back" onClick={onBack}>
        <Icon name={backIcon} size={16} strokeWidth={2.4} />
        {backLabel}
      </button>
      <span className="screen-header__title ellipsis">{title}</span>
      <div className="screen-header__action">{action}</div>
    </div>
  );
}
