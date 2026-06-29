import React, { createContext, useContext, useMemo } from "react";
import { isScreenshotMode } from "../data/testFixtures";

// 会话级上下文：当前用户、运行模式标志。
// 0.1 阶段当前用户固定为 current_user（无真实登录）。

const SessionContext = createContext(null);

export const CURRENT_USER_ID = "current_user";

export function SessionProvider({ children }) {
  const value = useMemo(
    () => ({
      currentUserId: CURRENT_USER_ID,
      screenshotMode: isScreenshotMode(),
    }),
    []
  );
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession 必须在 SessionProvider 内使用");
  return ctx;
}
