# 源码构建

```sh
npm ci
make build
```

<!-- native-quickstart:start -->

先按[开发入口](https://github.com/pphboy/piwork/blob/main/AGENTS.md#构建与验证)构建当前源码，再从仓库根运行；发行程序也可离开源码目录使用。原生程序仅支持 Linux x86-64。

```sh
./dist/go/piwork-core
```

Core 自带管理 UI、工作台和首次设置。只接受 `--ui-port`（17891）、`--core-port`（17871）、`--data-dir`（用户配置目录下 piwork/server）三项运行配置；`--help`、`--version` 仅查询信息。端口为 1–65535，必须不同且不能使用内部 RPC 7172。相对数据路径相对当前目录解析。

```sh
./dist/go/piwork-core --ui-port 17991 --core-port 17971 --data-dir /var/lib/piwork/custom/core
```

打开 `http://127.0.0.1:17891`。已有配置直接进入 Works。首次打开时，在 Desktop 填写或选择模型，再点 **保存并继续**。Core 自动绑定 Runtime 并准备依赖。模型 Test 可选，保存不调用模型。从 Works 首页打开 **··· → 设置**，默认进入**运行环境**。其余设置可从**模型库**、**能力库**和**新 Work 默认配置**进入。

UI 默认 `127.0.0.1:17891`，Core 默认 `127.0.0.1:17871`，供单所有者主机或私有 VM 使用。远程访问须经部署者授权的转发。回环地址不能区分同一共享主机的系统用户。浏览器只连接 UI，文件、事件及 `/services/<workId>/<serviceId>/<port>/` 使用同一入口。Core 后端经回环连接，Host、Origin 和 CSRF 在实际入口校验。内部 Agent 使用 7172 mTLS，用户 Service 不发布宿主端口。

远程使用请先经获准的 SSH 账户建立转发；只用浏览器时可省略 Core API 的转发。Ctrl+C 正常关闭会停止本安装的受管 Work，保留数据、历史与运行意图。

```sh
ssh -N -L 17891:127.0.0.1:17891 -L 17871:127.0.0.1:17871 USER@SERVER
```

Linux 原生客户端默认启动 Desktop，连接已有 Core；同机 UI 已占用 17891 时显式使用另一 Desktop 端口。客户端无需 Docker，不启动或停止 Core。

```sh
./dist/go/piwork-cli --core http://127.0.0.1:17871 desktop --port 17901 --no-open
```

在本机浏览器打开 `http://desktop.localhost:17901/`。Desktop 默认 Core 偏好独立于业务命令。业务 CLI 依次使用 --core、PIWORK_CORE_URL、可承接的旧地址与本机默认地址。关闭浏览器或 CLI 不停止 Work。

<!-- native-quickstart:end -->
UI 默认 `127.0.0.1:17891`，Core 默认 `127.0.0.1:17871`，供单所有者主机或私有 VM 使用。远程访问须经部署者授权的转发。回环地址不能区分同一共享主机的系统用户。浏览器只连接 UI，文件、事件及 `/services/<workId>/<serviceId>/<port>/` 使用同一入口。Core 后端经回环连接，Host、Origin 和 CSRF 在实际入口校验。内部 Agent 使用 7172 mTLS，用户 Service 不发布宿主端口。

[Docker release builds](https://github.com/pphboy/piwork/blob/main/openspec/specs/docker-delivery/spec.md)
