import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { DEFAULT_VIEW } from "./routes";

/**
 * 轻量自研路由：用 query 参数表达路由，兼容 GitHub Pages 子路径（无需服务端 rewrite）。
 * 保留 0.1 的 query 机制（view/storeId/gatheringId/activeChatId）与截图脚本兼容。
 * 维护返回栈，并同步浏览器物理返回键（popstate）。
 */

const RouterContext = createContext(null);

const ROUTE_KEYS = ["view", "storeId", "gatheringId", "activeChatId"];

function readQuery() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    view: params.get("view"),
    storeId: params.get("storeId"),
    gatheringId: params.get("gatheringId"),
    activeChatId: params.get("activeChatId"),
  };
}

function buildSearch(route) {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  ROUTE_KEYS.forEach((key) => {
    if (route[key]) {
      params.set(key, route[key]);
    } else {
      params.delete(key);
    }
  });
  const qs = params.toString();
  return qs ? `?${qs}` : window.location.pathname;
}

function reducer(state, action) {
  switch (action.type) {
    case "NAVIGATE": {
      const next = { ...state.current, ...action.patch };
      // 切换 view 时清掉非本路由相关的上下文（除非显式给出）
      return {
        current: next,
        stack: [...state.stack, state.current],
      };
    }
    case "REPLACE": {
      return { ...state, current: { ...state.current, ...action.patch } };
    }
    case "BACK": {
      if (state.stack.length === 0) {
        return { current: { view: DEFAULT_VIEW }, stack: [] };
      }
      const prev = state.stack[state.stack.length - 1];
      return { current: prev, stack: state.stack.slice(0, -1) };
    }
    case "RESET_TAB": {
      // 底部导航切 tab：清栈，进入干净的 tab 根
      return { current: { view: action.view }, stack: [] };
    }
    case "SYNC": {
      return { ...state, current: { ...state.current, ...action.patch } };
    }
    default:
      return state;
  }
}

export function RouterProvider({ initialRoute, children }) {
  const init = useMemo(() => {
    const fromQuery = readQuery();
    const current = {
      view: initialRoute?.view || fromQuery.view || DEFAULT_VIEW,
      storeId: initialRoute?.storeId ?? fromQuery.storeId ?? null,
      gatheringId: initialRoute?.gatheringId ?? fromQuery.gatheringId ?? null,
      activeChatId: initialRoute?.activeChatId ?? fromQuery.activeChatId ?? null,
    };
    return { current, stack: [] };
  }, [initialRoute]);

  const [state, dispatch] = useReducer(reducer, init);

  // 同步 URL（replaceState，不污染浏览器历史栈过多，刷新可还原上下文）
  useEffect(() => {
    if (typeof window === "undefined") return;
    const search = buildSearch(state.current);
    window.history.replaceState({ route: state.current }, "", search);
  }, [state.current]);

  // 浏览器物理返回键
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onPop = () => {
      dispatch({ type: "BACK" });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((view, patch = {}) => {
    dispatch({ type: "NAVIGATE", patch: { view, ...patch } });
  }, []);

  const back = useCallback(() => dispatch({ type: "BACK" }), []);

  const switchTab = useCallback((view) => {
    dispatch({ type: "RESET_TAB", view });
  }, []);

  const setActiveChat = useCallback((activeChatId) => {
    dispatch({ type: "REPLACE", patch: { activeChatId } });
  }, []);

  const value = useMemo(
    () => ({
      route: state.current,
      canGoBack: state.stack.length > 0,
      navigate,
      back,
      switchTab,
      setActiveChat,
    }),
    [state.current, state.stack.length, navigate, back, switchTab, setActiveChat]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter 必须在 RouterProvider 内使用");
  return ctx;
}
