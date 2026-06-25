import React from "react";

const renderIcon = (id, active) => {
  const strokeColor = active ? "var(--color-primary)" : "var(--text-secondary)";
  switch (id) {
    case "discovery":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" />
        </svg>
      );
    case "map":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      );
    case "invitation":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "messages":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "my":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    default:
      return null;
  }
};

export default function BottomNav({ currentView, onViewChange, activeChatId }) {
  if (activeChatId) return null;

  const tabs = [
    { id: "discovery", label: "发现" },
    { id: "map", label: "地图" },
    { id: "invitation", label: "邀约" },
    { id: "messages", label: "消息" },
    { id: "my", label: "我的" }
  ];

  return (
    <nav className="app-nav">
      {tabs.map((tab) => {
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            data-testid={`nav-${tab.id}`}
            className={`nav-item ${isActive ? "active" : ""}`}
            onClick={() => onViewChange(tab.id)}
          >
            <span className="nav-icon" style={{ display: "inline-flex", justifyContent: "center", alignItems: "center" }}>
              {renderIcon(tab.id, isActive)}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
