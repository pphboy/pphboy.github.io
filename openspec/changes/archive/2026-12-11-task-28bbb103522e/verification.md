# PiDone 官网验收记录

## 实际候选结果

- Node.js 24.2.0、pnpm 10.31.0；独立 VitePress 1.6.4，锁定依赖安装通过。
- 两套语言共 16 个 Markdown 页面；源页面、资源、生产 HTML 链接和锚点检查通过。
- 生产构建成功；共享 scoped publisher 的 9 项临时本地 Git 回归全部通过。独立 GitHub Actions 工作流经配置审查：PR 不发布，main 发布保留既有 branch-based Pages 设置。本次没有运行远端发布工作流。
- 最终 CSS 和浏览器脚本修正后，2026-12-11 实际 loopback 生产预览的英文/中文 × 1440×900/390×844 四组 Chromium 回归全部通过（Worker `W-839c9a31f39c`，退出码 0）。包括模拟 1/8→8/8、计时和验证日志、重跑、运行中重置、离页清理、五阶段键盘选择、真实剪贴板、导航、直接深链接、桌面及移动搜索和语言切换。仅允许本站 GET 静态请求；无控制台、页面或异常资源请求错误。
- 人工复审最终生产截图：英中桌面首屏完整呈现看板免责声明和重置按钮；移动端保留模拟标识并可滚动阅读。指南截图等待真实文档标题、字体和图像就绪后捕获，已修复 SPA 切换时序导致旧页面截图的问题。四组视口各保存 hero、bento、lifecycle、full、guide，共 20 张 PNG；Task 附件 `site-review/production/`，不纳入源码提交。
- 官方 Logo SHA-256 与产品应用素材一致。三张真实产品截图来自独立合成 fixture；出处、产品事实及公开入口核验分别见 `pidone/screenshots.md` 和 `pidone/SOURCES.md`。未经认证的仓库、发行及标签查询返回 404，网页请求超时；未声称存在公开发行资产。最终复核上游 clean commit `cc137591c61ff1e67582845574d190001a88ee25`，本任务未修改产品源码。

## 保护与交接

- 整合前实测原仓库 HEAD `cc8358690881b3629c1e8b25f32485c6462416b6`；基线记录的 89 个已有修改/未跟踪文件内容及模式全部未变，原暂存区 diff 未变。
- 变更范围限于 `pidone/`、`.github/workflows/pidone.yml`、共享发布脚本及测试、当前 OpenSpec 工件。无博客/Piwork 内容修改，无依赖目录、生成 HTML 或私有基线记录入库。
- 本地运行、重现检查、维护、发布及回退操作见 `pidone/README.md`。生产预览已通过独立 loopback 浏览器回归；最终整合与实际交付入口由 Task Runtime 保存版本绑定的验证记录。
- 仅授权本地整合，未推送 main 或 gh-pages，也未修改 Pages 设置；目标公开 URL 尚未由本任务上线。
