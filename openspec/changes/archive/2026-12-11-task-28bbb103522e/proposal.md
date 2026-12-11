# Proposal

## Why

PiDone 已具备本机多项目开发、分角色工程执行和验证交付能力，但当前博客域名下没有独立产品介绍与使用文档。新增官网，让开发者直观体验工作流程、核对系统边界，并按真实的安装方式开始使用。

## What Changes

- 在 `pidone/` 新建独立 VitePress 子站，与 `piwork/` 同级；提供英文默认 `/pidone/` 和简体中文 `/pidone/zh/` 的首页与核心使用文档。
- 采用用户选定的 `pidone-swiss-precision-v1` 原型及 Swiss Precision Engineering × Tactile Pixel Craft 风格：浅色细线网格、紧凑工程数据、像素 Agent、明确的上手入口。
- 实现可重播/重置的任务看板模拟、可选择阶段的执行生命周期工件展示；所有示例数据明确标识，不连接实际模型或执行工程命令。
- 根据真实 PiDone 文档和当前实现整理双语指南、技术参数、安装与产品演示；未知发行状态不虚构下载入口。
- 扩展现有 Pages 发布边界，保护 `piwork/` 和 `pidone/` 两个子站；新增独立 PiDone CI/部署流程及本地隔离测试。
- 验证桌面、移动端、双语深链接、交互和构建，交付可运行本地预览及维护说明。

## Capabilities

### New Capabilities

- `pidone-website`: PiDone 双语官网、产品交互演示、准确使用文档和独立站点构建。
- `scoped-pages-deployment`: 保护博客与两个产品子站的发布边界、独立自动化与并发安全推送。沿用现有已完成 `add-piwork-website` change 的 capability 名称；当前正式 `openspec/specs/` 尚无该基线，因此作为完整 ADDED 规格纳入，保留已有 Piwork 发布要求并扩展到 PiDone。

### Modified Capabilities

无已落入正式规格目录的 capability。

## Impact

新增 `pidone/`、`.github/workflows/pidone.yml`；最小扩展 `piwork/scripts/deploy.mjs` 及 `deploy.test.mjs` 等必要共享发布入口。保留现有博客、Piwork 页面与未提交改动，不修改 PiDone 产品仓库、Pages 设置，不主动推送或部署远程站点。独立维护依赖与锁文件，不将构建产物、依赖目录纳入提交。
