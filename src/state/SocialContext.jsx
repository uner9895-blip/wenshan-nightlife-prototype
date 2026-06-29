import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import {
  createInitialSocialState,
  socialReducer,
  SocialActions,
} from "./reducers/socialReducer";
import { saveSocialState } from "../data/persistence";
import { CURRENT_USER_ID } from "./SessionContext";

// 社交状态上下文：收藏 / 申请 / 消息 / 拉黑。
// 页面通过派生 selector 读，通过语义化方法写，不直接接触 setter。

const SocialContext = createContext(null);

export function SocialProvider({ children }) {
  const [state, dispatch] = useReducer(socialReducer, undefined, createInitialSocialState);

  // 任一社交动作后落盘（含 RESET → 写回默认状态即等价清空）。易失模式下 saveSocialState 为空操作。
  useEffect(() => {
    saveSocialState(state);
  }, [state]);

  const api = useMemo(() => {
    return {
      // ---- 状态 ----
      favorites: state.favorites,
      applications: state.applications,
      messages: state.messages,
      blockedChatIds: state.blockedChatIds,

      // ---- 派生 selector ----
      isFavorite: (storeId) => state.favorites.includes(storeId),
      getMyApplication: (gatheringId) =>
        state.applications.find(
          (a) => a.gatheringId === gatheringId && a.applicantId === CURRENT_USER_ID
        ),
      getMessagesByChat: (chatId) =>
        state.messages.filter((m) => m.gatheringId === chatId),
      getApprovedChatIds: () =>
        state.applications
          .filter((a) => a.applicantId === CURRENT_USER_ID && a.status === "approved")
          .map((a) => a.gatheringId),

      // ---- 动作 ----
      toggleFavorite: (storeId) =>
        dispatch({ type: SocialActions.TOGGLE_FAVORITE, storeId }),
      apply: (gatheringId, reason) =>
        dispatch({ type: SocialActions.APPLY, gatheringId, reason }),
      approve: (applicationId) =>
        dispatch({ type: SocialActions.APPROVE, applicationId }),
      reject: (applicationId) =>
        dispatch({ type: SocialActions.REJECT, applicationId }),
      approveFirstPending: () =>
        dispatch({ type: SocialActions.APPROVE_FIRST_PENDING }),
      rejectFirstPending: () =>
        dispatch({ type: SocialActions.REJECT_FIRST_PENDING }),
      sendMessage: (message) =>
        dispatch({ type: SocialActions.SEND_MESSAGE, message }),
      blockChat: (chatId) => dispatch({ type: SocialActions.BLOCK_CHAT, chatId }),
      reset: () => dispatch({ type: SocialActions.RESET }),
    };
  }, [state]);

  return <SocialContext.Provider value={api}>{children}</SocialContext.Provider>;
}

export function useSocial() {
  const ctx = useContext(SocialContext);
  if (!ctx) throw new Error("useSocial 必须在 SocialProvider 内使用");
  return ctx;
}
