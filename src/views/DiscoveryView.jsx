import React, { useState } from "react";
import StoreCover from "../components/StoreCover";

export default function DiscoveryView({ stores, gatherings, onStoreSelect, onViewChange }) {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState("全部");
  const [selectedBudget, setSelectedBudget] = useState("全部");

  const categories = ["全部", "清吧", "KTV", "特色茶馆", "宵夜排档"];

  // 过滤门店
  const filteredStores = stores.filter(store => {
    // 类别过滤
    if (selectedCategory !== "全部" && store.venueType !== selectedCategory) {
      return false;
    }
    // 区域过滤
    if (selectedDistrict !== "全部" && !store.address.includes(selectedDistrict)) {
      return false;
    }
    return true;
  });

  return (
    <div className="view-container">
      {/* 搜索与筛选头部 */}
      <div style={{ padding: "16px 16px 8px 16px", display: "flex", gap: "10px", alignItems: "center" }}>
        <div style={{ 
          flex: 1, 
          background: "var(--bg-input)", 
          borderRadius: "8px", 
          padding: "10px 14px", 
          display: "flex", 
          alignItems: "center",
          border: "1px solid var(--border-color)",
          fontSize: "13px",
          color: "var(--text-secondary)"
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          搜索文山演示门店...
        </div>
        <button 
          onClick={() => setIsFilterOpen(true)}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid var(--border-color)",
            borderRadius: "8px",
            padding: "10px 14px",
            color: "var(--text-primary)",
            fontSize: "13px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="21" x2="4" y2="14" />
            <line x1="4" y1="10" x2="4" y2="3" />
            <line x1="12" y1="21" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12" y2="3" />
            <line x1="20" y1="21" x2="20" y2="16" />
            <line x1="20" y1="12" x2="20" y2="3" />
            <line x1="1" y1="14" x2="7" y2="14" />
            <line x1="9" y1="8" x2="15" y2="8" />
            <line x1="17" y1="16" x2="23" y2="16" />
          </svg>
          筛选
        </button>
      </div>

      {/* 门店分类滑动条 */}
      <div style={{ 
        display: "flex", 
        gap: "8px", 
        overflowX: "auto", 
        padding: "8px 16px",
        scrollbarWidth: "none"
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "1px solid",
              borderColor: selectedCategory === cat ? "var(--color-primary)" : "var(--border-color)",
              background: selectedCategory === cat ? "rgba(99, 102, 241, 0.15)" : "var(--bg-card)",
              color: selectedCategory === cat ? "var(--text-primary)" : "var(--text-secondary)",
              fontSize: "13px",
              whiteSpace: "nowrap",
              cursor: "pointer"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 门店列表 */}
      <div style={{ padding: "8px 16px 24px 16px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "12px", color: "var(--text-secondary)" }}>
          {selectedCategory} 演示门店 ({filteredStores.length})
        </h3>
        
        {filteredStores.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)", fontSize: "14px" }}>
            暂无匹配的演示门店
          </div>
        ) : (
          filteredStores.map((store, index) => {
            // 计算当前门店下的活动数量
            const storeGatheringsCount = gatherings.filter(g => g.storeId === store.id && g.status === "recruiting").length;
            
            return (
              <div 
                key={store.id} 
                className="card"
                data-testid={`store-card-${index}`}
                onClick={() => onStoreSelect(store.id)}
                style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "10px" }}
              >
                {/* 门店占位视觉大图 */}
                <div style={{ 
                  height: "120px", 
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "12px",
                  position: "relative"
                }}>
                  <div style={{ position: "absolute", inset: 0, zIndex: 1, borderRadius: "12px" }}>
                    <StoreCover store={store} />
                  </div>
                  <span style={{ 
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    fontSize: "11px",
                    background: "rgba(11, 12, 16, 0.75)",
                    padding: "3px 8px",
                    borderRadius: "6px",
                    color: "var(--color-warning)",
                    fontWeight: "500",
                    border: "1px solid rgba(245, 158, 11, 0.2)",
                    zIndex: 2
                  }}>
                    演示数据 · {store.infoStatus}
                  </span>
                  <div style={{ zIndex: 2 }}>
                    <span style={{ 
                      fontSize: "11px", 
                      background: "rgba(224, 17, 95, 0.85)", 
                      color: "white", 
                      padding: "2px 8px", 
                      borderRadius: "6px",
                      fontWeight: "600",
                      marginRight: "6px"
                    }}>
                      {store.venueType}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>
                    {store.name}
                  </h4>
                  <p className="ellipsis" style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{store.address}</span>
                    <span style={{ margin: "0 4px", color: "var(--text-muted)" }}>|</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{store.businessHours}</span>
                  </p>
                  
                  {/* 门店安全与规则提示小标签 */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                    {store.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        style={{ 
                          fontSize: "10px", 
                          background: "rgba(255,255,255,0.05)", 
                          padding: "2px 6px", 
                          borderRadius: "4px",
                          color: "var(--text-secondary)"
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    borderTop: "1px solid var(--border-color)",
                    paddingTop: "10px",
                    fontSize: "12px"
                  }}>
                    <span style={{ color: "var(--text-muted)" }}>联系电话：{store.contact}</span>
                    <span style={{ color: "var(--color-secondary)", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      {storeGatheringsCount} 个正在组局
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 筛选弹窗 (Bottom Sheet) */}
      {isFilterOpen && (
        <div className="modal-overlay" onClick={() => setIsFilterOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                  <line x1="1" y1="14" x2="7" y2="14" />
                  <line x1="9" y1="8" x2="15" y2="8" />
                  <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
                过滤演示门店
              </h3>
              <button onClick={() => setIsFilterOpen(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "16px", cursor: "pointer", display: "inline-flex", alignItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            
            <div style={{ marginBottom: "16px" }}>
              <span style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "8px" }}>选择商圈：</span>
              <div style={{ display: "flex", gap: "8px" }}>
                {["全部", "商圈 A", "商圈 B"].map(d => (
                  <button 
                    key={d} 
                    onClick={() => setSelectedDistrict(d)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "8px",
                      border: "1px solid",
                      borderColor: selectedDistrict === d ? "var(--color-primary)" : "var(--border-color)",
                      background: selectedDistrict === d ? "rgba(99,102,241,0.1)" : "none",
                      color: "var(--text-primary)",
                      fontSize: "12px",
                      cursor: "pointer"
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ margin: 0 }}
              onClick={() => setIsFilterOpen(false)}
            >
              确 定
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
