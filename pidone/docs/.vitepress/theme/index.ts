import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'

/**
 * PiDone site theme.
 *
 * The homepage work stream adds `Home.vue` next to this file and imports it
 * here (or with a local import from `docs/index.md`). Keep this file limited to
 * shared theme concerns so page-level components stay independently verifiable.
 */
export default {
  extends: DefaultTheme
} satisfies Theme
