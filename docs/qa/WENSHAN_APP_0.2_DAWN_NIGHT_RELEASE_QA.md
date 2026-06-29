# 文山夜生活 App 0.2 晨山初醒 / 月下夜航发布 QA

日期：2026-06-29

## 1. build / lint 结果

- `npm run build`：通过。
- `npm run lint`：通过，返回码 0。
- 已知 lint warning：既有 Fast Refresh / Hook dependency warning 仍存在；新增 `AppearanceContext.jsx` 也触发同类 Fast Refresh warning，不阻断发布。

## 2. 自动化结果

- `node scratch/take_screenshots.js`：通过。
- 默认页面：检测到 `prototype-ready`；未显示 Demo 调试台。
- `?debug=1`：Demo 调试台可用，检测到 `data-testid="demo-approve-btn"`。
- 自动点击流：通过，检测到 `data-verification-status="passed"`。
- Edge headless 输出本机扩展注册表缺失与 fallback task provider 噪声；脚本退出码为 0，不影响页面断言。

## 3. day / night / auto 验证

- `?theme=day`：通过，DOM 包含 `data-theme="day"` 与 `data-theme-preference="day"`。
- `?theme=night`：通过，DOM 包含 `data-theme="night"` 与 `data-theme-preference="night"`。
- `?theme=auto`：通过，DOM 包含 `data-theme-preference="auto"`；实际 `data-theme` 按访问时间解析。
- URL theme 覆盖未写入业务状态；手动外观偏好独立保存到 `wenshan02:appearancePreference`。

## 4. 功能保护结果

自动点击流覆盖并通过：

- 发现搜索与分类筛选。
- 地图打开不黑屏、点位可点击、地图进入门店详情。
- 门店收藏与“我的”收藏同步。
- 门店进入组局详情、申请加入。
- `?debug=1` 审批模拟。
- 通过后进入受控聊天、本地文字消息发送。
- 安全操作入口、拉黑并退出。
- 发起组局、邀约列表同步、“我的”发起组局同步。
- 默认不显示调试台，`?debug=1` 显示调试台。

## 5. 360 / 390 / 430 验证

- 360px：`docs/qa/screenshots/dawn-night/responsive/360/day_discovery.png`、`docs/qa/screenshots/dawn-night/responsive/360/night_map.png`。
- 390px：`docs/qa/screenshots/dawn-night/responsive/390/day_invitation.png`、`docs/qa/screenshots/dawn-night/responsive/390/night_map_selected.png`。
- 430px：`docs/qa/screenshots/dawn-night/responsive/430/day_my_center.png`、`docs/qa/screenshots/dawn-night/responsive/430/night_approved_chat.png`。
- 历史兼容地图宽度截图已更新：`docs/qa/screenshots/mobile/map_mobile_360.png`、`map_mobile_390.png`、`map_mobile_430.png`。

## 6. 截图路径

白天：

- `docs/qa/screenshots/dawn-night/day/discovery.png`
- `docs/qa/screenshots/dawn-night/day/map.png`
- `docs/qa/screenshots/dawn-night/day/map_selected.png`
- `docs/qa/screenshots/dawn-night/day/store_detail.png`
- `docs/qa/screenshots/dawn-night/day/invitation_list.png`
- `docs/qa/screenshots/dawn-night/day/my_center.png`

夜晚：

- `docs/qa/screenshots/dawn-night/night/discovery.png`
- `docs/qa/screenshots/dawn-night/night/map.png`
- `docs/qa/screenshots/dawn-night/night/map_selected.png`
- `docs/qa/screenshots/dawn-night/night/store_detail.png`
- `docs/qa/screenshots/dawn-night/night/invitation_list.png`
- `docs/qa/screenshots/dawn-night/night/messages_empty.png`
- `docs/qa/screenshots/dawn-night/night/approved_chat.png`
- `docs/qa/screenshots/dawn-night/night/my_center.png`

兼容旧报告路径的夜间截图：

- `docs/qa/screenshots/mobile/discovery.png`
- `docs/qa/screenshots/mobile/map.png`
- `docs/qa/screenshots/mobile/map_selected.png`
- `docs/qa/screenshots/mobile/store_detail.png`
- `docs/qa/screenshots/mobile/invitation_list.png`
- `docs/qa/screenshots/mobile/gathering_detail.png`
- `docs/qa/screenshots/mobile/messages_empty.png`
- `docs/qa/screenshots/mobile/approved_chat.png`
- `docs/qa/screenshots/mobile/my_center.png`

自动验证证据：

- `docs/qa/dev/dev_verification.png`

## 7. 已知限制

- 当前仍为本地 mock 原型，不代表真实门店、真实营业状态、真实安全设施或真实运营能力。
- 门店封面与山城背景均为原创抽象氛围图，不是授权现场照片。
- 地图是模拟地图，不接真实地图 SDK，不表达真实位置、距离或轨迹。
- 未接入真实账号、支付、真实定位、真实即时聊天、实名、人脸、实时人流、商家认证、官方合作。
- `docs/DECISION_LOG.md` 按任务要求未修改；历史 0.1.4 文档仍记录旧视觉方向，本次以 `docs/design/WENSHAN_DAWN_NIGHT_VISUAL_MOTHERBOARD_V1.md` 为视觉母板说明。

## 8. Git 与公网地址

- 目标提交信息：`feat: implement dawn-to-night visual motherboard`。
- Git commit hash：提交后以 `git log -1 --oneline` 和最终报告为准。
- GitHub Pages 公网地址：`https://uner9895-blip.github.io/wenshan-nightlife-prototype/`
- 主题测试地址：
  - `https://uner9895-blip.github.io/wenshan-nightlife-prototype/?theme=day`
  - `https://uner9895-blip.github.io/wenshan-nightlife-prototype/?theme=night`
  - `https://uner9895-blip.github.io/wenshan-nightlife-prototype/?theme=auto`
