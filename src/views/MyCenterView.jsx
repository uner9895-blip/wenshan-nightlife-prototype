import React, { useState } from "react";
import Modal from "../components/Modal";

export default function MyCenterView({ 
  applications, 
  gatherings, 
  stores, 
  myFavoriteStoreIds, 
  onStoreSelect, 
  onGatheringSelect 
}) {
  const [isSOSOpen, setIsSOSOpen] = useState(false);

  // 获取体验者(我)的组局申请
  const myApplications = applications.filter(a => a.applicantId === "current_user");

  // 获取我发起的组局（发布组局）
  const myCreatedGatherings = gatherings.filter(g => g.creator.id === "current_user");

  // 获取我收藏的门店
  const favoriteStores = stores.filter(s => myFavoriteStoreIds.includes(s.id));

  return (
    <div className="view-container">
      {/* 头部用户信息 */}
      <div style={{ 
        padding: "16px", 
        background: "linear-gradient(180deg, rgba(99,102,241,0.05) 0%, transparent 100%)",
        borderBottom: "1px solid var(--border-color)",
        display: "flex",
        alignItems: "center",
        gap: "16px"
      }}>
        <div style={{ background: "rgba(255,255,255,0.05)", width: "64px", height: "64px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div>
          <h3 style={{ fontSize: "17px", fontWeight: "700" }}>体验者 (原型演示账号)</h3>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
            当前为 0.1.4 本地演示模型，已隔离真实隐私。
          </p>
        </div>
      </div>

      <div style={{ padding: "16px 16px 32px 16px", display: "flex", flexDirection: "column", gap: "20px" }}>
        
        {/* 我的申请状态 */}
        <div>
          <h4 style={{ fontSize: "13px", fontWeight: "600", marginBottom: "10px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            我的组局申请 ({myApplications.length})
          </h4>
          
          {myApplications.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "20px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              color: "var(--text-muted)",
              fontSize: "12px"
            }}>
              暂无已提交的组局申请。
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {myApplications.map(app => {
                const gathering = gatherings.find(g => g.id === app.gatheringId);
                if (!gathering) return null;
                
                return (
                  <div 
                    key={app.id} 
                    className="card"
                    style={{ margin: 0, padding: "12px", background: "rgba(255,255,255,0.01)" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <h5 
                        onClick={() => onGatheringSelect(gathering.id)}
                        style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-primary)", cursor: "pointer", textDecoration: "underline" }}
                      >
                        {gathering.title}
                      </h5>
                      <span 
                        data-testid={app.status === "pending" ? "application-pending" : app.status === "approved" ? "application-approved" : undefined}
                        style={{ 
                          fontSize: "11px", 
                          fontWeight: "600",
                          color: app.status === "pending" ? "var(--color-warning)" :
                                 app.status === "approved" ? "var(--color-success)" : "var(--color-danger)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "3px"
                        }}
                      >
                        {app.status === "pending" && (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="10" />
                              <polyline points="12 6 12 12 16 14" />
                            </svg>
                            申请中
                          </>
                        )}
                        {app.status === "approved" && (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            已同意
                          </>
                        )}
                        {app.status === "rejected" && (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                            已拒绝
                          </>
                        )}
                      </span>
                    </div>
                    <p style={{ fontSize: "11px", color: "var(--text-secondary)", marginBottom: "4px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>演示地点：{gathering.storeName}</span>
                    </p>
                    <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                      陈述：{app.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 我的发布 */}
        <div>
          <h4 style={{ fontSize: "13px", fontWeight: "600", marginBottom: "10px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            我发起的组局 ({myCreatedGatherings.length})
          </h4>
          
          {myCreatedGatherings.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "20px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              color: "var(--text-muted)",
              fontSize: "12px"
            }}>
              您还没有发起过组局邀约。
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {myCreatedGatherings.map(gath => (
                <div 
                  key={gath.id}
                  className="card"
                  onClick={() => onGatheringSelect(gath.id)}
                  style={{ margin: 0, padding: "12px", cursor: "pointer", background: "rgba(255,255,255,0.01)" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <h5 style={{ fontSize: "13px", fontWeight: "600" }}>{gath.title}</h5>
                    <span style={{ fontSize: "10px", color: "var(--color-success)" }}>
                      人数 {gath.currentMembersCount}/{gath.maxMembers}
                    </span>
                  </div>
                  <p style={{ fontSize: "11px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{gath.storeName}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 收藏门店 */}
        <div>
          <h4 style={{ fontSize: "13px", fontWeight: "600", marginBottom: "10px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--color-primary)" }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>
            </svg>
            收藏的演示门店 ({favoriteStores.length})
          </h4>
          
          {favoriteStores.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "20px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              color: "var(--text-muted)",
              fontSize: "12px"
            }}>
              暂无收藏的门店。
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {favoriteStores.map(store => (
                <div 
                  key={store.id}
                  className="card"
                  onClick={() => onStoreSelect(store.id)}
                  style={{ margin: 0, padding: "12px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <div>
                    <h5 style={{ fontSize: "13px", fontWeight: "600" }}>{store.name}</h5>
                    <p style={{ fontSize: "11px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "4px" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{store.address}</span>
                    </p>
                  </div>
                  <span style={{ fontSize: "14px", color: "var(--text-secondary)", display: "inline-flex", alignItems: "center" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 安全帮助与防骗提示 - 折叠为两张紧凑的信息卡 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h4 style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-muted)", marginBottom: "4px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            安全保障提醒
          </h4>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {/* 卡片 A：活动前提醒 */}
            <div className="card" style={{ margin: 0, padding: "12px", background: "rgba(255,255,255,0.01)" }}>
              <h5 style={{ fontSize: "12px", fontWeight: "600", color: "var(--color-secondary)", marginBottom: "6px" }}>活动前提醒</h5>
              <ul style={{ paddingLeft: "0", listStyle: "none", fontSize: "11px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "4px" }}>
                <li>· 确认活动在公开门店大厅</li>
                <li>· 提前告知亲友聚会地点</li>
                <li>· 遵守不劝酒、不灌酒守则</li>
              </ul>
            </div>
            
            {/* 卡片 B：遇到不适怎么办 */}
            <div className="card" style={{ margin: 0, padding: "12px", background: "rgba(255,255,255,0.01)" }}>
              <h5 style={{ fontSize: "12px", fontWeight: "600", color: "var(--color-primary)", marginBottom: "6px" }}>遇到不适怎么办</h5>
              <ul style={{ paddingLeft: "0", listStyle: "none", fontSize: "11px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "4px" }}>
                <li>· 寻求店员协助或借故离场</li>
                <li>· 及时拉黑、举报并退组</li>
                <li>· 必要时自拨紧急电话求助</li>
              </ul>
            </div>
          </div>
          
          {/* 一个低调的求助指引按钮，保留触发 modal 的功能，以保证状态机流程完整 */}
          <button 
            className="btn btn-secondary" 
            style={{ margin: 0, padding: "8px", fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
            onClick={() => setIsSOSOpen(true)}
          >
            打开安全求助指引
          </button>
        </div>
      </div>

      {/* 紧急求助指引 Bottom Sheet */}
      <Modal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        title="安全求助指引"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          <div style={{ background: "rgba(255,255,255,0.02)", padding: "14px", borderRadius: "10px", border: "1px solid var(--border-color)" }}>
            <h5 style={{ fontSize: "13px", fontWeight: "600", marginBottom: "8px", color: "var(--color-warning)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              紧急情况处理提示
            </h5>
            <ul style={{ paddingLeft: "16px", fontSize: "11px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px", lineHeight: "1.4" }}>
              <li>如现场有服务人员，可主动寻求协助；</li>
              <li>保持在公共区域进行活动；</li>
              <li>及时联系可信亲友，告知聚会地点与计划；</li>
              <li>紧急情况请自行拨打当地紧急服务电话。</li>
            </ul>
          </div>

          <p style={{ fontSize: "10px", color: "var(--text-muted)", lineHeight: "1.4", textAlign: "center", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            原型申明：本页面不提供真实报警、定位、短信或地址复制服务。
          </p>

          <button 
            className="btn btn-secondary" 
            style={{ margin: 0, marginTop: "8px" }} 
            onClick={() => setIsSOSOpen(false)}
          >
            关闭指引
          </button>
        </div>
      </Modal>
    </div>
  );
}
