# scoped-pages-deployment Specification

## Purpose
让博客与独立产品官网共用现有 GitHub Pages 域名和发布分支，通过明确的目录所有权、发布边界与并发保护，确保每个站点可以独立更新且不会丢失其他站点或托管配置。

## Requirements

### Requirement: Limit product deployment to its own subtree
Piwork 和 PiDone 的发布 SHALL 分别仅替换 `gh-pages/piwork/` 和 `gh-pages/pidone/`。所有范围外已跟踪文件 MUST 保持内容与 Git mode。构建首页缺失、scope 无效或变更超出所属路径时 MUST 在推送前失败。

#### Scenario: Publish product updates
- **WHEN** 任一产品网站发布到现有 Pages 分支
- **THEN** 其所属目录中的过期文件被移除，新构建文件被复制，其他子站和根博客内容及模式保持不变

#### Scenario: Reject invalid output
- **WHEN** 发布源缺少实际 index.html 或请求未允许的发布范围
- **THEN** 发布失败且远端分支保持不变

### Requirement: Protect product files during blog deployment
现有博客发布入口 SHALL 保持可用，更新博客生成内容时 MUST 保留 `piwork/`、`pidone/`、`CNAME`、`.nojekyll` 以及 Git 元数据；即使博客生成目录包含上述名字，也不得覆盖所属站点和托管控制文件。

#### Scenario: Blog deployment follows product deployment
- **WHEN** 两个产品已发布，维护者使用现有博客发布命令
- **THEN** 博客根内容更新、旧博客文件清除，两个产品目录与托管控制文件保持原样

### Requirement: Preserve concurrent publications
所有发布 MUST 使用普通非强制 Git push，并在竞争更新时基于最新分支重新应用自己所属范围或安全失败。已有发布 checkout 必须是独立、干净的 gh-pages 仓库。

#### Scenario: Another publisher wins a push race
- **WHEN** 博客或另一产品的更新先到达远端
- **THEN** 当前发布重新应用自己的目录变更或安全失败，不丢弃对方的已提交更新

#### Scenario: Invalid checkout
- **WHEN** 指定发布 checkout 非独立仓库、存在未提交修改或不位于 gh-pages
- **THEN** 拒绝发布并保留现有文件

### Requirement: Automate product deployment independently
Piwork 与 PiDone 的站点源码进入 main 后 SHALL 触发各自锁定依赖安装、构建、检查和 scoped Pages 分支发布。PR SHALL 仅构建与验证，支持手动触发。现有 branch-based Pages 配置 MUST 保留，不自动更改 Pages 设置。

#### Scenario: Review a pull request
- **WHEN** PR 修改产品网站或其必要共享发布脚本
- **THEN** 对应 CI 构建和验证，不向 Pages 分支发布

#### Scenario: Publish PiDone on main
- **WHEN** main 上的 PiDone 发布流程通过构建与隔离检查且 Pages 配置符合现有约定
- **THEN** 只发布 pidone/，按现有分支式 Pages 机制请求并检查构建结果，不覆盖其他站点
