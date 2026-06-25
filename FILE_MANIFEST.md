# 原型文件清单 (FILE_MANIFEST)

本清单罗列了“文山夜生活导航与安全社交 App” 0.1.5 验收包内的全部文件。交付压缩包中必须实际包含且仅包含以下项，用作审计。

---

## 1. 项目基础及配置文件

| 序号 | 相对路径 | 文件用途 |
| :--- | :--- | :--- |
| 1 | `AGENTS.md` | 自定义 Agent 行为、核心理念、开发工作流与输出规范定义文件。 |
| 2 | `CLAUDE.md` | 本地开发指南与命令快速参考。 |
| 3 | `.gitignore` | 配置 Git 忽略规则，确保无 `node_modules` 及 `dist` 等构建残留被提交。 |
| 4 | `package.json` | 声明项目基本元数据、构建脚本及 React/Vite 依赖。 |
| 5 | `package-lock.json` | 锁定依赖的精确版本。 |
| 6 | `vite.config.js` | Vite 运行与打包环境配置文件。 |
| 7 | `index.html` | 原型的基础 HTML 宿主页面。 |
| 8 | `README_REVIEW.md` | 供产品审计与合规评估使用的原型验收说明书。 |
| 9 | `FILE_MANIFEST.md` | 本交付文件清单说明（与 ZIP 内文件完全一致）。 |

---

## 2. 核心源码文件清单 (`src/`)

| 序号 | 相对路径 | 文件用途 |
| :--- | :--- | :--- |
| 10 | `src/main.jsx` | 原型的主程序入口，渲染 `App` 根组件并挂载宿主节点。 |
| 11 | `src/App.jsx` | 整个原型的主状态分发与视图路由中心，管理演示夹具与自动验证并带有喀斯特山脊线，Header 集成警告 Chip。 |
| 12 | `src/index.css` | 整个原型的全局 CSS 设计系统，定义了 #0B0C10 与 #121824 视觉色调、玻璃微光卡片、地图抽屉卡和自适应布局样式。 |
| 13 | `src/data/mockData.js` | 本地模拟数据集，包含 15 家带标记演示门店、8 条多类型组局及协调消息初始状态（已清除 Emoji）。 |
| 14 | `src/components/BottomNav.jsx` | 底部导航组件（已替换 Emoji 为线性 SVG 矢量图标）。 |
| 15 | `src/components/Modal.jsx` | 模态弹窗组件（已用线性 SVG 关闭按钮）。 |
| 16 | `src/components/DemoConsole.jsx` | 开发调试控制台组件，实现模拟审批与 UI 极速自测试日志输出（版本号升级为 0.1.5）。 |
| 17 | `src/components/StoreCover.jsx` | 门店氛围背景 SVG 渲染组件，为清吧、桌游、KTV、茶馆、排档提供独立视觉氛围。 |
| 18 | `src/views/DiscoveryView.jsx` | 发现首页视图，展示门店列表、氛围标签，支持按品类及商圈过滤。 |
| 19 | `src/views/MapView.jsx` | 模拟地图探索页视图，重绘夜色街区与虚拟河道图，门店 Pin 使用发光菱形边框+同心圆，优化底部抽屉。 |
| 20 | `src/views/InvitationView.jsx` | 同城公开邀约列表视图，重构卡片信息层级（8项优先级），支持发起新组局及按活动品类筛选。 |
| 21 | `src/views/StoreDetailView.jsx` | 门店详情视图，展示门店脱敏信息、安全规则警示及活动列表。 |
| 22 | `src/views/CreateGatheringView.jsx` | 发起组局视图，包含选择演示门店及安全社交守则确认（已清除 Emoji）。 |
| 23 | `src/views/GatheringDetailView.jsx` | 组局详情视图，展示组局条件、成员及安全社交公约（已清除 Emoji）。 |
| 24 | `src/views/MessagesView.jsx` | 消息视图，展示已同意会话、受控聊天及安全拉黑（已清除 Emoji，头像改为 SVG 矢量人像）。 |
| 25 | `src/views/MyCenterView.jsx` | 我的与安全中心整合视图，展示申请状态、我的发布、收藏门店。安全保障折叠为平排短句卡片，去宣传单感。 |

---

## 3. 自动化验证与设计资产 (`scratch/` 与 `docs/`)

| 序号 | 相对路径 | 文件用途 |
| :--- | :--- | :--- |
| 26 | `scratch/take_screenshots.js` | 自动化截图脚本，支持自动起停开发服务器、127.0.0.1 端口检测及演示夹具截图（已修改版本日志为 0.1.5）。 |
| 27 | `docs/UI_VISUAL_MASTER_SPEC_v1.md` | 视觉大一统设计系统主规格说明书。 |
| 28 | `docs/DECISION_LOG.md` | 项目决策日志，记录每次架构改动与文案优化的背景与原由。 |
| 29 | `docs/qa/0.1.5-visual-walkthrough.md` | 本地点击流程 0.1.5 最终视觉精修与自动点击流 Walkthrough 验证报告。 |
| 30 | `docs/qa/screenshots/mobile/discovery.png` | 移动端产品截图：发现页首页。 |
| 31 | `docs/qa/screenshots/mobile/map.png` | 移动端产品截图：平面夜景蜡染地图。 |
| 32 | `docs/qa/screenshots/mobile/invitation_list.png` | 移动端产品截图：同城公开邀约列表。 |
| 33 | `docs/qa/screenshots/mobile/store_detail.png` | 移动端产品截图：门店详情。 |
| 34 | `docs/qa/screenshots/mobile/gathering_detail.png` | 移动端产品截图：组局详情。 |
| 35 | `docs/qa/screenshots/mobile/application_sheet.png` | 移动端产品截图：加入申请 Bottom Sheet 弹窗。 |
| 36 | `docs/qa/screenshots/mobile/create_gathering.png` | 移动端产品截图：发起新组局。 |
| 37 | `docs/qa/screenshots/mobile/approved_chat.png` | 移动端产品截图：临时协调会话窗口。 |
| 38 | `docs/qa/screenshots/mobile/block_exit_sheet.png` | 移动端产品截图：会话内拉黑退出确认弹窗。 |
| 39 | `docs/qa/screenshots/mobile/my_center.png` | 移动端产品截图：我的与安全中心。 |
| 40 | `docs/qa/dev/dev_verification.png` | 开发者验证截图：网页自动验证流程完成状态的全景截图。 |
