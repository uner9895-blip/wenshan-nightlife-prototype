import React, { useState } from "react";
import Icon from "../../components/Icon";
import Badge from "../../components/Badge";
import VenueCover from "../../components/media/VenueCover";
import CityMapBase from "./CityMapBase";
import { getQueryParam } from "../../data/testFixtures";

/**
 * 模拟地图模块（不接真实 SDK）。
 * - 容器显式高度 + min-height 兜底，绝不塌陷成黑屏。
 * - 城市地基（CityMapBase）替代赛博网格。
 * - 点位三层级：普通 / 有活动 / 选中。
 * - 选中后出现“城市信息卡”，像地图信息卡而非后台弹窗。
 * - 暴露 points / onEnter 接口，未来替换真实地图 SDK 时上层不改。
 */
export default function MockMap({ points, onEnter }) {
  const [activeId, setActiveId] = useState(() => getQueryParam("storeId"));
  const active = points.find((p) => p.id === activeId) || null;

  return (
    <div className="mock-map">
      <CityMapBase />

      <div className="mock-map__hint">
        <Icon name="map" size={13} style={{ color: "var(--info)" }} />
        <span>文山示范区域 · 演示地图</span>
      </div>

      {points.map((p) => {
        const isActive = activeId === p.id;
        const level = isActive ? "active" : p.hasActivity ? "activity" : "plain";
        return (
          <button
            key={p.id}
            type="button"
            data-testid={`map-pin-${p.id}`}
            className={`mock-map__pin mock-map__pin--${level} ${isActive ? "is-active" : ""}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => setActiveId(p.id)}
          >
            <span className="mock-map__pin-label">{p.name}</span>
            <span className="mock-map__pin-dot" />
          </button>
        );
      })}

      {/* 图例：点位层级说明 */}
      {!active && (
        <div className="mock-map__legend">
          <div className="mock-map__legend-row">
            <span className="mock-map__legend-dot" style={{ background: "var(--text-muted)" }} />
            门店
          </div>
          <div className="mock-map__legend-row">
            <span className="mock-map__legend-dot" style={{ background: "var(--warning)" }} />
            今晚有局
          </div>
        </div>
      )}

      {/* 城市信息卡 */}
      {active && (
        <div className="map-infocard">
          <div className="map-infocard__cover">
            <VenueCover store={active.store} variant="fill" scrim chip={null} />
            <button
              type="button"
              className="icon-btn"
              style={{ position: "absolute", top: 6, right: 6, zIndex: 4, color: "#fff" }}
              onClick={() => setActiveId(null)}
              aria-label="关闭"
            >
              <Icon name="close" size={16} />
            </button>
            <div style={{ position: "absolute", left: 12, bottom: 8, zIndex: 4, display: "flex", gap: 6 }}>
              <Badge variant="accent">{active.store.venueType}</Badge>
              {active.hasActivity && <Badge variant="pending" icon="message">今晚有局</Badge>}
            </div>
          </div>
          <div className="map-infocard__body">
            <h4 style={{ fontSize: "var(--fs-heading)", fontWeight: 700 }}>{active.name}</h4>
            <p style={{ fontSize: "var(--fs-meta)", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="location" size={12} />
              {active.store.address} · {active.store.businessHours}
            </p>
            <button
              type="button"
              data-testid="map-enter-store"
              className="btn btn--primary"
              style={{ width: "auto", alignSelf: "flex-start", marginTop: 4 }}
              onClick={() => onEnter(active.store.id)}
            >
              进入门店
              <Icon name="arrowRight" size={13} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
