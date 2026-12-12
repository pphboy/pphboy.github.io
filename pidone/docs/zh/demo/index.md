---
title: 演示
layout: page
sidebar: false
---

<script setup>
import ProductDemo from '../../.vitepress/theme/ProductDemo.vue'
</script>

<ProductDemo>

## 工作台截图

上方的互动看板在浏览器中使用示例数据。下方截图来自使用隔离测试数据的本地工作台。

下图是真实 PiDone 任务看板，内容是**合成测试夹具数据**，并非真实工作记录。夹具使用隔离的临时 Git 仓库和数据目录，没有调用真实模型。

![PiDone 任务看板中的合成测试任务](/screenshots/board.png)

![任务演进视图](/screenshots/evolution.png)

![任务团队与执行日志](/screenshots/team.png)

在 PiDone 中打开项目即可查看任务看板，选择任务可查看详情和团队活动。任务演进视图展示任务与 Git 历史之间的关系。真实操作流程请参考[入门指南](../guide/quick-start.md)。

</ProductDemo>
