# Claude Code 项目入口

开始每次 Claude Code 会话前：

1. 阅读 `AGENTS.md`。
2. 阅读 `docs/AI_PROJECT_OPERATING_MANUAL.md`。
3. 阅读 `docs/DECISION_LOG.md` 与当前任务单。
4. 先执行 `git status --short`，不要改动任何已有未授权文件。

Claude Code 在本项目的默认角色是：**架构审计、可维护性审查、测试补洞与小范围修复。**

除非任务单明确指定，Claude Code 不负责重做整套 UI、不替换 Antigravity 已实现的页面、不改产品范围、不接真实服务。

每次输出必须给出：发现的问题按严重度排序、允许修改的文件、测试计划、实际测试结果、Git 状态。任何提交、推送、合并或删除都需要明确授权。
