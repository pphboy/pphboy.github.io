# Configuration

The home screen gear opens **Global settings**. Inside a project, the gear opens **Project settings → Model usage**. Use the scope switch in the dialog to move between project and global settings.

On desktop, choose a category on the left and work in the panel on the right. On narrow screens, scroll the category bar horizontally. Use the arrow keys, Home or End to switch categories while the header and navigation stay in place.

## Appearance

Open **Global settings → Appearance** and choose **Follow system**, **Light** or **Dark**. Select a preview or use the arrow keys to change themes. The change takes effect immediately. With no saved choice, PiDone follows your system theme.

The home page and all projects at the same address share this preference in your browser. A fixed theme stays in effect when your system changes. [Appearance guide](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#appearance)

## Models

In **Global settings → Models**, configure the default connection and optional Main, TaskLead and Worker overrides. Settings are shared by projects for the same machine user. Keys are saved and used by the local server; the read API does not return saved plaintext. Changes apply to subsequent calls started from idle, not calls already running. A supported explicitly configured Pi model may still work before global model settings are enabled.

The API Key field also accepts a whole environment reference such as `${OPENAI_API_KEY}`. PiDone saves the reference and reads the value from the service process. Set the variable in the environment that launches PiDone and restart the service after changing it.

To remove a connection, select its trash icon and review the model name, API address and impact in the dialog. Change the default or role assignments first if the model is in use. Add a replacement before removing the last connection. [See the settings example](../demo/)

## MCP servers

Add a STDIO or Streamable HTTP server under **Global settings → MCP**, or import `mcpServers` JSON. Select **Test connection** and check the local program or remote endpoint before confirming. STDIO programs run with your account's permissions. The test initializes the connection, lists tools and closes it.

Under **Project settings → Agent**, select tools separately for Main, TaskLead and Worker. Each role starts with no grants. Selecting a server grants only the tools listed by the current test. You can also select individual tools. Narrow the selection in the proposal for a new task. To use Main instead, confirm the test and the grants separately on the card under your original message. [MCP setup and permissions](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#mcp-servers)

## Compare model usage

Open **Project settings → Model usage** to see the project's recorded token total. When the total is positive, a bar and percentage show each model's share. Expand a row to see the breakdown by Task and Main conversation. Select **Refresh** for the latest totals or **Retry** if the request fails.

## Skills and memory

In **Global settings → Skills**, create or import a directory with a valid `SKILL.md` and supporting files into the user-wide library. In **Project settings → Agent**, select Skills for each role in the current project; all Workers share the Worker selection. Import does not assign a Skill automatically. Active calls keep their accepted configuration; editing or deleting a Skill referenced by an active call is blocked.

In **Project settings → Agent**, compare Skills, MCP, instructions and thinking levels across Main, TaskLead and Worker. The three columns stack on narrow screens. [Agent settings](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#project-skills-and-agent-settings)

Open **Memory library** in the left rail and choose a role. Each row shows a title, an excerpt, type and scope. Search the full title and body, then filter by type and scope. When the search matches the body, the excerpt shows the surrounding text.

Select **+** to create an entry or select a row to edit it. Closing the dialog preserves your filters and list position. A failed save preserves the draft. Main's proposed changes require your confirmation in Chat. For an update, compare **Before** and **After** on the card. [Memory guide](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#memory)

TaskLead and Worker read their own groups on demand. A saved Task memory snapshot records what the model received. From Task materials, you can open the current entry if it still exists.

In the memory library, check the entry title in the confirmation dialog. After deletion, focus moves to the next visible entry or the previous one if the deleted entry was last. When the list is empty, focus returns to search.

## Data and safety

Project registration, models, Global memory, Skills and the MCP server library live under `~/.pidone/`; project data lives under `~/.pidone/projects/<ProjectID>/`, while Task worktrees live in the target repository under `.pidone/worktrees/<TaskID>`. Browser drafts and preferences are separate. See [Technical reference](../reference/) for paths.

Worktrees and per-project Runtime are **not an OS sandbox**: agents can use native files and commands. Review permissions, provider endpoints and material before use. Normal shutdown stops managed previews but retains files and reports; interrupted Tasks do not automatically resume on server restart. See the [upstream usage guide](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md).
