import React, { useMemo, useState } from "react";
import { useData } from "../../state/DataContext";
import { useRouter } from "../../app/router/RouterProvider";
import Icon from "../../components/Icon";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import FilterRow from "../../components/FilterRow";
import LoadingState from "../../components/LoadingState";
import ErrorState from "../../components/ErrorState";
import EmptyState from "../../components/EmptyState";
import VenueCover from "../../components/media/VenueCover";
import { VENUE_GLYPH } from "../../components/media/venueVisuals";
import SceneBackdrop from "../../components/SceneBackdrop";
import { useAppearance } from "../../state/AppearanceContext";

// 今晚方向：以“去做什么/什么氛围”为入口，而非数据库筛选 chip。
const DIRECTIONS = [
  { key: "清吧", label: "安静小酌", hint: "清吧 · 慢聊" },
  { key: "特色茶馆", label: "围炉品茶", hint: "茶馆 · 清醒" },
  { key: "KTV", label: "唱歌K歌", hint: "量贩 · 热闹" },
  { key: "桌游空间", label: "桌游推理", hint: "桌游 · 解谜" },
  { key: "宵夜排档", label: "深夜宵夜", hint: "排档 · 烟火" },
];
const CATEGORY_FILTERS = ["全部", ...DIRECTIONS.map((d) => d.key)];

const cleanName = (n) => n.replace(/\s*\(演示门店\)\s*/, "");

export default function DiscoveryView() {
  const { stores, gatherings, loading, error, reload } = useData();
  const { navigate } = useRouter();
  const { theme } = useAppearance();
  const [direction, setDirection] = useState(null);
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [trustOpen, setTrustOpen] = useState(false);

  const recruitingByStore = useMemo(() => {
    const map = {};
    gatherings.forEach((g) => {
      if (g.status === "recruiting") map[g.storeId] = (map[g.storeId] || 0) + 1;
    });
    return map;
  }, [gatherings]);

  const featured = stores.slice(0, 3);
  const quietPlaces = stores.filter((s) => s.venueType === "清吧" || s.venueType === "特色茶馆").slice(0, 4);
  const activeplaces = stores.filter((s) => recruitingByStore[s.id]).slice(0, 4);
  const joinable = gatherings.filter((g) => g.status === "recruiting").slice(0, 4);
  const normalizedQuery = query.trim().toLowerCase();
  const storeMatches = (store) => {
    if (direction && store.venueType !== direction) return false;
    if (!normalizedQuery) return true;
    return [store.name, store.venueType, store.address, ...(store.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
  };
  const gatheringMatches = (gathering) => {
    if (direction) {
      const store = stores.find((s) => s.id === gathering.storeId);
      if (store?.venueType !== direction) return false;
    }
    if (!normalizedQuery) return true;
    return [gathering.title, gathering.activityType, gathering.storeName, gathering.dateTime, gathering.description]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
  };
  const filteredStores = stores.filter(storeMatches);
  const filteredGatherings = gatherings.filter((g) => g.status === "recruiting" && gatheringMatches(g));
  const focusedMode = Boolean(direction || normalizedQuery);

  const goStore = (id) => navigate("store-detail", { storeId: id });
  const goGathering = (id) => navigate("gathering-detail", { gatheringId: id });
  const heroTitle = theme === "day" ? "今天去哪里坐坐？" : "今晚去哪里？";
  const heroSubtitle = theme === "day" ? "看看今天适合去哪里放松。" : "找个地方坐坐，看看今晚有什么局。";
  const heroEyebrow = theme === "day" ? "文山 · 晨山初醒" : "文山 · 月下夜航";

  return (
    <div>
      {/* Hero：入口句，而非普通标题 */}
      <div className="discover-hero">
        <SceneBackdrop />
        <svg className="discover-hero__motif" viewBox="0 0 430 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,60 Q50,30 100,52 T200,44 T300,56 T430,40 L430,70 L0,70 Z" fill="rgba(255,255,255,0.04)" />
        </svg>
        <div className="discover-hero__content">
          <div className="discover-hero__eyebrow">{heroEyebrow}</div>
          <h1 className="discover-hero__title">{heroTitle}</h1>
          <p className="discover-hero__subtitle">{heroSubtitle}</p>
        </div>
        <button type="button" className="discover-hero__trust" onClick={() => setTrustOpen(true)}>
          <Icon name="info" size={12} strokeWidth={2.2} />
          原型演示 · 门店资料待核验
        </button>
      </div>

      {/* 工具层：搜索与筛选下沉 */}
      <div className="toolbar">
        <label className="toolbar__search">
          <Icon name="search" size={13} strokeWidth={2.4} />
          <input
            data-testid="discovery-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索门店 / 局"
            aria-label="搜索门店或组局"
          />
        </label>
        <button
          type="button"
          className={`toolbar__btn ${showFilters ? "is-active" : ""}`}
          onClick={() => setShowFilters((v) => !v)}
          aria-pressed={showFilters}
        >
          <Icon name="filter" size={13} />
          筛选
        </button>
      </div>
      {showFilters && (
        <FilterRow
          options={CATEGORY_FILTERS}
          value={direction || "全部"}
          onChange={(value) => setDirection(value === "全部" ? null : value)}
        />
      )}

      {/* 今晚方向 */}
      <div className="direction-rail">
        {DIRECTIONS.map((d) => (
          <button
            key={d.key}
            type="button"
            data-testid={`direction-${d.key}`}
            className={`direction-card ${direction === d.key ? "is-active" : ""}`}
            onClick={() => setDirection(direction === d.key ? null : d.key)}
          >
            <span className="direction-card__glyph">
              <Icon name={VENUE_GLYPH[d.key] || "location"} size={18} />
            </span>
            <span className="direction-card__label">{d.label}</span>
            <span className="direction-card__hint">{d.hint}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState rows={4} />
      ) : error ? (
        <ErrorState onAction={reload} />
      ) : focusedMode ? (
        /* 选中方向：单一过滤列表 */
        <div className="section">
          <div className="section__head">
            <span className="section__title">
              {direction ? DIRECTIONS.find((d) => d.key === direction)?.label : "搜索结果"}
              <span className="section__lead">{filteredStores.length} 处 · {filteredGatherings.length} 场</span>
            </span>
            <button type="button" data-testid="clear-discovery-filter" className="section__more" onClick={() => { setDirection(null); setQuery(""); }}>
              返回今晚推荐
            </button>
          </div>
          {filteredStores.length === 0 && filteredGatherings.length === 0 ? (
            <EmptyState inline title="暂时没有匹配结果" hint="换个关键词或放宽筛选方向。" />
          ) : (
            <>
              {filteredStores.length > 0 && (
                <PlaceList places={filteredStores} recruiting={recruitingByStore} onPick={goStore} />
              )}
              {filteredGatherings.length > 0 && (
                <div className="agenda-list" style={{ marginTop: "var(--space-4)" }}>
                  {filteredGatherings.map((g) => (
                    <div key={g.id} className="agenda-item" onClick={() => goGathering(g.id)}>
                      <div className="agenda-date">
                        <span className="agenda-date__day">{g.activityType}</span>
                      </div>
                      <div className="agenda-body">
                        <div className="agenda-body__what">{g.title}</div>
                        <div className="agenda-body__where">
                          <Icon name="location" size={11} />
                          {cleanName(g.storeName)}
                        </div>
                        <div className="agenda-body__foot">
                          <span className="agenda-body__where" style={{ marginBottom: 0 }}>
                            <Icon name="clock" size={11} />
                            {g.dateTime}
                          </span>
                          <Spots current={g.currentMembersCount} max={g.maxMembers} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <>
          {/* 今晚值得去：特写横向轨 */}
          <Section title="今晚值得去" lead="精选氛围">
            <div className="feature-rail">
              {featured.map((s, i) => (
                <div key={s.id} className="feature-card" data-testid={`store-card-${i}`} onClick={() => goStore(s.id)}>
                  <VenueCover
                    store={s}
                    variant="wide"
                    scrim
                    overlay={
                      <div style={{ position: "absolute", left: 12, top: 10, zIndex: 4 }}>
                        <Badge variant="accent">{s.venueType}</Badge>
                      </div>
                    }
                  />
                  <div className="feature-card__body">
                    <div className="feature-card__title">{cleanName(s.name)}</div>
                    <div className="feature-card__meta">
                      <Icon name="location" size={12} />
                      {s.address}
                      {recruitingByStore[s.id] ? (
                        <span style={{ color: "var(--warning)" }}>· 今晚有局</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* 适合安静聊天：紧凑场所行 */}
          {quietPlaces.length > 0 && (
            <Section title="适合安静聊天" lead="清吧 · 茶馆">
              <PlaceList places={quietPlaces} recruiting={recruitingByStore} onPick={goStore} />
            </Section>
          )}

          {/* 今晚有局的地方 */}
          {activeplaces.length > 0 && (
            <Section title="今晚有局的地方">
              <PlaceList places={activeplaces} recruiting={recruitingByStore} onPick={goStore} highlightActivity />
            </Section>
          )}

          {/* 可加入的局 */}
          <Section title="可加入的局" lead="申请后进入受控会话" more="去邀约" onMore={() => navigate("invitation")}>
            {joinable.length === 0 ? (
              <EmptyState inline title="暂无可加入的局" />
            ) : (
              <div className="agenda-list">
                {joinable.map((g) => (
                  <div key={g.id} className="agenda-item" onClick={() => goGathering(g.id)}>
                    <div className="agenda-date">
                      <span className="agenda-date__day">{g.activityType}</span>
                    </div>
                    <div className="agenda-body">
                      <div className="agenda-body__what">{g.title}</div>
                      <div className="agenda-body__where">
                        <Icon name="location" size={11} />
                        {cleanName(g.storeName)}
                      </div>
                      <div className="agenda-body__foot">
                        <span className="agenda-body__where" style={{ marginBottom: 0 }}>
                          <Icon name="clock" size={11} />
                          {g.dateTime}
                        </span>
                        <Spots current={g.currentMembersCount} max={g.maxMembers} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Section>
          <div style={{ height: "var(--space-4)" }} />
        </>
      )}

      <Modal isOpen={trustOpen} onClose={() => setTrustOpen(false)} title="关于这份原型">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ fontSize: "var(--fs-body)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            当前为文山夜生活的可点击原型，门店、组局均为示例资料，正式信息仍待人工核验。
            请勿据此判断真实经营、安全设施或营业状态。
          </p>
          <p style={{ fontSize: "var(--fs-meta)", color: "var(--text-muted)", lineHeight: 1.5 }}>
            本原型不接真实定位、登录、聊天与支付；聊天为申请通过后的受控协调会话。
          </p>
          <button type="button" className="btn btn--secondary" onClick={() => setTrustOpen(false)}>
            知道了
          </button>
        </div>
      </Modal>
    </div>
  );
}

function Section({ title, lead, more, onMore, children }) {
  return (
    <div className="section">
      <div className="section__head">
        <span className="section__title">
          {title}
          {lead && <span className="section__lead">{lead}</span>}
        </span>
        {more && (
          <button type="button" className="section__more" onClick={onMore}>
            {more}
            <Icon name="arrowRight" size={11} strokeWidth={2.4} />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function PlaceList({ places, recruiting, onPick, highlightActivity }) {
  return (
    <div className="place-list">
      {places.map((s) => (
        <div key={s.id} className="place-row" onClick={() => onPick(s.id)}>
          <span className="place-row__glyph">
            <Icon name={VENUE_GLYPH[s.venueType] || "location"} size={18} />
          </span>
          <div className="place-row__body">
            <div className="place-row__name">{cleanName(s.name)}</div>
            <div className="place-row__meta">
              <Icon name="location" size={11} />
              {s.address} · {s.businessHours}
            </div>
          </div>
          <div className="place-row__side">
            {recruiting[s.id] ? (
              <span style={{ color: highlightActivity ? "var(--warning)" : "var(--info)" }}>
                {recruiting[s.id]} 个局
              </span>
            ) : (
              <Icon name="arrowRight" size={14} style={{ color: "var(--text-muted)" }} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Spots({ current, max }) {
  const left = Math.max(0, max - current);
  return (
    <span className={`spots ${left === 0 ? "spots--full" : ""}`}>
      {left === 0 ? "已满" : `还差 ${left} 人`}
    </span>
  );
}
