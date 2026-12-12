import { defineConfig, type DefaultTheme } from 'vitepress'
import release from './release.json'

const description =
  'PiDone is a local-first AI development workbench for reviewed goals and verified engineering delivery.'
const repository = 'https://github.com/pphboy/pidone'

type Page = { text: string; link: string }

function localeConfig(chinese: boolean): DefaultTheme.Config {
  const prefix = chinese ? '/zh' : ''
  const link = (path: string) => `${prefix}${path}`
  const label = (english: string, simplified: string) => (chinese ? simplified : english)
  const page = (path: string, text: string): Page => ({ text, link: link(path) })
  const pages = (...items: Page[]): Page[] => items

  const nav: DefaultTheme.NavItem[] = [
    {
      text: label('Guide', '指南'),
      link: link('/guide/installation'),
      activeMatch: `^${prefix}/guide/`
    }
  ]
  nav.push({ text: label('Demo', '演示'), link: link('/demo/'), activeMatch: `^${prefix}/demo/` })
  nav.push({ text: label('Reference', '参考'), link: link('/reference/'), activeMatch: `^${prefix}/reference/` })
  nav.push({ text: 'GitHub', link: repository })

  const sidebar: DefaultTheme.SidebarItem[] = [
    { text: label('Home', '首页'), link: link('/') },
    {
      text: label('Start here', '开始使用'),
      items: pages(
        page('/guide/installation', label('Installation', '安装')),
        page('/guide/quick-start', label('Quick start', '快速上手'))
      )
    },
    {
      text: label('Working with PiDone', '使用 PiDone'),
      items: pages(
        page('/guide/workflow', label('Workflow', '工作流程')),
        page('/guide/workbench', label('Workbench', '工作台')),
        page('/guide/configuration', label('Configuration', '配置'))
      )
    },
    {
      text: label('Demo', '演示'),
      items: pages(page('/demo/index', label('Interactive task board', '互动任务看板')))
    },
    {
      text: label('Reference', '参考'),
      items: pages(
        page('/reference/index', label('Technical reference', '技术参考'))
      )
    }
  ]

  return {
    nav,
    sidebar,
    outline: { level: [2, 3], label: label('On this page', '本页目录') },
    editLink: {
      pattern: 'https://github.com/pphboy/pphboy.github.io/edit/main/pidone/docs/:path',
      text: label('Edit this page on GitHub', '在 GitHub 上编辑此页')
    },
    footer: {
      message: label(
        'Local-first. Review first. Verified delivery.',
        '本地优先，评审先行，验证交付。'
      )
    }
  }
}

function chineseThemeConfig(): DefaultTheme.Config {
  return {
    ...localeConfig(true),
    docFooter: { prev: '上一页', next: '下一页' },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '切换语言',
    skipToContentLabel: '跳转到正文',
    darkModeSwitchLabel: '外观'
  }
}

export default defineConfig({
  lang: 'en-US',
  title: 'PiDone',
  description,
  base: '/pidone/',
  // GitHub Pages has no rewrite rules, so keep .html links.
  cleanUrls: false,
  // The reviewed visual identity deliberately uses a fixed light surface.
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/pidone/logo.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/pidone/logo.png' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['meta', { property: 'og:site_name', content: 'PiDone' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'PiDone | From goal to verified delivery' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:image', content: 'https://pphboy.github.io/pidone/logo.png' }]
  ],
  sitemap: { hostname: 'https://pphboy.github.io/pidone/' },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: localeConfig(false)
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      description: 'PiDone 是一个本地优先的 AI 开发工作台，面向经评审的目标与可验证的工程交付。',
      head: [
        [
          'meta',
          {
            property: 'og:description',
            content: 'PiDone 是一个本地优先的 AI 开发工作台，面向经评审的目标与可验证的工程交付。'
          }
        ]
      ],
      themeConfig: chineseThemeConfig()
    }
  },
  themeConfig: {
    siteTitle: `PiDone ${release.tag}`,
    logo: { src: '/logo.png', alt: 'PiDone' },
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详情',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    }
  }
})
