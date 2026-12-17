# pidone-website Specification

## Purpose
让开发者通过准确的双语产品介绍、可交互的工程流程演示和可执行的使用指南理解 PiDone 的本机开发工作台、团队协作及验证交付机制，并在现有博客域名下独立访问和维护该官网。

## Requirements

### Requirement: Independent bilingual website
PiDone 官网 SHALL 独立位于 `pidone/`，英文入口为 `/pidone/`，简体中文入口为 `/pidone/zh/`。两套语言 SHALL 提供对应的首页、核心使用指南和本地化导航、搜索及语言切换，静态资源和内部链接 MUST 遵循子路径。

#### Scenario: Direct visit and language switch
- **WHEN** 访客打开首页或任一核心指南的直接 URL 并切换语言
- **THEN** 对应语言页面、资源和导航均可访问，且不会意外跳到博客根路径或 Piwork 子站

#### Scenario: Independent local build
- **WHEN** 维护者按站点说明安装锁定依赖、构建并预览 `pidone/`
- **THEN** 得到可独立运行在 `/pidone/` 的静态站点，无需构建博客或 Piwork

### Requirement: Engineering-focused visual identity
首页 SHALL 继承已评审 `pidone-swiss-precision-v1` 的浅色 Swiss Precision Engineering × Tactile Pixel Craft 设计、信息层级与官方 Logo，使用细线网格、统一排版、等宽工程元数据、深色主按钮和小型 SVG 像素 Agent。不得以暗色背景、发光渐变、重阴影或虚假指标代替工程信息。

#### Scenario: First visit
- **WHEN** 访客打开首页
- **THEN** 可识别 PiDone 的本机多 Agent 工作台定位、目标到验证交付的核心流程、上手入口及可操作任务看板，并可浏览四大工程能力、五阶段流程、技术规格、安装入口和页脚

#### Scenario: Responsive rendering
- **WHEN** 在 1440×900 桌面和 390×844 移动视口浏览首页和指南
- **THEN** 内容和控件保持清晰可用，无横向越界、关键文字裁切或不可访问的操作；保留原型风格和结构层级

### Requirement: Interactive task execution simulation
中英文首页看板 SHALL 提供明确标注的本地模拟任务、任务状态、示例角色、单调递增的执行计时与进度、示例验证输出。访客可启动、重置和重复模拟。示例任务使用可选的合并前人工验收策略。模拟 MUST NOT 调用模型、访问项目工作区或实际执行命令。

#### Scenario: Simulate a successful run
- **WHEN** 访客在等待状态点击 Simulate run
- **THEN** 同一示例任务从 Queued 进入 In progress，按顺序呈现工作区准备、实施、示例类型检查、测试和行为验证，再以候选版本 v1 进入 In review
- **AND** 待审核显示示例检查已通过但未合并；停住等待，计时与进度不推进，也不自动进入 Completed
- **AND** 只有访客激活模拟验收通过按钮，才展示模拟 Git 整合与整合后复验，随后进入 Completed、8 / 8；所有日志与完成证据清楚标注为示例或模拟

#### Scenario: Replay and reset
- **WHEN** 模拟正在运行、待审核、模拟合并复验中或已完成时访客点击 Reset；或完成后点击 Run again
- **THEN** 重置恢复等待状态、初始进度、计时与日志；重跑从新一轮状态开始，不残留旧计时器、旧审核状态或重复任务

#### Scenario: Read the four lanes and operate by keyboard
- **WHEN** 访客浏览任一语言首页的模拟看板
- **THEN** 桌面按待开始、进行中、待审核、已完成展示四列；手机保留四个状态标题，只展开有任务的一列
- **AND** 状态不只依赖颜色；模拟运行、验收和重置可用键盘操作，无关键裁切或横向越界

### Requirement: Inspectable execution lifecycle
官网 SHALL 展示目标确认、独立 Worktree、运行执行、验证关卡、验证交付五阶段，并支持查看相应的示例工件或日志及职责说明。

#### Scenario: Inspect a stage
- **WHEN** 访客选择任一执行阶段
- **THEN** 当前选中样式和说明、工件名称及示例内容同步更新，对应阶段清晰可辨

### Requirement: Source-grounded setup and usage documentation
双语文档 MUST 与当前 PiDone README、使用指南、实际配置和正式规格一致，说明 Windows/Linux x64、Node.js 24、pnpm 源码安装、Git 初始提交、OpenSpec 配置、本地入口、模型连接和任务使用方式。公开下载资产未核实时 SHALL 采用可核查的源码安装和真实仓库入口，不虚构发布版本、支持范围或下载地址。

#### Scenario: Start a first task
- **WHEN** 新用户阅读安装、快速上手和工作流程指南
- **THEN** 可查到平台及依赖要求、复制准确启动命令、打开本机地址、登记项目、配置模型、审阅范围与提案、创建任务、查看进展及打开可用的正式交付

#### Scenario: Understand capabilities and limitations
- **WHEN** 用户阅读产品演示、技术规格或使用指南
- **THEN** 可查到项目隔离、Main/TaskLead/Workers 的边界、任务看板与演进、公开日志、Skills、记忆、SQLite 与文件保存位置、验证要求及当前恢复限制
- **AND** 清楚区分独立 Git Worktree 和 OS 安全沙箱，以及本地数据和使用已配置模型服务商的网络请求

### Requirement: Functional access and trustworthy media
首页及文档的 CTA、站内导航、搜索、代码复制和语言切换 MUST 实际可用。官网使用官方品牌素材及经过脱敏的真实产品截图；示例界面和说明图 SHALL 明确区分真实截取与示意，不泄露本机私人项目、模型密钥或会话内容。

#### Scenario: Explore and get started
- **WHEN** 访客操作导航、搜索或代码复制控件
- **THEN** 获得对应页面、匹配结果或可复制的命令；没有仅作装饰的假按钮

#### Scenario: Inspect product screenshots
- **WHEN** 访客查看产品演示页或首页示例
- **THEN** 真实产品截图来自授权的隔离示例，模拟界面和日志明确标记，公开仓库及其他外部入口真实可核查，未核实的发布资产不作为可用下载展示
