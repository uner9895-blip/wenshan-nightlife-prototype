import React, { useEffect, useRef, useState } from "react";
import { useData } from "../../state/DataContext";
import { useSocial } from "../../state/SocialContext";
import { useSession } from "../../state/SessionContext";
import { useRouter } from "../../app/router/RouterProvider";
import { getQueryParam, getFixture } from "../../data/testFixtures";
import ScreenHeader from "../../components/ScreenHeader";
import Icon from "../../components/Icon";
import Modal from "../../components/Modal";
import EmptyState from "../../components/EmptyState";

export default function MessagesView() {
  const { gatherings } = useData();
  const { currentUserId } = useSession();
  const { route, setActiveChat } = useRouter();
  const { getApprovedChatIds, blockedChatIds, getMessagesByChat, sendMessage, blockChat } = useSocial();

  const activeChatId = route.activeChatId;
  const [input, setInput] = useState("");
  const [safetyOpen, setSafetyOpen] = useState(
    getQueryParam("modal") === "safety" || getFixture() === "block-exit"
  );
  const [safetyView, setSafetyView] = useState("menu");
  const endRef = useRef(null);

  const approvedIds = getApprovedChatIds();
  const activeChats = gatherings.filter(
    (g) => approvedIds.includes(g.id) && !blockedChatIds.includes(g.id)
  );
  const currentChat = activeChats.find((c) => c.id === activeChatId);
  const chatMessages = getMessagesByChat(activeChatId);

  useEffect(() => {
    if (activeChatId && endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeChatId, chatMessages.length]);

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({
      id: `msg_${Date.now()}`,
      gatheringId: activeChatId,
      senderId: currentUserId,
      senderName: "体验者(我)",
      senderAvatar: "male",
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isSystem: false,
    });
    setInput("");
    setTimeout(() => {
      sendMessage({
        id: `msg_${Date.now() + 1}`,
        gatheringId: activeChatId,
        senderId: "u_creator_001",
        senderName: "小文(局主)",
        senderAvatar: "female",
        content: "收到！线下碰面时可以对照我们约定的安全公约。祝聚会愉快！",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: false,
      });
    }, 1000);
  };

  const leaveAndBlock = () => {
    blockChat(activeChatId);
    setSafetyOpen(false);
    setActiveChat(null);
  };

  // ---- 会话列表 ----
  if (!activeChatId) {
    return (
      <div style={{ padding: "var(--space-4)" }}>
        <h3 style={{ fontSize: "var(--fs-heading)", fontWeight: 700 }}>活动协调会话</h3>
        <p style={{ fontSize: "var(--fs-meta)", color: "var(--text-muted)", marginTop: 4, marginBottom: "var(--space-4)" }}>
          通过审核同意后，对应的协调讨论组会出现在这里。
        </p>

        {activeChats.length === 0 ? (
          <EmptyState
            icon="message"
            title="当前暂无活跃会话"
            hint="在「邀约」或门店详情里申请加入组局，待局主同意后即可进入协调会话。"
          />
        ) : (
          activeChats.map((chat) => {
            const msgs = getMessagesByChat(chat.id);
            const last = msgs.length > 0 ? msgs[msgs.length - 1].content : "讨论组已开启，打个招呼吧";
            return (
              <div
                key={chat.id}
                className="card card--interactive"
                data-testid={`chat-item-${chat.id}`}
                onClick={() => setActiveChat(chat.id)}
                style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "var(--space-2)" }}
              >
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--info-soft)", border: "1px solid rgba(74,147,166,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--info)", flexShrink: 0 }}>
                  <Icon name="message" size={20} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4 className="ellipsis" style={{ fontSize: "var(--fs-body)", fontWeight: 600, marginBottom: 4 }}>
                    {chat.title}
                  </h4>
                  <p className="ellipsis" style={{ fontSize: "var(--fs-meta)", color: "var(--text-secondary)" }}>
                    {last}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  }

  // ---- 会话窗口 ----
  return (
    <div>
      <ScreenHeader
        title={currentChat ? currentChat.title : "活动协调"}
        onBack={() => setActiveChat(null)}
        backLabel="列表"
        action={
          <button
            type="button"
            data-testid="chat-safety-btn"
            className="btn btn--danger btn--inline"
            onClick={() => {
              setSafetyView("menu");
              setSafetyOpen(true);
            }}
          >
            <Icon name="shield" size={12} strokeWidth={2.4} />
            安全操作
          </button>
        }
      />

      {/* 受控会话边界说明 */}
      <div className="chat-boundary">
        <Icon name="shield" size={12} />
        活动协调会话 · 审核同意后开启，请勿透露真实私人联系方式
      </div>

      <div style={{ padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: 12 }}>
        {chatMessages.map((msg) => {
          if (msg.isSystem) {
            return (
              <div key={msg.id} style={{ background: "var(--warning-soft)", border: "1px dashed rgba(224,162,60,0.25)", borderRadius: "var(--radius)", padding: 10, fontSize: "var(--fs-meta)", color: "var(--warning)", lineHeight: 1.4 }}>
                {msg.content}
              </div>
            );
          }
          const isMe = msg.senderId === currentUserId;
          return (
            <div key={msg.id} data-testid="chat-message" style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start", gap: 8 }}>
              {!isMe && <Avatar variant="other" />}
              <div style={{ maxWidth: "72%" }}>
                {!isMe && <div style={{ fontSize: "var(--fs-micro)", color: "var(--text-secondary)", marginBottom: 2 }}>{msg.senderName}</div>}
                <div
                  style={{
                    background: isMe ? "var(--accent)" : "var(--bg-surface)",
                    border: isMe ? "none" : "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    padding: "10px 12px",
                    fontSize: "var(--fs-body)",
                    color: isMe ? "var(--text-inverse)" : "var(--text-primary)",
                    wordBreak: "break-word",
                    lineHeight: 1.4,
                  }}
                >
                  {msg.content}
                </div>
              </div>
              {isMe && <Avatar variant="me" />}
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <div className="screen-footer">
        <form onSubmit={send} style={{ display: "flex", gap: 8 }}>
          <input
            required
            type="text"
            data-testid="chat-input"
            className="field-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="受控文字发送，请倡导安全文明出行…"
          />
          <button type="submit" data-testid="chat-send-btn" className="btn btn--primary" style={{ width: 70 }}>
            发送
          </button>
        </form>
      </div>

      <Modal isOpen={safetyOpen} onClose={() => setSafetyOpen(false)} title="安全操作">
        {safetyView === "menu" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p style={{ fontSize: "var(--fs-body)", color: "var(--text-secondary)", lineHeight: 1.5 }}>请选择要进行的安全操作：</p>
            <button type="button" className="btn btn--danger" onClick={() => setSafetyView("report-done")}>
              <Icon name="alert" size={14} strokeWidth={2.4} />
              举报此会话
            </button>
            <button type="button" data-testid="confirm-leave-btn" className="btn btn--danger" onClick={leaveAndBlock}>
              <Icon name="userBlock" size={14} strokeWidth={2.4} />
              拉黑并退出会话
            </button>
            <button type="button" className="btn btn--secondary" onClick={() => setSafetyOpen(false)}>
              取消
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "var(--warning-soft)", border: "1px dashed rgba(224,162,60,0.25)", padding: 14, borderRadius: "var(--radius)", fontSize: "var(--fs-body)", color: "var(--warning)", lineHeight: 1.5 }}>
              已记录举报，平台会跟进核实。请继续保持公共区域活动与安全约定。
            </div>
            <button type="button" className="btn btn--secondary" onClick={() => setSafetyOpen(false)}>
              关闭
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Avatar({ variant }) {
  const me = variant === "me";
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: me ? "var(--accent-soft)" : "var(--bg-surface-2)",
        border: `1px solid ${me ? "var(--accent)" : "var(--border)"}`,
        color: me ? "var(--accent)" : "var(--text-secondary)",
      }}
    >
      <Icon name="user" size={16} strokeWidth={2.4} />
    </div>
  );
}
