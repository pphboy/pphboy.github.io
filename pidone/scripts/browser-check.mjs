// Start production preview separately; set PLAYWRIGHT_PATH and optionally BASE_URL, SCREENSHOT_DIR.
import { pathToFileURL } from 'node:url'
import { resolve, join } from 'node:path'
import { mkdir } from 'node:fs/promises'

if (!process.env.PLAYWRIGHT_PATH) throw new Error('Set PLAYWRIGHT_PATH to an installed Playwright package directory')
const { chromium } = await import(pathToFileURL(join(resolve(process.env.PLAYWRIGHT_PATH), 'index.mjs')).href)
const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:4173/pidone/')
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname) || !base.pathname.endsWith('/pidone/')) throw new Error('BASE_URL must be a local preview ending in /pidone/')
const screenshots = process.env.SCREENSHOT_DIR || '/tmp/pidone-browser-check'
await mkdir(screenshots, { recursive: true })
const browser = await chromium.launch({ headless: true })
const errors = []
const assert = (condition, message) => { if (!condition) throw new Error(message) }
try {
  for (const locale of ['', 'zh/']) for (const [width, height] of [[1440, 900], [390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, permissions: ['clipboard-read', 'clipboard-write'] })
    const page = await context.newPage()
    page.setDefaultTimeout(10000)
    page.setDefaultNavigationTimeout(20000)
    page.on('pageerror', e => errors.push(`pageerror: ${e.message}`))
    page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
    page.on('requestfailed', r => { if (new URL(r.url()).origin === base.origin && r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(`request failed: ${r.url()} ${r.failure()?.errorText}`) })
    page.on('response', r => { if (new URL(r.url()).origin === base.origin && r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`) })
    await context.route('**/*', route => {
      const request = route.request()
      if (new URL(request.url()).origin !== base.origin || request.method() !== 'GET') {
        errors.push(`blocked request: ${request.method()} ${request.url()}`)
        return route.abort()
      }
      return route.continue()
    })
    const noOverflow = async label => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${label}: horizontal overflow`)
    const name = `${locale ? 'zh' : 'en'}-${width}`
    const ready = async () => {
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
      })
    }
    const guideReady = async expectedLocale => {
      await page.locator('.VPDoc h1').getByText(expectedLocale ? '安装' : 'Installation', { exact: true }).waitFor({ state: 'visible' })
      await ready()
    }
    const shot = async suffix => { await ready(); await page.screenshot({ path: join(screenshots, `${name}-${suffix}.png`) }) }
    const sectionShot = async (selector, suffix) => {
      await page.locator(selector).evaluate(el => window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - 70)))
      await shot(suffix)
    }
    await page.goto(new URL(locale, base).href, { waitUntil: 'networkidle' })
    await noOverflow(name)
    await ready()
    assert(await page.locator('.ph-demo-head img').evaluate(img => img.complete && img.naturalWidth > 0 && new URL(img.src).pathname.endsWith('/logo.png')), `${name}: official logo not loaded`)
    if (width === 1440) {
      for (const selector of ['.ph-demo-foot span', '[data-action=reset]']) {
        const box = await page.locator(selector).boundingBox()
        assert(box && box.y >= 0 && box.y + box.height <= height, `${name}: ${selector} outside first viewport`)
      }
    }
    await shot('hero')
    {
      await sectionShot('#pillars', 'bento')
      await sectionShot('#lifecycle', 'lifecycle')
      await page.screenshot({ path: join(screenshots, `${name}-full.png`), fullPage: true })
    }
    const task = page.locator('[data-role=task]')
    const run = page.locator('[data-action=run]')
    const reset = page.locator('[data-action=reset]')
    const lane = value => page.locator(`[data-lane=${value}] [data-role=task]`)
    await lane('queued').waitFor()
    await run.click(); await lane('running').waitFor()
    assert(await run.isDisabled(), `${name}: running button enabled`)
    await reset.click(); await lane('queued').waitFor()
    assert((await page.locator('[data-role=steps]').innerText()).includes('1 / 8'), 'reset progress')
    assert(await page.locator('[data-role=timer]').innerText() === '00:00:00', 'reset timer')
    await page.waitForTimeout(1500); await lane('queued').waitFor()
    await run.click()
    const seen = []
    let lastTime = -1
    const deadline = Date.now() + 15000
    while (Date.now() < deadline) {
      const { progress, timer, log } = await page.evaluate(() => ({
        progress: document.querySelector('[data-role=steps]').innerText,
        timer: document.querySelector('[data-role=timer]').innerText,
        log: document.querySelector('[role=log]').innerText
      }))
      const count = Number(progress.match(/(\d+)\s*\//)?.[1])
      const seconds = timer.split(':').reduce((n, v) => n * 60 + Number(v), 0)
      assert(Number.isFinite(seconds) && seconds >= lastTime, `${name}: timer decreased or invalid`)
      lastTime = seconds
      if (seen.at(-1) !== count) seen.push(count)
      if (count === 5) assert(/type|类型/i.test(log), 'type check log missing')
      if (count === 6) assert(/test|测试/i.test(log), 'test log missing')
      if (count === 7) assert(/browser|浏览器/i.test(log), 'browser verification log missing')
      if (count === 8) break
      await page.waitForTimeout(100)
    }
    assert(seen.join(',') === '2,3,4,5,6,7,8', `${name}: unexpected sequence ${seen}`)
    await lane('completed').waitFor()
    assert(/integration|整合/i.test(await page.locator('[role=log]').innerText()), 'integration log missing')
    await run.click(); await lane('running').waitFor(); await lane('completed').waitFor({ timeout: 15000 })
    for (const tab of await page.locator('[data-stage]').all()) {
      const before = await page.locator('.ph-artifact').innerText()
      await tab.focus(); await page.keyboard.press('Enter')
      assert(await tab.getAttribute('aria-pressed') === 'true', 'stage selection')
      const after = await page.locator('.ph-artifact').innerText()
      assert(after.trim().length > 20, 'stage artifact empty')
      if (await tab.getAttribute('data-stage') !== 'goal') assert(before !== after, 'stage artifact did not change')
    }
    const actions = page.locator('.ph-intro > h1 + p + .ph-actions')
    assert(await actions.locator('a.primary').isVisible(), `${name}: onboarding action missing below the subtitle`)
    const launchCommand = actions.locator('.ph-launch-command')
    assert(await launchCommand.locator('code').innerText() === 'npx @pphboy/pidone', `${name}: install command missing beside onboarding`)
    const copy = launchCommand.locator('[data-action=copy]')
    assert(await copy.locator('svg').count() === 1 && Boolean(await copy.getAttribute('aria-label')), `${name}: copy icon requires an accessible label`)
    await copy.click()
    assert(await page.evaluate(() => navigator.clipboard.readText()) === 'npx @pphboy/pidone', 'home clipboard mismatch')
    await run.click(); await lane('running').waitFor()
    await page.locator('.ph-start a').click(); await page.waitForURL(/guide\/installation/)
    await guideReady(locale); await noOverflow(`${name} docs`); await shot('guide')
    assert(await page.locator('.VPDoc a[href*="/releases/download/"]').count() === 0, `${name}: guide still presents a platform archive`)
    const code = page.locator('div[class*="language-"]').filter({ has: page.locator('button.copy') }).first()
    const expectedCode = (await code.locator('code').innerText()).trim()
    assert(expectedCode === 'npx @pphboy/pidone', `${name}: guide must lead with npm`)
    await code.locator('button.copy').click({ force: true })
    assert((await page.evaluate(() => navigator.clipboard.readText())).trim() === expectedCode, 'documentation clipboard mismatch')
    await page.goBack(); await lane('queued').waitFor(); await page.waitForTimeout(1500); await lane('queued').waitFor()
    assert((await page.locator('[data-role=steps]').innerText()).includes('1 / 8'), 'return after unmount did not stay reset')
    if (width === 1440) {
      await page.locator('.VPNavBarSearch button').first().click()
      const search = page.locator('.VPLocalSearchBox input').first()
      await search.fill(locale ? '安装' : 'installation')
      await page.locator('.VPLocalSearchBox a[href*="installation"]').first().click()
      await page.waitForURL(/guide\/installation/)
      await page.locator('.VPNavBarTranslations button').first().click()
      await page.getByRole('link', { name: locale ? 'English' : '简体中文' }).last().click()
      await page.waitForURL(locale ? /\/pidone\/guide\/installation/ : /\/pidone\/zh\/guide\/installation/)
    } else {
      await page.locator('button.VPNavBarHamburger').click()
      await page.locator('.VPNavScreen a[href*="guide/installation"]').first().click()
      await page.waitForURL(/guide\/installation/)
      await guideReady(locale)
      await page.locator('.VPNavBarSearch button').first().click()
      const search = page.locator('.VPLocalSearchBox input').first()
      await search.fill(locale ? '安装' : 'installation')
      await page.locator('.VPLocalSearchBox a[href*="installation"]').first().click()
      await page.waitForURL(/guide\/installation/); await guideReady(locale)
      await page.locator('button.VPNavBarHamburger').click()
      await page.locator('.VPNavScreenTranslations button').click()
      await page.locator('.VPNavScreenTranslations').getByRole('link', { name: locale ? 'English' : '简体中文' }).click()
      await page.waitForURL(locale ? /\/pidone\/guide\/installation/ : /\/pidone\/zh\/guide\/installation/)
      await guideReady(!locale)
    }
    // Explicit direct deep link, independently of client-side navigation.
    await page.goto(new URL(`${locale}guide/workflow.html`, base).href, { waitUntil: 'networkidle' })
    assert(await page.locator('h1').count() > 0, `${name}: deep link missing heading`)
    await noOverflow(`${name} deep link`)
    console.log(`✓ ${name}: simulation, navigation, search/copy and screenshots`)
    await context.close()
  }
  if (errors.length) throw new Error(errors.join('\n'))
  console.log(`Browser checks passed; screenshots: ${screenshots}`)
} finally { await browser.close() }
