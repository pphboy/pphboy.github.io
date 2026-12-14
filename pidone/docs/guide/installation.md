# Installation

The stable npm version runs locally on Windows x64 and Linux x64. Install Node.js 24 and put Git 2.43.0 or later on your PATH. On Windows, use Git for Windows.

## Run with npm

Run this command in your terminal.

```sh
npx @pphboy/pidone
```

Open [http://127.0.0.1:4310](http://127.0.0.1:4310) after the service starts. To use a different local port, run `npx @pphboy/pidone serve --port 4311`. Press Ctrl+C in the terminal to stop the service.

Continue with [Quick start](./quick-start) to open a project and configure a model. The package is published on [npm](https://www.npmjs.com/package/@pphboy/pidone).

## Try the 0.6.0 preview {#preview}

`0.6.0-rc.1` adds Intel and Apple Silicon Macs alongside Windows x64 and Linux x64. It includes inline session renaming, automatic Main session titles, and configurable model context windows and compaction.

```sh
npx --package=https://github.com/pphboy/pidone/releases/download/v0.6.0-rc.1/pphboy-pidone-0.6.0-rc.1.tgz pidone
```

Open [http://127.0.0.1:4310](http://127.0.0.1:4310) after it starts. See the [preview release notes](https://github.com/pphboy/pidone/releases/tag/v0.6.0-rc.1).
