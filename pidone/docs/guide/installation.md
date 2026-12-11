# Installation

PiDone runs locally on Windows x64 or Linux x64 with Node.js 24. The Linux package targets an Ubuntu 22.04 glibc baseline; Windows targets Windows 11 or Server 2022. Your project may need additional tools.

## Obtain PiDone

The recorded [product repository](https://github.com/pphboy/pi-done) and its documentation require appropriate access; public accessibility and downloadable releases have not been verified. Use an authorized source checkout or a platform-matched package obtained through an authorized channel. Do not assume a public download exists.

## Build from an authorized checkout

Install pnpm 10 (the product pins 10.29.2) and Python 3 on the build machine (`python.exe` on Windows). In the **PiDone product repository**, run:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

The build prepares and verifies bundled Git. These are product dependencies and commands, separate from this website's VitePress build.

## Start an authorized package

Extract the package for your platform, preserving Linux permissions and symlinks. In its `pidone/` directory run:

```sh
node dist/server/cli.js serve
# Optional: node dist/server/cli.js serve --port 4311
```

Node 24 is still required. Git and OpenSpec CLI are bundled; project-specific dependencies and noninteractive Git credentials may still be needed. Open [http://127.0.0.1:4310](http://127.0.0.1:4310) on the same machine. The service listens on loopback and validates local Host and browser origin.

Continue with [Quick start](./quick-start). For platform details see the [upstream distribution guide](https://github.com/pphboy/pi-done/blob/main/docs/git-distribution.md) (access required; public availability unverified).
