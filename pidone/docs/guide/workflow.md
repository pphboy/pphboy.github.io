# Workflow

## Scope and proposal

Main explores the project and presents a scope. You can continue discussing; approve the scope to draft an OpenSpec change. Review the published snapshot, including its task list and any selected prototype, before choosing **Create and run**. Substantial scope changes require renewed confirmation. Main can also directly start, stop or restart an existing service when explicitly asked; a code change still needs review.

## Task and team

PiDone creates a dedicated Git worktree and checks the reviewed artifacts before the card appears. TaskLead delegates implementation to Workers by default and handles decisions, independent review, and delivery. One Worker can handle related implementation and focused checks. TaskLead can run independent work in parallel and coordinates dependencies and file ownership. The default limit is three concurrent Workers per Task. Follow the actual OpenSpec checklist in Task details and see the execution strategy in Run Details.

You can ask the Task conversation about progress or discuss work within the confirmed goal. A material goal change goes back through confirmation. Pausing a running Task stops its scope; stopping a Main reply only stops that reply.

## Verify and deliver

Each delivery candidate has a version and evidence tied to the confirmed goal. Choose automatic delivery or require human approval when creating the task. In human review, use the candidate's evidence, try a preview when available, and request revisions or approve the version for merge. PiDone checks the integrated result before completing the task. Main reports the result in the originating conversation. Integration targets the local Git branch.

Next: [Workbench](./workbench) · [Technical reference](../reference/).
