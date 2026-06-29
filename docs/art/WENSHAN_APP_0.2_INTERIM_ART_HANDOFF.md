# 文山夜生活 App 0.2 临时美术基础版交接

日期：2026-06-29

## 1. 当前临时美术方向

0.2 美术基础版采用“夜航城市手册”方向：深墨黑、石墨蓝、低对比街区与山线，少量桃红用于行动，少量青蓝用于地图与导航，琥珀用于待核验和今晚有局。当前不是最终品牌美术，也不使用真实门店照片。

目标是让无真实素材的原型仍然稳定、克制、可信，并为后续授权照片、正式插画、真实地图 SDK 预留替换接口。

## 2. 色彩 token

主 token 位于 `src/styles/tokens.css`。

- 背景层：`--bg-base`、`--bg-surface`、`--bg-surface-2`。
- 文本层：`--text-primary`、`--text-secondary`、`--text-muted`。
- 行动色：`--accent`、`--accent-hover`、`--accent-soft`。
- 地图/导航/信息：`--info`、`--info-soft`。
- 成功/通过：`--success`、`--success-soft`。
- 待核验/可信度：`--warning`、`--warning-soft`。
- 风险/举报/退出：`--danger`、`--danger-soft`。
- 资源槽位：`--slot-fill`、`--slot-line`、`--slot-loading`。
- 封面比例：`--cover-ratio`、`--cover-ratio-wide`。
- 地图地基：`--map-ground`、`--map-block`、`--map-road`、`--map-water`、`--map-ridge`。

## 3. 资源命名规范

- 门店封面主题使用 `coverTheme`，取值为 kebab-case。
- 当前主题：`quiet-bar`、`board-game`、`ktv`、`tea-house`、`night-food`。
- 未来授权照片字段使用 `coverImage`，不覆盖 `coverTheme`，页面结构无需调整。
- 未来正式插画如落地为文件，建议放在 `src/components/media/assets/` 或 `public/art/venue-covers/`，命名如 `venue-cover-quiet-bar-v1.webp`。

## 4. 资源目录

- 封面资源槽位：`src/components/media/VenueCover.jsx`。
- 封面主题映射：`src/components/media/venueVisuals.js`。
- 图标注册表：`src/components/Icon.jsx`。
- 封面和页面样式：`src/styles/layout.css`、`src/styles/components.css`、`src/styles/tokens.css`。
- 地图底图：`src/features/map/CityMapBase.jsx`、`src/styles/map.css`。
- mock 映射：`src/data/mockData.js` 中的 `coverTheme`。

## 5. 门店封面分类与用途

- `quiet-bar`：清吧；雨夜窗光、克制暖光、安静聊天感。
- `board-game`：桌游/密室；桌面、纸牌、骰子和安静室内结构。
- `ktv`：KTV；帘幕、声波、麦克风轮廓，不做夜店霓虹。
- `tea-house`：茶馆；茶汽、水纹、靛蓝和山线。
- `night-food`：宵夜/夜食；暖灯、街边遮棚、烟火气，不做饮酒营销。

封面角标为“临时氛围图”，明确不是商家现场照片。若后续 `coverImage` 加载失败，会降级为失败/待补资源槽位。

## 6. 地图纹理和点位视觉规则

- 地图底图保持低对比：街区、道路、水系、山线均为暗色结构。
- 普通点位使用中性点，今晚有局使用琥珀点和细外环，选中点使用桃红。
- 地图信息卡固定在底部，像城市信息卡，不使用后台弹窗风格。
- `MockMap` 只暴露 `points` 与 `onEnter`，未来可用真实地图 SDK 替换底层，不改上层页面。

## 7. 空状态插画规则

空状态插画在 `EmptyState` 中按语义低调渲染：

- 无会话：`message`。
- 无收藏：`favorite`。
- 无申请/无组局：`schedule`。

插画保持小尺寸、低对比，不做表情包或儿童卡通，不抢正文与操作入口。

## 8. 后续正式美术替换接口

- 替换 token：优先改 `src/styles/tokens.css`。
- 替换门店封面：给门店数据增加授权 `coverImage`。
- 替换临时封面主题：保留 `coverTheme` 字段，替换 `VenueCover` 内部渲染即可。
- 替换地图：保留 `MockMap` 的 `points` / `onEnter` 接口，替换 `CityMapBase` 或整个表现层。
- 替换图标：保留 `Icon name` 调用接口，替换注册表路径。

## 9. 禁止风格

- 禁止廉价夜店海报、猎艳软件、随机匹配感。
- 禁止大面积紫粉渐变、青绿霓虹描边、赛博网格、雷达扫描。
- 禁止伪造真实门店照片、真实认证、真实营业、人流或安全承诺。
- 禁止饮酒刺激、劝酒、灌酒、酒后驾驶暗示。

## 10. 临时资源清单

当前仍为临时版的资源：

- 五类 `coverTheme` 抽象封面。
- 地图街区/道路/水系/山线底图。
- 空状态插画。
- 类别图标与门店氛围图形。

这些资源只服务 0.2 原型发布，不代表最终品牌视觉。
