# 技术参考

本参考基于已检查的产品源码，并非公开发行承诺。上游链接指向已记录的仓库，需要相应权限；公开可访问性未验证。

## Runtime 与存储

| 项目 | 位置或行为 |
| --- | --- |
| 本机入口 | `http://127.0.0.1:4310`；可通过 `--port <port>` 修改 |
| 项目登记 | `~/.pidone/projects.sqlite` |
| 模型 | `~/.pidone/model-settings.sqlite` |
| Global 记忆 | `~/.pidone/memory.sqlite` |
| 共享 Skills | `~/.pidone/agent-resources/skills/` |
| 项目数据 | `~/.pidone/projects/<ProjectID>/` |
| Task worktree | 目标仓库的 `.pidone/worktrees/<TaskID>` |
| 服务诊断 | `~/.pidone/logs/` |

Task 状态和公开事件保存在 SQLite；需求和清单属于 OpenSpec 工件，原始模型上下文属于 Pi SDK SessionManager。浏览器偏好与草稿独立保存。

## 输入与边界

每条 Chat 消息最多接受 5 个 PNG、JPEG、WebP 或 UTF-8 文本／代码附件：单张图片最多 5 MiB，单个文本最多 1 MiB，总计最多 10 MiB。图片需要支持视觉的模型；不支持 PDF、Office 和压缩包。未发送文件仅保留在当前页面。

内置 Git 仍读取适用的用户和仓库配置、hooks 与凭据助手。Worktree 隔离不是安全沙箱。模型连接会向所配置的服务发送请求。关闭标签页不会停止执行；重启服务不会自动恢复中断 Task。

## 源码文档

- [README](https://github.com/pphboy/pi-done/blob/main/README.md) 和[使用指南](https://github.com/pphboy/pi-done/blob/main/docs/usage.md)
- [Harness](https://github.com/pphboy/pi-done/blob/main/docs/harness.md)、[发行说明](https://github.com/pphboy/pi-done/blob/main/docs/git-distribution.md)与[验证指南](https://github.com/pphboy/pi-done/blob/main/docs/validation.md)

所有源码链接均需要相应权限；公开访问和可下载资产均未验证。更新本参考前请核对当前上游说明。从[安装](../guide/installation)开始。
