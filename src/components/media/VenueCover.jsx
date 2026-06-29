import React, { useState } from "react";
import Icon from "../Icon";
import { getVenueTheme, VENUE_GLYPH } from "./venueVisuals";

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
  chip,
  overlay = null,
}) {
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasImage = store?.coverImage && !broken;
  const theme = getVenueTheme(store);
  const glyph = VENUE_GLYPH[store?.venueType] || "location";
  const computedChip = chip === undefined
    ? hasImage
      ? null
      : theme
        ? "临时氛围图"
        : broken
          ? "封面载入失败"
          : "封面待补充"
    : chip;

  const cls = ["venue-cover"];
  if (variant === "wide") cls.push("venue-cover--wide");
  if (variant === "fill") cls.push("venue-cover--fill");
  if (theme) cls.push(`venue-cover--${theme}`);
  if (broken) cls.push("venue-cover--failed");

  return (
    <div className={cls.join(" ")} aria-label={`${store?.venueType || "门店"}封面`}>
      {hasImage ? (
        <>
          {!loaded && <div className="venue-cover__loading" />}
          <img
            className={`venue-cover__img ${loaded ? "is-loaded" : ""}`}
            src={store.coverImage}
            alt={store.name || "门店封面"}
            onLoad={() => setLoaded(true)}
            onError={() => setBroken(true)}
          />
        </>
      ) : theme ? (
        <VenueArtwork theme={theme} glyph={glyph} />
      ) : (
        <>
          <div className="venue-cover__placeholder">
            <Icon name={glyph} size={30} strokeWidth={1.6} />
          </div>
        </>
      )}
      {computedChip && <span className="venue-cover__chip">{computedChip}</span>}
      {scrim && <div className="venue-cover__scrim" />}
      {overlay && <div className="venue-cover__overlay">{overlay}</div>}
    </div>
  );
}

function VenueArtwork({ theme, glyph }) {
  return (
    <div className={`venue-art venue-art--${theme}`} aria-hidden="true">
      <span className="venue-art__sky" />
      <span className="venue-art__ridge" />
      <span className="venue-art__water" />
      <span className="venue-art__window venue-art__window--a" />
      <span className="venue-art__window venue-art__window--b" />
      <span className="venue-art__street" />
      <span className="venue-art__object venue-art__object--main">
        <Icon name={glyph} size={34} strokeWidth={1.45} />
      </span>
      <span className="venue-art__object venue-art__object--minor" />
      <span className="venue-art__rain venue-art__rain--a" />
      <span className="venue-art__rain venue-art__rain--b" />
    </div>
  );
}
