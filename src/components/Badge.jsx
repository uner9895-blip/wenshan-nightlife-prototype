import React from "react";
import Icon from "./Icon";

// 状态/品类徽标。variant 决定配色，可选 icon。
export default function Badge({ variant = "neutral", icon, iconSize = 11, children }) {
  return (
    <span className={`badge badge--${variant}`}>
      {icon && <Icon name={icon} size={iconSize} strokeWidth={2.4} />}
      {children}
    </span>
  );
}

// 申请状态 → 徽标映射（pending/approved/rejected）。
export function ApplicationStatusBadge({ status, testId }) {
  const map = {
    pending: { variant: "pending", icon: "clock", label: "申请中" },
    approved: { variant: "approved", icon: "check", label: "已同意" },
    rejected: { variant: "rejected", icon: "close", label: "已拒绝" },
  };
  const cfg = map[status] || map.pending;
  return (
    <span className={`badge badge--${cfg.variant}`} data-testid={testId}>
      <Icon name={cfg.icon} size={11} strokeWidth={2.6} />
      {cfg.label}
    </span>
  );
}
