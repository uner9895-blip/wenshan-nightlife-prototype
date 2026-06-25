# 文山夜生活 App：AI 协作启动包

## 放置方式
将本压缩包解压到你的 Git 项目根目录：

- `AGENTS.md`：给 Codex 与 Antigravity 的根目录规则。
- `CLAUDE.md`：给 Claude Code 的项目规则入口。
- `docs/AI_PROJECT_OPERATING_MANUAL.md`：完整项目使用说明书。
- `docs/AI_RESEARCH_PROMPTS.md`：四个思考模型的分工提示词。
- `docs/templates/TASK_BRIEF_TEMPLATE.md`：每次交给代码代理前填写的任务单模板。
- `docs/templates/UI_MASTER_BRIEF_TEMPLATE.md`：交给 Claude Design / Gemini 的视觉母板简报。
- `docs/DECISION_LOG.md`：只记录已经确定的决定。

## 第一次使用顺序
1. 用 Git 初始化项目并创建远程仓库。
2. 将本包放到项目根目录后，先提交一次“项目规则基线”。
3. 在 Antigravity 中打开整个项目目录，而不是只打开一个子文件夹。
4. 先让 Antigravity 仅读取 `AGENTS.md`、`docs/AI_PROJECT_OPERATING_MANUAL.md` 与任务单，输出实施计划；不要直接让它写代码。
5. 你只确认三次：产品边界/视觉母板、实施计划、最终截图与试玩结果。

## 重要原则
- 同一个任务只有一个代码执行者。
- 主分支不允许 AI 直接写入。
- 不把 API Key、密码、身份证、人脸、真实手机号或生产数据库凭据交给任何代理。
- 0.1 原型只使用本地模拟数据，不接真实支付、真实聊天、真实定位、真实身份核验或真实陌生人社交。
