# Technical reference

This reference describes PiDone’s runtime, storage and input limits.

## Runtime and storage

| Item | Location or behavior |
| --- | --- |
| Local endpoint | `http://127.0.0.1:14310`; override with `--port <port>` |
| Project registry | `~/.pidone/projects.sqlite` |
| Models | `~/.pidone/model-settings.sqlite` |
| Global memory | `~/.pidone/memory.sqlite` |
| Shared Skills | `~/.pidone/agent-resources/skills/` |
| MCP server library | `~/.pidone/mcp/servers.sqlite` |
| Project MCP grants | `~/.pidone/projects/<ProjectID>/mcp-grants.sqlite` |
| Project data | `~/.pidone/projects/<ProjectID>/` |
| Task worktree | Target repository `.pidone/worktrees/<TaskID>` |
| Service diagnostics | `~/.pidone/logs/` |

Task status and public events use SQLite; requirements and checklists belong to OpenSpec artifacts, while original model context belongs to Pi SDK SessionManager. Browser preferences and drafts are separate.

## Inputs and boundaries

Chat accepts up to five PNG, JPEG, WebP or UTF-8 text/code attachments per message: images up to 5 MiB each, text up to 1 MiB each, 10 MiB total. Images require a vision-capable model; PDF, Office and archives are not supported. Unsent files remain only in the current page.

PiDone uses system Git and its user and repository configuration, hooks and credential helpers. Worktree isolation is not a security sandbox. A provider connection sends requests to its configured service. Closing a tab does not stop execution; server restart does not automatically resume interrupted Tasks.

## Export task records

Local Chat, execution logs and prototypes can include sensitive text supplied by users, agents or tools. PiDone protects authentication details in model errors.

Open **Project settings → Export tasks** to view **Task execution records**. Select tasks and choose **Export ZIP**. The archive masks matches for model keys saved when the export starts. It lists skipped materials in `missing-files.txt`. Review the archive before sharing it, especially for old keys and text visible in screenshots.

## Source documents

- [README](https://github.com/pphboy/pidone/blob/v0.18.0/README.md) and [usage](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md)
- [Harness](https://github.com/pphboy/pidone/blob/v0.18.0/docs/harness.en.md) and [packaging and verification](https://github.com/pphboy/pidone/blob/v0.18.0/docs/validation.md)

See [Installation](../guide/installation) to start PiDone with `npx`.
