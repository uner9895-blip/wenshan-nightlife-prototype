import React, { useState } from "react";
import Modal from "../components/Modal";

export default function GatheringDetailView({ 
  gatheringId, 
  gatherings, 
  applications, 
  setApplications, 
  onBack,
  setView 
}) {
  const initialModalOpen = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("modal") === "apply";
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(initialModalOpen);
  const [applyReason, setApplyReason] = useState("");

  const gath = gatherings.find(g => g.id === gatheringId);
  if (!gath) {
    return (
      <div className="view-container" style={{ padding: "20px", textAlign: "center" }}>
        <p>组局不存在</p>
        <button className="btn btn-secondary" onClick={onBack}>返回</button>
      </div>
    );
  }

  // 检查当前体验者(我)是否已经申请过该活动
  const myApplication = applications.find(a => a.gatheringId === gath.id && a.applicantId === "current_user");

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applyReason.trim()) return;

    const newApp = {
      id: `app_${Date.now()}`,
      gatheringId: gath.id,
      applicantId: "current_user",
      applicantName: "体验者(我)",
      applicantAvatar: "current_user",
      reason: applyReason,
      status: "pending",
      createdAt: new Date().toLocaleString()
    };

    setApplications((prev) => [...prev, newApp]);
    setIsApplyModalOpen(false);
    setApplyReason("");

    // 申请提交后，原型导向“我的与安全中心”页面，让测试者看到“申请中”状态。
    setView("my");
  };

  return (
    <div className="view-container">
      {/* 顶部栏 */}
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
          onClick={onBack} 
          style={{ background: "none", border: "none", color: "var(--text-primary)", fontSize: "14px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          返回
        </button>
        <h3 className="ellipsis" style={{ maxWidth: "200px", fontSize: "15px", fontWeight: "600" }}>
          组局详情
        </h3>
        <div style={{ width: "40px" }}></div>
      </div>

      <div style={{ padding: "16px 16px 80px 16px" }}>
        {/* 活动标题 */}
        <div style={{ marginBottom: "20px" }}>
          <span style={{ 
            background: "rgba(99,102,241,0.15)", 
            color: "var(--color-primary)", 
            fontSize: "11px", 
            padding: "3px 8px", 
            borderRadius: "6px", 
            fontWeight: "600",
            marginRight: "8px" 
          }}>
            {gath.activityType}
          </span>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginTop: "10px", lineHeight: "1.4" }}>
            {gath.title}
          </h2>
        </div>

        {/* 关键信息卡片 */}
        <div className="card" style={{ background: "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
          <div style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span style={{ color: "var(--text-secondary)" }}>聚会地点：</span>
            <span style={{ fontWeight: "500" }}>{gath.storeName}</span>
          </div>
          <div style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span style={{ color: "var(--text-secondary)" }}>聚会时间：</span>
            <span style={{ fontWeight: "500" }}>{gath.dateTime}</span>
          </div>
          <div style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
              <line x1="12" y1="10" x2="12" y2="10" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
            <span style={{ color: "var(--text-secondary)" }}>预算方式：</span>
            <span style={{ fontWeight: "500", color: "var(--color-secondary)" }}>{gath.budgetMode}</span>
          </div>
          <div style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span style={{ color: "var(--text-secondary)" }}>人数进度：</span>
            <span style={{ fontWeight: "500" }}>
              当前 {gath.currentMembersCount} 人 / 上限 {gath.maxMembers} 人
            </span>
          </div>
        </div>

        {/* 活动说明 */}
        <div style={{ marginBottom: "20px" }}>
          <h4 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            活动说明
          </h4>
          <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", background: "rgba(255,255,255,0.01)", padding: "12px", borderRadius: "10px", border: "1px solid var(--border-color)" }}>
            {gath.description}
          </p>
        </div>

        {/* 安全守则/公约 */}
        <div style={{ marginBottom: "20px", padding: "14px", background: "rgba(16, 185, 129, 0.05)", border: "1px solid rgba(16, 185, 129, 0.15)", borderRadius: "12px" }}>
          <h4 style={{ fontSize: "13px", fontWeight: "600", color: "var(--color-success)", marginBottom: "10px", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            组局社交安全公约
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {gath.rules.map((rule, idx) => (
              <span 
                key={idx} 
                style={{ 
                  fontSize: "11px", 
                  background: "rgba(16, 185, 129, 0.1)", 
                  color: "var(--color-success)", 
                  padding: "4px 10px", 
                  borderRadius: "6px",
                  fontWeight: "500",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "3px"
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {rule}
              </span>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "10px", lineHeight: "1.4" }}>
            本活动倡导文明健康的同城社交，建议大家小酌聊天、饮酒可选，推行不劝酒、不灌酒及预算透明等安全守则。
          </p>
        </div>

        {/* 局主与已加入成员 */}
        <div style={{ marginBottom: "20px" }}>
          <h4 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "10px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            成员列表
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {/* 发起人 */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div style={{ background: "rgba(99,102,241,0.15)", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--color-primary)", color: "var(--color-primary)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <span style={{ fontSize: "11px", color: "var(--text-primary)" }}>{gath.creator.nickname}</span>
              <span style={{ fontSize: "9px", color: "var(--color-primary)" }}>发起人</span>
            </div>
            {/* 其它成员 */}
            {gath.members.map((m) => (
              <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                <div style={{ background: "rgba(255,255,255,0.05)", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{m.nickname}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部操作区 (Fixed 避让 safe-area) */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        padding: "12px 16px calc(12px + var(--safe-area-bottom))",
        background: "rgba(10,14,30,0.9)",
        borderTop: "1px solid var(--border-color)",
        backdropFilter: "blur(10px)",
        zIndex: 90
      }}>
        {myApplication ? (
          <button 
            className="btn btn-secondary" 
            disabled 
            style={{ 
              margin: 0, 
              cursor: "not-allowed",
              background: "rgba(255,255,255,0.03)",
              color: myApplication.status === "pending" ? "var(--color-warning)" : 
                     myApplication.status === "approved" ? "var(--color-success)" : "var(--color-danger)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px"
            }}
          >
            {myApplication.status === "pending" && (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                申请审核中
              </>
            )}
            {myApplication.status === "approved" && (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                已同意加入
              </>
            )}
            {myApplication.status === "rejected" && (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                申请已被拒绝
              </>
            )}
          </button>
        ) : (
          <button 
            className="btn btn-primary" 
            data-testid="apply-btn"
            style={{ margin: 0 }}
            onClick={() => setIsApplyModalOpen(true)}
          >
            申请加入该局
          </button>
        )}
      </div>

      {/* 申请加入 Bottom Sheet 弹窗 */}
      <Modal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)}
        title="申请加入"
      >
        <form onSubmit={handleApplySubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "8px" }}>
              说点什么向局主介绍自己：
            </label>
            <textarea
              required
              data-testid="apply-reason"
              rows="3"
              value={applyReason}
              onChange={(e) => setApplyReason(e.target.value)}
              placeholder="例如：我喜欢听粤语老歌，我推行不劝酒、不灌酒的安全约定。"
              style={{
                width: "100%",
                background: "var(--bg-input)",
                border: "1px solid var(--border-color)",
                borderRadius: "10px",
                padding: "10px",
                color: "var(--text-primary)",
                fontSize: "13px",
                resize: "none",
                outline: "none"
              }}
            />
            <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px", display: "flex", alignItems: "center", gap: "3px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              安全提示：保护隐私，请勿填写电话、微信号或真实物理住址。
            </p>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary" 
            data-testid="submit-apply-btn"
            style={{ margin: 0 }}
          >
            确认提交申请
          </button>
        </form>
      </Modal>
    </div>
  );
}
