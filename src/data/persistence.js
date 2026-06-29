// 原型本地持久化（localStorage）。
// 目标：让收藏 / 申请 / 消息 / 拉黑 / 自建组局在刷新后保留，给原型一个“明确的刷新行为”。
// 边界：仅本地浏览器，不接真实服务；debug reset 可清空恢复初始 mock 状态。
//
// 决定性测试旁路：截图 / fixture / autostart 模式下完全旁路读写，
// 保证自动化链路与多宽度截图每次都从干净的初始 mock 状态开始（不被上一次演示污染）。

import { getFixture, isScreenshotMode, isAutostart } from "./testFixtures";

const SOCIAL_KEY = "wenshan02:social";
const GATHERINGS_KEY = "wenshan02:userGatherings";

// 是否为“易失模式”：自动化 / 截图 / fixture 注入时不落盘，保持确定性。
export function isEphemeralMode() {
  if (typeof window === "undefined") return true;
  return isScreenshotMode() || isAutostart() || Boolean(getFixture());
}

function safeGet(key) {
  if (isEphemeralMode()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  if (isEphemeralMode()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 隐私模式 / 配额溢出时静默降级为纯内存原型，不阻塞界面。
  }
}

function safeRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

// ---- 社交状态（收藏 / 申请 / 消息 / 拉黑） ----
export function loadSocialState() {
  const data = safeGet(SOCIAL_KEY);
  if (!data || typeof data !== "object") return null;
  // 字段校验：缺字段则视为无效，回退初始状态，避免半截数据导致页面异常。
  if (
    !Array.isArray(data.favorites) ||
    !Array.isArray(data.applications) ||
    !Array.isArray(data.messages) ||
    !Array.isArray(data.blockedChatIds)
  ) {
    return null;
  }
  return data;
}

export function saveSocialState(state) {
  safeSet(SOCIAL_KEY, {
    favorites: state.favorites,
    applications: state.applications,
    messages: state.messages,
    blockedChatIds: state.blockedChatIds,
  });
}

// ---- 用户自建组局 ----
export function loadUserGatherings() {
  const data = safeGet(GATHERINGS_KEY);
  return Array.isArray(data) ? data : [];
}

export function saveUserGatherings(list) {
  safeSet(GATHERINGS_KEY, Array.isArray(list) ? list : []);
}

// ---- 清空（debug reset 用） ----
export function clearPersistedState() {
  safeRemove(SOCIAL_KEY);
  safeRemove(GATHERINGS_KEY);
}
