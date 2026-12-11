# Workflow

## Scope and proposal

Main explores the project and presents a scope. You can continue discussing; approve the scope to draft an OpenSpec change. Review the published snapshot, including its task list and any selected prototype, before choosing **Create and run**. Substantial scope changes require renewed confirmation. Main can also directly start, stop or restart an existing service when explicitly asked; a code change still needs review.

## Task and team

PiDone creates a dedicated Git worktree and checks the reviewed artifacts before the card appears. The first Worker actually starting moves the Task to In progress. TaskLead reviews the plan, delegates implementation and checks, and coordinates dependencies and write ranges among up to three concurrent Workers per Task. TODOs come from the actual OpenSpec tracking file, not decorative UI checkboxes.

You can ask the Task conversation about progress or discuss work within the confirmed goal. A material goal change goes back through confirmation. Pausing a running Task stops its scope; stopping a Main reply only stops that reply.

## Verify and deliver

TaskLead checks project-appropriate tests and fixes failures, then handles local integration, checks the integrated version, and verifies a running preview and browser behavior where applicable. Evidence must match the actual goal and version; a fixture or self-report alone is not proof. Unrelated local changes are preserved or integration reports a blocker. The originating Main conversation reports the delivery and available entry. Inspect the result yourself; no remote publication is implied.

Next: [Workbench](./workbench) · [Technical reference](../reference/).
