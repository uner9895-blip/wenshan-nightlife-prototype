// 社交域 reducer：收藏 / 申请 / 消息 / 拉黑。
// 纯函数，所有用户社交动作经此集中处理，避免页面直接持有全局 setter。

import { initialMessages } from "../../data/mockData";
import { getInitialApplications } from "../../data/testFixtures";
import { loadSocialState } from "../../data/persistence";
import { CURRENT_USER_ID } from "../SessionContext";

// 干净的初始 mock 状态（不读持久化）。debug reset 回到此处。
export function createDefaultSocialState() {
  return {
    favorites: [],
    applications: getInitialApplications(),
    messages: initialMessages,
    blockedChatIds: [],
  };
}

// 首次挂载用：优先恢复本地持久化（普通浏览），否则回退初始 mock。
// 截图 / fixture / autostart 模式下 loadSocialState 返回 null，确保确定性。
export function createInitialSocialState() {
  return loadSocialState() || createDefaultSocialState();
}

export const SocialActions = {
  TOGGLE_FAVORITE: "TOGGLE_FAVORITE",
  APPLY: "APPLY",
  APPROVE: "APPROVE",
  REJECT: "REJECT",
  APPROVE_FIRST_PENDING: "APPROVE_FIRST_PENDING",
  REJECT_FIRST_PENDING: "REJECT_FIRST_PENDING",
  SEND_MESSAGE: "SEND_MESSAGE",
  BLOCK_CHAT: "BLOCK_CHAT",
  RESET: "RESET",
};

export function socialReducer(state, action) {
  switch (action.type) {
    case SocialActions.TOGGLE_FAVORITE: {
      const id = action.storeId;
      const favorites = state.favorites.includes(id)
        ? state.favorites.filter((x) => x !== id)
        : [...state.favorites, id];
      return { ...state, favorites };
    }

    case SocialActions.APPLY: {
      const newApp = {
        id: `app_${Date.now()}`,
        gatheringId: action.gatheringId,
        applicantId: CURRENT_USER_ID,
        applicantName: "体验者(我)",
        applicantAvatar: "current_user",
        reason: action.reason,
        status: "pending",
        createdAt: new Date().toLocaleString(),
      };
      return { ...state, applications: [...state.applications, newApp] };
    }

    case SocialActions.APPROVE:
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === action.applicationId ? { ...a, status: "approved" } : a
        ),
      };

    case SocialActions.REJECT:
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === action.applicationId ? { ...a, status: "rejected" } : a
        ),
      };

    case SocialActions.APPROVE_FIRST_PENDING: {
      const pending = state.applications.find((a) => a.status === "pending");
      if (!pending) return state;
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === pending.id ? { ...a, status: "approved" } : a
        ),
      };
    }

    case SocialActions.REJECT_FIRST_PENDING: {
      const pending = state.applications.find((a) => a.status === "pending");
      if (!pending) return state;
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === pending.id ? { ...a, status: "rejected" } : a
        ),
      };
    }

    case SocialActions.SEND_MESSAGE:
      return { ...state, messages: [...state.messages, action.message] };

    case SocialActions.BLOCK_CHAT:
      return {
        ...state,
        blockedChatIds: [...state.blockedChatIds, action.chatId],
      };

    case SocialActions.RESET:
      // 回到干净的初始 mock 状态（清空持久化由 SocialContext 的写入 effect 落地）。
      return createDefaultSocialState();

    default:
      return state;
  }
}
