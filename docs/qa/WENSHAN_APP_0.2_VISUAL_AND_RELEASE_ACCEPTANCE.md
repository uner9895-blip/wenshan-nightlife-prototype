# 文山夜生活 App 0.2 美术基础版与发布验收

日期：2026-06-29

## 1. 美术基础版验收项

- 已补齐统一 token：背景、表面、文字、行动色、信息色、可信度色、成功色、风险色、边框、阴影、圆角、间距、封面比例、安全区、底部导航高度、资源槽位状态。
- 已替换重复斜线封面：新增 `quiet-bar`、`board-game`、`ktv`、`tea-house`、`night-food` 五类临时抽象封面。
- 地图表现层已增强：低对比街区、道路、水系、山线，点位区分普通/今晚有局/选中。
- 发现页已补真实搜索与分类筛选。
- 门店详情、邀约、组局详情、消息、我的页面保持既有结构，仅做表现层与测试可达性增强。
- 空状态新增低调插画槽位：无会话、无收藏、无申请/组局。

## 2. 功能保护验收项

自动验证脚本 `node scratch/take_screenshots.js` 已覆盖：

- 发现搜索。
- 发现分类筛选。
- 地图默认进入。
- 地图点位点击。
- 地图进入门店详情。
- 门店收藏。
- 我的收藏同步。
- 门店进入组局详情。
- 申请组局。
- `?debug=1` 模拟同意。
- 已通过后进入聊天。
- 本地消息发送。
- 安全操作入口。
- 拉黑并退出。
- 发起组局。
- 邀约列表同步。
- 我的发起组局同步。
- 默认页面不显示调试台。
- `?debug=1` 调试台可用。

## 3. 截图路径

430 固定发布截图：

- `docs/qa/screenshots/mobile/discovery.png`
- `docs/qa/screenshots/mobile/map.png`
- `docs/qa/screenshots/mobile/map_selected.png`
- `docs/qa/screenshots/mobile/store_detail.png`
- `docs/qa/screenshots/mobile/invitation_list.png`
- `docs/qa/screenshots/mobile/gathering_detail.png`
- `docs/qa/screenshots/mobile/messages_empty.png`
- `docs/qa/screenshots/mobile/approved_chat.png`
- `docs/qa/screenshots/mobile/my_center.png`
- `docs/qa/screenshots/mobile/create_gathering.png`
- `docs/qa/screenshots/mobile/application_sheet.png`
- `docs/qa/screenshots/mobile/block_exit_sheet.png`

多宽度真实视口截图：

- 360px：`docs/qa/screenshots/mobile/360/discovery.png`、`map.png`、`store_detail.png`、`invitation_list.png`、`gathering_detail.png`、`messages_empty.png`、`my_center.png`
- 390px：`docs/qa/screenshots/mobile/390/discovery.png`、`map.png`、`store_detail.png`、`invitation_list.png`、`gathering_detail.png`、`messages_empty.png`、`my_center.png`
- 430px：`docs/qa/screenshots/mobile/430/discovery.png`、`map.png`、`store_detail.png`、`invitation_list.png`、`gathering_detail.png`、`messages_empty.png`、`my_center.png`

历史兼容地图截图：

- `docs/qa/screenshots/mobile/map_mobile_360.png`
- `docs/qa/screenshots/mobile/map_mobile_390.png`
- `docs/qa/screenshots/mobile/map_mobile_430.png`

自动验证证据：

- `docs/qa/dev/dev_verification.png`

## 4. build / lint 结果

- `npm run build`：通过。
- `npm run lint`：通过，返回码 0；仍有既有 Fast Refresh / Hook dependency warning，未作为 0.2 发布阻断。

## 5. 自动化流程结果

- `node scratch/take_screenshots.js`：通过。
- 自动链路结果：`data-verification-status="passed"`。
- Edge 输出本机扩展注册表缺失噪声，不影响脚本退出码与页面验证结果。

## 6. Git commit hash

- Claude 技术基线提交：`b8f0fcf refactor: checkpoint 0.2 interactive prototype foundation`。
- Codex 美术基础提交：本文件所在的 `style: add 0.2 interim visual foundation` 提交；精确 hash 见最终发布报告或 `git log --oneline -2`。

## 7. GitHub Pages 发布地址

发布地址：

`https://uner9895-blip.github.io/wenshan-nightlife-prototype/`

本文件记录发布目标地址；实际 Pages 更新状态以 push 后最终报告为准。

## 8. 已知限制

- 当前仍为本地 mock 原型，不代表真实门店、真实经营状态、真实安全设施或真实组局。
- 门店封面均为临时抽象氛围图，不是授权现场照片。
- 地图是模拟地图，不接真实地图 SDK。
- `lint` 有既有 warning，但命令返回 0。
- Edge headless 日志会输出本机浏览器扩展缺失噪声。

## 9. 当前仍未接入的真实能力

- 真实账号、登录、实名、人脸、手机号。
- 真实定位、用户距离、轨迹、通讯录。
- 真实聊天服务、真实后端、真实地图 SDK。
- 支付、团购、退款、会员充值。
- 真实商家认证、实时人流、官方合作承诺。
