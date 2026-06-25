import React, { useState } from "react";

export default function CreateGatheringView({ storeId, stores, setGatherings, onBack }) {
  const [targetStoreId, setTargetStoreId] = useState(storeId || "");
  const [title, setTitle] = useState("");
  const [dateTime, setDateTime] = useState("本周六 20:00 - 22:30");
  const [maxMembers, setMaxMembers] = useState(6);
  const [budgetMode, setBudgetMode] = useState("AA制");
  const [description, setDescription] = useState("");
  const [agreementChecked, setAgreementChecked] = useState(false);

  const store = stores.find(s => s.id === targetStoreId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreementChecked || !targetStoreId) return;

    const newGathering = {
      id: `gath_${Date.now()}`,
      storeId: targetStoreId,
      storeName: store ? store.name : "未知演示门店",
      title: title,
      activityType: "小酌聊天",
      dateTime: dateTime,
      maxMembers: parseInt(maxMembers, 10),
      currentMembersCount: 1,
      budgetMode: budgetMode,
      rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
      creator: {
        id: "current_user",
        nickname: "体验者(我)",
        avatar: "current_user"
      },
      members: [],
      status: "recruiting",
      description: description
    };

    setGatherings((prev) => [...prev, newGathering]);
    onBack(); // 发布成功后返回上一页（从门店详情进入返回详情页，从邀约页进入返回邀约页）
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
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          取消
        </button>
        <h3 style={{ fontSize: "15px", fontWeight: "600" }}>发起活动组局</h3>
        <div style={{ width: "40px" }}></div>
      </div>

      <form onSubmit={handleSubmit} style={{ padding: "16px 16px 40px 16px", display: "flex", flexDirection: "column", gap: "16px" }}>
        
        {/* 选择演示门店下拉框 */}
        <div>
          <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
            选择聚会演示门店：
          </label>
          <select
            value={targetStoreId}
            onChange={(e) => setTargetStoreId(e.target.value)}
            required
            style={{
              width: "100%",
              background: "var(--bg-input)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "10px 12px",
              color: "var(--text-primary)",
              fontSize: "13px",
              outline: "none"
            }}
          >
            <option value="" disabled>-- 请选择演示门店 --</option>
            {stores.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
            活动主题：
          </label>
          <input
            required
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：看球小酌聊天桌游局"
            style={{
              width: "100%",
              background: "var(--bg-input)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "10px 12px",
              color: "var(--text-primary)",
              fontSize: "13px",
              outline: "none"
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
              人数上限：
            </label>
            <select
              value={maxMembers}
              onChange={(e) => setMaxMembers(parseInt(e.target.value, 10))}
              style={{
                width: "100%",
                background: "var(--bg-input)",
                border: "1px solid var(--border-color)",
                borderRadius: "10px",
                padding: "10px 12px",
                color: "var(--text-primary)",
                fontSize: "13px",
                outline: "none"
              }}
            >
              {[2, 4, 6, 8, 10].map(n => (
                <option key={n} value={n}>{n} 人</option>
              ))}
            </select>
          </div>
          
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
              预算分摊：
            </label>
            <select
              value={budgetMode}
              onChange={(e) => setBudgetMode(e.target.value)}
              style={{
                width: "100%",
                background: "var(--bg-input)",
                border: "1px solid var(--border-color)",
                borderRadius: "10px",
                padding: "10px 12px",
                color: "var(--text-primary)",
                fontSize: "13px",
                outline: "none"
              }}
            >
              <option value="AA制">AA制</option>
              <option value="AA制(不含酒水)">AA制(不含酒水)</option>
              <option value="局主请客">局主请客</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
            聚会时间：
          </label>
          <input
            required
            type="text"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            placeholder="本周六 20:00 - 22:30"
            style={{
              width: "100%",
              background: "var(--bg-input)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "10px 12px",
              color: "var(--text-primary)",
              fontSize: "13px",
              outline: "none"
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
            组局描述：
          </label>
          <textarea
            required
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="请简单说明聚会活动计划..."
            style={{
              width: "100%",
              background: "var(--bg-input)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "10px 12px",
              color: "var(--text-primary)",
              fontSize: "13px",
              resize: "none",
              outline: "none"
            }}
          />
        </div>

        {/* 强制安全社交确认项 */}
        <div style={{
          padding: "12px",
          background: "rgba(16, 185, 129, 0.05)",
          border: "1px solid rgba(16, 185, 129, 0.15)",
          borderRadius: "10px",
          display: "flex",
          gap: "10px",
          alignItems: "flex-start",
          marginTop: "10px"
        }}>
          <input
            required
            type="checkbox"
            id="agreement"
            checked={agreementChecked}
            onChange={(e) => setAgreementChecked(e.target.checked)}
            style={{ marginTop: "3px", width: "16px", height: "16px", cursor: "pointer" }}
          />
          <label htmlFor="agreement" style={{ fontSize: "12px", color: "var(--text-secondary)", cursor: "pointer", lineHeight: "1.4" }}>
            我承诺发起的是符合小酌聊天、饮酒可选的社交活动，并在聚会中践行<strong style={{ color: "var(--color-success)" }}>不劝酒、不灌酒、预算透明、公共区域见面与酒后不驾车</strong>的安全提示。
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={!agreementChecked}
          style={{
            marginTop: "16px",
            background: agreementChecked ? "var(--color-primary)" : "var(--text-muted)",
            cursor: agreementChecked ? "pointer" : "not-allowed"
          }}
        >
          确认发起并发布
        </button>
      </form>
    </div>
  );
}
