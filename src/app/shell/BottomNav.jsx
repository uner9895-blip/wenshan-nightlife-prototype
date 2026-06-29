import React from "react";
import Icon from "../../components/Icon";
import { NAV_TABS } from "../router/routes";

const TAB_ICON = {
  discovery: "compass",
  map: "map",
  invitation: "users",
  messages: "message",
  my: "user",
};

export default function BottomNav({ currentView, onSwitchTab }) {
  return (
    <nav className="app-nav">
      {NAV_TABS.map((tab) => {
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            data-testid={`nav-${tab.id}`}
            className={`nav-item ${isActive ? "is-active" : ""}`}
            onClick={() => onSwitchTab(tab.id)}
          >
            <span className="nav-item__icon">
              <Icon name={TAB_ICON[tab.id]} size={20} />
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
