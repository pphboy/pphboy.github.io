# 快速上手

## 1. 准备并登记项目

按照[安装](./installation)启动 PiDone。在项目控制面板添加实际本机 Git 仓库根目录，而不是 PiDone 数据目录。没有初始提交或 `openspec/config.yaml` 的仓库可以登记，但创建 Task 前必须具备二者。按照项目的 OpenSpec 配置方式准备，不要覆盖已有配置。

## 2. 连接模型

打开 **全局设置 → 模型**，添加 Anthropic 或 OpenAI 兼容连接，填写 HTTP(S) API 地址、API Key 和模型 ID。第一条连接成为 Main、TaskLead、Worker 的默认模型，也可分别覆盖。「测试连接」发送一次短请求，并不能证明工具、图片或 Thinking 能力。模型请求使用配置的网络服务。详见[配置](./configuration)。

## 3. 执行前评审

告诉 Main 要修改什么、有哪些约束以及如何验证。审阅范围并选择拟提案；检查发布的 OpenSpec 工件，再明确选择「创建并执行」。仅讨论不代表授权实施。PiDone 先准备 Task 工作区，交接所评审的版本，再发布卡片。

## 4. 跟进成果

打开 Task 卡片查看 TODO、团队与公开日志。交付后从发起的 Main 会话打开链接，核对实际成果和证据。参见[工作流程](./workflow)与[工作台](./workbench)。官网演示仅供说明，不是真实 Task。
