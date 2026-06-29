import React, { useEffect, useMemo } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { SessionProvider } from "./state/SessionContext";
import { DataProvider } from "./state/DataContext";
import { SocialProvider } from "./state/SocialContext";
import { AppearanceProvider } from "./state/AppearanceContext";
import { RouterProvider } from "./app/router/RouterProvider";
import AppShell from "./app/shell/AppShell";
import RouteOutlet from "./app/RouteOutlet";
import DemoConsole from "./dev/DemoConsole";
import { getInitialRoute, isScreenshotMode, isAutostart, isDebug } from "./data/testFixtures";

// 应用入口仅负责组装：Providers + 错误边界 + 壳层 + 路由出口。
// 路由 / 状态 / 数据 / 流程已分别下沉到 app/、state/、data/、features/。
export default function App() {
  const screenshot = isScreenshotMode();
  const initialRoute = useMemo(() => getInitialRoute(), []);
  // 调试控制台：默认本地浏览不显示；仅 ?debug=1 或自动化 autostart 时挂载；截图模式永不显示。
  const showDebugConsole = !screenshot && (isDebug() || isAutostart());

  // 截图模式：给 body 打标，便于 CSS 调整外层背景与尺寸。
  useEffect(() => {
    document.body.classList.toggle("screenshot-body", screenshot);
  }, [screenshot]);

  // 自动化：autostart 时触发 dev-only 自动验证按钮（截图脚本使用）。
  useEffect(() => {
    if (!isAutostart()) return undefined;
    const timer = setTimeout(() => {
      const btn = document.querySelector("[data-testid='auto-verify-btn']");
      if (btn) btn.click();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <SessionProvider>
        <AppearanceProvider>
          <DataProvider>
            <SocialProvider>
              <RouterProvider initialRoute={initialRoute}>
                <div
                  className={`app-frame ${screenshot ? "screenshot-mode" : ""}`}
                  data-testid="prototype-ready"
                >
                  <AppShell>
                    <RouteOutlet />
                  </AppShell>
                </div>
                {showDebugConsole && <DemoConsole />}
              </RouterProvider>
            </SocialProvider>
          </DataProvider>
        </AppearanceProvider>
      </SessionProvider>
    </ErrorBoundary>
  );
}
