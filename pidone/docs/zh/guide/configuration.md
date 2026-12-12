# 配置

## 模型

在 **设置 → 模型** 配置默认连接，以及可选的 Main、TaskLead、Worker 角色覆盖。同一机器同一用户的项目共享模型设置。Key 由本地服务端保存和使用，读取接口不返回已保存明文。修改只对后续从空闲开始的调用生效，不改变正在执行的调用。尚未启用全局模型设置时，已有明确配置且受支持的 Pi 模型仍可使用。

## 比较模型用量

打开「设置 → 模型 → 用量」，查看当前项目已记录的 Token 总量。总量大于零时，每个模型旁会显示占比条和百分比。展开模型行可查看各个 Task 和 Main 会话的用量明细。点击「刷新」更新统计，读取失败时可以点击「重试」。

## Skills 与记忆

在 **设置 → Skills** 创建或导入包含有效 `SKILL.md` 和支持文件的目录到用户级共享库。在 **设置 → Agent** 为当前项目的各角色选择 Skills；所有 Worker 共用 Worker 选择。导入不会自动分配。活动调用保持已接受的配置；正在被调用引用的 Skill 不能通过管理器修改或删除。

记忆库按角色分为 Project 和 Global 范围。你可以直接编辑；Main 提出的修改须由你明确确认。TaskLead 和 Worker 按需读取各自组。Task 保存的记忆快照只表示成功读取，不代表模型一定采纳。

## 数据与安全

项目登记、模型、Global 记忆和 Skills 位于 `~/.pidone/`；项目数据位于 `~/.pidone/projects/<ProjectID>/`，Task worktree 位于目标仓库的 `.pidone/worktrees/<TaskID>`。浏览器草稿和偏好独立保存。具体路径见[技术参考](../reference/)。

Worktree 和项目 Runtime **不是操作系统沙箱**：Agent 可以使用原生文件和命令。使用前请审阅权限、模型服务端点与材料。正常停服会停止受管理的预览，但保留文件与报告；服务重启后中断 Task 不会自动续跑。详见[上游使用指南](https://github.com/pphboy/pidone/blob/main/docs/usage.md)。
