<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import release from '../release.json'

const { lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))
</script>

<template>
  <p>
    {{ zh ? '当前版本' : 'Current release' }} <strong>{{ release.tag }}</strong>
    · <a :href="release.page">{{ zh ? '发行说明' : 'Release notes' }}</a>
  </p>
  <ul>
    <li><a :href="release.windows">{{ zh ? '下载 Windows x64（ZIP）' : 'Download Windows x64 (ZIP)' }}</a></li>
    <li><a :href="release.linux">{{ zh ? '下载 Linux x64（tar.gz）' : 'Download Linux x64 (tar.gz)' }}</a></li>
  </ul>
</template>
