<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))
const command = 'npx @pphboy/pidone'
const code = ref<HTMLElement>()
const status = ref<'idle' | 'copied' | 'selected'>('idle')
const label = computed(() => {
  if (status.value === 'copied') return zh.value ? '已复制' : 'Copied'
  if (status.value === 'selected') return zh.value ? '已选中' : 'Selected'
  return zh.value ? '复制' : 'Copy'
})

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command)
    status.value = 'copied'
  } catch {
    const selection = window.getSelection()
    if (!code.value || !selection) return
    const range = document.createRange()
    range.selectNodeContents(code.value)
    selection.removeAllRanges()
    selection.addRange(range)
    status.value = 'selected'
  }
}
</script>

<template>
  <main class="pd-launch" :aria-label="zh ? '启动 PiDone' : 'Start PiDone'">
    <div class="pd-terminal">
      <span class="pd-prompt" aria-hidden="true">&gt;</span>
      <code ref="code">{{ command }}</code>
      <button type="button" data-action="copy" :aria-label="zh ? '复制启动命令' : 'Copy launch command'" @click="copyCommand">
        <span aria-live="polite">{{ label }}</span>
      </button>
    </div>
  </main>
</template>

<style scoped>
.pd-launch {
  min-block-size: calc(100svh - var(--vp-nav-height));
  display: grid;
  place-items: center;
  padding: 24px 16px 56px;
}

.pd-terminal {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(8px, 3vw, 18px);
  inline-size: min(100%, 31rem);
  padding: 10px clamp(10px, 3vw, 18px);
  border: 1px solid #253348;
  border-radius: 6px;
  background: #101821;
  color: #ebf1f7;
  font: 500 clamp(13px, 4.2vw, 20px)/1.4 Consolas, 'JetBrains Mono', ui-monospace, monospace;
}

.pd-prompt {
  color: #7edbb2;
  user-select: none;
}

.pd-terminal code {
  font: inherit;
  white-space: nowrap;
  user-select: all;
}

.pd-terminal button {
  min-block-size: 44px;
  min-inline-size: 60px;
  border-inline-start: 1px solid #253348;
  padding-inline-start: 10px;
  color: #b5c2d1;
  font: 500 12px/1.25 var(--vp-font-family-base);
}

.pd-terminal button:hover {
  color: #ebf1f7;
}

.pd-terminal button:focus-visible {
  outline: 2px solid #7edbb2;
  outline-offset: 3px;
  border-radius: 3px;
}
</style>
