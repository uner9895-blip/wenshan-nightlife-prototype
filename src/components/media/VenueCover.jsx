import React, { useState } from "react";
import Icon from "../Icon";

// 品类 → 字形（category glyph 资源槽位的当前占位映射）。
export const VENUE_GLYPH = {
  清吧: "message",
  桌游空间: "compass",
  密室: "compass",
  KTV: "message",
  特色茶馆: "shield",
  宵夜排档: "location",
};

/**
 * 门店封面资源槽位（venue cover slot）。
 * - 固定比例（默认 3:2，可 wide/fill）。
 * - 三态：有图(image) / 加载失败回退(missing) / 无图待补(pending)。
 * - 文字遮罩 scrim + overlay 槽位，供标题等覆盖。
 * - 待补图为中性斜纹占位 + 角标「封面待补充」，明确是槽位而非正式封面。
 * 后续 Codex 填入 store.coverImage 即可，无需改页面结构。
 */
export default function VenueCover({
  store,
  variant,
  scrim = false,
  chip = "封面待补充",
  overlay = null,
}) {
  const [broken, setBroken] = useState(false);
  const hasImage = store?.coverImage && !broken;
  const glyph = VENUE_GLYPH[store?.venueType] || "location";

  const cls = ["venue-cover"];
  if (variant === "wide") cls.push("venue-cover--wide");
  if (variant === "fill") cls.push("venue-cover--fill");

  return (
    <div className={cls.join(" ")} aria-label={`${store?.venueType || "门店"}封面`}>
      {hasImage ? (
        <img
          className="venue-cover__img"
          src={store.coverImage}
          alt={store.name || "门店封面"}
          onError={() => setBroken(true)}
        />
      ) : (
        <>
          <div className="venue-cover__placeholder">
            <Icon name={glyph} size={30} strokeWidth={1.6} />
          </div>
          {chip && <span className="venue-cover__chip">{chip}</span>}
        </>
      )}
      {scrim && <div className="venue-cover__scrim" />}
      {overlay && <div className="venue-cover__overlay">{overlay}</div>}
    </div>
  );
}
