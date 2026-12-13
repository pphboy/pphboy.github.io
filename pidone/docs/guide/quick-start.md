# Quick start

## 1. Prepare and register a project

Start PiDone as described in [Installation](./installation). In the project panel, add the actual local Git repository root, not the PiDone data directory. A repository without an initial commit or `openspec/config.yaml` can be registered, but both are required before creating a Task. Prepare them according to your project's OpenSpec setup; do not overwrite existing configuration.

## 2. Connect a model

Open **Global settings → Models** and add an Anthropic or OpenAI-compatible connection with its HTTP(S) API address, API key and model ID. The first connection becomes the default for Main, TaskLead and Worker; you can override each role. Test connection sends one short request and does not prove tool, image or thinking capabilities. Provider requests use the configured network service. See [Configuration](./configuration).

## 3. Review before execution

Tell Main what you want to change, including constraints and how to verify it. Review its scope and choose to draft a proposal; inspect the published OpenSpec artifacts, then explicitly choose **Create and run**. Discussion alone does not authorize implementation. PiDone prepares a Task worktree and hands over the reviewed version before publishing the card.

## 4. Follow the result

Open the Task card to follow TODOs, team and public logs. When delivered, use the link in the originating Main conversation and check the actual result and evidence. See [Workflow](./workflow) and [Workbench](./workbench). The website's demonstration is illustrative, not a real Task.
