import React, { useState } from "react";
import { useData } from "../../state/DataContext";
import { useRouter } from "../../app/router/RouterProvider";
import { CURRENT_USER_ID } from "../../state/SessionContext";
import ScreenHeader from "../../components/ScreenHeader";
import Icon from "../../components/Icon";

export default function CreateGatheringView() {
  const { route, back } = useRouter();
  const { stores, addGathering } = useData();

  const [storeId, setStoreId] = useState(route.storeId || "");
  const [title, setTitle] = useState("");
  const [dateTime, setDateTime] = useState("本周六 20:00 - 22:30");
  const [maxMembers, setMaxMembers] = useState(6);
  const [budgetMode, setBudgetMode] = useState("AA制");
  const [description, setDescription] = useState("");
  const [agreed, setAgreed] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!agreed || !storeId) return;
    const store = stores.find((s) => s.id === storeId);
    addGathering({
      id: `gath_${Date.now()}`,
      storeId,
      storeName: store ? store.name : "未知门店",
      title,
      activityType: "小酌聊天",
      dateTime,
      maxMembers: parseInt(maxMembers, 10),
      currentMembersCount: 1,
      budgetMode,
      rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
      creator: { id: CURRENT_USER_ID, nickname: "体验者(我)", avatar: "current_user" },
      members: [],
      status: "recruiting",
      description,
    });
    back();
  };

  return (
    <div>
      <ScreenHeader title="发起活动组局" onBack={back} backLabel="取消" backIcon="close" />

      <form onSubmit={submit} style={{ padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        <div>
          <label className="field-label">选择聚会门店：</label>
          <select required data-testid="create-store-select" className="field-select" value={storeId} onChange={(e) => setStoreId(e.target.value)}>
            <option value="" disabled>
              — 请选择门店 —
            </option>
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label">活动主题：</label>
          <input required data-testid="create-title" type="text" className="field-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例如：看球小酌聊天桌游局" />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label className="field-label">人数上限：</label>
            <select className="field-select" value={maxMembers} onChange={(e) => setMaxMembers(parseInt(e.target.value, 10))}>
              {[2, 4, 6, 8, 10].map((n) => (
                <option key={n} value={n}>
                  {n} 人
                </option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label className="field-label">预算分摊：</label>
            <select className="field-select" value={budgetMode} onChange={(e) => setBudgetMode(e.target.value)}>
              <option value="AA制">AA制</option>
              <option value="AA制(不含酒水)">AA制(不含酒水)</option>
              <option value="局主请客">局主请客</option>
            </select>
          </div>
        </div>

        <div>
          <label className="field-label">聚会时间：</label>
          <input required type="text" className="field-input" value={dateTime} onChange={(e) => setDateTime(e.target.value)} placeholder="本周六 20:00 - 22:30" />
        </div>

        <div>
          <label className="field-label">组局描述：</label>
          <textarea required data-testid="create-description" rows="3" className="field-textarea" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="请简单说明聚会活动计划…" />
        </div>

        <label
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            padding: 12,
            background: "var(--success-soft)",
            border: "1px solid rgba(47,184,117,0.18)",
            borderRadius: "var(--radius)",
            cursor: "pointer",
          }}
        >
          <input required data-testid="create-agree" type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: 3, width: 16, height: 16 }} />
          <span style={{ fontSize: "var(--fs-meta)", color: "var(--text-secondary)", lineHeight: 1.4 }}>
            我承诺发起的是小酌聊天、饮酒可选的社交活动，并践行
            <strong style={{ color: "var(--success)" }}>不劝酒、不灌酒、预算透明、公共区域见面与酒后不驾车</strong>
            的安全约定。
          </span>
        </label>

        <button type="submit" data-testid="create-submit" className="btn btn--primary" disabled={!agreed} style={{ marginTop: 4 }}>
          <Icon name="check" size={15} strokeWidth={2.6} />
          确认发起并发布
        </button>
      </form>
    </div>
  );
}
