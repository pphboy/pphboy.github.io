# 安装

[PiDone 0.16.0 GitHub Release](https://github.com/pphboy/pidone/releases/tag/v0.16.0) 提供 Windows x64 和 Linux x64 原生归档，以及可通过 npm 安装的归档。同一版本也可从 npm registry 安装。

PiDone 支持 Windows x64、Linux x64、macOS Intel（x64）和 macOS Apple Silicon（arm64）。请安装 Node.js 24，并确保 PATH 中有 Git 2.43.0 或更新版本。Windows 使用 Git for Windows。

## 使用 npm 启动

在终端运行以下命令。

```sh
npx @pphboy/pidone
```

服务启动后打开 [http://127.0.0.1:14310](http://127.0.0.1:14310)。如需使用其他本机端口，运行 `npx @pphboy/pidone serve --port 4400`。在启动终端按 Ctrl+C 可停止服务。

如果之前使用 4310，请先保存未发送的草稿。浏览器按地址和端口保存草稿与偏好。要继续使用原地址，可运行 `npx @pphboy/pidone --port 4310`。

<span id="从-github-运行-0-8-0"></span>

## 从 GitHub 运行

在 Windows x64 或 Linux x64 上，从 Release 下载并解压对应的原生归档，进入解压后的 `pidone/` 目录并运行以下命令。

```sh
node dist/server/cli.js serve
```

在 macOS 上，或希望在任一受支持平台运行同一个包时，从 Release 下载 `pphboy-pidone-0.16.0.tgz`，在归档所在目录运行以下命令。

```sh
npm exec --yes --package=./pphboy-pidone-0.16.0.tgz -- pidone
```

## 安装 Chromium

试用 Web 成果和运行浏览器检查时，请安装与 PiDone 0.16.0 匹配的 Playwright Chromium。

```sh
npx playwright@1.65.0 install chromium
```

接着阅读[快速上手](./quick-start)，打开项目并配置模型。安装包发布在 [npm](https://www.npmjs.com/package/@pphboy/pidone)。
