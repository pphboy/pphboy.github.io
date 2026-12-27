<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import release from '../release.json'
import './home.css'

const { lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))
const text = computed(() => zh.value ? {
 badge:'本地优先的多智能体工作台', title:'从目标到', title2:'经验证的交付。', intro:'评审目标，让 AI 团队在你的 Git 仓库中工作，并以真实检查支撑交付。', guide:'阅读使用指南', board:'任务看板', simulation:'模拟', run:'模拟运行', running:'运行中…', again:'再次运行', reset:'重置演示', queued:'待处理', progress:'进行中', completed:'已完成', task:'改进设置页面布局', sample:'示例输出', log:'执行日志', notice:'模拟数据 · 未连接仓库或模型。', empty:'暂无任务', waiting:'等待验证', phase:['目标已确认','准备工作树','分配工作','实施修改','检查类型','运行测试','验证行为','验证交付'], logs:[['目标已批准','等待模拟执行…'],['已评审 OpenSpec 工件','已准备任务工作树'],['TaskLead · 计划已评审','Worker · 实施布局'],['Worker · 布局已更新','Worker · 更新响应式测试'],['类型检查 · 示例退出码 0'],['测试 · 示例测试通过'],['浏览器 · 桌面与移动端示例检查通过'],['验证与 Git 整合已评审','整合后检查通过','模拟交付完成']], foundations:'工程，而非猜测。', foundationSub:'可评审开发流程的四个基础。', pillars:[['状态机任务看板','在工作开始前评审目标，查看排队、执行和验证状态。'],['多智能体团队','明确角色，共享目标，独立任务。'],['真实运行时验证','完成需要适用检查的证据，而不是模型的自述。'],['本地优先，可审计','查看任务计划、公开执行日志、提交和检查结果。']], flow:'任务生命周期', sampleChecks:'示例检查', lifecycle:'一个目标，五个可追溯阶段。', lifecycleSub:'查看任务每一步背后的工件。', stages:['确认目标','隔离工作树','运行执行','验证关卡','验证交付'], types:['评审计划','Git 工作树','执行记录','验证证据','交付记录'], stageTitles:['约定完成的标准。','保持每个任务独立。','明确每个智能体的职责。','检查实际结果。','交付经过验证的工程成果。'], descriptions:['Main 探索仓库并准备计划。任务开始前，由你评审范围并确认提案。','PiDone 为任务准备独立 Git 工作树，TaskLead 和 Workers 在其中协作。','TaskLead 协调工作并评审结果，进度来自实际 OpenSpec 跟踪工件。','使用适合项目的检查；失败需要修复并重新验证。','检查整合版本与整合后的证据，然后向原 Main 会话交付。'], artifact:'示例工件', specs:'了解底层运行机制。', specsSub:'真实工具，明确边界。', labels:['运行时','执行','规划','隔离','验证','存储','模型连接','平台'], note:'工作树隔离开发工作，但不是操作系统沙箱。模型请求使用你配置的服务商。', startTitle:'从自己的项目开始。', startDesc:'在本地运行 PiDone，添加配置了 OpenSpec 的 Git 仓库，并配置模型连接。', source:'通过 npm 启动', copy:'复制', copied:'已复制', failed:'复制失败，请手动选择', footer:'模拟任务数据，不代表真实执行。'
} : {
 badge:'Local-first multi-agent workbench', title:'From goal to', title2:'verified delivery.', intro:'Review the goal. Let an AI team build it in your Git repository. Get a working result backed by real checks.', guide:'Read the guide', board:'Task board', simulation:'Simulation', run:'Simulate run', running:'Running…', again:'Run again', reset:'Reset demo', queued:'Queued', progress:'In progress', completed:'Completed', task:'Improve settings layout', sample:'Sample output', log:'Execution log', notice:'Simulated data · No repository or model connected.', empty:'No tasks', waiting:'Awaiting verification', phase:['Goal confirmed','Preparing worktree','Assigning work','Implementing changes','Checking types','Running tests','Verifying behavior','Verified delivery'], logs:[['Goal approved','Waiting to simulate execution…'],['Reviewed OpenSpec artifacts','Task worktree prepared'],['TaskLead · Plan reviewed','Worker · Implement layout'],['Worker · Layout updated','Worker · Updating responsive tests'],['Type check · Example exit code 0'],['Tests · Example tests passed'],['Browser · Example desktop and mobile checks passed'],['Verification and Git integration reviewed','Post-integration checks passed','Simulated delivery complete']], foundations:'Engineering, not guesswork.', foundationSub:'Four foundations of a reviewable development workflow.', pillars:[['State-machine task board','Review the goal before work begins. See what is queued, executing or verified.'],['Multi-agent squad','Clear roles. A shared goal. Independent Tasks.'],['Real runtime verification',"Completion requires evidence from applicable checks, not a model’s self-report."],['Local-first & auditable','Inspect task plans, public execution logs, commits and saved check results.']], flow:'Task lifecycle', sampleChecks:'Example checks', lifecycle:'One goal. Five traceable stages.', lifecycleSub:'Inspect the artifacts behind each step of a Task.', stages:['Goal confirmed','Isolated worktree','Runtime execution','Verification gate','Verified delivery'], types:['Reviewed plan','Git worktree','Execution records','Verification evidence','Delivery record'], stageTitles:['Agree on what done means.','Keep each Task separate.','Give each agent a clear responsibility.','Check the actual result.','Return a verified engineering result.'], descriptions:['Main explores the repository and prepares a plan. You review the scope and confirm the proposal before the Task starts.','PiDone prepares an independent Git worktree for the Task. TaskLead and Workers collaborate inside it.','TaskLead coordinates work and reviews outputs. Progress comes from the actual OpenSpec tracking artifact.','Use project-appropriate checks. Failures must be corrected and checked again.','Review the integration version and post-integration evidence, then deliver to the originating Main conversation.'], artifact:'Sample artifact', specs:'Know what runs under the hood.', specsSub:'Real tools, explicit boundaries.', labels:['Runtime','Execution','Planning','Isolation','Verification','Storage','Model connections','Platforms'], note:'Worktrees separate development work. They are not an operating system sandbox. Model requests use your configured provider.', startTitle:'Start with your own project.', startDesc:'Run PiDone locally, add a Git repository with OpenSpec, and configure your model connection.', source:'Run with npm', copy:'Copy', copied:'Copied', failed:'Copy failed; select manually', footer:'Simulated task data is not real execution.'
})
const reviewText = computed(() => zh.value ? {
 states:['待开始','进行中','待审核','已完成'], manual:'本例选择了可选的合并前人工验收', review:'候选版本 v1 · 等待人工验收，尚未合并', reviewLogs:['浏览器 · 桌面与移动端示例检查通过','候选版本 v1 · 示例检查通过','等待人工验收，尚未合并'], approve:'模拟验收通过并合并', merging:'正在模拟合并与复验', mergingLogs:['已模拟批准候选版本 v1','正在模拟合并并复验正式成果']
} : {
 states:['Queued','In progress','In review','Completed'], manual:'This example uses optional manual review before merge', review:'Candidate v1 · Awaiting review, not merged', reviewLogs:['Browser · Example desktop and mobile checks passed','Candidate v1 · Sample checks passed','Awaiting human review. Not merged.'], approve:'Simulate approve and merge', merging:'Simulating merge and final checks', mergingLogs:['Simulated approval for candidate v1','Simulating merge and final verification']
})
const resetButton = ref(null)
const step = ref(0), merging = ref(false), stage = ref(0), active = ref(false), copyStatus = ref('')
let timer
const state = computed(() => step.value === 0 ? 0 : step.value === 7 ? 3 : step.value === 6 && !merging.value ? 2 : 1)
const phase = computed(() => merging.value ? reviewText.value.merging : state.value === 2 ? reviewText.value.review : text.value.phase[step.value])
const logLines = computed(() => merging.value ? reviewText.value.mergingLogs : state.value === 2 ? reviewText.value.reviewLogs : text.value.logs[step.value])
function stop() { clearInterval(timer); timer = undefined; active.value = false }
function reset() { stop(); merging.value = false; step.value = 0 }
function run() { if (active.value || state.value === 2) return; stop(); step.value = 1; active.value = true; timer = setInterval(() => { step.value++; if (step.value >= 6) stop() }, 1150) }
function approve() { if (state.value !== 2) return; merging.value = true; active.value = true; timer = setTimeout(() => { merging.value = false; step.value = 7; stop() }, 1150); resetButton.value?.focus() }
onUnmounted(stop)
const names = ['openspec/changes/task-example/tasks.md','Task workspace','Public execution log','Example verification commands','Example delivery summary']
const artifacts = ['# Tasks\n- [ ] Review current settings layout\n- [ ] Implement confirmed changes\n- [ ] Verify desktop and mobile behavior','.pidone/worktrees/<TaskID>/\n  openspec/changes/task-example/\n  src/','TaskLead · Plan ready\nWorker A · Implement layout\nWorker B · Review mobile behavior\nProgress · 4 / 8','> tsc --noEmit\n  Exit 0\n> vitest run\n  Tests passed\n> Browser check: desktop and mobile','Status       Completed\nPlan         8 / 8\nIntegration  Verified\nEvidence     Checks + Git revision']
const zhArtifacts = ['# 任务\n- [ ] 评审当前设置布局\n- [ ] 实施已确认的修改\n- [ ] 验证桌面和移动端行为', '.pidone/worktrees/<TaskID>/\n  openspec/changes/task-example/\n  src/', 'TaskLead · 计划已就绪\nWorker A · 实施布局\nWorker B · 评审移动端行为\n进度 · 4 / 8', '> tsc --noEmit\n  退出码 0\n> vitest run\n  测试通过\n> 浏览器检查：桌面和移动端', '状态       已完成\n计划       8 / 8\n整合       已验证\n证据       检查 + Git 版本']
const values = ['Node.js 24 + Pi SDK','Main / TaskLead / Worker','OpenSpec','Git Worktree','Project tests + browser checks','SQLite + files','Anthropic / OpenAI compatible','Windows / Linux / macOS']
const commands = 'npx @pphboy/pidone'
const releaseUrl = `https://github.com/pphboy/pidone/releases/tag/${release.tag}`
const releaseLabel = computed(() => zh.value ? 'MCP 工具与执行方案' : 'MCP tools and execution presets')
const npmLabel = computed(() => zh.value ? `npm 当前版本为 v${release.npmVersion}` : `npm currently ships v${release.npmVersion}`)
async function copy() { try { await navigator.clipboard.writeText(commands); copyStatus.value = text.value.copied } catch { copyStatus.value = text.value.failed } }
const guide = computed(() => withBase(zh.value ? '/zh/guide/installation.html' : '/guide/installation.html'))
</script>

<template>
<main class="ph" id="top">
 <svg class="ph-symbol" aria-hidden="true"><symbol id="ph-robot" viewBox="0 0 16 16"><path fill="currentColor" d="M7 1h2v3H7zM4 4h8v1h2v2h1v6h-2v2H3v-2H1V7h1V5h2z"/><path fill="white" d="M4 7h8v5H4z"/><path fill="currentColor" d="M5 8h2v2H5zm4 0h2v2H9zM6 12h4v1H6z"/></symbol></svg>
 <section class="ph-section ph-hero">
  <div class="ph-intro">
   <div class="ph-badge"><i class="ph-dot"/> {{ text.badge }}</div>
   <h1>{{ text.title }}<br><span>{{ text.title2 }}</span></h1>
   <p>{{ text.intro }}</p>
   <div class="ph-actions">
    <a class="ph-button primary" :href="guide">{{ zh ? '开始使用' : 'Get started' }}</a>
    <div class="ph-launch-command" role="group" :aria-label="zh ? '安装 PiDone' : 'Install PiDone'">
     <span class="ph-launch-prompt" aria-hidden="true">&gt;</span>
     <code>{{ commands }}</code>
     <button type="button" data-action="copy" :data-copied="copyStatus === text.copied" :aria-label="text.copy" :title="text.copy" @click="copy">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
       <path v-if="copyStatus === text.copied" d="m5 12 4 4L19 6"/>
       <template v-else>
        <rect x="8" y="3" width="8" height="4" rx="1"/>
        <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
       </template>
      </svg>
     </button>
    </div>
   </div>
   <span class="ph-copy-status" :class="{ 'ph-copy-error': copyStatus === text.failed }" role="status">{{ copyStatus }}</span>
   <small><a :href="releaseUrl">{{ release.tag }} · {{ releaseLabel }}</a> · {{ npmLabel }}</small>
  </div>
  <div class="ph-demo" data-role="simulation">
   <div class="ph-demo-head"><div><img :src="withBase('/logo.png')" alt=""><strong>{{ text.board }}</strong><small>{{ text.simulation }}</small></div><button class="ph-button" type="button" data-action="run" :disabled="active || state === 2" @click="run">▶ {{ active ? text.running : state === 2 ? reviewText.states[2] : step === 7 ? text.again : text.run }}</button></div>
   <div class="ph-manual">{{ reviewText.manual }}</div>
   <div class="ph-toolbar"><code>{{ zh ? '1 个任务' : '1 task' }} · {{ state === 1 ? 1 : 0 }} {{ zh ? '进行中' : 'running' }} · {{ state === 2 ? 1 : 0 }} {{ reviewText.states[2] }} · {{ state === 3 ? 1 : 0 }} {{ zh ? '已完成' : 'completed' }}</code><div class="ph-avatars"><span v-for="(role,i) in ['Main','TaskLead','Worker']" :key="role" class="ph-avatar" :class="'c'+i" :title="role"><svg><use href="#ph-robot"/></svg></span></div></div>
   <div class="ph-board"><section v-for="(lane,i) in reviewText.states" :key="i" class="ph-lane" :data-lane="['queued','running','review','completed'][i]"><div class="ph-lane-title"><span><span aria-hidden="true">{{ ['○','◐','◇','✓'][i] }}</span> {{ lane }}</span><code>{{ state === i ? 1 : 0 }}</code></div><article v-if="state === i" class="ph-card" data-role="task"><strong>{{ text.task }}</strong><div><span class="ph-tag">{{ lane }}</span></div><p>{{ phase }}</p><div class="ph-card-bottom"><span class="ph-avatar c2"><svg><use href="#ph-robot"/></svg></span><span class="ph-progress"><i :style="{width: ((step+1)*12.5)+'%'}"/></span><code data-role="steps">{{ step+1 }} / 8</code></div><button v-if="i === 2" type="button" class="ph-approve" data-action="approve" @click="approve">{{ reviewText.approve }}</button></article><div v-else class="ph-empty">{{ i === 3 ? text.waiting : text.empty }}</div></section></div>
   <div class="ph-console-head"><div><b>›_</b> <strong>{{ text.log }}</strong> <small>{{ text.sample }}</small></div><code data-role="timer">00:00:{{ String(Math.round(step*1.15)).padStart(2,'0') }}</code></div><div class="ph-logs" role="log" aria-live="polite"><div v-for="(line, i) in logLines" :key="line"><span aria-hidden="true">{{ merging || (state === 2 && i === 2) || (step === 0 && i === 1) ? '›' : '✓' }}</span> {{ line }}</div></div><div class="ph-demo-foot"><span>◌ {{ text.notice }}</span><button ref="resetButton" type="button" data-action="reset" @click="reset">{{ text.reset }} ↻</button></div>
  </div>
 </section>
 <section id="pillars" class="ph-section"><header><h2>{{ text.foundations }}</h2><p>{{ text.foundationSub }}</p></header><div class="ph-bento"><article v-for="(pillar,i) in text.pillars" :key="i"><h3>{{ pillar[0] }}</h3><p>{{ pillar[1] }}</p><div v-if="i===0" class="ph-panel ph-flow">◌ {{ reviewText.states[0] }} → ◌ {{ reviewText.states[1] }} → ◇ {{ reviewText.states[2] }} → ✓ {{ reviewText.states[3] }}<hr><small>{{ text.flow }} <code>OpenSpec + Git</code></small></div><div v-else-if="i===1" class="ph-panel ph-roles"><div v-for="(role,j) in ['Main','TaskLead','Worker']" :key="role"><span class="ph-avatar" :class="'c'+j"><svg><use href="#ph-robot"/></svg></span><strong>{{ role }}</strong><small>{{ zh ? ['探索与提案','协调与验证','实施与检查'][j] : ['Explore & propose','Coordinate & verify','Implement & check'][j] }}</small></div></div><div v-else-if="i===2" class="ph-panel ph-mono">$ tsc --noEmit　 ✓<br>$ vitest run　 ✓<br>$ Browser verification　 ✓<hr>{{ text.sampleChecks }}</div><div v-else class="ph-panel ph-mono">▾ project/<br>├─ openspec/<br>└─ .pidone/worktrees/&lt;TaskID&gt;/<hr>▾ ~/.pidone/projects/&lt;ProjectID&gt;/<br>└─ tasks, sessions, evidence</div></article></div></section>
 <section id="lifecycle" class="ph-section ph-white"><header><h2>{{ text.lifecycle }}</h2><p>{{ text.lifecycleSub }}</p></header><div class="ph-timeline" role="group" :aria-label="text.lifecycle"><button v-for="(name,i) in text.stages" :key="i" :aria-pressed="stage===i" :data-stage="['goal','worktree','execute','verify','deliver'][i]" @click="stage=i"><span>{{ String(i+1).padStart(2,'0') }}</span><strong>{{ name }}</strong><small>{{ zh ? ['OpenSpec','Git','智能体','检查','证据'][i] : ['OpenSpec','Git','Agents','Checks','Evidence'][i] }}</small></button></div><div class="ph-artifact" aria-live="polite"><div><span class="ph-tag">{{ text.types[stage] }}</span><h3>{{ text.stageTitles[stage] }}</h3><p>{{ text.descriptions[stage] }}</p></div><div class="ph-artifact-code"><div><code>{{ names[stage] }}</code><small>{{ text.artifact }}</small></div><pre>{{ zh ? zhArtifacts[stage] : artifacts[stage] }}</pre></div></div></section>
 <section class="ph-section" id="specs"><header><h2>{{ text.specs }}</h2><p>{{ text.specsSub }}</p></header><dl class="ph-specs"><div v-for="(value,i) in values" :key="value"><dt>{{ text.labels[i] }}</dt><dd><code>{{ value }}</code></dd></div></dl><p class="ph-note">{{ text.note }}</p></section>
 <section class="ph-section ph-white ph-start" id="start"><div><h2>{{ text.startTitle }}</h2><p>{{ text.startDesc }}</p><a class="ph-button primary" :href="guide">{{ text.guide }} ↗</a></div><div class="ph-install"><div><span>{{ text.source }}</span></div><pre>{{ commands }}</pre><div>● http://127.0.0.1:14310</div></div></section>
 <footer class="ph-footer"><div class="ph-avatars"><span v-for="i in 4" :key="i" class="ph-avatar" :class="'c'+(i-1)"><svg><use href="#ph-robot"/></svg></span></div><div><a href="#top" class="ph-brand"><img :src="withBase('/logo.png')" alt=""> PiDone</a><nav><a href="#pillars">{{ text.foundations }}</a><a :href="guide">{{ text.guide }}</a></nav></div><small>© PiDone　 ·　 {{ text.footer }}</small></footer>
</main>
</template>
