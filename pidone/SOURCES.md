# Product source and publication notes

The homepage recommends `npx @pphboy/pidone` for the stable release. The stable version shown is [GitHub Release v0.5.0](https://github.com/pphboy/pidone/releases/tag/v0.5.0), built from product commit `f7e46b294d507a5a8ff77c38b70b87e818edc978`.

## 0.6.0 preview

- [PiDone v0.6.0-rc.1](https://github.com/pphboy/pidone/releases/tag/v0.6.0-rc.1) comes from product commit `a446c2f8ae5a21dff8d2f34192c142ae8a7bb582`. The preview supports macOS Intel x64, macOS Apple Silicon arm64, Windows x64, and Linux x64 through npm.
- The four [npm installation checks](https://github.com/pphboy/pidone/actions/runs/49281320961) use the same tarball with SHA-256 `e6b93c5a1348c58bbde36721eac2cf409a06b0c81ee92db90882ced7ed396573`.
- The [preview usage guide](https://github.com/pphboy/pidone/blob/v0.6.0-rc.1/docs/usage.md) covers model context windows, automatic compaction, reply recovery, and session names.

## Repository and release evidence

- The public product repository is [pphboy/pidone](https://github.com/pphboy/pidone).
- The Linux x64 tar.gz and Windows x64 ZIP were built and verified on their respective platforms in [GitHub Actions 49120870966](https://github.com/pphboy/pidone/actions/runs/49120870966).
- Both runners installed the same npm tarball from empty caches. Its SHA-256 is `eba24d4ddc7c894d0179fba574db8fa7255a56cd92193b91417df75177984d91`.
- The [v0.5.0 usage guide](https://github.com/pphboy/pidone/blob/v0.5.0/docs/usage.md) covers the Global settings and Project settings split, project model usage, and task execution record exports.
- `.github/workflows/native-package.yml` and `docs/validation.md` document the release checks.

## Verified product facts and source paths

All paths below are relative to the product checkout unless noted. Use the current docs, not historical acceptance counts as present guarantees.

| Subject | Evidence and accurate wording |
| --- | --- |
| Brand | `src/web/assets/pidone-logo.png` is the official application asset. Website `docs/public/logo.png` has the same SHA-256 `8997acf229de76ec64772f2c7dfd4409595d79fad7e9843f2a769c4b028d50d8`. `docs/assets/pidone-logo.jpg` is the README image. |
| Source setup | `README.md`, `package.json`, `docs/validation.md` list Node.js 24, pnpm 10.29.2 for source builds, system Git 2.43.0 or later, and Windows/Linux x64. Packaging checks use Ubuntu 22.04 and Windows Server 2022. OpenSpec CLI 2.0.0 and Pi SDK 1.0.2 are pinned. |
| Package and endpoint | `README.md`, `src/server/cli.ts`, distribution guide: unpack compatible native package preserving Linux permissions/symlinks, run `node dist/server/cli.js serve` in `pidone/`; `http://127.0.0.1:4310` by default, optional `--port <port>`. Local Host and browser-origin validation. The archive includes OpenSpec CLI. Host Git, project-specific tools, and any noninteractive Git credentials are provided by the user. |
| Project and models | `docs/usage.md` (project control panel, model settings): one local service manages Git repository roots, each with per-project Runtime. Initial commit and `openspec/config.yaml` required for Task creation (not necessarily registration). Global settings → Models: Anthropic or OpenAI compatible API, HTTP(S) address, API key, model ID; first connection default, three role overrides optional. Connection test makes one short request, does not validate all capabilities. Key stays on server, API read does not return saved plaintext. Provider calls use configured network service. Supported explicit Pi settings may work before enabling global models. |
| Review and execution | `README.md`, `docs/usage.md` (task execution), `docs/harness.md`, `openspec/specs/openspec-delivery/spec.md`: Main explores and proposes scope, user approves scope to draft OpenSpec, then reviews proposal and confirms create/execute. Task gets reviewed artifacts and own Git worktree before card publication; first Worker starts In progress. TaskLead coordinates up to three concurrent Workers per Task, shared worktree, dependency/write-range coordination. TODO comes from actual OpenSpec tracking, not UI checkboxes. Main can perform explicit runtime start/stop/restart without new Task; new code changes require review. |
| Evidence and delivery | `openspec/specs/openspec-delivery/spec.md`, `docs/harness.md`, `docs/validation.md`: apply real project-appropriate checks; failure stays visible until fixed/retested; bind evidence to actual goal/version. Spec sync/archive, local integration, post-integration checks, actual preview and browser checks are formal delivery requirements. Unrelated local changes preserved or integration blocked; link returned to originating Main. Do not equate illustrative website progress, model self-report or fixture output to real proof. |
| Workbench and evolution | `docs/usage.md` (workbench, task evolution, live execution): task search/title/ID/tags, details Task/Team, TODO/artifacts, member filter/public logs and Run details (token use, execution/delivery, used materials). Private reasoning is not public; truncated or unrecorded output cannot be recovered. Evolution uses available real Git relationships; execution dashed lines do not imply commits or delivery, missing history disclosed. Cumulative Task timing excludes queued/paused intervals, concurrent workers not added together. |
| Skills and memory | `docs/usage.md`, `docs/harness.md`: Global settings → Skills manages the user-wide library and imports valid SKILL.md and supporting files. Project settings → Agent assigns Skills for each role; all Workers share role config; changes apply to later idle calls, active referenced Skill content cannot be modified/deleted via manager. Project and Global memories grouped by role, stored in SQLite; user edits directly, Main proposals require explicit confirmation; TaskLead/Worker read own groups on demand, successful Task reads may be recorded as snapshots, not proof of adoption. |
| Storage | `docs/usage.md` data and configuration: `~/.pidone/projects.sqlite`, `model-settings.sqlite`, `memory.sqlite`, `agent-resources/skills/`, projects under `~/.pidone/projects/<ProjectID>/` (tasks/sessions/SDK context/attachments/prototypes/evidence/project memory/config), service logs `~/.pidone/logs/`; target repo `.pidone/worktrees/<TaskID>`. Browser draft/layout/preferences separate. Task status/events SQLite; requirements/checklist OpenSpec; original context Pi SDK session manager. |
| Limits | `README.md`, `docs/usage.md`, `docs/harness.md`: Git Worktree/project separation is not an OS sandbox; agents have native file and command capabilities and model requests use the configured provider. Closing browser tab does not stop Runtime. Explicit project stop affects only that project; normal server shutdown stops managed previews, preserves files/reports; interrupted tasks not automatically resumed on restart. Attachments PNG/JPEG/WebP & UTF-8 text/code, max 5 per message, image ≤5 MiB, text ≤1 MiB, total ≤10 MiB; vision capability required for images, no PDF/Office/archive support. |

For further product facts, refer to `openspec/specs/{agent-harness,agent-memory,git-execution,model-configuration,npm-distribution,openspec-delivery,project-management,project-model-usage,project-skills,task-execution-monitor,task-runtime,task-workbench}/spec.md` and the current usage guide. Actual UI screenshots must come from isolated controlled examples with synthetic records; do not quote private local settings, logs, project identities or credentials.

## Screenshot source update

During website implementation, the product advanced to clean commit `13ef25cbb40760a89e583f1d3c08541de1aee212`. The intervening change concerns priority ordering of active workers in the team roster, its usage guide and tests; the setup, configuration and execution claims above remain applicable. Screenshots taken from that newer checkout are identified separately in [screenshots.md](screenshots.md). The final source review at clean commit `cc137591c61ff1e67582845574d190001a88ee25` found subsequent changes to proposal and Task prototype-reader layouts, their usage guide and tests; these do not change the documented setup or core Task workflow.

## Maintenance and status

Re-check the current product commit, README, manifest, usage and formal specs before changing setup or feature claims. Re-check public availability independently before offering downloads. This site's simulation is a demonstration, not a real execution or model call.
