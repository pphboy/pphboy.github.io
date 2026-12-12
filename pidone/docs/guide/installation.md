<script setup>
import ReleaseDownloads from '../.vitepress/theme/ReleaseDownloads.vue'
</script>

# Installation

PiDone runs locally on Windows x64 and Linux x64. Install Node.js 24 and put Git 2.43.0 or later on your PATH. On Windows, use Git for Windows.

## Download

<ReleaseDownloads />

Extract the archive for your platform. On Linux, use `tar -xzf` to preserve permissions and symbolic links. Run the following from the extracted `pidone/` directory.

```sh
node dist/server/cli.js serve
```

The archive includes the built application, production dependencies, and a pinned OpenSpec CLI. Your Git configuration and project-specific tools come from the host environment.

## Run with npm

Use the same Node.js and Git prerequisites.

```sh
npx @pphboy/pidone
```

Open [http://127.0.0.1:4310](http://127.0.0.1:4310) after either launch method. Use `serve --port <port>` to choose another local port. Continue with [Quick start](./quick-start).

## Build from source

Use pnpm 10.29.2 from the [product repository](https://github.com/pphboy/pidone).

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

See the [product validation guide](https://github.com/pphboy/pidone/blob/v0.1.0/docs/validation.md) for platform packaging and verification.
