import React from "react";

// 加载状态：骨架占位。用于 repository 异步加载期间，避免空屏。
export default function LoadingState({ rows = 3, label = "加载中…" }) {
  return (
    <div style={{ padding: "var(--space-4)" }} aria-busy="true" aria-label={label}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ height: 96, marginBottom: "var(--space-3)" }}
        />
      ))}
    </div>
  );
}
