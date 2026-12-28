import { t } from './i18n.js'
import { $, escapeText as esc } from './common.js'
import { icon } from './icons.js'
import { startFlow } from './discovery.js'
import { cases } from './data/cases.js'
import { designDemos } from './demos-design.js'
import { deliveryDemos } from './demos-delivery.js'

function ledger(root) {
  const months = [t('7 月', 'July'), t('8 月', 'August')]
  const categories = [t('餐饮', 'Food'), t('交通', 'Transit')]
  const amounts = [[28, 6], [20, 0]]
  const currency = t('¥', '$')
  root.innerHTML = `<div class="demo-row">
      <b>${t('支出明细', 'Expenses')}</b>
      <div class="demo-switch">${months.map(m => `<button>${m}</button>`).join('')}</div>
    </div><div class="ledger" aria-live="polite"></div>`
  const buttons = root.querySelectorAll('button')
  function update(month) {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', month === i))
    const total = amounts[month].reduce((a, b) => a + b, 0)
    root.querySelector('.ledger').innerHTML = `
      <output>${currency}${total}</output>
      ${amounts[month].map((n, i) => `<div class="demo-row">
        <span>${categories[i]}</span><div class="demo-bar"><div style="width:${100*n/total}%"></div></div>
        <b>${currency}${n}</b></div>`).join('')}`
  }
  buttons.forEach((b, i) => { b.onclick = () => update(i) })
  update(0)
}

function shelf(root, sameTitle) {
  const prince = t('小王子', 'The Little Prince')
  const books = sameTitle ? [prince, prince] : [prince, t('小岛', 'Little Island'), t('月亮与六便士', 'The Moon and Sixpence')]
  root.innerHTML = sameTitle
    ? `<p>${t('试试只给 17 号书加星。', 'Try starring only book 17.')}</p>`
    : `<div class="demo-row shelf-filter"><input type="search" aria-label="${t('搜书名','Search books')}" placeholder="${t('搜书名','Search books')}" value="${t('小','Little')}">
      <label><input type="checkbox">${t('只看收藏','Favorites only')}</label></div>`
  const rows = books.map((book, i) => {
    const row = document.createElement('button')
    row.className = 'demo-row shelf-book'
    row.innerHTML = `<span>${sameTitle ? `<small>#${[17,42][i]}</small> ` : ''}${book}</span><span aria-hidden="true"></span>`
    row.setAttribute('aria-pressed', !sameTitle && i === 0)
    row.onclick = () => {
      row.setAttribute('aria-pressed', row.getAttribute('aria-pressed') !== 'true')
      update()
      if (row.hidden) only.focus()
    }
    root.append(row)
    return row
  })
  const search = root.querySelector('input[type=search]')
  const only = root.querySelector('input[type=checkbox]')
  const empty = document.createElement('p')
  empty.textContent = t('没有匹配的书','No matching books')
  empty.setAttribute('role', 'status')
  root.append(empty)
  function update() {
    const query = search?.value.trim().toLowerCase() || ''
    rows.forEach((row, i) => {
      const favorite = row.getAttribute('aria-pressed') === 'true'
      row.lastElementChild.textContent = favorite ? '★' : '☆'
      row.hidden = !books[i].toLowerCase().includes(query) || (only?.checked && !favorite)
    })
    empty.hidden = rows.some(row => !row.hidden)
  }
  root.oninput = update
  update()
}

const demos = {
  mvp: ledger, feature: root => shelf(root, false), debug: root => shelf(root, true),
  ...deliveryDemos, ...designDemos,
}

// A preview has no project of its own. Only the explicit start action writes a round.
export function openCase(item, request) {
  const dialog = $('#case-view')
  const sample = cases[item.id][t('zh', 'en')]
  dialog.innerHTML = `
    <header class="case-top">
      <img src="assets/flows/${item.id}.svg" width="72" height="54" alt="">
      <div><p>${t('案例','Example')} · ${esc(item.title)}</p><h2 id="case-title">${esc(sample.title)}</h2></div>
      <button class="quiet" data-case-close aria-label="${t('关闭案例','Close example')}" autofocus>${icon('close',21)}</button>
    </header>
    <div class="case-body">
      <section class="case-request"><h3>${t('原始需求','Request')}</h3><p>${esc(sample.task)}</p></section>
      <section class="case-plan">
        <h3>${t('分步做法','Walkthrough')}</h3>
        <ol class="case-steps">${item.steps.map((step,i) => `
          <li><b>${esc(step.title)}</b><p>${esc(sample.steps[i])}</p></li>`).join('')}</ol>
      </section>
      <section class="case-result">
        <h3>${t('试试效果','Try the result')}<small>${t('本地演示，关闭后重置','Demo resets on close')}</small></h3>
        <div class="case-demo"></div>
        <h3>${t('要保留的要求','Constraints')}</h3><p>${esc(sample.keep)}</p>
        <h3>${t('怎么验收','How to check')}</h3><p>${esc(sample.check)}</p>
      </section>
    </div>
    <footer class="panel-foot">
      <button class="text-btn" data-case-open>${request ? t('用我的需求','Use my request') : t('打开工作流','Open workflow')}</button>
      <button class="primary" data-case-start>${t('带入案例','Use example')}${icon('arrow',16)}</button>
    </footer>`
  demos[item.id](dialog.querySelector('.case-demo'))
  dialog.querySelector('[data-case-close]').onclick = () => dialog.close()
  dialog.querySelector('[data-case-start]').onclick = () => {
    dialog.close()
    startFlow(item.id, sample.task, sample.keep + '\n' + t('验收方法：','Check: ') + sample.check)
  }
  dialog.querySelector('[data-case-open]').onclick = () => {
    dialog.close()
    if (request) startFlow(item.id, request)
    else location.hash = item.id
  }
  dialog.showModal()
}
