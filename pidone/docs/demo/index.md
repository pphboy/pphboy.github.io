# Product walkthrough

These seven screenshots show PiDone 0.16.0 in English. The Notebook board uses sample tasks and logs. The saved-search review used a temporary Git repository and a controlled run with actual tests and a browser check. The model endpoints are examples and no live model was called.

## Task board and Main conversation

Discuss a feature while tracking tasks in progress, in review and completed.

![Task board and Main conversation](/screenshots/board.png)

## Review the OpenSpec proposal

Read the saved-search checklist. Select manual review before creating the task to try the feature before merging.

![Review the OpenSpec proposal](/screenshots/planning.png)

## Review the candidate

Inspect the tests and Chromium check for v1, then choose Open preview.

![Review the candidate](/screenshots/review.png)

## Try the feature in a separate tab

After reloading, reopen Launch onboarding to restore the query, the Launch tag and two matching notes. Version 1 is still awaiting review.

![Try the feature in a separate tab](/screenshots/preview.png)

## Team and public execution log

In the separate Search & Tags task, Index and Filters work on the index and filters. Open a log entry for its full command and output.

![Team and public execution log](/screenshots/team.png)

## Global settings and role assignments

In this example Main uses GPT, TaskLead uses Claude and Worker uses DeepSeek.

![Global settings and role assignments](/screenshots/settings.png)

## Check role assignments before deleting a model

When you try to delete a model assigned to Worker, PiDone prompts you to change the assignment first.

![Check role assignments before deleting a model](/screenshots/confirmation.png)

Follow [Quick start](../guide/quick-start.md) to run PiDone locally, or simulate the workflow on the [home page](../).
