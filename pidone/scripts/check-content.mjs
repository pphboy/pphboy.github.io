// Run from any directory: node scripts/check-content.mjs [--built]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../docs')
const dist = join(root, '.vitepress/dist')
const required = ['index.md', 'guide/installation.md', 'guide/quick-start.md', 'guide/workflow.md', 'guide/workbench.md', 'guide/configuration.md', 'demo/index.md', 'reference/index.md']
const errors = []
const fail = message => errors.push(message)
function walk(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (e.name.startsWith('.') || (!prefix && e.name === 'public')) return []
    const rel = join(prefix, e.name)
    return e.isDirectory() ? walk(join(dir, e.name), rel) : [rel]
  })
}
const markdown = walk(root).filter(p => p.endsWith('.md'))
for (const p of required) for (const prefix of ['', 'zh/']) {
  if (!existsSync(join(root, prefix + p))) fail(`missing ${prefix + p}`)
}
for (const p of markdown) {
  const counterpart = p.startsWith('zh/') ? p.slice(3) : `zh/${p}`
  if (!markdown.includes(counterpart)) fail(`missing locale counterpart for ${p}: ${counterpart}`)
  const source = readFileSync(join(root, p), 'utf8').replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
  const links = [...source.matchAll(/!?\[[^\]]*\]\(\s*<?([^\s)>]+)>?(?:\s+[^)]*)?\)/g)].map(m => m[1])
  links.push(...[...source.matchAll(/<(?:img|a)\b[^>]*\b(?:src|href)=["']([^"']+)["']/gi)].map(m => m[1]))
  for (const raw of links) {
    if (/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(raw)) continue
    const path = decodeURIComponent(raw.split(/[?#]/)[0])
    if (!path) continue
    const base = path.startsWith('/') ? join(root, path.replace(/^\/(?:pidone\/)?/, '')) : resolve(root, dirname(p), path)
    const candidates = [base, `${base}.md`, join(base, 'index.md'), join(root, 'public', path.replace(/^\/(?:pidone\/)?/, ''))]
    if (!candidates.some(c => existsSync(c) && statSync(c).isFile())) fail(`${p}: missing link or image ${raw}`)
  }
}
if (process.argv.includes('--built')) {
  for (const p of markdown) {
    const html = join(dist, p.replace(/\.md$/, '.html'))
    if (!existsSync(html)) { fail(`missing built page ${html}`); continue }
    const source = readFileSync(html, 'utf8')
    for (const m of source.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
      const raw = m[1].replaceAll('&amp;', '&')
      if (/^(?:[a-z][\w+.-]*:|\/\/|data:)/i.test(raw)) continue
      let url
      try { url = new URL(raw, `http://localhost/pidone/${p.replace(/\.md$/, '.html')}`) } catch { fail(`${p}: invalid URL ${raw}`); continue }
      if (!url.pathname.startsWith('/pidone/')) { fail(`${p}: URL outside base ${raw}`); continue }
      let target
      try { target = resolve(dist, decodeURIComponent(url.pathname.slice('/pidone/'.length))) } catch { fail(`${p}: invalid URL encoding ${raw}`); continue }
      if (target !== dist && !target.startsWith(dist + '/')) { fail(`${p}: URL escapes build ${raw}`); continue }
      const candidates = [target, `${target}.html`, join(target, 'index.html')]
      const file = candidates.find(c => existsSync(c) && statSync(c).isFile())
      if (!file) { fail(`${p}: missing built link or asset ${raw}`); continue }
      if (url.hash && file.endsWith('.html')) {
        const id = decodeURIComponent(url.hash.slice(1))
        const content = readFileSync(file, 'utf8')
        if (id && ![...content.matchAll(/\bid=["']([^"']+)["']/g)].some(match => match[1] === id)) fail(`${p}: missing built anchor ${raw}`)
      }
    }
    if (!source.includes('/pidone/')) fail(`${html}: missing base path`)
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1 }
else console.log(`Content OK: ${markdown.length} paired Markdown pages${process.argv.includes('--built') ? ', built HTML and referenced assets' : ''}.`)
