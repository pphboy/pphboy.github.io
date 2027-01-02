# Workbench

## Find a Task

The left rail opens Chat, Task board, Project files and Memory library. On wide screens, split Chat with any of the other three views. Press `Ctrl/Cmd + K` to search by title, task ID or tag. Select a tag to filter the board. Open a card for details or select a review card to inspect its submitted version.

When you switch from Chat to the board, you can open a task immediately. Team, log and progress details fill in place. Cached details stay visible during a refresh. If the first read fails, open the affected card to retry. [Workbench and project files](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#workbench-and-project-files)

## Receive files from Main

Ask Main in Chat to send a report it generated, a file visible in the current project or evidence from a published review of a task started in this conversation. A reply can include up to five items. Select an item to preview it when supported, or use its download button. PiDone saves a copy of ordinary files when Main sends them. Review evidence links back to the original version. [Receive files from Main](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#receive-files-from-main)

## Copy a session ID

Open **Session list** in Chat. Hover over a Main row or focus it with the keyboard, then select `⋯` to open its toolbar. On touchscreens, tap the time. Task rows show actions inline. Select the copy icon to copy the full session ID (`S-…`). The list stays open and preserves your conversation, search and scroll position.

## Delete a Main session

Open the toolbar for an idle Main session and select the trash icon. Review the name and consequences in the dialog. **Cancel deletion** has initial focus. Choose **Confirm deletion** to proceed or press Escape to return to the list.

If the list stays open and you keep focus there, focus moves to the next visible session title or the previous one if you deleted the last row. With no results, focus stays on the list and Tab reaches **Clear search**. Deleting the current session opens a surviving Main conversation from the full list, even if it falls outside the search results. [Session management](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#permanently-delete-a-main-session)

## Confirm actions and check results

When deletion needs confirmation, a separate dialog shows the target and consequences while the row stays in place. After a confirmed deletion, project removal or task restore, a single notice appears briefly at the bottom of the window. If the outcome is uncertain, check the list before trying again. Removing a project from the list leaves its files on disk. [Deletion and removal feedback](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#deletion-and-removal-feedback)

## Work while other conversations are active

PiDone groups incoming text updates and keeps rendering scoped to the conversation receiving them. You can type or switch sessions while a background reply streams. Task detail reads start when the board or a detail view needs them, and overlapping reads share one request. [Performance comparison and test conditions](https://github.com/pphboy/pidone/blob/v0.11.0/benchmarks/workbench/comparison.md)

## Read materials and run prototypes

Read materials side by side in task details or enlarge them in a centered dialog. Try a prototype directly in Chat. Select **↗** on its Chat card, in the task preview or in the read-only source view to run that version in a new window or tab.

## Read progress and evidence

When a model response disconnects, PiDone retries eligible requests. Check the reply activity or the public Worker log for the outcome.

Open a board card and choose **Task** for the goal, materials and checklist, **Team** for members and public logs, or **Review** for the submitted version and its evidence. **Run details** shows recorded execution, delivery, token usage and materials. Task elapsed time excludes queued and paused intervals and counts concurrent work once.

## Return to a message

Select a message center entry or a system notification to return to the original message. A question, scope or proposal highlights only its card border. A plain text message gets an outline around the whole message. The outline clears when focus moves away. [Notifications](https://github.com/pphboy/pidone/blob/v0.18.0/docs/usage.en.md#notifications)

Closing a browser tab does not stop the project Runtime. Explicitly stop the project from the panel when needed; other projects are unaffected. See [Configuration](./configuration) for data and recovery limits.
