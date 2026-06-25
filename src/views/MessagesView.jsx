import React, { useState, useEffect, useRef } from "react";
import Modal from "../components/Modal";

export default function MessagesView({ 
  applications, 
  gatherings, 
  messages, 
  setMessages, 
  activeChatId, 
  setActiveChatId, 
  blockedChatIds, 
  setBlockedChatIds 
}) {
  const [inputText, setInputText] = useState("");
  const initialSafetyOpen = 
    (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("modal") === "safety") ||
    (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("fixture") === "block-exit");
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(initialSafetyOpen);
  const messagesEndRef = useRef(null);
  const [safetyActionView, setSafetyActionView] = useState("menu");

  // 1. 过滤出审核通过的会话（用户已同意加入的局）
  // 并且未被用户拉黑
  const joinedGatheringIds = applications
    .filter(app => app.applicantId === "current_user" && app.status === "approved")
    .map(app => app.gatheringId);

  const activeChats = gatherings.filter(
    gath => joinedGatheringIds.includes(gath.id) && !blockedChatIds.includes(gath.id)
  );

  // 自动滚动到最新消息
  useEffect(() => {
    if (activeChatId && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeChatId, messages]);

  // 处理模拟群友回复
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const myMsg = {
      id: `msg_${Date.now()}`,
      gatheringId: activeChatId,
      senderId: "current_user",
      senderName: "体验者(我)",
      senderAvatar: "male",
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSystem: false
    };

    setMessages(prev => [...prev, myMsg]);
    setInputText("");

    // 模拟 1 秒后群主或其他人的自动回复 (提供互动反馈)
    setTimeout(() => {
      const replyMsg = {
        id: `msg_${Date.now() + 1}`,
        gatheringId: activeChatId,
        senderId: "u_creator_001",
        senderName: "小文(演示局主)",
        senderAvatar: "female",
        content: "收到！大家在线下碰面时，可以对照我们约定的安全公约。祝聚会愉快！",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSystem: false
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1000);
  };

  // 处理拉黑并退出活动会话
  const handleLeaveAndBlock = () => {
    setBlockedChatIds(prev => [...prev, activeChatId]);
    setIsSafetyModalOpen(false);
    setActiveChatId(null); // 退回到列表页
  };

  // 当前打开的会话对象
  const currentChat = activeChats.find(c => c.id === activeChatId);
  // 当前会话的消息列表
  const currentChatMessages = messages.filter(m => m.gatheringId === activeChatId);

  // 渲染会话列表
  if (!activeChatId) {
    return (
      <div className="view-container">
        <div style={{ padding: "16px 16px 8px 16px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700" }}>活动协调会话</h3>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
            通过审核同意后，即可进入对应的协调讨论组。
          </p>
        </div>

        <div style={{ padding: "8px 16px" }}>
          {activeChats.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "40px 20px",
              background: "var(--bg-card)",
              border: "1px dashed var(--border-color)",
              borderRadius: "16px",
              color: "var(--text-muted)",
              fontSize: "13px",
              marginTop: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px"
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--color-secondary)", flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <span>当前暂无活跃的会话。<br/>请在「发现」页选择组局申请加入，并使用外部「Demo 控制台」模拟审批同意。</span>
            </div>
          ) : (
            activeChats.map(chat => {
              const lastMsg = currentChatMessages.length > 0 
                ? currentChatMessages[currentChatMessages.length - 1] 
                : { content: "讨论组已开启，打个招呼吧" };
                
              return (
                <div 
                  key={chat.id}
                  className="card"
                  data-testid={`chat-item-${chat.id}`}
                  onClick={() => setActiveChatId(chat.id)}
                  style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "12px", padding: "12px" }}
                >
                  {/* 会话头像 */}
                  <div style={{ 
                    width: "44px", 
                    height: "44px", 
                    borderRadius: "50%", 
                    background: "rgba(0,240,255,0.08)",
                    border: "1px solid rgba(0,240,255,0.15)",
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    color: "var(--color-secondary)"
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  
                  {/* 会话文本摘要 */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <h4 className="ellipsis" style={{ fontSize: "14px", fontWeight: "600" }}>{chat.title}</h4>
                    </div>
                    <p className="ellipsis" style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                      {lastMsg.content}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // 渲染具体会话窗口
  return (
    <div className="view-container" style={{ paddingBottom: "calc(64px + var(--safe-area-bottom))" }}>
      {/* 会话顶部栏 */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "var(--header-height)",
        background: "rgba(10, 14, 30, 0.85)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px",
        borderBottom: "1px solid var(--border-color)",
        zIndex: 100
      }}>
        <button 
          onClick={() => setActiveChatId(null)} 
          style={{ background: "none", border: "none", color: "var(--text-primary)", fontSize: "14px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          列表
        </button>
        <h3 className="ellipsis" style={{ maxWidth: "160px", fontSize: "14px", fontWeight: "600" }}>
          {currentChat ? currentChat.title : "活动协调"}
        </h3>
        <button 
          data-testid="chat-safety-btn"
          onClick={() => {
            setSafetyActionView("menu");
            setIsSafetyModalOpen(true);
          }}
          style={{ 
            background: "rgba(220, 38, 38, 0.12)", 
            border: "1px solid rgba(220, 38, 38, 0.25)", 
            color: "#ff4d4d",
            borderRadius: "8px",
            padding: "6px 12px",
            fontSize: "11px",
            fontWeight: "600",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          安全操作
        </button>
      </div>

      {/* 消息滚动区 */}
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "100%" }}>
        {currentChatMessages.map((msg) => {
          if (msg.isSystem) {
            return (
              <div key={msg.id} style={{
                background: "rgba(245, 158, 11, 0.05)",
                border: "1px dashed rgba(245, 158, 11, 0.2)",
                borderRadius: "10px",
                padding: "10px",
                fontSize: "11px",
                color: "var(--color-warning)",
                lineHeight: "1.4",
                textAlign: "left"
              }}>
                {msg.content}
              </div>
            );
          }

          const isMe = msg.senderId === "current_user";
          return (
            <div key={msg.id} data-testid="chat-message" style={{
              display: "flex",
              justifyContent: isMe ? "flex-end" : "flex-start",
              alignItems: "flex-start",
              gap: "8px"
            }}>
              {!isMe && (
                <div style={{ background: "rgba(255,255,255,0.05)", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
              )}
              
              <div style={{ maxWidth: "70%" }}>
                {!isMe && (
                  <div style={{ fontSize: "10px", color: "var(--text-secondary)", marginBottom: "2px" }}>
                    {msg.senderName}
                  </div>
                )}
                <div style={{
                  background: isMe ? "var(--color-primary)" : "var(--bg-card)",
                  border: isMe ? "none" : "1px solid var(--border-color)",
                  borderRadius: "12px",
                  padding: "10px 12px",
                  fontSize: "13px",
                  color: "var(--text-primary)",
                  wordBreak: "break-all",
                  lineHeight: "1.4"
                }}>
                  {msg.content}
                </div>
              </div>

              {isMe && (
                <div style={{ background: "rgba(224, 17, 95, 0.15)", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--color-primary)", color: "var(--color-primary)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* 底部固定聊天输入框 (Fixed 避让) */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        padding: "10px 12px calc(10px + var(--safe-area-bottom))",
        background: "#0a0e1a",
        borderTop: "1px solid var(--border-color)",
        backdropFilter: "blur(10px)",
        zIndex: 90
      }}>
        <form onSubmit={handleSendMessage} style={{ display: "flex", gap: "8px", width: "100%" }}>
          <input
            required
            type="text"
            data-testid="chat-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="受控文字发送，请倡导安全文明出行..."
            style={{
              flex: 1,
              background: "var(--bg-input)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "10px",
              color: "var(--text-primary)",
              fontSize: "13px",
              outline: "none"
            }}
          />
          <button 
            type="submit" 
            data-testid="chat-send-btn"
            className="btn btn-primary" 
            style={{ margin: 0, width: "70px", padding: "10px" }}
          >
            发送
          </button>
        </form>
      </div>

      {/* 安全操作 Bottom Sheet 弹窗 */}
      <Modal
        isOpen={isSafetyModalOpen}
        onClose={() => setIsSafetyModalOpen(false)}
        title="安全操作"
      >
        {safetyActionView === "menu" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5", marginBottom: "8px" }}>
              请选择您要进行的安全操作：
            </p>
            <button 
              type="button"
              className="btn btn-danger" 
              style={{ margin: 0, padding: "12px", fontSize: "13px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }} 
              onClick={() => setSafetyActionView("report-done")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              举报此会话 (演示)
            </button>
            <button 
              type="button"
              className="btn btn-secondary" 
              data-testid="confirm-leave-btn"
              style={{ margin: 0, padding: "12px", fontSize: "13px", background: "rgba(220, 38, 38, 0.1)", border: "1px solid rgba(220, 38, 38, 0.2)", color: "var(--color-danger)", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }} 
              onClick={handleLeaveAndBlock}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="18" y1="8" x2="23" y2="13" />
                <line x1="23" y1="8" x2="18" y2="13" />
              </svg>
              拉黑并退出会话
            </button>
            <button 
              type="button"
              className="btn btn-secondary" 
              style={{ margin: 0, marginTop: "8px", padding: "12px", fontSize: "13px" }} 
              onClick={() => setIsSafetyModalOpen(false)}
            >
              取消
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ 
              background: "rgba(245, 158, 11, 0.05)", 
              border: "1px dashed rgba(245, 158, 11, 0.2)", 
              padding: "14px", 
              borderRadius: "10px", 
              fontSize: "13px", 
              color: "var(--color-warning)",
              lineHeight: "1.5"
            }}>
              已记录为本地演示操作，不会发送真实举报或外部通知。
            </div>
            <button 
              type="button"
              className="btn btn-secondary" 
              style={{ margin: 0, padding: "10px" }} 
              onClick={() => setIsSafetyModalOpen(false)}
            >
              关闭
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
