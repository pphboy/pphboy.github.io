# 配置

首页齿轮打开「全局设置」。项目内的齿轮默认打开「项目设置 → 模型用量」，可在同一窗口切换项目设置和全局设置。

## 模型

在 **全局设置 → 模型** 配置默认连接，以及可选的 Main、TaskLead、Worker 角色覆盖。同一机器同一用户的项目共享模型设置。Key 由本地服务端保存和使用，读取接口不返回已保存明文。修改只对后续从空闲开始的调用生效，不改变正在执行的调用。尚未启用全局模型设置时，已有明确配置且受支持的 Pi 模型仍可使用。

也可以在 API Key 字段填入完整的环境变量引用，例如 `${OPENAI_API_KEY}`。PiDone 只保存引用，调用时从服务进程的环境读取值。请在启动 PiDone 的环境中设置变量，修改后重启服务。

## MCP 服务器

在 **全局设置 → MCP** 添加 STDIO 或 Streamable HTTP 服务器，或导入 `mcpServers` JSON。点击「测试连接」，核对本机程序或远程地址后再确认。STDIO 程序以当前用户的权限运行。测试只初始化连接、列出工具并关闭连接。

在 **项目设置 → Agent** 中为 Main、TaskLead 和 Worker 分别选择工具。默认无授权。勾选服务器只选择当前测试列出的工具，也可以逐项选择。保存后，新任务可在提案中缩小授权范围。也可以请 Main 管理 MCP，在原消息下的卡片分别确认测试和授权。 [MCP 使用指南](https://github.com/pphboy/pidone/blob/v0.13.0/docs/usage.md#mcp-服务器)

## 比较模型用量

打开「项目设置 → 模型用量」，查看当前项目已记录的 Token 总量。总量大于零时，每个模型旁会显示占比条和百分比。展开模型行可查看各个 Task 和 Main 会话的用量明细。点击「刷新」更新统计，读取失败时可以点击「重试」。

## Skills 与记忆

在 **全局设置 → Skills** 创建或导入包含有效 `SKILL.md` 和支持文件的目录到用户级共享库。在 **项目设置 → Agent** 为当前项目的各角色选择 Skills；所有 Worker 共用 Worker 选择。导入不会自动分配。活动调用保持已接受的配置；正在被调用引用的 Skill 不能通过管理器修改或删除。

记忆库按角色分为 Project 和 Global 范围。你可以直接编辑；Main 提出的修改须由你明确确认。TaskLead 和 Worker 按需读取各自组。Task 保存的记忆快照只表示成功读取，不代表模型一定采纳。

## 数据与安全

项目登记、模型、Global 记忆、Skills 和 MCP 服务器库 位于 `~/.pidone/`；项目数据位于 `~/.pidone/projects/<ProjectID>/`，Task worktree 位于目标仓库的 `.pidone/worktrees/<TaskID>`。浏览器草稿和偏好独立保存。具体路径见[技术参考](../reference/)。

Worktree 和项目 Runtime **不是操作系统沙箱**：Agent 可以使用原生文件和命令。使用前请审阅权限、模型服务端点与材料。正常停服会停止受管理的预览，但保留文件与报告；服务重启后中断 Task 不会自动续跑。详见[上游使用指南](https://github.com/pphboy/pidone/blob/v0.13.0/docs/usage.md)。
