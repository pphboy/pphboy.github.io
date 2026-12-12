---
title: Demo
layout: page
sidebar: false
---

<script setup>
import ProductDemo from '../.vitepress/theme/ProductDemo.vue'
</script>

<ProductDemo>

## Workbench screenshots

The interactive board above uses sample data in the browser. The screenshots below show the local workbench running with an isolated fixture.

This is the real PiDone task board with **synthetic fixture data**, not a record of real work. The fixture runs against an isolated temporary Git repository and data directory; no real model was called.

![PiDone task board showing synthetic fixture tasks](/screenshots/board.png)

![Task evolution view](/screenshots/evolution.png)

![Task team and execution log](/screenshots/team.png)

In PiDone, open a project to inspect its task board, then select a task to inspect its details and team activity. The task evolution view shows relationships between tasks and their Git history. See the [getting started guide](../guide/quick-start.md) for the real workflow.

</ProductDemo>
