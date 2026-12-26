import { t } from './i18n.js'
import { icon } from './icons.js'
import { createStore } from './storage.js'

export const $ = selector => document.querySelector(selector)
export const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let timer
const toast = $('#toast')
export function notify(message) {
  // Keep feedback within the topmost modal's top layer.
  const owner = document.querySelector('#utility[open]') || document.querySelector('#panel[open]') || document.body
  owner.append(toast)
  toast.textContent = message
  toast.hidden = false
  clearTimeout(timer)
  timer = setTimeout(() => { toast.hidden = true }, 2200)
}

// Show storage warnings after any dialog re-render triggered by the same event.
const store = createStore(() => localStorage, message => queueMicrotask(() => notify(message)))
export const { data, clearData, remember, projectFor, reload } = store
export const save = () => store.save({ active: location.hash.slice(1) })

export function bookmark(item) {
  const active = data.saved.includes(item.id)
  const label = t((active ? '取消收藏' : '收藏') + '「' + item.title + '」', (active ? 'Unsave ' : 'Save ') + item.title)
  return `<button class="quiet bookmark" data-bookmark="${item.id}" aria-label="${label}" title="${label}" aria-pressed="${active}">${icon('bookmark', 20)}</button>`
}

const badges = {
  '新建项目': ['rocket','orange'], '功能迭代': ['layers','purple'],
  '调试修复': ['bug','green'], '界面设计': ['layout','blue'],
  '代码质量': ['code','rose'], '部署交付': ['box','ochre'],
  api: ['plug','teal'], performance: ['gauge','blue'], creative: ['magic','purple'],
}
export function badge(item) {
  const [symbol, color] = badges[item.id] ?? badges[item.category]
  return `<span class="badge ${color}">${icon(symbol, 25)}</span>`
}

export function utility(title, body) {
  const dialog = $('#utility')
  dialog.innerHTML = `<header><h2 id="utility-title">${title}</h2><button class="quiet" aria-label="${t('关闭','Close')}">${icon('close', 21)}</button></header>${body}`
  dialog.querySelector('header button').onclick = () => dialog.close()
  dialog.showModal()
  return dialog
}

export async function copy(text, message, onSuccess) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const dialog = utility(t('请手动复制', 'Copy manually'), t('<p>浏览器未允许自动复制，请复制下方已选中的内容。</p><textarea aria-label="待复制内容" readonly rows="10"></textarea>', '<p>Clipboard access is unavailable. Copy the selected text below.</p><textarea aria-label="Text to copy" readonly rows="10"></textarea>'))
    const input = dialog.querySelector('textarea')
    input.value = text
    input.focus()
    input.select()
    input.oncopy = () => onSuccess?.()
    return
  }
  if (onSuccess?.() !== false) notify(message)
}
