// 截图 / 自动化测试夹具（从 0.1 App.jsx 抽出，集中管理）。
// 仅影响初始状态注入，不进入面向用户的产品逻辑。
// 保留 0.1 的 query 机制：fixture / screenshot / autostart / view / storeId / gatheringId。

export function getQueryParam(key) {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

export function getFixture() {
  return getQueryParam("fixture");
}

export function isScreenshotMode() {
  return getQueryParam("screenshot") === "true";
}

export function isAutostart() {
  return getQueryParam("autostart") === "true";
}

// 调试控制台仅在显式 ?debug=1 时显示，避免污染正常本地验收。
export function isDebug() {
  return getQueryParam("debug") === "1";
}

// 夹具：已批准的演示申请（用于 approved-chat / block-exit 直接进入聊天）
const FIXTURE_APPROVED_APPLICATION = {
  id: "app_fixture",
  gatheringId: "gath_001",
  applicantId: "current_user",
  applicantName: "体验者(我)",
  applicantAvatar: "current_user",
  reason: "演示夹具申请",
  status: "approved",
  createdAt: "2026-06-25 07:15:00",
};

// 根据 fixture 计算初始路由
export function getInitialRoute() {
  const fixture = getFixture();
  if (fixture === "approved-chat" || fixture === "block-exit") {
    return { view: "messages", activeChatId: "gath_001" };
  }
  return {
    view: getQueryParam("view") || "discovery",
    storeId: getQueryParam("storeId") || null,
    gatheringId: getQueryParam("gatheringId") || null,
    activeChatId: getQueryParam("activeChatId") || null,
  };
}

// 根据 fixture 计算初始社交状态（申请注入）
export function getInitialApplications() {
  const fixture = getFixture();
  if (fixture === "approved-chat" || fixture === "block-exit") {
    return [FIXTURE_APPROVED_APPLICATION];
  }
  return [];
}
