import React, { useState } from "react";

export default function MapView({ stores, onStoreSelect }) {
  const [activeStore, setActiveStore] = useState(null);

  // 演示定位 Pins (将坐标映射到我们的精美网格地图上)
  const mapPins = [
    { id: "store_001", x: 25, y: 35, name: "月影民谣清吧" },
    { id: "store_002", x: 70, y: 30, name: "极光桌游空间" },
    { id: "store_003", x: 45, y: 55, name: "声浪量贩KTV" },
    { id: "store_004", x: 30, y: 75, name: "清风阁特色茶馆" },
    { id: "store_005", x: 80, y: 65, name: "红炉深夜排档" }
  ];

  const handlePinClick = (pinId) => {
    const store = stores.find(s => s.id === pinId);
    setActiveStore(store);
  };

  return (
    <div className="view-container" style={{ position: "relative", height: "100%", overflow: "hidden", padding: 0 }}>
      {/* 1. 虚构的夜色街区地图背景 (纯 SVG 绘制，包含低对比度街区、道路和盘龙河线) */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 1 }}>
        <svg style={{ width: "100%", height: "100%", display: "block" }} viewBox="0 0 430 780" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 地图底色与微弱蜡染网格纹样 */}
          <rect width="100%" height="100%" fill="#080B10" />
          <defs>
            <pattern id="mapGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(0, 240, 255, 0.012)" strokeWidth="0.8" />
              {/* 极淡靛蓝蜡染旋纹点缀 (文山地方蜡染感) */}
              <circle cx="30" cy="30" r="8" fill="none" stroke="rgba(0, 240, 255, 0.008)" strokeWidth="0.6" strokeDasharray="2 4" />
              <path d="M 0 0 Q 15 15 30 0 T 60 0" fill="none" stroke="rgba(0, 240, 255, 0.005)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGrid)" />

          {/* 虚构的夜色街区块 (半透明低对比度填充) */}
          <rect x="25" y="90" width="120" height="130" rx="8" fill="rgba(26, 54, 93, 0.1)" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          <rect x="165" y="90" width="90" height="100" rx="8" fill="rgba(26, 54, 93, 0.07)" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          <rect x="275" y="90" width="130" height="110" rx="8" fill="rgba(26, 54, 93, 0.1)" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          
          <rect x="25" y="240" width="140" height="120" rx="8" fill="rgba(46, 26, 71, 0.08)" stroke="rgba(224, 17, 95, 0.02)" strokeWidth="1" />
          <rect x="250" y="240" width="155" height="150" rx="8" fill="rgba(26, 54, 93, 0.1)" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          
          <rect x="35" y="480" width="150" height="150" rx="8" fill="rgba(26, 54, 93, 0.1)" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          <rect x="210" y="480" width="195" height="110" rx="8" fill="rgba(46, 26, 71, 0.1)" stroke="rgba(224, 17, 95, 0.02)" strokeWidth="1" />

          {/* 虚构的盘龙河发光线 (深色街区地图的视觉焦点) */}
          <path d="M-10,420 C100,410 180,450 250,430 C320,410 380,460 450,450" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="12" strokeLinecap="round" />
          <path d="M-10,420 C100,410 180,450 250,430 C320,410 380,460 450,450" stroke="rgba(0, 240, 255, 0.18)" strokeWidth="3" strokeLinecap="round" />
          <path d="M-10,420 C100,410 180,450 250,430 C320,410 380,460 450,450" stroke="#00F0FF" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />

          {/* 虚构的低对比度夜晚道路 */}
          {/* 纵向主干道 */}
          <path d="M150,0 L150,410 M150,450 L150,780" stroke="rgba(255,255,255,0.03)" strokeWidth="12" />
          {/* 横向主干道 */}
          <path d="M0,230 L430,230" stroke="rgba(255,255,255,0.03)" strokeWidth="10" />
          <path d="M0,470 L430,470" stroke="rgba(255,255,255,0.025)" strokeWidth="8" />
          {/* 支路 */}
          <path d="M270,0 L270,230" stroke="rgba(255,255,255,0.015)" strokeWidth="6" />
          <path d="M210,230 L210,430" stroke="rgba(255,255,255,0.015)" strokeWidth="6" />
          <path d="M0,610 L430,610" stroke="rgba(255,255,255,0.015)" strokeWidth="8" />
        </svg>

        {/* 静态定位浮窗提示 */}
        <div style={{
          position: "absolute",
          top: "70px",
          left: "16px",
          right: "16px",
          background: "rgba(11, 12, 16, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid var(--border-color)",
          borderRadius: "10px",
          padding: "8px 12px",
          fontSize: "11px",
          color: "var(--text-secondary)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          zIndex: 10
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--color-secondary)" }}>
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
            <line x1="9" y1="3" x2="9" y2="18" />
            <line x1="15" y1="6" x2="15" y2="21" />
          </svg>
          <span>当前显示：文山市示范区域 (演示地图)</span>
        </div>

        {/* 2. 渲染 Pins */}
        {mapPins.map(pin => {
          const isSelected = activeStore && activeStore.id === pin.id;
          return (
            <button
              key={pin.id}
              onClick={() => handlePinClick(pin.id)}
              style={{
                position: "absolute",
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                transform: "translate(-50%, -50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                zIndex: isSelected ? 50 : 20,
                outline: "none"
              }}
            >
              {/* Pin 气泡 */}
              <div style={{
                background: isSelected ? "var(--color-primary)" : "var(--bg-card)",
                border: `1px solid ${isSelected ? "white" : "var(--border-color)"}`,
                borderRadius: "10px",
                padding: "4px 8px",
                fontSize: "10px",
                fontWeight: "600",
                color: "var(--text-primary)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
                whiteSpace: "nowrap",
                marginBottom: "4px",
                transform: isSelected ? "scale(1.1)" : "scale(1)",
                transition: "all 0.2s ease"
              }}>
                {pin.name}
              </div>
              {/* Pin 指针 - 抽象菱形/同心圆轮廓 */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isSelected ? "var(--color-primary)" : "var(--color-secondary)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{
                transform: "rotate(45deg)",
                filter: `drop-shadow(0 0 4px ${isSelected ? "rgba(224, 17, 95, 0.6)" : "rgba(0, 240, 255, 0.4)"})`,
                transition: "all 0.2s ease"
              }}>
                <rect x="5" y="5" width="14" height="14" rx="2" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
              </svg>
            </button>
          );
        })}
      </div>

      {/* 3. 底部滑出抽屉 (Drawer) */}
      {activeStore && (
        <div className="map-drawer">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <span style={{
                fontSize: "9px",
                background: "var(--color-primary)",
                padding: "2px 6px",
                borderRadius: "4px",
                marginRight: "6px",
                fontWeight: "600"
              }}>
                {activeStore.venueType}
              </span>
              <span style={{ fontSize: "10px", color: "var(--color-warning)", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                {activeStore.infoStatus}
              </span>
              <h4 style={{ fontSize: "16px", fontWeight: "600", marginTop: "4px" }}>{activeStore.name}</h4>
            </div>
            <button 
              onClick={() => setActiveStore(null)}
              style={{ background: "none", border: "none", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", cursor: "pointer" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {activeStore.address}
          </p>

          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {activeStore.tags.map((tag, idx) => (
              <span key={idx} style={{ fontSize: "9px", background: "rgba(255,255,255,0.04)", padding: "2px 6px", borderRadius: "4px", color: "var(--text-secondary)" }}>
                {tag}
              </span>
            ))}
          </div>

          <button 
            className="btn btn-primary" 
            style={{ margin: 0, padding: "8px 16px", fontSize: "13px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px" }}
            onClick={() => onStoreSelect(activeStore.id)}
          >
            进入门店详情
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
