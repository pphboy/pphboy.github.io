# Technical reference

This reference describes PiDone’s runtime, storage and input limits.

## Runtime and storage

| Item | Location or behavior |
| --- | --- |
| Local endpoint | `http://127.0.0.1:4310`; override with `--port <port>` |
| Project registry | `~/.pidone/projects.sqlite` |
| Models | `~/.pidone/model-settings.sqlite` |
| Global memory | `~/.pidone/memory.sqlite` |
| Shared Skills | `~/.pidone/agent-resources/skills/` |
| Project data | `~/.pidone/projects/<ProjectID>/` |
| Task worktree | Target repository `.pidone/worktrees/<TaskID>` |
| Service diagnostics | `~/.pidone/logs/` |

Task status and public events use SQLite; requirements and checklists belong to OpenSpec artifacts, while original model context belongs to Pi SDK SessionManager. Browser preferences and drafts are separate.

## Inputs and boundaries

Chat accepts up to five PNG, JPEG, WebP or UTF-8 text/code attachments per message: images up to 5 MiB each, text up to 1 MiB each, 10 MiB total. Images require a vision-capable model; PDF, Office and archives are not supported. Unsent files remain only in the current page.

PiDone uses system Git and its user and repository configuration, hooks and credential helpers. Worktree isolation is not a security sandbox. A provider connection sends requests to its configured service. Closing a tab does not stop execution; server restart does not automatically resume interrupted Tasks.

## Source documents

- [README](https://github.com/pphboy/pidone/blob/main/README.md) and [usage](https://github.com/pphboy/pidone/blob/main/docs/usage.md)
- [Harness](https://github.com/pphboy/pidone/blob/main/docs/harness.md), [packaging and verification](https://github.com/pphboy/pidone/blob/v0.1.0/docs/validation.md), and [validation](https://github.com/pphboy/pidone/blob/main/docs/validation.md)

See [Installation](../guide/installation) to download and start PiDone.
