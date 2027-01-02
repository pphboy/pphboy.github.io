# 技术参考

本参考介绍 PiDone 的运行环境、存储位置和输入范围。

## Runtime 与存储

| 项目 | 位置或行为 |
| --- | --- |
| 本机入口 | `http://127.0.0.1:14310`；可通过 `--port <port>` 修改 |
| 项目登记 | `~/.pidone/projects.sqlite` |
| 模型 | `~/.pidone/model-settings.sqlite` |
| Global 记忆 | `~/.pidone/memory.sqlite` |
| 共享 Skills | `~/.pidone/agent-resources/skills/` |
| MCP 服务器库 | `~/.pidone/mcp/servers.sqlite` |
| 项目 MCP 授权 | `~/.pidone/projects/<ProjectID>/mcp-grants.sqlite` |
| 项目数据 | `~/.pidone/projects/<ProjectID>/` |
| Task worktree | 目标仓库的 `.pidone/worktrees/<TaskID>` |
| 服务诊断 | `~/.pidone/logs/` |

Task 状态和公开事件保存在 SQLite；需求和清单属于 OpenSpec 工件，原始模型上下文属于 Pi SDK SessionManager。浏览器偏好与草稿独立保存。

## 输入与边界

每条 Chat 消息最多接受 5 个 PNG、JPEG、WebP 或 UTF-8 文本／代码附件：单张图片最多 5 MiB，单个文本最多 1 MiB，总计最多 10 MiB。图片需要支持视觉的模型；不支持 PDF、Office 和压缩包。未发送文件仅保留在当前页面。

PiDone 使用系统 Git，并读取适用的用户和仓库配置、hooks 与凭据助手。Worktree 隔离不是安全沙箱。模型连接会向所配置的服务发送请求。关闭标签页不会停止执行；重启服务不会自动恢复中断 Task。

## 导出任务执行记录

本地 Chat、执行日志和原型可能保留用户、Agent 或工具写入的敏感文字。PiDone 会保护模型报错中的认证信息。

打开「项目设置 → 导出任务」进入「任务执行记录」。选好任务后点击「导出 ZIP」。导出副本会遮盖与导出开始时已保存的模型 Key 匹配的文字，跳过的材料列在 `missing-files.txt` 中。分享前请检查压缩包，尤其留意旧 Key 和截图中的可见文字。

## 源码文档

- [README](https://github.com/pphboy/pidone/blob/v0.18.0/README.zh-CN.md) 和[使用指南](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.md)
- [Harness](https://github.com/pphboy/pidone/blob/v0.18.0/docs/harness.md)、[打包与验收](https://github.com/pphboy/pidone/blob/v0.18.0/docs/validation.md)

按[安装指南](../guide/installation)使用 `npx` 启动 PiDone。
