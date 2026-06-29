import React, { useState } from "react";
import { useData } from "../../state/DataContext";
import { useSocial } from "../../state/SocialContext";
import { useSession } from "../../state/SessionContext";
import { useRouter } from "../../app/router/RouterProvider";
import Icon from "../../components/Icon";
import { ApplicationStatusBadge } from "../../components/Badge";
import Modal from "../../components/Modal";
import EmptyState from "../../components/EmptyState";
import { useAppearance } from "../../state/AppearanceContext";

const cleanName = (n) => n.replace(/\s*\(演示门店\)\s*/, "");

export default function MyCenterView() {
  const { gatherings, stores } = useData();
  const { applications, favorites, blockedChatIds } = useSocial();
  const { currentUserId } = useSession();
  const { navigate } = useRouter();
  const { preference, effectivePreference, isUrlOverride, setPreference } = useAppearance();
  const [sosOpen, setSosOpen] = useState(false);

  const myApps = applications.filter((a) => a.applicantId === currentUserId);
  const myGatherings = gatherings.filter((g) => g.creator.id === currentUserId);
  const favStores = stores.filter((s) => favorites.includes(s.id));
  const joinedCount = myApps.filter((a) => a.status === "approved").length;

  const statusTestId = (status) =>
    status === "pending" ? "application-pending" : status === "approved" ? "application-approved" : undefined;
  const displayedPreference = isUrlOverride ? effectivePreference : preference;

  return (
    <div>
      {/* 身份 hero */}
      <div className="profile-head">
        <div className="profile-avatar">
          <Icon name="user" size={28} strokeWidth={2} />
        </div>
        <div>
          <h2 style={{ fontSize: "var(--fs-heading)", fontWeight: 700 }}>我的夜行</h2>
          <p style={{ fontSize: "var(--fs-meta)", color: "var(--text-muted)", marginTop: 4 }}>
            原型体验账号 · 资料仅用于演示，已隔离真实隐私
          </p>
        </div>
      </div>

      {/* 速览统计 */}
      <div className="stat-row">
        <div className="mini-stat">
          <div className="mini-stat__num">{myApps.length}</div>
          <div className="mini-stat__label">我的申请</div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat__num" style={{ color: joinedCount ? "var(--success)" : undefined }}>{joinedCount}</div>
          <div className="mini-stat__label">已加入</div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat__num">{favStores.length}</div>
          <div className="mini-stat__label">收藏</div>
        </div>
      </div>

      {/* 我的行程：申请 */}
      <Section title="我的行程" lead="申请与进度">
        {myApps.length === 0 ? (
          <EmptyState inline title="还没有申请加入的局" hint="去「邀约」看看今晚有什么局。" />
        ) : (
          <div className="place-list">
            {myApps.map((app) => {
              const g = gatherings.find((x) => x.id === app.gatheringId);
              if (!g) return null;
              return (
                <div key={app.id} className="place-row" onClick={() => navigate("gathering-detail", { gatheringId: g.id })}>
                  <span className="place-row__glyph">
                    <Icon name="calendar" size={18} />
                  </span>
                  <div className="place-row__body">
                    <div className="place-row__name">{g.title}</div>
                    <div className="place-row__meta">
                      <Icon name="location" size={11} />
                      {cleanName(g.storeName)}
                    </div>
                  </div>
                  <div className="place-row__side">
                    <ApplicationStatusBadge status={app.status} testId={statusTestId(app.status)} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      {/* 我发起的 */}
      {myGatherings.length > 0 && (
        <Section title="我发起的局">
          <div className="place-list">
            {myGatherings.map((g) => (
                <div key={g.id} className="place-row" data-testid={`my-gathering-${g.id}`} onClick={() => navigate("gathering-detail", { gatheringId: g.id })}>
                <span className="place-row__glyph">
                  <Icon name="users" size={18} />
                </span>
                <div className="place-row__body">
                  <div className="place-row__name">{g.title}</div>
                  <div className="place-row__meta">
                    <Icon name="location" size={11} />
                    {cleanName(g.storeName)}
                  </div>
                </div>
                <div className="place-row__side">
                  <span style={{ color: "var(--success)" }}>{g.currentMembersCount}/{g.maxMembers}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 我收藏的 */}
      <Section title="我收藏的门店" lead={`${favStores.length} 家`}>
        {favStores.length === 0 ? (
          <EmptyState inline title="还没有收藏的门店" hint="在门店详情点右上星标即可收藏。" />
        ) : (
          <div className="place-list">
            {favStores.map((s) => (
              <div key={s.id} className="place-row" data-testid={`favorite-store-${s.id}`} onClick={() => navigate("store-detail", { storeId: s.id })}>
                <span className="place-row__glyph">
                  <Icon name="star" size={18} fill="currentColor" style={{ color: "var(--warning)" }} />
                </span>
                <div className="place-row__body">
                  <div className="place-row__name">{cleanName(s.name)}</div>
                  <div className="place-row__meta">
                    <Icon name="location" size={11} />
                    {s.address}
                  </div>
                </div>
                <Icon name="arrowRight" size={14} style={{ color: "var(--text-muted)" }} />
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="外观" lead={effectivePreference === "auto" ? "跟随时间" : effectivePreference === "day" ? "晨山初醒" : "月下夜航"}>
        <div className="segmented-control" aria-label="外观主题选择">
          {[
            { value: "auto", label: "跟随时间" },
            { value: "day", label: "晨山初醒" },
            { value: "night", label: "月下夜航" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              className={`segment-button ${displayedPreference === item.value ? "is-active" : ""}`}
              onClick={() => setPreference(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="theme-note">
          自动模式在 06:00-18:29 使用晨山初醒，18:30-05:59 使用月下夜航。URL 测试参数只覆盖当前访问，不改本地偏好。
        </p>
      </Section>

      {/* 安全与控制：可操作入口 */}
      <Section title="安全与控制">
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <button type="button" className="control-row" onClick={() => setSosOpen(true)}>
            <span className="control-row__glyph" style={{ color: "var(--warning)" }}>
              <Icon name="alert" size={17} />
            </span>
            <div className="control-row__body">
              <div className="control-row__title">安全求助指引</div>
              <div className="control-row__hint">遇到不适时怎么办</div>
            </div>
            <Icon name="arrowRight" size={14} style={{ color: "var(--text-muted)" }} />
          </button>
          <div className="control-row" style={{ cursor: "default" }}>
            <span className="control-row__glyph" style={{ color: "var(--danger)" }}>
              <Icon name="userBlock" size={17} />
            </span>
            <div className="control-row__body">
              <div className="control-row__title">已拉黑/退出的会话</div>
              <div className="control-row__hint">{blockedChatIds.length} 个 · 在会话内可随时举报、拉黑、退出</div>
            </div>
          </div>
        </div>
        <p style={{ padding: "var(--space-3) var(--space-4) var(--space-6)", fontSize: "var(--fs-micro)", color: "var(--text-muted)", lineHeight: 1.5 }}>
          线下活动建议保持在公共区域，提前告知亲友地点；本原型不提供真实报警、定位与短信服务。
        </p>
      </Section>

      <Modal isOpen={sosOpen} onClose={() => setSosOpen(false)} title="安全求助指引">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--bg-surface-2)", padding: 14, borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
            <h5 style={{ fontSize: "var(--fs-body)", fontWeight: 600, marginBottom: 8, color: "var(--warning)", display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon name="alert" size={14} />
              紧急情况处理提示
            </h5>
            <ul style={{ paddingLeft: 16, fontSize: "var(--fs-meta)", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: 6, lineHeight: 1.4 }}>
              <li>如现场有服务人员，可主动寻求协助；</li>
              <li>保持在公共区域进行活动；</li>
              <li>及时联系可信亲友，告知聚会地点与计划；</li>
              <li>紧急情况请自行拨打当地紧急服务电话。</li>
            </ul>
          </div>
          <p style={{ fontSize: "var(--fs-micro)", color: "var(--text-muted)", lineHeight: 1.4, textAlign: "center" }}>
            原型说明：本页面不提供真实报警、定位、短信或地址复制服务。
          </p>
          <button type="button" className="btn btn--secondary" onClick={() => setSosOpen(false)}>
            关闭指引
          </button>
        </div>
      </Modal>
    </div>
  );
}

function Section({ title, lead, children }) {
  return (
    <div className="section">
      <div className="section__head">
        <span className="section__title">
          {title}
          {lead && <span className="section__lead">{lead}</span>}
        </span>
      </div>
      {children}
    </div>
  );
}
