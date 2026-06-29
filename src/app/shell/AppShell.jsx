import React from "react";
import { useRouter } from "../router/RouterProvider";
import { getRouteConfig } from "../router/routes";
import BottomNav from "./BottomNav";
import ErrorBoundary from "../../components/ErrorBoundary";
import SceneBackdrop from "../../components/SceneBackdrop";
import { useAppearance } from "../../state/AppearanceContext";

const THEMED_TITLES = {
  day: {
    map: "晨雾地图",
    invitation: "今天有约",
    messages: "活动协调",
  },
  night: {
    map: "夜行地图",
    invitation: "今晚有局",
    messages: "活动协调",
  },
};

// 手机 App 壳层：稳定三段式 flex 列。
// header（仅 tab 页）/ 滚动内容区 / 底部导航（仅 nav 页，flex 兄弟不绝对覆盖）。
// 详情页自带 ScreenHeader，故 header 仅渲染 tab 标题。
// 聊天会话窗口（messages + activeChatId）隐藏底部导航。
export default function AppShell({ children }) {
  const { route, switchTab, navigate } = useRouter();
  const { theme } = useAppearance();
  const config = getRouteConfig(route.view);
  const title = THEMED_TITLES[theme]?.[route.view] || config.title;

  const inChatWindow = route.view === "messages" && route.activeChatId;
  const showNav = config.nav && !inChatWindow;
  // 聊天会话窗口自带返回栏，隐藏壳层 tab 标题，避免双标题。
  const showHeader = config.header === "tab" && !inChatWindow;
  // 地图页自身填满，不需要列表式底部留白
  const withNavPadding = showNav && route.view !== "map";

  return (
    <div className="app-shell">
      <SceneBackdrop />
      {showHeader && (
        <header className="shell-header">
          <span className="shell-header__title">{title}</span>
        </header>
      )}

      <main className={`app-scroll ${withNavPadding ? "app-scroll--with-nav" : ""}`}>
        <ErrorBoundary onReset={() => navigate("discovery")}>{children}</ErrorBoundary>
      </main>

      {showNav && <BottomNav currentView={route.view} onSwitchTab={switchTab} />}
    </div>
  );
}
