# 安装与部署

本页供 Linux 服务端维护者部署统一应用。桌面一键启动见 [快速开始](/zh/guide/quick-start.html)。以下服务端命令和 [docker-compose.yml](/install/0.0.21-1e8865b2cc75-503b64e244d9/docker-compose.yml) 对应当前 Core 发行；无需业务环境变量，浏览器完成首次配置。当前状态：published。

## 启动 Linux 服务端

<!-- docker-quickstart:start -->

Linux x86-64、rootful Docker Engine 28+。运行一个容器即可提供工作台、管理和首次设置，无需环境变量或客户端 CLI：

该镜像提供免登录的私有 Desktop 入口。

```sh
docker run --detach --init \
    --name piwork-core-quickstart \
    --network host \
    --restart unless-stopped \
    --stop-timeout 60 \
    --mount type=bind,src=/var/run/docker.sock,dst=/var/run/docker.sock \
    --volume /var/lib/piwork/quickstart/core:/var/lib/piwork/quickstart/core \
    docker.io/pphboy/piwork-core:0.0.21-1e8865b2cc75-503b64e244d9
```

打开 `http://127.0.0.1:17891`。已有配置直接进入 Works。首次打开时，在 Desktop 填写或选择模型，再点 **保存并继续**。Core 自动绑定 Runtime 并准备依赖。模型 Test 可选，保存不调用模型。从 Works 首页打开 **··· → 设置**，默认进入**运行环境**。其余设置可从**模型库**、**能力库**和**新 Work 默认配置**进入。

UI 默认 `127.0.0.1:17891`，Core 默认 `127.0.0.1:17871`，供单所有者主机或私有 VM 使用。远程访问须经部署者授权的转发。回环地址不能区分同一共享主机的系统用户。浏览器只连接 UI，文件、事件及 `/services/<workId>/<serviceId>/<port>/` 使用同一入口。Core 后端经回环连接，Host、Origin 和 CSRF 在实际入口校验。内部 Agent 使用 7172 mTLS，用户 Service 不发布宿主端口。

托管 Service 与工作台同源，须视为可信应用；其脚本可使用当前用户的 UI 权限。应用须支持动态 Service URL 前缀；旧根路径应用不会自动改写源码、镜像或包。Service 支持响应 Cookie 的服务端登录、Basic/Bearer、HTTP、SSE 和 WebSocket。响应 Cookie 按浏览器会话及 Service 保存在服务器，HTTP 入口不转发 Secure Cookie。依赖 document.cookie/Cookie Store 读写（如脚本读取 CSRF Cookie）的应用不保证透明兼容；脚本写入浏览器 Cookie 也不保证同 IP 跨 Service 隔离，且不会转发上游。不支持硬编码 .work URL、跨站 SSO 或上游 HTTPS 的透明适配。应用 CSP/X-Frame-Options 保留；禁止嵌入时使用新标签页。

可选 [Compose](/install/0.0.21-1e8865b2cc75-503b64e244d9/docker-compose.yml)（2.24+）和 [单机示例](https://github.com/pphboy/piwork/blob/main/examples/single-host/README.zh-CN.md) 同样直接进入网页；CLI 是高级可选工具。运行与恢复见 [安装手册](/zh/guide/installation.html#terminal-operations)。

<!-- docker-quickstart:end -->

## 平台与持久化

UI 默认 `127.0.0.1:17891`，Core 默认 `127.0.0.1:17871`，供单所有者主机或私有 VM 使用。远程访问须经部署者授权的转发。回环地址不能区分同一共享主机的系统用户。浏览器只连接 UI，文件、事件及 `/services/<workId>/<serviceId>/<port>/` 使用同一入口。Core 后端经回环连接，Host、Origin 和 CSRF 在实际入口校验。内部 Agent 使用 7172 mTLS，用户 Service 不发布宿主端口。

可选 CLI 单机示例见 [单机部署示例](https://github.com/pphboy/piwork/blob/main/examples/single-host/README.zh-CN.md)。可单独下载 [示例 Compose](/install/0.0.21-1e8865b2cc75-503b64e244d9/single-host-compose.yml)。

## Core Compose Demo

<!-- core-compose-demo:start -->

Compose Demo 使用独立数据目录 /var/lib/piwork/core。模型从 Desktop 设置。

```sh
PIWORK_CORE_IMAGE=docker.io/pphboy/piwork-core:0.0.21-1e8865b2cc75-503b64e244d9 \
    docker compose -f compose.core.yaml up --detach --wait --wait-timeout 600 core
```

<!-- core-compose-demo:end -->

## Terminal operations

<!-- terminal-operations:start -->

进程健康与运行环境就绪分别报告。首次配置模型后在 Core 设置查看准备与安全诊断；operator 管理凭据独立。

包含启动准备复用的 Core 构建会在旧安装首次完整校验镜像和所需包环境后，把成功结果保存在本安装数据目录；相同 Engine、镜像和校验规则下，后续重启可复用。更换 Engine 或镜像、规则更新、记录丢失或损坏时会重新校验。保留数据卷；这些记录不包含 Work 内容，也不会导出到 `.work`。首次安装、新镜像和首次建记录不适用重启性能目标。默认环境仍在准备时，全局 /readyz 保持未就绪；已完成当前核验的既有 Work 可独立恢复并访问，创建默认 Work 仍须等待默认准备完成。

```sh
curl --fail http://127.0.0.1:17891/healthz
docker logs --tail 100 piwork-core-quickstart
```

Core 还会在其数据目录的 `logs/core/` 下保存私有进程日志。每次启动新建 `core-<bootId>-<segment>.jsonl` 分片；分片达到 16 MiB 轮转，安装最多保留 256 MiB、7 天，文件约每秒同步，并在轮转、导出边界和正常关闭时额外同步。保持 Core 数据卷挂载即可在容器替换后保留这些分片。文件覆盖从取得安装目录锁后开始，包含受管诊断、性能事件、标准应用日志及启动/关闭记录；`--help`/`--version`、非法启动参数、取得锁之前的错误以及应用日志设施之外的原生运行时崩溃仍只出现在控制台/stderr，不构成完整原始 stderr 捕获。

删除或替换 Agent/Service 实例前，Core 会把该精确实例保留的 stdout/stderr 归档到数据目录的 `logs/works/`。归档保留 7 天，每 Work 至多 512 MiB、每安装至多 2 GiB，优先清理最旧且无引用的归档。本版本之前已替换或删除的容器无法回填；已有容器继续按实际日志驱动读取，仅新建 Agent/Service 使用 16m × 4 的 json-file 有界策略。同样需保留数据卷。

从 Desktop 全局菜单或私有入口的 Linux CLI 导出日志。原任务可按 ID 恢复。

UI 默认 `127.0.0.1:17891`，Core 默认 `127.0.0.1:17871`，供单所有者主机或私有 VM 使用。远程访问须经部署者授权的转发。回环地址不能区分同一共享主机的系统用户。浏览器只连接 UI，文件、事件及 `/services/<workId>/<serviceId>/<port>/` 使用同一入口。Core 后端经回环连接，Host、Origin 和 CSRF 在实际入口校验。内部 Agent 使用 7172 mTLS，用户 Service 不发布宿主端口。

托管 Service 与工作台同源，须视为可信应用；其脚本可使用当前用户的 UI 权限。应用须支持动态 Service URL 前缀；旧根路径应用不会自动改写源码、镜像或包。Service 支持响应 Cookie 的服务端登录、Basic/Bearer、HTTP、SSE 和 WebSocket。响应 Cookie 按浏览器会话及 Service 保存在服务器，HTTP 入口不转发 Secure Cookie。依赖 document.cookie/Cookie Store 读写（如脚本读取 CSRF Cookie）的应用不保证透明兼容；脚本写入浏览器 Cookie 也不保证同 IP 跨 Service 隔离，且不会转发上游。不支持硬编码 .work URL、跨站 SSO 或上游 HTTPS 的透明适配。应用 CSP/X-Frame-Options 保留；禁止嵌入时使用新标签页。



在 Linux 终端使用本机或受控转发的 Core 入口。

```sh
export PIWORK_CORE_URL=http://127.0.0.1:17871
piwork-cli work create --name 'My Work' --wait
piwork-cli chat WORK_ID --message 'Hello, Piwork!'
```

未知修改先读回状态，用原 Operation/Run ID 恢复，不重复创建或发消息。文件和包直接使用客户端本地路径，无交换卷。

```sh
piwork-cli operation show OPERATION_ID
piwork-cli run watch WORK_ID RUN_ID --after SEQUENCE
```

Core 正常关闭会停止本安装受管 Work，保留身份、历史、卷和运行意图。关闭网页或 CLI 不停止 Core 或 Work。

```sh
docker stop --time 60 piwork-core-quickstart
test "$(docker inspect --format '{{.State.ExitCode}}' piwork-core-quickstart)" = 0
docker start piwork-core-quickstart
```

```sh
docker compose -f docker-compose.yml stop core
docker compose -f docker-compose.yml up --detach --wait --wait-timeout 600 core
```

升级前正常停止并备份完整 Core 目录及匹配 Work 卷。旧安装须能确认唯一所有者及全部私有资源归属。回退需使用升级前备份与对应旧版。

<!-- terminal-operations:end -->

## 高级与旧版本入口

源码与原生构建见 [源码安装](/zh/guide/source-installation.html)。旧 0.0.1 安装包、release.env、模板及 Desktop 说明保留在 [对应版本的上游手册](https://github.com/pphboy/piwork/releases)。本网站原有 install/0.0.1 与 install/0.1.0 地址保持旧版归属，不代表新镜像包含旧配置。
