# Configuration

The home screen gear opens **Global settings**. Inside a project, the gear opens **Project settings → Model usage**. Use the scope switch in the dialog to move between project and global settings.

## Models

In **Global settings → Models**, configure the default connection and optional Main, TaskLead and Worker overrides. Settings are shared by projects for the same machine user. Keys are saved and used by the local server; the read API does not return saved plaintext. Changes apply to subsequent calls started from idle, not calls already running. A supported explicitly configured Pi model may still work before global model settings are enabled.

## Compare model usage

Open **Project settings → Model usage** to see the project's recorded token total. When the total is positive, a bar and percentage show each model's share. Expand a row to see the breakdown by Task and Main conversation. Select **Refresh** for the latest totals or **Retry** if the request fails.

## Skills and memory

In **Global settings → Skills**, create or import a directory with a valid `SKILL.md` and supporting files into the user-wide library. In **Project settings → Agent**, select Skills for each role in the current project; all Workers share the Worker selection. Import does not assign a Skill automatically. Active calls keep their accepted configuration; editing or deleting a Skill referenced by an active call is blocked.

The memory library has Project and Global scopes grouped by role. You can edit entries directly; Main's proposed changes require your explicit confirmation. TaskLead and Worker read their own groups on demand. A saved Task memory snapshot records a successful read, not proof that the model adopted it.

## Data and safety

Project registration, models, Global memory and Skills live under `~/.pidone/`; project data lives under `~/.pidone/projects/<ProjectID>/`, while Task worktrees live in the target repository under `.pidone/worktrees/<TaskID>`. Browser drafts and preferences are separate. See [Technical reference](../reference/) for paths.

Worktrees and per-project Runtime are **not an OS sandbox**: agents can use native files and commands. Review permissions, provider endpoints and material before use. Normal shutdown stops managed previews but retains files and reports; interrupted Tasks do not automatically resume on server restart. See the [upstream usage guide](https://github.com/pphboy/pidone/blob/main/docs/usage.md).
