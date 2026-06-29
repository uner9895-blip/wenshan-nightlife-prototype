import React from "react";
import Icon from "./Icon";

// 错误状态：友好提示 + 重试/返回动作。绝不暴露内部报错或开发语言给用户。
export default function ErrorState({
  title = "加载失败",
  hint = "请稍后重试。",
  actionLabel = "重试",
  onAction,
}) {
  return (
    <div className="state-block">
      <div className="state-block__icon" style={{ color: "var(--warning)" }}>
        <Icon name="alert" size={28} />
      </div>
      <div className="state-block__title">{title}</div>
      <div className="state-block__hint">{hint}</div>
      {onAction && (
        <button
          type="button"
          className="btn btn--secondary"
          style={{ width: "auto", marginTop: "var(--space-2)" }}
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
