import React from "react";
import StoreCover from "../components/StoreCover";

export default function StoreDetailView({ 
  storeId, 
  stores, 
  gatherings, 
  myFavoriteStoreIds, 
  toggleFavorite, 
  onGatheringSelect, 
  onViewChange,
  onBack 
}) {
  const store = stores.find(s => s.id === storeId);
  if (!store) {
    return (
      <div className="view-container" style={{ padding: "20px", textAlign: "center" }}>
        <p>门店不存在</p>
        <button className="btn btn-secondary" onClick={onBack}>返回</button>
      </div>
    );
  }

  // 过滤出当前门店下的组局活动
  const storeGatherings = gatherings.filter(g => g.storeId === store.id && g.status === "recruiting");
  const isFavorite = myFavoriteStoreIds.includes(store.id);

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
          {store.name}
        </h3>
        <button 
          onClick={() => toggleFavorite(store.id)}
          style={{ 
            background: "none", 
            border: "none", 
            cursor: "pointer",
            color: isFavorite ? "var(--color-warning)" : "var(--text-secondary)",
            display: "inline-flex",
            alignItems: "center"
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      </div>

      {/* 门头大图占位区 */}
      <div style={{
        height: "160px",
        width: "100%",
        display: "flex",
        alignItems: "flex-end",
        padding: "16px",
        position: "relative"
      }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <StoreCover store={store} />
        </div>
        <div style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          fontSize: "11px",
          background: "rgba(11, 12, 16, 0.8)",
          padding: "4px 10px",
          borderRadius: "6px",
          color: "var(--color-warning)",
          fontWeight: "600",
          border: "1px solid rgba(245, 158, 11, 0.2)",
          zIndex: 2
        }}>
          演示数据 · {store.infoStatus}
        </div>
        <div style={{ zIndex: 2 }}>
          <span style={{ 
            background: "rgba(224, 17, 95, 0.9)", 
            fontSize: "11px", 
            padding: "3px 8px", 
            borderRadius: "6px", 
            fontWeight: "600",
            color: "#fff"
          }}>
            {store.venueType}
          </span>
        </div>
      </div>

      {/* 门店基础信息 */}
      <div style={{ padding: "16px", borderBottom: "1px solid var(--border-color)" }}>
        <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>{store.name}</h2>
        <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>演示地址：{store.address}</span>
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>营业时间：{store.businessHours}</span>
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>电话号码：<span style={{ color: "var(--text-muted)" }}>{store.contact}</span></span>
        </p>
      </div>

      {/* 核心：安全与活动提示信息区 */}
      <div style={{ 
        margin: "16px", 
        padding: "14px", 
        background: "rgba(255,255,255,0.03)", 
        border: "1px solid var(--border-color)", 
        borderRadius: "12px" 
      }}>
        <h4 style={{ fontSize: "13px", fontWeight: "600", color: "var(--color-primary)", marginBottom: "10px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          安全信息与社交规范
        </h4>
        <ul style={{ paddingLeft: "16px", fontSize: "12px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px" }}>
          {store.safetyTips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
          <li>活动规则提示：线下组局请在公共视线内进行，不劝酒、不灌酒、不作酒托。</li>
          <li>门店信息待核验，本列表所有数据仅用于原型演示。</li>
        </ul>
      </div>

      {/* 正在组局活动列表 */}
      <div style={{ padding: "0 16px 24px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "var(--text-secondary)" }}>
            正在组局活动 ({storeGatherings.length})
          </h3>
          <button 
            onClick={() => onViewChange("create-gathering")}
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
            发布新组局
          </button>
        </div>

        {storeGatherings.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "30px",
            background: "rgba(255,255,255,0.01)",
            border: "1px dashed var(--border-color)",
            borderRadius: "12px",
            color: "var(--text-muted)",
            fontSize: "13px"
          }}>
            当前暂无组局，点击上方“发布新组局”发起一个。
          </div>
        ) : (
          storeGatherings.map((gathering, index) => (
            <div 
              key={gathering.id}
              className="card"
              data-testid={`gathering-card-${index}`}
              onClick={() => onGatheringSelect(gathering.id)}
              style={{ cursor: "pointer" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" fill="currentColor" />
                  </svg>
                  {gathering.activityType}
                </span>
                <span style={{ fontSize: "12px", color: "var(--color-success)", fontWeight: "500" }}>
                  人数 {gathering.currentMembersCount}/{gathering.maxMembers}
                </span>
              </div>
              <h4 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "6px" }}>{gathering.title}</h4>
              <p className="ellipsis" style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{gathering.dateTime}</span>
              </p>
              
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                {gathering.rules.map((rule, idx) => (
                  <span 
                    key={idx} 
                    style={{ 
                      fontSize: "9px", 
                      background: "rgba(16,185,129,0.08)", 
                      color: "var(--color-success)", 
                      padding: "2px 6px", 
                      borderRadius: "4px",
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

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", borderTop: "1px solid var(--border-color)", paddingTop: "8px", color: "var(--text-muted)" }}>
                <span>发起人: {gathering.creator.nickname}</span>
                <span>预算: {gathering.budgetMode}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
