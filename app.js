import { t, english, setupLanguage, categoryLabel } from './i18n.js'
import { icon } from './icons.js'
import { findItem, categories, selectItems } from './library.js'
import { $, bookmark, copy, data, notify, reload, remember, save } from './common.js'
import { openWorkspace, openGuide, openFirst } from './workspace.js'
import { showDesigner } from './design.js'
import { isToolPage, showTools } from './toolkit.js'
import { setupJump, refreshJump } from './jump.js'
import { isTaskQuery, suggestions } from './finder.js'
import { caseButton, copyButton, copySuggestion, showPicks, startRequest } from './discovery.js'
import { openCase } from './case-view.js'

setupLanguage()
setupJump()
const all = selector => document.querySelectorAll(selector)
const state = { page: 'library', kind: 'singles', category: '全部', query: '', sort: 'default' }
const featured = ['single-debug', 'single-review', 'single-polish', 'single-change', 'single-handoff']
const pages = {
  library: [$('h1').innerHTML, $('#intro-text').textContent, t('推荐排序', 'Recommended')],
  design: ['', '', t('推荐排序', 'Recommended')],
  saved: [t('我的收藏', 'Saved'), t('把常用的工作流和提示词放在这里，随时回来继续。', 'Keep your favorite workflows and prompts close at hand.'), t('最近收藏', 'Recently saved')],
  recent: [t('最近使用', 'Recent'), t('查看最近用过的提示词，或从上次停下的步骤继续。', 'Revisit a prompt or pick up where you left off.'), t('最近使用', 'Recent')],
}
const panel = $('#panel')
const results = $('#results')
const search = $('#search')
const libraryHint = t('试试「保存后出现两条记录」','Try “One save creates two records”')
search.placeholder = libraryHint
const suggest = $('#suggest')
const filterPanel = $('#filter-panel')
const filterToggle = $('#filter-toggle')
const activeFilters = $('#active-filters')
let kindBeforeSearch
let picking = false
let carryRequest = false
all('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon, el.dataset.size) })

function card(item, index) {
  const project = data.work[item.id]
  const round = project?.rounds[project.active]
  const count = round?.done.length
  const total = round ? findItem(round.template).steps?.length : item.steps?.length
  const progress = count ? (count === total ? t('已完成', 'Completed') : t(`已完成 ${count}/${total}`, `${count}/${total} done`)) : ''
  // Give short Chinese descriptions a natural break at the comma on narrow screens.
  const description = english ? item.desc : `<span>${item.desc.replaceAll('，', '，</span><span>')}</span>`
  return `<article class="card${item.steps ? ' flow-card' : ''}">
    <span class="number" aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>
    ${item.steps ? `<img class="flow-art" src="assets/flows/${item.id}.svg" width="144" height="108" alt="">` : ''}
    <div class="summary">
      <h2><a href="#${item.id}">${item.title}</a></h2>
      <p>${description}</p>
    </div>
    <div class="card-foot">
      ${item.steps ? `${caseButton(item)}
        <span class="${progress ? 'progress' : ''}">${progress || t(`${total} 步`, `${total} steps`)} ${icon('arrow',15)}</span>` :
        copyButton(item.id, item.title, carryRequest)}
    </div>
    ${bookmark(item)}
  </article>`
}

function showFilters(open) {
  filterPanel.hidden = !open
  filterToggle.setAttribute('aria-expanded', String(open))
  activeFilters.hidden = open || !activeFilters.querySelector('span').textContent
}

function render(chooseKind = false) {
  if (isToolPage(state.page)) return
  $('#jump').hidden = state.page !== 'library'
  refreshJump()
  const design = state.page === 'design'
  const emptyCollection = (state.page === 'saved' || state.page === 'recent') && !data[state.page].length
  $('.search').hidden = $('.toolbar').hidden = $('#intro-text').hidden = emptyCollection
  if (emptyCollection) resetOptions()
  const shortcuts = state.page === 'library' && !picking ? suggestions(state.query) : []
  // A keyword in an editing prompt can match a read-only request. Never pair
  // that request with an editing instruction in the automatic results.
  const reviewOnly = shortcuts[0]?.readOnly
  const selected = reviewOnly ? [] :
    selectItems(design ? {...state, page:'library'} : picking ? {...state, query:''} : state, data)
  carryRequest = picking || (state.page === 'library' && isTaskQuery(state.query) &&
    (!shortcuts.length || shortcuts.some(hit => hit.id !== 'projects' && hit.id !== 'presets')))
  showPicks(suggest, shortcuts, carryRequest, picking)
  const duplicate = shortcuts.length === 1 && selected.length === 1 &&
    selected[0].prompt && selected[0].id === shortcuts[0].id
  $('.catalog').hidden = !!reviewOnly || (state.category === '全部' &&
    (!!duplicate || (!!shortcuts.length && !selected.length)))
  $('.design-entry').hidden = design || state.category !== '界面设计'
  const grouped = { flows: selected.filter(i => i.steps), singles: selected.filter(i => !i.steps) }
  if (state.page === 'library' && state.sort === 'default' && state.category === '全部' && !state.query) {
    const rank = item => featured.includes(item.id) ? featured.indexOf(item.id) : featured.length
    grouped.singles.sort((a,b) => rank(a) - rank(b))
  }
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
  activeFilters.querySelector('span').textContent = [
    !design && state.category !== '全部' && categoryLabel(state.category),
    state.sort !== 'default' && $('#order').textContent,
  ].filter(Boolean).join(' · ')
  showFilters(!filterPanel.hidden)
  results.className = 'results ' + data.view
  const items = grouped[state.kind]
  $('#count').textContent = english ? items.length + ' results' : '找到 ' + items.length + ' 条结果'
  results.innerHTML = items.map(card).join('')
  if (!items.length) {
    const filtered = (!design && state.category !== '全部') || state.query
    const message = selected.length ? t('另一类里有匹配结果', 'Matches found in the other tab') : filtered ? t('没有匹配的内容', 'No matches found') :
      state.page === 'saved' ? t('点击提示词旁的书签，即可加入收藏', 'Use the bookmark beside a prompt to save it here.') : t('使用过的提示词会显示在这里', 'Your recently used prompts will appear here.')
    const target = selected.length ? (state.kind === 'flows' ? t('独立提示词', 'prompts') : t('工作流', 'workflows')) : ''
    results.innerHTML = `<div class="empty">${icon(selected.length || filtered ? 'search' : state.page === 'saved' ? 'bookmark' : 'history',30)}
      <h2>${message}</h2><button class="outline">${target ? t('查看', 'Show ') + target : filtered ? t('清空筛选', 'Clear filters') : t('浏览提示词库', 'Explore the library')}</button>
      ${state.page === 'library' && !target && state.query.trim() && !picking ? `<button class="primary" data-pick>${t('带着原话选模板','Choose a template for this request')}</button>` : ''}</div>`
    results.querySelector('button').onclick = () => {
      if (target) render(true)
      else if (filtered) reset()
      else location.hash = 'library'
    }
  }
}

function resetFilters() {
  state.category = state.page === 'design' ? '界面设计' : '全部'
  state.sort = $('#sort').value = 'default'
}

function resetOptions() {
  picking = false
  if (kindBeforeSearch && state.page !== 'design') state.kind = kindBeforeSearch
  kindBeforeSearch = null
  state.query = search.value = ''
  showFilters(false)
  resetFilters()
}

function reset() {
  resetOptions()
  render(true)
}

filterToggle.onclick = () => showFilters(filterPanel.hidden)
activeFilters.querySelector('button').onclick = () => { resetFilters(); render(true); filterToggle.focus() }
$('#filters').innerHTML = categories.map(c => `<button data-category="${c}">${categoryLabel(c)}</button>`).join('')
search.oninput = () => {
  picking = false
  if (!state.query && search.value) kindBeforeSearch = state.kind
  if (!search.value && kindBeforeSearch) {
    state.kind = kindBeforeSearch
    kindBeforeSearch = null
  }
  state.query = search.value
  render(true)
}
search.onkeydown = event => {
  if (event.isComposing || event.keyCode === 229) return
  if (event.key === 'Enter' && !suggest.hidden) suggest.querySelector('a')?.click()
  if (event.key === 'ArrowDown' && !suggest.hidden && suggest.querySelector('a')) {
    event.preventDefault()
    suggest.querySelector('a').focus()
  }
  if (event.key === 'Escape' && search.value) $('#clear').click()
}
$('#clear').onclick = () => { search.value = ''; search.oninput(); search.focus() }
$('#sort').onchange = e => { state.sort = e.target.value; render() }
for (const el of all('[data-view]')) el.onclick = () => { data.view = el.dataset.view; save(); render() }
for (const el of all('[data-category]')) el.onclick = () => { state.category = el.dataset.category; render(true) }
for (const el of all('[data-kind]')) el.onclick = () => {
  state.kind = el.dataset.kind
  if (state.query) kindBeforeSearch = state.kind
  render()
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !filterPanel.hidden && !$('dialog[open]') &&
    (filterPanel.contains(event.target) || event.target === filterToggle)) {
    showFilters(false)
    filterToggle.focus()
  }
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
    !isToolPage(state.page) && state.page !== 'design' && !$('.search').hidden &&
    !$('dialog[open]') && document.activeElement !== search) {
    event.preventDefault()
    search.focus()
  }
})
document.addEventListener('click', event => {
  const link = event.target.closest('#suggest a, #results .summary a')
  if (link && carryRequest && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault()
    startRequest(link.hash.slice(1), state.query.trim())
    return
  }
  const button = event.target.closest('button')
  if (!button) return
  if (button.hasAttribute('data-pick')) {
    picking = !picking
    if (picking) resetFilters()
    render(true)
    if (picking) results.querySelector('.summary a')?.focus()
    else search.focus()
    return
  }
  if (button.dataset.case) {
    openCase(findItem(button.dataset.case), carryRequest ? state.query.trim() : '')
    return
  }
  const { bookmark: id, copy: copyId } = button.dataset
  if (id) {
    const active = data.saved.includes(id)
    data.saved = active ? data.saved.filter(x => x !== id) : [id, ...data.saved]
    if (save() !== false) notify(active ? t('已取消收藏', 'Removed from saved items') : t('已加入我的收藏', 'Saved to your library'))
    if (panel.open) button.outerHTML = bookmark(findItem(id))
    render()
    const container = panel.open ? panel : results
    container.querySelector(`[data-bookmark="${id}"]`)?.focus({preventScroll: true})
  }
  if (copyId) {
    const task = button.hasAttribute('data-include-task') ? state.query.trim() : ''
    const message = task ? t('已复制需求和提示词，粘贴到 AI 对话中即可。', 'Request and prompt copied. Paste into your AI chat.')
      : t('已复制提示词，粘贴到 AI 对话中即可。', 'Prompt copied. Paste into your AI chat.')
    copy(copySuggestion(copyId, task), message, () => {
      if (!findItem(copyId)) return
      const ok = remember(copyId)
      if (state.page === 'recent' || state.sort === 'recent') render()
      return ok
    })
  }
})

function route() {
  showFilters(false)
  if ($('#case-view').open) $('#case-view').close()
  const hash = location.hash.slice(1)
  const item = findItem(hash)
  if (!results.children.length) {
    state.kind = item?.steps ? 'flows' : 'singles'
    $('[data-page=library]').setAttribute('aria-current', 'page')
    render(true)
  }
  if (item || hash === 'guide' || hash === 'start') {
    if (item) openWorkspace(item)
    else if (hash === 'start') openFirst()
    else openGuide()
    return
  }
  if (panel.open) panel.close()
  const kit = isToolPage(hash)
  const page = kit || Object.hasOwn(pages, hash) ? hash : 'library'
  if (page !== state.page) window.scrollTo(0, 0)
  state.page = page
  for (const el of all('[data-page]')) {
    if (el.dataset.page === (kit ? 'tools' : page)) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  }
  const design = page === 'design'
  $('.hero').classList.toggle('library-hero', page === 'library')
  $('.hero').hidden = design || kit
  suggest.hidden = true
  search.placeholder = page === 'library' ? libraryHint : t('搜索工作流或提示词','Search workflows or prompts…')
  $('.catalog').hidden = kit
  $('#toolkit').hidden = !kit
  $('#filters').hidden = design
  $('#designer').hidden = !design
  if (kit) return showTools(page)
  const [title, desc, order] = pages[page]
  if (design) {
    showDesigner()
    state.kind = 'flows'
  }
  $('.hero h1').innerHTML = title
  $('#intro-text').textContent = desc
  $('#sort').options[0].textContent = order
  $('#sort').options[2].hidden = page === 'recent'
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
  if (findItem(hash) || hash === 'guide' || hash === 'start') history.replaceState(null, '', '#' + state.page)
  reload()
  render()
  results.querySelector(`a[href="#${CSS.escape(hash)}"]`)?.focus({preventScroll:true})
})
// Keep the label in sync with other tabs without replacing an editor's live draft.
window.addEventListener('storage', () => {
  if (panel.open || state.page !== 'library') return
  reload()
  refreshJump()
})
$('#case-view').addEventListener('close', event => {
  if (!event.target.open) event.target.replaceChildren()
})
window.addEventListener('hashchange', route)
route()
