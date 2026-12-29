# Installation

The [PiDone 0.16.0 GitHub release](https://github.com/pphboy/pidone/releases/tag/v0.16.0) provides native archives for Windows x64 and Linux x64, plus a tarball that can be installed with npm. The same version is available from the npm registry.

PiDone runs locally on Windows x64, Linux x64, macOS Intel (x64), and macOS Apple Silicon (arm64). Install Node.js 24 and put Git 2.43.0 or later on your PATH. On Windows, use Git for Windows.

## Run with npm

Run this command in your terminal.

```sh
npx @pphboy/pidone
```

Open [http://127.0.0.1:14310](http://127.0.0.1:14310) after the service starts. To use a different local port, run `npx @pphboy/pidone serve --port 4400`. Press Ctrl+C in the terminal to stop the service.

If you used port 4310, save any unsent drafts before switching. Your browser stores drafts and preferences separately for each origin. To keep the previous address, run `npx @pphboy/pidone --port 4310`.

<span id="run-0-8-0-from-github"></span>

## Run from GitHub

On Windows x64 or Linux x64, download the matching native archive from the release and extract it. Run the following command from the extracted `pidone/` directory.

```sh
node dist/server/cli.js serve
```

On macOS, or to run the same package on any supported platform, download `pphboy-pidone-0.16.0.tgz` from the release and run this command in the directory containing the tarball.

```sh
npm exec --yes --package=./pphboy-pidone-0.16.0.tgz -- pidone
```

## Install Chromium

To try web deliverables and run browser checks, install the Playwright Chromium build for PiDone 0.16.0.

```sh
npx playwright@1.65.0 install chromium
```

Continue with [Quick start](./quick-start) to open a project and configure a model. The package is published on [npm](https://www.npmjs.com/package/@pphboy/pidone).
