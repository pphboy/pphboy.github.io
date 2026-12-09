# Build from Source

```sh
npm ci
make build
```

<!-- native-quickstart:start -->

[Build the current source](https://github.com/pphboy/piwork/blob/main/AGENTS.md#构建与验证), then run from the repository root. Released programs also work outside the checkout. Native programs support Linux x86-64 only.

```sh
./dist/go/piwork-core
```

Core includes administration, the workbench and first-time setup. Its only startup settings are `--ui-port` (17891), `--core-port` (17871), and `--data-dir` (piwork/server under the user configuration directory). `--help` and `--version` only display information. Ports must be distinct, within 1–65535 and different from internal RPC 7172. Relative data paths resolve from the working directory.

```sh
./dist/go/piwork-core --ui-port 17991 --core-port 17971 --data-dir /var/lib/piwork/custom/core
```

Open `http://127.0.0.1:17891`. Configured installations open Works directly. On first use, configure or select a model in Desktop and choose **Save and continue**. Core binds the runtime and prepares dependencies. Model Test is optional and saving does not call the model. On Works, open **··· → Settings**. It opens on **Runtime**. Use **Model library**, **Library**, and **New Work defaults** to manage the other settings.

UI defaults to `127.0.0.1:17891` and Core to `127.0.0.1:17871` for a single-owner host or private VM. Remote access requires operator-authorized forwarding. Loopback alone cannot distinguish users of a shared host. Browsers only connect to UI for files, events, and `/services/<workId>/<serviceId>/<port>/`. The backend connects to Core over loopback. Host, Origin and CSRF are validated at the browser entry. The internal Agent uses mTLS on 7172, and user Services publish no host ports.

For remote use, establish forwarding through an authorized SSH account. Browser-only clients can omit the Core API forwarding. Ctrl+C stops the managed Works for this installation while preserving data, history and desired state.

```sh
ssh -N -L 17891:127.0.0.1:17891 -L 17871:127.0.0.1:17871 USER@SERVER
```

The Linux native client starts Desktop by default and connects to an existing Core. Select another Desktop port when the local Core UI already uses 17891. The client requires no Docker and does not start or stop Core.

```sh
./dist/go/piwork-cli --core http://127.0.0.1:17871 desktop --port 17901 --no-open
```

Open `http://desktop.localhost:17901/` locally. Desktop has an independent default Core preference. The business CLI uses --core, PIWORK_CORE_URL, a supported saved address, then the local default. Closing the browser or CLI leaves Works running.

<!-- native-quickstart:end -->
UI defaults to `127.0.0.1:17891` and Core to `127.0.0.1:17871` for a single-owner host or private VM. Remote access requires operator-authorized forwarding. Loopback alone cannot distinguish users of a shared host. Browsers only connect to UI for files, events, and `/services/<workId>/<serviceId>/<port>/`. The backend connects to Core over loopback. Host, Origin and CSRF are validated at the browser entry. The internal Agent uses mTLS on 7172, and user Services publish no host ports.

[Docker release builds](https://github.com/pphboy/piwork/blob/main/openspec/specs/docker-delivery/spec.md)
