import { icon } from './icons.js'
import { findItem, categories, selectItems } from './library.js'
import { $, badge, bookmark, copy, data, notify, remember, save } from './common.js'
import { openWorkspace, openGuide } from './workspace.js'

const all = selector => document.querySelectorAll(selector)
const state = { page: 'library', kind: 'flows', category: '全部', query: '', sort: 'default' }
const pages = {
  library: [$('h1').innerHTML, $('#intro-text').textContent, '推荐排序'],
  saved: ['我的收藏', '把常用的工作流和提示词放在这里，随时回来继续。', '最近收藏'],
  recent: ['最近使用', '查看最近用过的提示词，或从上次停下的步骤继续。', '最近使用'],
}
const panel = $('#panel')
const results = $('#results')
const search = $('#search')
all('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon, el.dataset.size) })

function card(item) {
  const project = data.work[item.id]
  const round = project?.rounds[project.active]
  const count = round?.done.length
  const total = round ? findItem(round.template).steps?.length : item.steps?.length
  const action = count ? (count === total ? '查看记录' : '继续工作流') : '查看工作流'
  const metadata = item.steps
    ? icon('flow', 16) + (count ? `已完成 ${count}/${total} 步` : `${total} 个步骤`)
    : item.category
  return `<article class="card">
    ${badge(item)}
    ${bookmark(item)}
    <div class="summary">
      <h2><a href="#${item.id}">${item.title}</a></h2>
      <p>${item.desc}</p>
    </div>
    <div class="card-foot">
      <span>${metadata}</span>
      ${item.steps ? `<span class="enter">${action} ${icon('arrow',17)}</span>` :
        `<button data-copy="${item.id}" title="仅复制原始提示词，编辑后请在详情内复制">${icon('copy', 16)}复制原文</button>`}
    </div>
  </article>`
}

function render(chooseKind = false) {
  const selected = selectItems(state, data)
  const grouped = { flows: selected.filter(i => i.steps), singles: selected.filter(i => !i.steps) }
  if (chooseKind && !grouped[state.kind].length && selected.length) {
    state.kind = grouped.flows.length ? 'flows' : 'singles'
  }
  for (const el of all('[data-kind]')) {
    el.setAttribute('aria-pressed', state.kind === el.dataset.kind)
    el.querySelector('span').textContent = grouped[el.dataset.kind].length
  }
  for (const el of all('[data-view]')) el.setAttribute('aria-pressed', data.view === el.dataset.view)
  for (const el of all('[data-category]')) el.setAttribute('aria-pressed', state.category === el.dataset.category)
  $('#clear').hidden = !state.query
  $('kbd').hidden = !!state.query
  $('#order').textContent = $('#sort').selectedOptions[0].textContent
  results.className = 'results ' + data.view
  const items = grouped[state.kind]
  $('#count').textContent = '找到 ' + items.length + ' 条结果'
  results.innerHTML = items.map(card).join('')
  if (!items.length) {
    const filtered = state.category !== '全部' || state.query
    const message = selected.length ? '另一类里有匹配结果' : filtered ? '没有匹配的内容' :
      state.page === 'saved' ? '点击卡片右上角的书签，即可加入收藏' : '使用过的提示词会显示在这里'
    const target = selected.length ? (state.kind === 'flows' ? '独立提示词' : '工作流') : ''
    results.innerHTML = `<div class="empty">${icon(selected.length || filtered ? 'search' : state.page === 'saved' ? 'bookmark' : 'history',30)}
      <h2>${message}</h2><button class="outline">${target ? '查看' + target : filtered ? '清空筛选' : '浏览提示词库'}</button></div>`
    results.querySelector('button').onclick = () => {
      if (target) render(true)
      else if (filtered) reset()
      else location.hash = 'library'
    }
  }
}

function reset() {
  state.query = search.value = ''
  state.category = '全部'
  state.sort = $('#sort').value = 'default'
  render(true)
}

$('#filters').innerHTML = categories.map(c => `<button data-category="${c}">${c}</button>`).join('')
search.oninput = () => { state.query = search.value; render(true) }
$('#clear').onclick = () => { search.value = ''; search.oninput(); search.focus() }
$('#sort').onchange = e => { state.sort = e.target.value; render() }
for (const el of all('[data-view]')) el.onclick = () => { data.view = el.dataset.view; save(); render() }
for (const el of all('[data-category]')) el.onclick = () => { state.category = el.dataset.category; render(true) }
for (const el of all('[data-kind]')) el.onclick = () => { state.kind = el.dataset.kind; render() }

document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
    !$('dialog[open]') && document.activeElement !== search) {
    event.preventDefault()
    search.focus()
  }
})
document.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  const { bookmark: id, copy: copyId } = button.dataset
  if (id) {
    const active = data.saved.includes(id)
    data.saved = active ? data.saved.filter(x => x !== id) : [id, ...data.saved]
    if (save() !== false) notify(active ? '已取消收藏' : '已加入我的收藏')
    if (panel.open) button.outerHTML = bookmark(findItem(id))
    render()
    const container = panel.open ? panel : results
    container.querySelector(`[data-bookmark="${id}"]`)?.focus({preventScroll: true})
  }
  if (copyId) {
    copy(findItem(copyId).prompt, '已复制原始提示词', () => {
      const ok = remember(copyId)
      if (state.page === 'recent' || state.sort === 'recent') render()
      return ok
    })
  }
})

function route() {
  const hash = location.hash.slice(1)
  const item = findItem(hash)
  if (!results.children.length) {
    state.kind = item && !item.steps ? 'singles' : 'flows'
    $('[data-page=library]').setAttribute('aria-current', 'page')
    render(true)
  }
  if (item || hash === 'guide') {
    if (item) openWorkspace(item)
    else openGuide()
    return
  }
  if (panel.open) panel.close()
  const page = Object.hasOwn(pages, hash) ? hash : 'library'
  state.page = page
  const [title, desc, order] = pages[page]
  $('h1').innerHTML = title
  $('#intro-text').textContent = desc
  $('#sort').options[0].textContent = order
  $('#sort').options[2].hidden = page === 'recent'
  for (const el of all('[data-page]')) {
    if (el.dataset.page === page) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  }
  reset()
}

for (const link of all('[data-page], .brand')) {
  link.addEventListener('click', () => {
    if (link.hash === location.hash) reset()
  })
}

for (const dialog of all('dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  })
}
panel.addEventListener('close', () => {
  if (panel.open) return
  const hash = location.hash.slice(1)
  if (findItem(hash) || hash === 'guide') history.replaceState(null, '', '#' + state.page)
  render()
  results.querySelector(`a[href="#${CSS.escape(hash)}"]`)?.focus({preventScroll:true})
})
window.addEventListener('hashchange', route)
route()
