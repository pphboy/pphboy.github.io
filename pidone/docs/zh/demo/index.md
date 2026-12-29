# 产品演示

以下七张截图来自 PiDone 0.16.0 的英文界面。Notebook 看板使用示例任务和日志。保存搜索的验收使用临时 Git 仓库和受控执行，实际运行了测试及浏览器检查。模型地址为示例，未调用真实模型。

## 任务看板与 Main 会话

在同一窗口讨论新需求，查看正在实施、待审核和已完成的任务。

![任务看板与 Main 会话](/screenshots/board.png)

## 审阅 OpenSpec 提案

阅读保存搜索的清单。创建任务前，勾选「合并前需要人工验收」即可先试用。

![审阅 OpenSpec 提案](/screenshots/planning.png)

## 验收候选版本

在验收页核对 v1 的测试和 Chromium 检查，再点击「打开预览」。

![验收候选版本](/screenshots/review.png)

## 在独立预览页试用

刷新后重新打开「Launch onboarding」，找回搜索词、Launch 标签和两条匹配的笔记。此时 v1 仍待审核。

![在独立预览页试用](/screenshots/preview.png)

## 团队与公开执行日志

另一个搜索与标签任务中，Index 和 Filters 分别负责索引和筛选。点击日志查看完整命令和输出。

![团队与公开执行日志](/screenshots/team.png)

## 全局设置与角色模型

示例中，Main 使用 GPT，TaskLead 使用 Claude，Worker 使用 DeepSeek。

![全局设置与角色模型](/screenshots/settings.png)

## 删除模型前检查角色分配

删除仍分配给 Worker 的模型时，PiDone 提示先调整角色分配。

![删除模型前检查角色分配](/screenshots/confirmation.png)

按照[快速上手](../guide/quick-start.md)在本机运行 PiDone。也可在[首页](../)模拟任务流程。
