# Product source and publication notes

The homepage links to [GitHub Release v0.18.0](https://github.com/pphboy/pidone/releases/tag/v0.18.0), built from product commit `470995f763aa1979c40c29d74172341401e448ae`. The command `npx @pphboy/pidone` uses the npm `latest` tag, which pointed to [0.18.0](https://www.npmjs.com/package/@pphboy/pidone/v/0.18.0) at verification.

## Repository and release evidence

- The public product repository is [pphboy/pidone](https://github.com/pphboy/pidone).
- The Linux x64 tar.gz and Windows x64 ZIP were built and verified on their respective platforms. All four npm installation jobs passed using the same tarball. [GitHub Actions 53308222912](https://github.com/pphboy/pidone/actions/runs/53308222912)
- The downloaded npm tarball matches the GitHub Release attachment. Its SHA-256 is `ba168c412482d3e1eda0eb48a2a265506f03662787ec8acae23e6d3eead32ebd`.
- The v0.18.0 guides cover workbench themes, the compact memory library, files from Main, Agent settings and task exports. The performance comparison records the conditions for the earlier v0.11.0 benchmark. [English guide](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md) · [简体中文指南](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.md) · [Benchmark comparison](https://github.com/pphboy/pidone/blob/v0.11.0/benchmarks/workbench/comparison.md)
- `.github/workflows/native-package.yml` and `docs/validation.md` document the release checks.

The v0.16.0 website used product commit `e154afd05e00b9e65fb6ede12e69517842ccfc17` and npm tarball SHA-256 `f00a62303414a49f622f695fb79956ea24fb58bd8095c3bc9605c5e71f421c81`. [v0.16.0 release](https://github.com/pphboy/pidone/releases/tag/v0.16.0) · [Packaging run](https://github.com/pphboy/pidone/actions/runs/52496656936)

The v0.14.0 website used product commit `41e85f136841a9a1aed75faf13fd5da3ad9239e5` and npm tarball SHA-256 `7bd66c739d5bd65c0695a4b99475d6cc77ac74740877dd0919a146fd8145a39b`. [v0.14.0 release](https://github.com/pphboy/pidone/releases/tag/v0.14.0) · [Packaging run](https://github.com/pphboy/pidone/actions/runs/52132049939)

The v0.13.0 website used product commit `01178baacea532e1cc9485183c203cb8872c0c22` and npm tarball SHA-256 `9249e8653e8b79c13aee7bbb5d632d3a743b1c7d23c2122439560a7e2ecc4628`. [v0.13.0 release](https://github.com/pphboy/pidone/releases/tag/v0.13.0) · [Packaging run](https://github.com/pphboy/pidone/actions/runs/52077885955)

The v0.11.0 website used product commit `75a5511c64db6c841b6c29c8e2d6f9709a6f5a03` and npm tarball SHA-256 `c02b90047952d00aebde512cba61b16797e3a2aad4d1dad0c41a89a5addbc0b0`. [v0.11.0 release](https://github.com/pphboy/pidone/releases/tag/v0.11.0) · [Packaging run](https://github.com/pphboy/pidone/actions/runs/50580635827)

The v0.8.0 website update referenced product commit `0ea0d9cea6e7a897cc7a0e3b87ac82f21688cd0a` and npm tarball SHA-256 `0b4477586c76b38a1fb9be0d1a3073b24ddf9c9f47c5538c1bf1ae4b8428b8f9`. [Historical v0.8.0 release](https://github.com/pphboy/pidone/releases/tag/v0.8.0) · [Historical packaging run](https://github.com/pphboy/pidone/actions/runs/49995665588)

## Verified product facts and source paths

All paths below are relative to the product checkout unless noted. Use the current docs, not historical acceptance counts as present guarantees.

| Subject | Evidence and accurate wording |
| --- | --- |
| Brand | `src/web/assets/pidone-logo.png` is the official application asset. Website `docs/public/logo.png` has the same SHA-256 `8997acf229de76ec64772f2c7dfd4409595d79fad7e9843f2a769c4b028d50d8`. `docs/assets/pidone-logo.jpg` is the README image. |
| Source setup | `README.md`, `package.json`, `docs/validation.md` list Node.js 24, pnpm 10.29.2 for source builds, and system Git 2.43.0 or later. Native archive checks use Ubuntu 22.04 and Windows Server 2022. npm installation checks also cover macOS Intel and Apple Silicon. OpenSpec CLI 2.0.0 and Pi SDK 1.0.2 are pinned. |
| Package and endpoint | `README.md`, `src/server/cli.ts`, distribution guide: unpack compatible native package preserving Linux permissions/symlinks, run `node dist/server/cli.js serve` in `pidone/`; `http://127.0.0.1:14310` by default, optional `--port <port>`. Local Host and browser-origin validation. The archive includes OpenSpec CLI. Host Git, project-specific tools, and any noninteractive Git credentials are provided by the user. |
| Project and models | `docs/usage.md` (project control panel, model settings): one local service manages Git repository roots, each with per-project Runtime. Initial commit and `openspec/config.yaml` required for Task creation (not necessarily registration). Global settings → Models: Anthropic or OpenAI compatible API, HTTP(S) address, API key or whole environment reference, model ID; first connection default, three role overrides optional. Connection test makes one short request, does not validate all capabilities. Key stays on server, API read does not return saved plaintext. Provider calls use configured network service. Supported explicit Pi settings may work before enabling global models. |
| Review and execution | `README.md`, `docs/usage.md` (task execution), `docs/harness.md`, `openspec/specs/openspec-delivery/spec.md`: Main explores and proposes scope, user approves scope to draft OpenSpec, then reviews proposal and confirms create/execute. PiDone prepares reviewed artifacts and a Git worktree before publishing the Task card. TaskLead delegates implementation by default, keeps related work with one Worker, and runs independent work in parallel when useful. The first implementation Worker starts execution. The default limit is three concurrent Workers per Task. TaskLead coordinates dependencies and file ownership and reviews the deliverable. TODO comes from actual OpenSpec tracking, not UI checkboxes. Main can perform explicit runtime start/stop/restart without new Task; new code changes require review. |
| Evidence and delivery | `openspec/specs/openspec-delivery/spec.md`, `docs/harness.md`, `docs/validation.md`: apply real project-appropriate checks; failure stays visible until fixed/retested; bind evidence to actual goal/version. A delivery version binds candidate evidence and any required human approval. Formal delivery includes spec sync and archival, local integration, and applicable checks on the integrated result. Unrelated local changes preserved or integration blocked; link returned to originating Main. Do not equate illustrative website progress, model self-report or fixture output to real proof. |
| Workbench | `docs/usage.md` (workbench and live execution), `src/web/main.tsx` and `src/web/state.ts`. The rail opens Chat, Task board, Project files and Memory library. Cached task details remain visible on refresh. Task details has Task, Team and Review tabs. Team shows public logs. Global settings → Appearance selects Follow system, Light or Dark for the current browser origin. Review links open the submitted version. Elapsed time excludes queued and paused intervals and counts concurrent work once. |
| Main attachments | `docs/usage.md` (receiving files from Main). A regular reply can include up to five items. Ordinary files are copied at send time. Review evidence links to a published version of a task started in the same conversation. |
| Confirmation and feedback | `docs/usage.md`, `src/web/components/ui.tsx` and `src/web/components/memory.tsx`. A separate dialog identifies the target of a permanent deletion. A brief notice reports the result. Memory deletion returns keyboard focus to a visible neighbor or the search field. |
| Skills and memory | `docs/usage.md`, `docs/harness.md`: Global settings → Skills manages the user-wide library and imports valid SKILL.md and supporting files. Project settings → Agent assigns Skills for each role; all Workers share role config; changes apply to later idle calls, active referenced Skill content cannot be modified/deleted via manager. The compact list groups Project and Global memory by role and shows matching excerpts. The editor preserves the list position on close. Memories are stored in SQLite; user edits directly, Main proposals require explicit confirmation; TaskLead/Worker read own groups on demand, successful Task reads may be recorded as snapshots, not proof of adoption. |
| MCP and execution presets | `docs/usage.md` (MCP servers and task handoff), `src/server/mcp-grants.ts` and `src/server/runtime.ts`. Servers use STDIO or Streamable HTTP. Select tested tools by role in Project settings → Agent. For an existing task, Team → Members opens the preset controls. Models and Skills are applied together, with a separate MCP confirmation. |
| Storage | `docs/usage.md` data and configuration: `~/.pidone/projects.sqlite`, `model-settings.sqlite`, `mcp/servers.sqlite`, `memory.sqlite`, `agent-resources/skills/`, projects under `~/.pidone/projects/<ProjectID>/` (tasks/sessions/SDK context/attachments/prototypes/evidence/project memory/config and `mcp-grants.sqlite`), service logs `~/.pidone/logs/`; target repo `.pidone/worktrees/<TaskID>`. Browser draft/layout/preferences separate. Task status/events SQLite; requirements/checklist OpenSpec; original context Pi SDK session manager. |
| Limits | `README.md`, `docs/usage.md`, `docs/harness.md`: Git Worktree/project separation is not an OS sandbox; agents have native file and command capabilities and model requests use the configured provider. Closing browser tab does not stop Runtime. Explicit project stop affects only that project; normal server shutdown stops managed previews, preserves files/reports; interrupted tasks not automatically resumed on restart. Attachments PNG/JPEG/WebP & UTF-8 text/code, max 5 per message, image ≤5 MiB, text ≤1 MiB, total ≤10 MiB; vision capability required for images, no PDF/Office/archive support. |

For further product facts, refer to `openspec/specs/{agent-harness,agent-memory,git-execution,model-configuration,npm-distribution,openspec-delivery,project-management,project-model-usage,project-skills,task-execution-monitor,task-runtime,task-workbench}/spec.md` and the current usage guide. Actual UI screenshots must come from isolated controlled examples with synthetic records; do not quote private local settings, logs, project identities or credentials.

## v0.16.0 screenshots

The Notebook examples were captured at `3af5cc232fdc23b2e1890e57764a7b50d6ee51ae`. The seven PNGs match the release files. [Capture details](screenshots.md)

## v0.14.0 screenshots

The Notebook example was captured at `38bf46485ee9d371dce825e8bbaa3580ff0a2787`. The six images matched the earlier release files. [v0.14.0 screenshots](https://github.com/pphboy/pidone/tree/v0.14.0/docs/assets/screenshots)

## v0.13.0 screenshots

The Notebook example was captured at `671f297d113076d5c8f363def75d77462e2ccd51`. The four images matched the earlier release files. [v0.13.0 screenshots](https://github.com/pphboy/pidone/tree/v0.13.0/docs/assets/screenshots)

## Historical screenshot source

During website implementation, the product advanced to clean commit `13ef25cbb40760a89e583f1d3c08541de1aee212`. The intervening change concerns priority ordering of active workers in the team roster, its usage guide and tests; the setup, configuration and execution claims above remain applicable. The earlier website used three screenshots from that checkout. The final source review at clean commit `cc137591c61ff1e67582845574d190001a88ee25` found subsequent changes to proposal and Task prototype-reader layouts, their usage guide and tests; these do not change the documented setup or core Task workflow.

## Maintenance and status

Re-check the current product commit, README, manifest, usage and formal specs before changing setup or feature claims. Re-check public availability independently before offering downloads. This site's simulation is a demonstration, not a real execution or model call.
