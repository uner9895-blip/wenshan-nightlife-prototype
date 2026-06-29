// 路由表：view 名称 → 页面配置
// header: "tab"（顶部标题栏 + 底部导航）| "screen"（页面自带返回栏，隐藏底部导航）
// title: tab 型页面的标题
// tab: 是否属于底部导航的主入口

export const ROUTES = {
  // discovery / my 自带页面顶部承托（hero / profile），用 bare 不渲染壳层标题栏
  discovery: { header: "bare", nav: true },
  map: { header: "tab", title: "夜行地图", nav: true },
  invitation: { header: "tab", title: "今晚有局", nav: true },
  messages: { header: "tab", title: "活动协调", nav: true },
  my: { header: "bare", nav: true },
  "store-detail": { header: "screen", nav: false },
  "gathering-detail": { header: "screen", nav: false },
  "create-gathering": { header: "screen", nav: false },
};

export const DEFAULT_VIEW = "discovery";

// 底部导航主入口顺序
export const NAV_TABS = [
  { id: "discovery", label: "发现" },
  { id: "map", label: "地图" },
  { id: "invitation", label: "邀约" },
  { id: "messages", label: "消息" },
  { id: "my", label: "我的" },
];

export function getRouteConfig(view) {
  return ROUTES[view] || ROUTES[DEFAULT_VIEW];
}
