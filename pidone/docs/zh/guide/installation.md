<script setup>
import ReleaseDownloads from '../../.vitepress/theme/ReleaseDownloads.vue'
</script>

# 安装

PiDone 在 Windows x64 和 Linux x64 本机运行。请安装 Node.js 24，并确保 PATH 中有 Git 2.43.0 或更新版本。Windows 使用 Git for Windows。

## 下载

<ReleaseDownloads />

解压对应平台的归档。Linux 使用 `tar -xzf` 保留权限和符号链接。在解压后的 `pidone/` 目录运行以下命令。

```sh
node dist/server/cli.js serve
```

发行归档包含已构建的应用、生产依赖和锁定版本的 OpenSpec CLI。Git 配置和项目专用工具由宿主环境提供。

## 使用 npm 启动

准备好 Node.js 和 Git 后即可启动。

```sh
npx @pphboy/pidone
```

以上两种方式启动后均可打开 [http://127.0.0.1:4310](http://127.0.0.1:4310)。如需改用其他本机端口，可指定 `serve --port <port>`。接着阅读[快速上手](./quick-start)。

## 从源码运行

使用 pnpm 10.29.2，在[产品仓库](https://github.com/pphboy/pidone)根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

平台打包及验证方法见[产品验证指南](https://github.com/pphboy/pidone/blob/v0.1.0/docs/validation.md)。
