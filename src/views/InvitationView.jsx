import React, { useState } from "react";

export default function InvitationView({ gatherings, onGatheringSelect, onViewChange }) {
  const [selectedType, setSelectedType] = useState("全部");

  const activityTypes = ["全部", "小酌聊天", "K歌局", "看球局", "桌游局", "驻唱局"];

  // 过滤组局
  const filteredGatherings = gatherings.filter(g => {
    if (selectedType !== "全部" && g.activityType !== selectedType) {
      return false;
    }
    return g.status === "recruiting";
  });

  return (
    <div className="view-container">
      {/* 活动类型滑块 */}
      <div style={{ 
        display: "flex", 
        gap: "8px", 
        overflowX: "auto", 
        padding: "8px 16px",
        scrollbarWidth: "none",
        borderBottom: "1px solid var(--border-color)",
        marginBottom: "12px"
      }}>
        {activityTypes.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            style={{
              padding: "6px 14px",
              borderRadius: "16px",
              border: "1px solid",
              borderColor: selectedType === type ? "var(--color-primary)" : "var(--border-color)",
              background: selectedType === type ? "rgba(99, 102, 241, 0.15)" : "var(--bg-card)",
              color: selectedType === type ? "var(--text-primary)" : "var(--text-secondary)",
              fontSize: "12px",
              whiteSpace: "nowrap",
              cursor: "pointer"
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* 公开组局列表 */}
      <div style={{ padding: "0 16px 24px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-secondary)" }}>
            同城公开邀约 ({filteredGatherings.length})
          </h3>
          <button 
            onClick={() => onViewChange("create-gathering", { storeId: null })}
            style={{
              background: "none",
              border: "none",
              color: "var(--color-primary)",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "2px"
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            发起新组局
          </button>
        </div>

        {filteredGatherings.length === 0 ? (
          <div style={{ 
            textAlign: "center", 
            padding: "40px 0", 
            color: "var(--text-muted)", 
            fontSize: "13px",
            background: "rgba(255,255,255,0.01)",
            border: "1px dashed var(--border-color)",
            borderRadius: "12px"
          }}>
            暂无匹配的演示组局
          </div>
        ) : (
          filteredGatherings.map((gath, index) => (
            <div 
              key={gath.id} 
              className="card"
              data-testid={`invitation-card-${index}`}
              onClick={() => onGatheringSelect(gath.id)}
              style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {/* 1. 局类型 */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ 
                  fontSize: "11px", 
                  background: "rgba(99, 102, 241, 0.15)", 
                  color: "var(--color-secondary)", 
                  padding: "2px 8px", 
                  borderRadius: "4px",
                  fontWeight: "600"
                }}>
                  {gath.activityType}
                </span>
                {/* 5. 人数 */}
                <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: "500" }}>
                  人数 {gath.currentMembersCount}/{gath.maxMembers}
                </span>
              </div>
              
              {/* 2. 活动标题 */}
              <h4 style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", margin: "2px 0" }}>
                {gath.title}
              </h4>
              
              {/* 3. 时间 */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--text-secondary)" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--text-muted)" }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{gath.dateTime}</span>
              </div>

              {/* 4. 门店 */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--text-secondary)" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--text-muted)" }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{gath.storeName}</span>
              </div>

              {/* 6. 预算 */}
              <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                <span style={{ color: "var(--text-muted)" }}>预算方式：</span>
                {gath.budgetMode}
              </div>

              {/* 7. 活动约定 (压缩为一行简洁规则) */}
              <div style={{ 
                fontSize: "11px", 
                color: "var(--color-success)", 
                background: "rgba(16, 185, 129, 0.05)", 
                border: "1px solid rgba(16, 185, 129, 0.15)",
                padding: "6px 10px", 
                borderRadius: "6px",
                marginTop: "2px"
              }}>
                约定：预算先说清 · 公共区域见面 · 饮酒可选
              </div>

              {/* 8. 申请加入 (二级扁平按钮，不使用高对比主按钮) */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                fontSize: "12px", 
                borderTop: "1px solid var(--border-color)", 
                paddingTop: "10px", 
                marginTop: "4px",
                color: "var(--text-muted)" 
              }}>
                <span>发起人: {gath.creator.nickname}</span>
                <button 
                  className="btn btn-secondary" 
                  style={{ margin: 0, padding: "6px 14px", width: "auto", fontSize: "12px" }}
                >
                  查看详情
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
