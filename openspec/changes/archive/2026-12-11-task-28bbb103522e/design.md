# Design

## Context

仓库根目录是 Hexo 博客；`piwork/` 已用 VitePress 1.6.4 独立构建，工作流仅发布该子树。博客通过 `scripts/pages-deployer.js` → `piwork/scripts/hexo-deployer.cjs` → `piwork/scripts/deploy.mjs` 发布。目前脚本只允许 `blog`/`piwork`，保护路径缺少 `pidone`。现有大量 Piwork 工作区修改未提交，不属于本 change；任务工作区以 Git 提交为基础，整合时必须保护原工作区。

用户已经选择官网原型 `sessions/S-87e5ff4b77af/attachments/pidone-swiss-precision-v1/`（评审消息 msg-6f5b040ae7dd）。该附件只用于视觉、文字层级与交互参照，不直接复制为生产实现。产品事实来源为 `/home/p/Project/pi-done`，调查时 HEAD `68375f77fe9cff3420f64adfb9822bcb4ba0e654`，远端 `git@github.com:pphboy/pi-done.git`，未见本地 tag；实际公开发行/下载须实施时核实。产品目录作为只读素材及事实参考。

## Goals / Non-Goals

**Goals:**
- 使用可独立维护的静态子站和组件共享两种语言的首页、交互状态及文档导航。
- 复用已评审交互与品牌，确保移动端可操作，发布边界可通过真实本地 Git 测试验证。
- 用明确的产品事实来源、可复验检查和实际运行入口支撑交付。

**Non-Goals:**
- 修改 PiDone 产品源码、博客文章、Piwork 产品页面或样式；重新组织现有多站点架构；发布新的 PiDone 发行包。
- 将官网模拟器连接真实任务、CLI、文件系统、模型或用户数据；主动上线、推送分支或改 Pages 配置。

## Decisions

### 1. Independent VitePress site

采用与 Piwork 同类的 VitePress 静态文档框架，独立 `pidone/package.json`、`pnpm-lock.yaml`、`docs/.vitepress/`、README 和脚本；使用兼容的锁定版本（优先沿用已验证的 VitePress 1.6.4），Node/pnpm 版本明确。配置 `base: '/pidone/'`、root/zh locales、同构文档导航及本地搜索。首页使用专用 Vue 组件、站内共享设计 tokens，文档复用框架的导航、目录、搜索、代码复制及响应式行为。所有 Logo、资源、站内链接使用 base-aware 路径，确保开发、预览、静态部署一致。相比 Hexo 内嵌页面或新建单页框架，文档组织与部署维护成本更低，又不依赖 Piwork 的未提交主题。

建议内容结构（英文和 zh 对应路径，具体命名以可用深链接为准）：
- `index.md`：产品首页。
- `guide/installation.md`、`guide/quick-start.md`：平台、前置条件、安装/启动、添加项目、配置模型、首次 Task。
- `guide/workflow.md`、`guide/workbench.md`：Main 评审、TaskLead/Workers、公开进度/日志、任务演进、验证与交付。
- `guide/configuration.md`：项目与模型、角色与 Skills、记忆、数据位置及边界。
- `demo/index.md`：真实工作台截图、示例操作过程和模拟与真实运行的区别。
- `reference/index.md`：技术规格、运行边界、真实上游文档/规格入口。

### 2. Design system and interaction

依照已评审附件而非通用营销模板：最大 1152px 的居中细线架构，背景 `#F7F8FA`、表面 `#FFFFFF`/`#F1F3F6`、边框 `#E5E7EB`/`#EEF0F3`、阴影 `0 1px 2px rgba(16,24,40,.04)`，正文 `#111827`/`#4B5563`；使用 Inter/Geist Sans 与中文系统字体回退，JetBrains Mono/Geist Mono 等宽工程数字，状态与进度采用 `#10B981`/`#059669`，分类使用用户指定低饱和 pastel pill。字体优先可靠本地/自托管或系统回退，不以外部字体网络为运行前提。官方 Logo 及真实机器人像素 SVG 视觉，头像 20–28px、无内嵌字。

粘性导航、居中高密度 Hero 和完整交互看板；四大能力 Bento；五阶段可点击时间线；四列技术规格；最小安装与页脚。移动端将同一看板状态列和网格调整为纵向可读布局，保留模拟按钮、文档/语言入口及搜索。固定浅色主题。关注标题层级、键盘、可见焦点、活动状态、减少动画设置、合理文本对比。控制界面密度但不依赖过小字号。

任务演示采用有限、纯客户端状态模型：一个固定示例 Task，初始 1/8；启动转运行，按阶段增加进度、更新 CLI 示例与计时；只有模拟的验证及整合完成才达 8/8 和 Completed；重置/重跑清理之前计时器，组件卸载亦清理，运行中避免重复启动。保留完整足够的模拟检查输出或最近日志，并清楚标注 Simulation/Sample。生命周期使用与语言无关的阶段 ID 和本地化工件说明，不接真实后端。用框架站内搜索或清晰可操作的等效搜索，代码复制反馈真实。这些交互可用浏览器自动化复验，不需要测试模型。

### 3. Product-grounded content

先读取 PiDone 的 README、`docs/usage.md`、`docs/harness.md`、`docs/git-distribution.md`、`docs/validation.md` 和相关 `openspec/specs/`，在实现记录中标注参考源码版本。公开仓库入口使用实际 remote 事实，公开可用性和 release/下载资产以可获得证据为准；未知时展示源码启动 `pnpm install`、`pnpm build`、`pnpm start`、入口 `http://127.0.0.1:4310` 及真实前置要求。区分发行包启动命令与源码方式，避免声称已有公开包。使用官方 `docs/assets/pidone-logo.jpg` 或 `src/web/assets/pidone-logo.png`。可从产品现有浏览器测试/隔离服务获取受控截图，确保无私人项目/密钥；禁止把测试 fixture 输出当成真实交付。内容说明共享 Task Worktree、任务检查项来源、模型请求依赖 provider、恢复限制等实际责任边界；不作“确定性模型结果”“全量日志/完全隔离”等过度保证。

### 4. Shared scoped publisher with minimal change

复用 `piwork/scripts/deploy.mjs`，扩展 allowlist/子站同步和 staged path guard，添加 `pidone` 到 `protectedNames`，同时保留原 `blog`、`piwork` 行为、独立 checkout 检查、三次重试和非 force push。不新写全量 Pages 覆盖脚本。现有 Hexo 入口保持兼容。针对两产品路径及博客保护，扩展 `piwork/scripts/deploy.test.mjs`，测试 fixture 先在临时本地 bare Git 仓库放入三站文件及托管控制，比较树对象/模式/内容，检查旧文件清除、无效输入、幂等、拒绝脏 checkout 和竞争推送。禁止测试连接真实 Pages。

新增 `.github/workflows/pidone.yml`，沿用现有 branch-based gh-pages 配置检查及 Pages build 请求/核验方式；PR 仅构建，main/手动触发按现有策略发布，构建产物仅进入 `pidone/`。PiDone workflow 监控 `pidone/**`、必要的共享脚本和自身配置，使用锁定依赖安装及部署测试。核对现有 Piwork workflow 对共享脚本的触发边界，在必要且不改变 Piwork 实际发布内容的情况下补足。保留 CNAME、.nojekyll，不改仓库 Pages 设置。独立部署命令与说明记录在 PiDone README；本任务仅验证本地发布模拟、CI 配置及可运行站点。

### 5. Verification and handoff

在独立 Task worktree 完成站点、文档、共享发布的分工后由 TaskLead 整合；项目内容与源码依赖声明随锁文件一起提交。站点提供独立 `pnpm --dir pidone install --frozen-lockfile`、build/dev/preview 和内容检查；维护可重复浏览器检查，包含两种语言首页与文档深链接、模拟启动到完成、重置/重跑、生命周期、导航/搜索、复制及移动端。

以评审原型和实际设计 tokens 审阅 1440×900 首屏、下方核心模块、390×844 移动端；检查资源加载、控制台错误、可见溢出及交互。保留真实截图、测试命令与结果、源码版本/发布核实情况，记录受控本地部署测试。整合后通过如实验证的实际本地运行入口交付，不与线上地址混淆。

## Risks / Trade-offs

- [已提交基线与当前未提交 Piwork 内容不同] → TaskLead 先核对真实基线，仅修改本任务必要文件；整合前核对关联脚本是否冲突，不纳入无关修改、不清理用户文件。出现需用户选择的交付阻塞按正式流程处理。
- [当前上游未必有公开发行或仓库可访问] → 提供真实源码安装与事实说明，避免虚构下载链接；明确未验证项。
- [静态站点 base path / 搜索 / Locale 路由出错] → 直接打开构建产物预览而非仅 dev server，验证两种语言的深链接和资源。
- [定时器与移动端过密] → 组件生命周期清理、稳定状态机和跨视口浏览器验证；避免将真实软件状态映射为模拟的任意状态。
- [发布冲突导致互相覆盖] → 同一 allowlisted scoped publisher、非强制 push、在最新提交上重新应用、真实本地并发测试。保留现有部署入口与 Pages 设置。

## Migration Plan

首次上线不迁移博客或 Piwork URL。先本地构建和验证，交付维护者说明；经用户后续授权将变更推入 main 后，独立 CI 才发布 `/pidone/`。需要回退时使用正常 Git revert 和 scoped 发布，对 PiDone 子树恢复上一有效构建，不强推或覆盖其他站点。
