# 安装

PiDone 的 npm 稳定版支持 Windows x64 和 Linux x64。请安装 Node.js 24，并确保 PATH 中有 Git 2.43.0 或更新版本。Windows 使用 Git for Windows。

## 使用 npm 启动

在终端运行以下命令。

```sh
npx @pphboy/pidone
```

服务启动后打开 [http://127.0.0.1:4310](http://127.0.0.1:4310)。如需使用其他本机端口，运行 `npx @pphboy/pidone serve --port 4311`。在启动终端按 Ctrl+C 可停止服务。

接着阅读[快速上手](./quick-start)，打开项目并配置模型。安装包发布在 [npm](https://www.npmjs.com/package/@pphboy/pidone)。

## 试用 0.6.0 预发布版 {#preview}

`0.6.0-rc.1` 支持 Intel Mac、Apple Silicon Mac、Windows x64 和 Linux x64。该版本增加了会话行内改名、Main 自动标题，以及可配置的模型上下文窗口和压缩策略。

```sh
npx --package=https://github.com/pphboy/pidone/releases/download/v0.6.0-rc.1/pphboy-pidone-0.6.0-rc.1.tgz pidone
```

服务启动后打开 [http://127.0.0.1:4310](http://127.0.0.1:4310)。详见[预发布说明](https://github.com/pphboy/pidone/releases/tag/v0.6.0-rc.1)。
