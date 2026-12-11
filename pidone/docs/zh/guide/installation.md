# 安装

PiDone 在 Windows x64 或 Linux x64 本机运行，需要 Node.js 24。Linux 包以 Ubuntu 22.04 glibc 为基线；Windows 目标为 Windows 11 或 Server 2022。目标项目可能还需要其他工具。

## 获取 PiDone

已记录的[产品仓库](https://github.com/pphboy/pi-done)及其文档需要相应访问权限；公开访问和下载发行包均未验证。请使用已获授权的源码检出，或从授权渠道获取与平台匹配的包，不要假定存在公开下载。

## 从已授权源码构建

在构建机安装 pnpm 10（产品锁定 10.29.2）和 Python 3（Windows 使用 `python.exe`）。在 **PiDone 产品仓库**运行：

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

构建会准备并校验内置 Git。这些是产品的依赖和命令，与本官网的 VitePress 构建相互独立。

## 启动已授权的包

解压对应平台的包；Linux 须保留权限和符号链接。在其中的 `pidone/` 目录运行：

```sh
node dist/server/cli.js serve
# 可选：node dist/server/cli.js serve --port 4311
```

运行仍需 Node 24。Git 和 OpenSpec CLI 已随包提供，但项目自己的依赖和非交互式 Git 凭据仍可能需要准备。在同一台机器打开 [http://127.0.0.1:4310](http://127.0.0.1:4310)。服务监听 loopback，并校验本机 Host 和浏览器来源。

继续阅读[快速上手](./quick-start)。平台细节见[上游发行说明](https://github.com/pphboy/pi-done/blob/main/docs/git-distribution.md)（需要权限，公开可访问性未验证）。
