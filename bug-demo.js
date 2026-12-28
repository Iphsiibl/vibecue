import { copy } from './common.js'
import { t } from './i18n.js'
import { icon } from './icons.js'

const names = {
  star: t('单独收藏', 'One favorite'),
  swap: t('交换排序', 'Reorder'),
  reload: t('模拟刷新', 'Reload'),
}
const labels = {
  pass: t('通过', 'Passed'),
  fail: t('未通过', 'Failed'),
  pending: t('未验证', 'Untested'),
}
const fix = mode => t('修复 ', 'Fix ') + mode
const orderText = order => order.map(id => '#' + id).join(' → ')

// Both implementations replay the same experiment. Their "saved" values
// live only inside this view, independent of real drafts and acceptance data.
function shelf(mode, order, selected) {
  const key = (id, row) => mode === 'A' ? row : id
  const snapshot = order.map(key).filter((_, i) => selected.has(order[i]))
  let favorites = new Set(snapshot)
  const books = rows => rows.filter((id, i) => favorites.has(key(id, i)))
  const results = {}
  function observe(test, rows) {
    if (test === 'reload') favorites = new Set(snapshot)
    // Symmetric stars cannot distinguish a row key from a book key.
    if (selected.size !== 1 || results[test]?.state === 'fail') return
    const [expected] = selected
    const [actual] = books(rows)
    results[test] = {state:actual === expected ? 'pass' : 'fail', actual, expected, order:orderText(rows)}
  }
  observe('star', order)
  return { books, observe, results }
}

export function mountBugDemo(root) {
  let mode = 'A'
  let order = [17, 42]
  let selected, startOrder, shelves
  const notes = {A:'', B:''}
  const find = selector => root.querySelector(selector)
  root.classList.add('book-trial')
  root.innerHTML = `<div class="trial-caption">${t('先交换顺序，再切换修复方案。星标应该跟着书的编号走。', 'Swap the order, then compare fixes. The star should stay with the book ID.')}</div>
    <div class="trial-bar">
      <div class="trial-modes" role="group" aria-label="${t('比较修复方案', 'Compare fixes')}">
        ${['A','B'].map(m => `<button type="button" data-demo-mode="${m}">${fix(m)}</button>`).join('')}
      </div>
      <div class="trial-actions">
        <button type="button" data-demo-swap>${icon('sort',16)}${t('交换顺序', 'Swap order')}</button>
        <button type="button" data-demo-reload>${icon('history',16)}${names.reload}</button>
      </div>
    </div>
    <div class="trial-shelf">
      ${order.map(id => `<button type="button" data-demo-book="${id}" aria-label="${t('收藏', 'Favorite')} #${id}">
        <span class="trial-cover">${icon('book',17)}</span>
        <span>${t('小王子','The Little Prince')} <span class="trial-id">#${id}</span></span>
        <span class="trial-star" aria-hidden="true"></span>
      </button>`).join('')}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div class="trial-checks">${Object.entries(names).map(([key, label]) =>
        `<span>${label} <b data-demo-result="${key}"></b></span>`).join('')}</div>
      <div class="trial-finding"></div>
    </div>
    <div class="trial-notes">
      <input type="text" maxlength="240" data-demo-note>
      <button type="button" data-demo-copy>${icon('copy',15)}<span></span></button>
    </div>
    <div class="trial-caption">${t('改星标会重新测试。练习与备注不计入项目，离开此步即清空。', 'Changing stars restarts the test. Practice and notes stay out of the project and clear when you leave this step.')}</div>`

  const note = find('[data-demo-note]')
  const finding = find('.trial-finding')
  function start(ids) {
    selected = new Set(ids)
    startOrder = orderText(order)
    shelves = {A:shelf('A', order, selected), B:shelf('B', order, selected)}
    render()
  }
  function render() {
    const current = shelves[mode]
    const marked = current.books(order)
    for (const button of root.querySelectorAll('[data-demo-mode]')) {
      button.setAttribute('aria-pressed', button.dataset.demoMode === mode)
    }
    order.forEach(id => {
      const button = find(`[data-demo-book="${id}"]`)
      button.setAttribute('aria-pressed', marked.includes(id))
      button.querySelector('.trial-star').textContent = marked.includes(id) ? '★' : '☆'
    })
    for (const key of Object.keys(names)) {
      const result = find(`[data-demo-result="${key}"]`)
      result.dataset.state = current.results[key]?.state || 'pending'
      result.textContent = labels[result.dataset.state]
    }
    const failure = Object.values(current.results).find(r => r.state === 'fail')
    const complete = !!(current.results.swap && current.results.reload)
    finding.classList.toggle('trial-failed', !!failure)
    if (failure) {
      finding.textContent = t(
        `换成 ${failure.order} 时，星标从 #${failure.expected} 跑到了 #${failure.actual}。请先补一条换序后会失败的测试，再检查收藏是否按行号读取，保留已有收藏。`,
        `With ${failure.order}, the star moved from #${failure.expected} to #${failure.actual}. Add a failing reorder test, then check for row-based lookup. Keep existing favorites.`)
    } else if (selected.size !== 1) {
      finding.textContent = t('两本书的星标相同，无法判断星标跟着哪一本。只留一颗星再试。', 'Identical stars hide the bug. Leave one book starred to test it.')
    } else {
      const id = marked[0]
      finding.textContent = t(`只有 #${id} 亮星。`, `Only #${id} is starred. `) + (complete
        ? t('本次模拟的三项检查均通过。', 'All three simulated checks passed.')
        : !current.results.swap ? t('交换顺序后还是它吗？', 'Swap the order. Is it still starred?')
          : t('再试试模拟刷新。', 'Now try reloading.'))
    }
    note.value = notes[mode]
    note.placeholder = fix(mode) + t(' 的观察（选填）', ' observation (optional)')
    note.setAttribute('aria-label',note.placeholder)
    find('[data-demo-copy] span').textContent = failure ? t('复制追问','Copy follow-up') : t('复制记录','Copy notes')
  }

  note.oninput = event => { event.stopPropagation(); notes[mode] = note.value }
  note.onchange = event => event.stopPropagation()
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    event.stopPropagation()
    const { demoMode, demoBook, demoCopy, demoSwap } = button.dataset
    if (demoMode) mode = demoMode
    else if (demoBook) {
      const ids = new Set(shelves[mode].books(order))
      const id = Number(demoBook)
      if (ids.has(id)) ids.delete(id)
      else ids.add(id)
      return start(ids)
    } else if (demoCopy !== undefined) {
      const marked = Array.from(selected, id => '#' + id).join(', ') || t('无','none')
      const report = [t('同名书验收练习 · ', 'Same-title practice · ') + fix(mode),
        t(`初始顺序 ${startOrder}，收藏 ${marked}。`, `Starting order ${startOrder}. Starred ${marked}.`),
        ...Object.keys(names).map(key => {
          const result = shelves[mode].results[key]
          return names[key] + ' · ' + (result
            ? labels[result.state] + t(`（${result.order}，亮星 #${result.actual}）`, ` (${result.order}, starred #${result.actual})`)
            : labels.pending)
        }), finding.textContent, note.value.trim()].filter(Boolean).join('\n')
      return copy(report,t('已复制练习记录','Practice notes copied'))
    } else {
      if (demoSwap !== undefined) {
        order.reverse()
        const list = find('.trial-shelf')
        list.append(list.firstElementChild)
      }
      for (const trial of Object.values(shelves)) trial.observe(demoSwap !== undefined ? 'swap' : 'reload', order)
    }
    render()
  }
  start([17])
}
