import { icon } from './icons.js'
import { findItem, newRound } from './library.js'

export const $ = selector => document.querySelector(selector)
export const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key = 'vibecue.local.v1'
const empty = () => ({ saved: [], recent: [], view: 'grid', work: {} })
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

function load() {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    if (!value) return empty()
    const data = empty()
    data.view = value.view === 'list' ? 'list' : 'grid'
    for (const list of ['saved', 'recent']) data[list] = value[list].filter(findItem)
    for (const [id, project] of Object.entries(value.work)) {
      if (!findItem(id) || !project.rounds?.[project.active]) continue
      if (project.rounds.every(round => {
        const item = findItem(round.template)
        return item && [id, 'feature'].includes(round.template) &&
          typeof round.task === 'string' && typeof round.notes === 'string' &&
          Array.isArray(round.done) && Number.isInteger(round.index) && round.index >= 0 &&
          round.index <= (item.steps?.length ?? 0) && round.edits && round.handoffs
      })) data.work[id] = project
    }
    return data
  } catch {
    notify('无法读取本地记录，本次将从空白状态开始')
    return empty()
  }
}
export const data = load()
export function save() {
  try { localStorage.setItem(key, JSON.stringify(data)) }
  catch { notify('无法写入本地存储，请先复制或导出内容') }
}

export function remember(id) {
  data.recent = [id, ...data.recent.filter(other => other !== id)]
  save()
}

export function projectFor(id) {
  return data.work[id] ??= { active: 0, rounds: [newRound(id)] }
}

export function bookmark(item) {
  const active = data.saved.includes(item.id)
  const label = (active ? '取消收藏' : '收藏') + '「' + item.title + '」'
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
  dialog.innerHTML = `<header><h2 id="utility-title">${title}</h2><button class="quiet" aria-label="关闭">${icon('close', 21)}</button></header>${body}`
  dialog.querySelector('header button').onclick = () => dialog.close()
  dialog.showModal()
  return dialog
}

export async function copy(text, message, onSuccess) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const dialog = utility('请手动复制', '<p>浏览器未允许自动复制，请复制下方已选中的内容。</p><textarea aria-label="待复制内容" readonly rows="10"></textarea>')
    const input = dialog.querySelector('textarea')
    input.value = text
    input.focus()
    input.select()
    input.oncopy = () => onSuccess?.()
    return
  }
  onSuccess?.()
  notify(message)
}
