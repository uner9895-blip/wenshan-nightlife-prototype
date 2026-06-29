import React, { useMemo, useState } from "react";
import { useData } from "../../state/DataContext";
import { useRouter } from "../../app/router/RouterProvider";
import Icon from "../../components/Icon";
import Badge from "../../components/Badge";
import FilterRow from "../../components/FilterRow";
import LoadingState from "../../components/LoadingState";
import ErrorState from "../../components/ErrorState";
import EmptyState from "../../components/EmptyState";
import { useAppearance } from "../../state/AppearanceContext";

const TYPES = ["全部", "小酌聊天", "K歌局", "看球局", "桌游局", "驻唱局"];
const cleanName = (n) => n.replace(/\s*\(演示门店\)\s*/, "");

function splitDate(dt) {
  const parts = dt.split(" ");
  return { day: parts[0] || "近期", time: parts.slice(1).join(" ") };
}

export default function InvitationView() {
  const { gatherings, loading, error, reload } = useData();
  const { navigate } = useRouter();
  const { theme } = useAppearance();
  const [type, setType] = useState("全部");
  const isDay = theme === "day";

  const filtered = useMemo(
    () => gatherings.filter((g) => g.status === "recruiting" && (type === "全部" || g.activityType === type)),
    [gatherings, type]
  );

  return (
    <div>
      {/* 发起入口：友好邀请，而非“新增记录” */}
      <div className="create-entry" data-testid="create-entry" onClick={() => navigate("create-gathering", { storeId: null })}>
        <span className="create-entry__glyph">
          <Icon name="plus" size={18} strokeWidth={2.4} />
        </span>
        <div className="create-entry__text">
          <div className="create-entry__title">想约一场？</div>
          <div className="create-entry__hint">选个门店，发起{isDay ? "今天" : "今晚"}的小聚</div>
        </div>
        <Icon name="arrowRight" size={16} style={{ color: "var(--text-muted)" }} />
      </div>

      <FilterRow options={TYPES} value={type} onChange={setType} />

      <div className="section" style={{ marginTop: "var(--space-3)" }}>
        <div className="section__head">
          <span className="section__title">
            同城公开邀约<span className="section__lead">{filtered.length} 场</span>
          </span>
        </div>

        {loading ? (
          <LoadingState rows={3} />
        ) : error ? (
          <ErrorState onAction={reload} />
        ) : filtered.length === 0 ? (
          <EmptyState inline title="这个类型暂时没有局" hint="换个类型，或自己发起一场。" />
        ) : (
          <div className="agenda-list">
            {filtered.map((g, index) => {
              const { day, time } = splitDate(g.dateTime);
              const left = Math.max(0, g.maxMembers - g.currentMembersCount);
              return (
                <div
                  key={g.id}
                  className="agenda-item"
                  data-testid={`invitation-card-${index}`}
                  onClick={() => navigate("gathering-detail", { gatheringId: g.id })}
                >
                  <div className="agenda-date">
                    <span className="agenda-date__day">{day}</span>
                    <span className="agenda-date__time">{time.split(" - ")[0]}</span>
                  </div>
                  <div className="agenda-body">
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <Badge variant="type">{g.activityType}</Badge>
                    </div>
                    <div className="agenda-body__what">{g.title}</div>
                    <div className="agenda-body__where">
                      <Icon name="location" size={11} />
                      {cleanName(g.storeName)}
                    </div>
                    <div className="agenda-body__foot">
                      <span style={{ fontSize: "var(--fs-micro)", color: "var(--success)" }}>
                        公共区域 · 饮酒可选
                      </span>
                      <span className={`spots ${left === 0 ? "spots--full" : ""}`}>
                        {left === 0 ? "已满" : `还差 ${left} 人`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <div style={{ height: "var(--space-4)" }} />
      </div>
    </div>
  );
}
