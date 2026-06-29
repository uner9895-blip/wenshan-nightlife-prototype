export const VENUE_GLYPH = {
  清吧: "music",
  桌游空间: "dice",
  密室: "compass",
  KTV: "mic",
  特色茶馆: "cup",
  宵夜排档: "utensils",
};

export const VENUE_THEME_BY_TYPE = {
  清吧: "quiet-bar",
  桌游空间: "board-game",
  密室: "board-game",
  KTV: "ktv",
  特色茶馆: "tea-house",
  宵夜排档: "night-food",
};

export function getVenueTheme(store) {
  return store?.coverTheme || VENUE_THEME_BY_TYPE[store?.venueType] || null;
}
