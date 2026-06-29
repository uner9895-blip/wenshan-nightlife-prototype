import React, { useState } from "react";
import { useData } from "../../state/DataContext";
import { useSocial } from "../../state/SocialContext";
import { useRouter } from "../../app/router/RouterProvider";
import { getQueryParam } from "../../data/testFixtures";
import ScreenHeader from "../../components/ScreenHeader";
import Icon from "../../components/Icon";
import Badge, { ApplicationStatusBadge } from "../../components/Badge";
import Modal from "../../components/Modal";
import EmptyState from "../../components/EmptyState";
import { useAppearance } from "../../state/AppearanceContext";

const cleanName = (n) => n.replace(/\s*\(演示门店\)\s*/, "");

export default function GatheringDetailView() {
  const { route, back, navigate } = useRouter();
  const { getGatheringById, loading } = useData();
  const { getMyApplication, apply } = useSocial();
  const { theme } = useAppearance();

  const [modalOpen, setModalOpen] = useState(getQueryParam("modal") === "apply");
  const [reason, setReason] = useState("");

  const gath = getGatheringById(route.gatheringId);

  if (!gath) {
    return (
      <div>
        <ScreenHeader title="组局详情" onBack={back} />
        <EmptyState title={loading ? "加载中…" : "组局不存在"} hint={loading ? undefined : "该组局可能已结束。"}>
          {!loading && (
            <button type="button" className="btn btn--secondary" style={{ width: "auto" }} onClick={back}>
              返回
            </button>
          )}
        </EmptyState>
      </div>
    );
  }

  const myApp = getMyApplication(gath.id);
  const left = Math.max(0, gath.maxMembers - gath.currentMembersCount);

  const submit = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    apply(gath.id, reason);
    setModalOpen(false);
    setReason("");
    navigate("my");
  };

  return (
    <div>
      <ScreenHeader title={theme === "day" ? "确认今日安排" : "确认今晚出发"} onBack={back} />

      {/* 行程头：做什么 */}
      <div style={{ padding: "var(--space-4) var(--space-4) 0" }}>
        <Badge variant="type">{gath.activityType}</Badge>
        <h1 style={{ fontSize: "22px", fontWeight: 700, margin: "10px 0 0", lineHeight: 1.35 }}>{gath.title}</h1>
      </div>

      {/* 行程要点：何时 / 何地 / 还差几人 —— 像确认一场行程 */}
      <div style={{ padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: 0 }}>
        <ItineraryRow icon="clock" label="什么时候" value={gath.dateTime} first />
        <ItineraryRow icon="location" label="在哪里" value={cleanName(gath.storeName)} />
        <ItineraryRow
          icon="users"
          label="还差几人"
          value={left === 0 ? "已满员" : `还差 ${left} 人（当前 ${gath.currentMembersCount}/${gath.maxMembers}）`}
          valueColor={left === 0 ? "var(--text-muted)" : "var(--success)"}
          last
        />
      </div>

      {/* 谁会去 */}
      <div className="section" style={{ marginTop: 0 }}>
        <div className="section__head">
          <span className="section__title" style={{ fontSize: "var(--fs-subheading)" }}>谁会去</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, padding: "0 var(--space-4)" }}>
          <Member name={gath.creator.nickname} role="发起人" highlight />
          {gath.members.map((m) => (
            <Member key={m.id} name={m.nickname} />
          ))}
          {left > 0 &&
            Array.from({ length: Math.min(left, 4) }).map((_, i) => <MemberSlot key={i} />)}
        </div>
      </div>

      {/* 活动说明 */}
      <div className="section" style={{ marginTop: "var(--space-5)" }}>
        <div className="section__head">
          <span className="section__title" style={{ fontSize: "var(--fs-subheading)" }}>关于这场局</span>
        </div>
        <p style={{ padding: "0 var(--space-4)", fontSize: "var(--fs-body)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          {gath.description}
        </p>
      </div>

      {/* 安全公约 */}
      <div style={{ margin: "var(--space-5) var(--space-4) 0", padding: 14, background: "var(--success-soft)", border: "1px solid rgba(47,184,117,0.18)", borderRadius: "var(--radius-lg)" }}>
        <h4 style={{ fontSize: "var(--fs-body)", fontWeight: 600, color: "var(--success)", marginBottom: 10, display: "flex", alignItems: "center", gap: 4 }}>
          <Icon name="shield" size={14} />
          这场局的安全约定
        </h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {gath.rules.map((rule) => (
            <span key={rule} className="badge badge--approved">
              <Icon name="check" size={10} strokeWidth={3} />
              {rule}
            </span>
          ))}
        </div>
      </div>

      {/* 局主与预算：下沉 */}
      <div style={{ padding: "var(--space-4) var(--space-4) var(--space-6)", fontSize: "var(--fs-micro)", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: 4 }}>
        <span>发起人：{gath.creator.nickname}</span>
        <span>预算方式：{gath.budgetMode}</span>
      </div>

      {/* 底部固定操作条 */}
      <div className="screen-footer">
        {myApp ? (
          <button type="button" className="btn btn--secondary" disabled style={{ justifyContent: "center" }}>
            <ApplicationStatusBadge status={myApp.status} />
          </button>
        ) : (
          <button type="button" className="btn btn--primary" data-testid="apply-btn" onClick={() => setModalOpen(true)}>
            申请加入这场局
          </button>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="申请加入">
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label className="field-label">说点什么向局主介绍自己：</label>
            <textarea
              required
              data-testid="apply-reason"
              rows="3"
              className="field-textarea"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="例如：我喜欢听粤语老歌，我推行不劝酒、不灌酒的安全约定。"
            />
            <p style={{ fontSize: "var(--fs-meta)", color: "var(--text-muted)", marginTop: 6, display: "flex", alignItems: "center", gap: 3 }}>
              <Icon name="alert" size={12} strokeWidth={2.4} />
              保护隐私，请勿填写电话、微信号或真实住址。
            </p>
          </div>
          <button type="submit" className="btn btn--primary" data-testid="submit-apply-btn">
            确认提交申请
          </button>
        </form>
      </Modal>
    </div>
  );
}

function ItineraryRow({ icon, label, value, valueColor, first, last }) {
  return (
    <div style={{ display: "flex", gap: 12, position: "relative" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-surface-2)", color: "var(--info)", flexShrink: 0 }}>
          <Icon name={icon} size={15} />
        </span>
        {!last && <span style={{ flex: 1, width: 1, background: "var(--border)", margin: "4px 0" }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : "var(--space-4)", paddingTop: first ? 2 : 2 }}>
        <div style={{ fontSize: "var(--fs-micro)", color: "var(--text-muted)" }}>{label}</div>
        <div style={{ fontSize: "var(--fs-body)", fontWeight: 600, color: valueColor || "var(--text-primary)", marginTop: 2 }}>{value}</div>
      </div>
    </div>
  );
}

function Member({ name, role, highlight }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 56 }}>
      <div style={{ width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: highlight ? "var(--accent-soft)" : "var(--bg-surface-2)", border: `1px solid ${highlight ? "var(--accent)" : "var(--border)"}`, color: highlight ? "var(--accent)" : "var(--text-secondary)" }}>
        <Icon name="user" size={20} strokeWidth={2.2} />
      </div>
      <span style={{ fontSize: "var(--fs-micro)", color: "var(--text-primary)", textAlign: "center", maxWidth: 56, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
      {role && <span style={{ fontSize: "var(--fs-micro)", color: "var(--accent)" }}>{role}</span>}
    </div>
  );
}

function MemberSlot() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 56 }}>
      <div style={{ width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "1px dashed var(--border-strong)", color: "var(--text-muted)" }}>
        <Icon name="plus" size={16} />
      </div>
      <span style={{ fontSize: "var(--fs-micro)", color: "var(--text-muted)" }}>空位</span>
    </div>
  );
}
