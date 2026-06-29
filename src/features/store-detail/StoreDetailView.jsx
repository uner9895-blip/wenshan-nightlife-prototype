import React, { useState } from "react";
import { useData } from "../../state/DataContext";
import { useSocial } from "../../state/SocialContext";
import { useRouter } from "../../app/router/RouterProvider";
import ScreenHeader from "../../components/ScreenHeader";
import Icon from "../../components/Icon";
import Badge from "../../components/Badge";
import VenueCover from "../../components/media/VenueCover";
import EmptyState from "../../components/EmptyState";

const cleanName = (n) => n.replace(/\s*\(演示门店\)\s*/, "");

export default function StoreDetailView() {
  const { route, navigate, back } = useRouter();
  const { getStoreById, getRecruitingByStore, loading } = useData();
  const { isFavorite, toggleFavorite } = useSocial();
  const [safetyOpen, setSafetyOpen] = useState(false);

  const store = getStoreById(route.storeId);

  if (!store) {
    return (
      <div>
        <ScreenHeader title="门店详情" onBack={back} />
        <EmptyState title={loading ? "加载中…" : "门店不存在"} hint={loading ? undefined : "该门店可能已下线。"}>
          {!loading && (
            <button type="button" className="btn btn--secondary" style={{ width: "auto" }} onClick={back}>
              返回
            </button>
          )}
        </EmptyState>
      </div>
    );
  }

  const fav = isFavorite(store.id);
  const recruiting = getRecruitingByStore(store.id);
  const tagline = store.tags.slice(0, 2).join(" · ");

  return (
    <div>
      <ScreenHeader
        title={cleanName(store.name)}
        onBack={back}
        action={
          <button
            type="button"
            data-testid="favorite-toggle"
            className="icon-btn"
            style={{ color: fav ? "var(--warning)" : "var(--text-secondary)" }}
            onClick={() => toggleFavorite(store.id)}
            aria-label="收藏"
          >
            <Icon name="star" size={20} fill={fav ? "currentColor" : "none"} />
          </button>
        }
      />

      {/* 氛围 hero */}
      <div className="detail-hero">
        <VenueCover
          store={store}
          variant="wide"
          scrim
          chip={null}
          overlay={
            <>
              <div style={{ position: "absolute", left: "var(--space-4)", top: "var(--space-3)", zIndex: 4, display: "flex", gap: 6 }}>
                <Badge variant="accent">{store.venueType}</Badge>
                {recruiting.length > 0 && <Badge variant="pending" icon="message">今晚有局</Badge>}
              </div>
              <div className="detail-hero__overlay">
                <span className="detail-hero__title">{cleanName(store.name)}</span>
                <span className="detail-hero__tagline">{tagline}</span>
              </div>
            </>
          }
        />
      </div>

      {/* 快览条：主次清晰 */}
      <div className="stat-strip">
        <div className="stat-cell">
          <div className="stat-cell__value">{store.businessHours.split(" - ")[0]}</div>
          <div className="stat-cell__label">营业开始</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell__value">{store.tags[0] || store.venueType}</div>
          <div className="stat-cell__label">适合</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell__value" style={{ color: recruiting.length ? "var(--warning)" : "var(--text-primary)" }}>
            {recruiting.length}
          </div>
          <div className="stat-cell__label">今晚的局</div>
        </div>
      </div>

      {/* 自然下一步：今晚的局 */}
      <div className="section">
        <div className="section__head">
          <span className="section__title">
            今晚的局<span className="section__lead">{recruiting.length} 场</span>
          </span>
          <button
            type="button"
            className="section__more"
            onClick={() => navigate("create-gathering", { storeId: store.id })}
          >
            <Icon name="plus" size={11} strokeWidth={2.4} />
            发起一场
          </button>
        </div>

        {recruiting.length === 0 ? (
          <EmptyState inline title="这家今晚还没有局" hint="可以由你发起第一场，约几个人小酌聊天。" />
        ) : (
          <div className="agenda-list">
            {recruiting.map((g) => (
              <div key={g.id} className="agenda-item" data-testid={`gathering-card-${recruiting.indexOf(g)}`} onClick={() => navigate("gathering-detail", { gatheringId: g.id })}>
                <div className="agenda-date">
                  <span className="agenda-date__day">{g.activityType}</span>
                </div>
                <div className="agenda-body">
                  <div className="agenda-body__what">{g.title}</div>
                  <div className="agenda-body__foot">
                    <span className="agenda-body__where" style={{ marginBottom: 0 }}>
                      <Icon name="clock" size={11} />
                      {g.dateTime}
                    </span>
                    <span className="spots">{Math.max(0, g.maxMembers - g.currentMembersCount) === 0 ? "已满" : `还差 ${g.maxMembers - g.currentMembersCount} 人`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 安全与规则：折叠，次要优先级 */}
      <div className="disclosure" style={{ marginTop: "var(--space-5)" }}>
        <button type="button" className="disclosure__summary" onClick={() => setSafetyOpen((v) => !v)}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Icon name="shield" size={14} style={{ color: "var(--success)" }} />
            安全信息与社交规范
          </span>
          <Icon name={safetyOpen ? "close" : "arrowRight"} size={14} />
        </button>
        {safetyOpen && (
          <div className="disclosure__body">
            <ul style={{ paddingLeft: 16, fontSize: "var(--fs-meta)", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: 6 }}>
              {store.safetyTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
              <li>线下组局请在公共视线内进行，不劝酒、不灌酒、不作酒托。</li>
            </ul>
          </div>
        )}
      </div>

      {/* 联系/核验：低优先级 */}
      <div style={{ padding: "0 var(--space-4) var(--space-6)", fontSize: "var(--fs-micro)", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: 4 }}>
        <span>演示地址：{store.address}</span>
        <span>联系电话：{store.contact}（{store.infoStatus}）</span>
        <span>门店信息待核验，本页数据仅用于原型演示。</span>
      </div>
    </div>
  );
}
