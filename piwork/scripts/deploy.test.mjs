import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { deploy } from './deploy.mjs'

const deployScript = fileURLToPath(new URL('./deploy.mjs', import.meta.url))
const repositoryRoot = resolve(dirname(deployScript), '../..')

function git(cwd, ...args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
}

function write(root, name, contents) {
  const path = join(root, name)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, contents)
}

function build(root, name, files) {
  const source = join(root, name)
  for (const [path, contents] of Object.entries(files)) write(source, path, contents)
  return source
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'piwork-deploy-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const repository = join(root, 'remote.git')
  const seed = join(root, 'seed')
  git(root, 'init', '--bare', '--initial-branch=gh-pages', repository)
  git(root, 'init', '--initial-branch=gh-pages', seed)
  git(seed, 'config', 'user.name', 'Website test')
  git(seed, 'config', 'user.email', 'website@example.invalid')
  for (const [name, body] of Object.entries({
    'index.html': 'existing blog',
    'archives/index.html': 'existing archive',
    'assets/root.sh': 'root executable',
    CNAME: 'example.invalid',
    '.nojekyll': '',
    'piwork/index.html': 'old piwork',
    'piwork/obsolete.js': 'obsolete piwork asset',
    'pidone/index.html': 'old pidone',
    'pidone/obsolete.js': 'obsolete pidone asset'
  })) write(seed, name, body)
  chmodSync(join(seed, 'assets/root.sh'), 0o755)
  git(seed, 'add', '--all')
  git(seed, 'commit', '-m', 'Seed existing sites')
  git(seed, 'remote', 'add', 'origin', repository)
  git(seed, 'push', 'origin', 'gh-pages')
  return { root, repository, seed }
}

function show(repository, path) {
  return git(repository, 'show', `gh-pages:${path}`)
}

function treeAt(repository, path) {
  return git(repository, 'ls-tree', '-r', 'gh-pages', path)
}

function exists(repository, path) {
  return treeAt(repository, path) !== ''
}

function treeWithout(repository, ...prefixes) {
  return git(repository, 'ls-tree', '-r', 'gh-pages')
    .split('\n')
    .filter(line => {
      const path = line.slice(line.indexOf('\t') + 1)
      return !prefixes.some(prefix => path === prefix || path.startsWith(`${prefix}/`))
    })
    .join('\n')
}

test('piwork publication replaces only its subtree, preserves modes, and is idempotent', t => {
  const f = fixture(t)
  const source = build(f.root, 'piwork-dist', {
    'index.html': 'new piwork',
    'assets/app.js': 'new piwork asset'
  })
  const outside = treeWithout(f.repository, 'piwork', 'pidone')
  const pidone = treeAt(f.repository, 'pidone')
  const commit = deploy({ scope: 'piwork', source, repository: f.repository })
  assert.equal(treeWithout(f.repository, 'piwork', 'pidone'), outside)
  assert.equal(treeAt(f.repository, 'pidone'), pidone)
  assert.equal(show(f.repository, 'piwork/index.html'), 'new piwork')
  assert.equal(show(f.repository, 'piwork/assets/app.js'), 'new piwork asset')
  assert.equal(exists(f.repository, 'piwork/obsolete.js'), false)
  assert.match(git(f.repository, 'ls-tree', 'gh-pages', 'assets/root.sh'), /^100755 /)
  assert.equal(show(f.repository, 'index.html'), 'existing blog')
  assert.equal(deploy({ scope: 'piwork', source, repository: f.repository }), commit)
  assert.equal(git(f.repository, 'rev-list', '--count', 'gh-pages'), '2')
})

test('pidone publication keeps the blog and the other product untouched', t => {
  const f = fixture(t)
  const piworkSource = build(f.root, 'piwork-dist', { 'index.html': 'published piwork' })
  deploy({ scope: 'piwork', source: piworkSource, repository: f.repository })
  const outside = treeWithout(f.repository, 'pidone')
  const piwork = treeAt(f.repository, 'piwork')
  const source = build(f.root, 'pidone-dist', {
    'index.html': 'new pidone',
    'assets/app.js': 'new pidone asset'
  })
  const commit = deploy({ scope: 'pidone', source, repository: f.repository })
  assert.equal(treeWithout(f.repository, 'pidone'), outside)
  assert.equal(treeAt(f.repository, 'piwork'), piwork)
  assert.equal(show(f.repository, 'pidone/index.html'), 'new pidone')
  assert.equal(show(f.repository, 'pidone/assets/app.js'), 'new pidone asset')
  assert.equal(exists(f.repository, 'pidone/obsolete.js'), false)
  assert.equal(show(f.repository, 'index.html'), 'existing blog')
  assert.equal(deploy({ scope: 'pidone', source, repository: f.repository }), commit)
  assert.equal(git(f.repository, 'rev-list', '--count', 'gh-pages'), '3')
})

test('blog publication retains both products and hosting controls while replacing blog files', t => {
  const f = fixture(t)
  const piwork = treeAt(f.repository, 'piwork')
  const pidone = treeAt(f.repository, 'pidone')
  const source = build(f.root, 'blog-dist', {
    'index.html': 'new blog',
    'posts/new.html': 'new post',
    'CNAME': 'must not overwrite custom domain',
    '.nojekyll': 'must not overwrite hosting control',
    'piwork/index.html': 'must not overwrite piwork',
    'pidone/index.html': 'must not overwrite pidone',
    '.git/config': 'must not copy Git metadata'
  })
  deploy({ scope: 'blog', source, repository: f.repository })
  assert.equal(treeAt(f.repository, 'piwork'), piwork)
  assert.equal(treeAt(f.repository, 'pidone'), pidone)
  assert.equal(show(f.repository, 'CNAME'), 'example.invalid')
  assert.equal(show(f.repository, '.nojekyll'), '')
  assert.equal(show(f.repository, 'index.html'), 'new blog')
  assert.equal(show(f.repository, 'posts/new.html'), 'new post')
  assert.equal(exists(f.repository, 'archives/index.html'), false)
})

test('invalid scope, branch, or build fails before changing the remote', t => {
  const f = fixture(t)
  const source = build(f.root, 'dist', { 'index.html': 'new product' })
  const before = git(f.repository, 'rev-parse', 'gh-pages')
  assert.throws(() => deploy({ scope: 'root', source, repository: f.repository }), /scope/)
  assert.throws(() => deploy({ scope: 'pidone', source, repository: f.repository, branch: 'main' }), /gh-pages/)
  rmSync(join(source, 'index.html'))
  assert.throws(() => deploy({ scope: 'piwork', source, repository: f.repository }), /Build the site first/)
  assert.throws(() => deploy({ scope: 'pidone', source, repository: f.repository }), /Build the site first/)
  assert.equal(git(f.repository, 'rev-parse', 'gh-pages'), before)
})

test('CLI publishes pidone through an explicit clean checkout and is idempotent', t => {
  const f = fixture(t)
  const checkout = join(f.root, 'pages')
  git(f.root, 'clone', '--branch=gh-pages', f.repository, checkout)
  const source = build(f.root, 'dist', { 'index.html': 'cli pidone' })
  const output = execFileSync(process.execPath, ['piwork/scripts/deploy.mjs', 'pidone', source, '--checkout', checkout], { cwd: repositoryRoot, encoding: 'utf8' })
  assert.match(output, /Published pidone: [0-9a-f]{40} \(2 files\)\./)
  assert.equal(show(f.repository, 'pidone/index.html'), 'cli pidone')
  const repeated = execFileSync(process.execPath, ['piwork/scripts/deploy.mjs', 'pidone', source, '--checkout', checkout], { cwd: repositoryRoot, encoding: 'utf8' })
  assert.match(repeated, /No pidone changes to publish\./)
  const usage = spawnSync(process.execPath, ['piwork/scripts/deploy.mjs'], { cwd: repositoryRoot, encoding: 'utf8' })
  assert.equal(usage.status, 1)
  assert.match(usage.stderr, /Usage: node deploy\.mjs <piwork\|pidone\|blog>/)
})

test('a competing blog commit is retained after a rejected pidone push', t => {
  const f = fixture(t)
  const checkout = join(f.root, 'pages')
  const racer = join(f.root, 'racer')
  git(f.root, 'clone', '--branch=gh-pages', f.repository, checkout)
  git(f.root, 'clone', '--branch=gh-pages', f.repository, racer)
  git(racer, 'config', 'user.name', 'Concurrent publisher')
  git(racer, 'config', 'user.email', 'racer@example.invalid')
  write(racer, 'index.html', 'concurrent blog update')
  git(racer, 'add', '--all')
  git(racer, 'commit', '-m', 'Concurrent blog update')
  // A real Git hook advances the remote after push's ref advertisement.
  const hook = join(checkout, '.git/hooks/pre-push')
  writeFileSync(hook, `#!/bin/sh\nset -eu\nif test ! -e '${f.root}/raced'; then\n  touch '${f.root}/raced'\n  git -C '${racer}' push origin gh-pages\nfi\n`)
  chmodSync(hook, 0o755)
  const source = build(f.root, 'dist', { 'index.html': 'new pidone' })
  deploy({ scope: 'pidone', source, checkout })
  assert.ok(existsSync(join(f.root, 'raced')))
  assert.equal(show(f.repository, 'index.html'), 'concurrent blog update')
  assert.equal(show(f.repository, 'pidone/index.html'), 'new pidone')
  assert.equal(show(f.repository, 'piwork/index.html'), 'old piwork')
  assert.equal(git(f.repository, 'rev-list', '--count', 'gh-pages'), '3')
})

test('concurrent piwork publication is retained when pidone is published', t => {
  const f = fixture(t)
  const checkout = join(f.root, 'pages')
  const racer = join(f.root, 'racer')
  git(f.root, 'clone', '--branch=gh-pages', f.repository, checkout)
  git(f.root, 'clone', '--branch=gh-pages', f.repository, racer)
  git(racer, 'config', 'user.name', 'Concurrent publisher')
  git(racer, 'config', 'user.email', 'racer@example.invalid')
  write(racer, 'piwork/index.html', 'concurrent piwork update')
  git(racer, 'add', '--all')
  git(racer, 'commit', '-m', 'Concurrent piwork update')
  const hook = join(checkout, '.git/hooks/pre-push')
  writeFileSync(hook, `#!/bin/sh\nset -eu\nif test ! -e '${f.root}/raced'; then\n  touch '${f.root}/raced'\n  git -C '${racer}' push origin gh-pages\nfi\n`)
  chmodSync(hook, 0o755)
  const source = build(f.root, 'dist', { 'index.html': 'new pidone' })
  deploy({ scope: 'pidone', source, checkout })
  assert.equal(show(f.repository, 'piwork/index.html'), 'concurrent piwork update')
  assert.equal(show(f.repository, 'pidone/index.html'), 'new pidone')
  assert.equal(show(f.repository, 'index.html'), 'existing blog')
  assert.equal(git(f.repository, 'rev-list', '--count', 'gh-pages'), '3')
})

test('persistent contention fails safely after three non-force attempts', t => {
  const f = fixture(t)
  const checkout = join(f.root, 'pages')
  const racer = join(f.root, 'racer')
  git(f.root, 'clone', '--branch=gh-pages', f.repository, checkout)
  git(f.root, 'clone', '--branch=gh-pages', f.repository, racer)
  git(racer, 'config', 'user.name', 'Concurrent publisher')
  git(racer, 'config', 'user.email', 'racer@example.invalid')
  const hook = join(checkout, '.git/hooks/pre-push')
  writeFileSync(hook, `#!/bin/sh
set -eu
count=0
if test -f '${f.root}/races'; then count=$(cat '${f.root}/races'); fi
count=$((count + 1))
printf '%s' "$count" > '${f.root}/races'
printf 'racing update %s' "$count" > '${racer}/index.html'
git -C '${racer}' add --all
git -C '${racer}' commit -q -m "Racing update $count"
git -C '${racer}' push -q origin gh-pages
`)
  chmodSync(hook, 0o755)
  const source = build(f.root, 'dist', { 'index.html': 'new pidone' })
  assert.throws(() => deploy({ scope: 'pidone', source, checkout }), /after three attempts/)
  assert.equal(readFileSync(join(f.root, 'races'), 'utf8'), '3')
  assert.equal(show(f.repository, 'index.html'), 'racing update 3')
  assert.equal(show(f.repository, 'piwork/index.html'), 'old piwork')
  assert.equal(show(f.repository, 'pidone/index.html'), 'old pidone')
  assert.equal(git(f.repository, 'rev-list', '--count', 'gh-pages'), '4')
})

test('a dirty, wrong-branch, nested, or overlapping checkout is refused', t => {
  const f = fixture(t)
  const source = build(f.root, 'dist', { 'index.html': 'new product' })
  const checkout = join(f.root, 'pages')
  git(f.root, 'clone', '--branch=gh-pages', f.repository, checkout)
  write(checkout, 'index.html', 'uncommitted work')
  assert.throws(() => deploy({ scope: 'pidone', source, checkout }), /must be clean/)
  assert.equal(readFileSync(join(checkout, 'index.html'), 'utf8'), 'uncommitted work')
  git(checkout, 'reset', '--hard', 'HEAD')
  assert.throws(() => deploy({ scope: 'pidone', source: checkout, checkout }), /separate directories/)
  git(checkout, 'switch', '-c', 'main')
  assert.throws(() => deploy({ scope: 'pidone', source, checkout }), /must be on gh-pages/)
  const nested = join(f.seed, 'nested')
  mkdirSync(nested)
  assert.throws(() => deploy({ scope: 'pidone', source, checkout: nested }), /separate Git repository/)
  assert.equal(show(f.repository, 'index.html'), 'existing blog')
})
