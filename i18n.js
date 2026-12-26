// The unqualified URL always opens in Simplified Chinese, including on English devices.
export const english = new URLSearchParams(globalThis.location?.search).get('lang') === 'en'
export const t = (zh, en) => english ? en : zh
export const locale = t('zh-CN', 'en')

const names = {
  '全部': 'All', '新建项目': 'New projects', '功能迭代': 'Features',
  '界面设计': 'UI design', '调试修复': 'Debugging', '代码质量': 'Code quality', '部署交付': 'Deployment',
}
export const categoryLabel = key => t(key, names[key])

export function siteLink(hash = '', en = english) {
  return location.origin + location.pathname + (en ? '?lang=en' : '') + hash
}

export function setupLanguage() {
  document.documentElement.lang = locale
  document.addEventListener('click', event => {
    if (event.target.closest('[data-language]')) location.assign(siteLink(location.hash, !english))
  })
  if (!english) return
  document.title = 'VibeCue · Vibe Coding Prompt Factory'
  document.querySelector('meta[name=description]').content = 'Rescue stuck coding agents, enhance prompts, limit edits, and choose agent presets. Explore bilingual workflows and prompts from MVP to release.'
  document.querySelector('.factory').alt = 'A little factory turning ideas into code'
  document.querySelector('.intro h1').lastChild.textContent = ' Prompt Factory'
  document.querySelector('#search').placeholder = 'Search workflows, prompts, or keywords…'
  // Only the initial, static page shell has these attributes. User content stays untouched.
  for (const el of document.querySelectorAll('[data-en]')) {
    const text = [...el.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
    text.textContent = el.dataset.en
  }
  for (const el of document.querySelectorAll('[data-en-label]')) {
    el.setAttribute('aria-label', el.dataset.enLabel)
    if (el.title) el.title = el.dataset.enLabel
  }
  document.querySelector('.github').href = 'https://github.com/Iphsiibl/vibecue/blob/main/README.en.md'
}
