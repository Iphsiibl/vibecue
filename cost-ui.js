import { copy, data, escapeText as esc, reload } from './common.js'
import { t } from './i18n.js'
import { icon } from './icons.js'
import { presetPicker } from './preset-picker.js'
import {
  amount, billing, costPrompt, costReport, costRow, currencies, estimateCost,
  formula, readCost, sampleCost, sampleNotice, scenarios, totalLabel,
} from './data/cost.js'

const key = 'vibecue.tools.v1.cost'
let cached
export function clearCost() {
  cached = null
  try { sessionStorage.removeItem(key) } catch { /* In-memory draft already cleared. */ }
}
function load() {
  if (cached) return readCost(cached)
  try { return readCost(JSON.parse(sessionStorage.getItem(key))) }
  catch { return readCost() }
}

const invalid = t('请填写非负数，最多 16 位整数、12 位小数。', 'Use a nonnegative number with up to 16 whole and 12 decimal digits.')
const unknown = t('待查', 'TBD')
const priceLabel = kind => kind === 'usage' ? t('单价', 'Unit rate') : t('金额', 'Amount')

function rowForm(row, index) {
  const field = (id, label, hint, type = 'decimal') => `
    <label class="cost-field"><span>${label}</span>
      <input data-field="${id}" value="${esc(row[id])}" placeholder="${hint}" autocomplete="off"
        ${type === 'decimal' ? 'inputmode="decimal"' : 'type="' + type + '"'}>
    </label>`
  const line = t('费用项 ', 'Item ') + (index + 1)
  return `<section data-cost-row="${index}" aria-label="${line}" class="cost-item" data-usage="${row.kind === 'usage'}">
    <div class="cost-fields cost-top">
      ${field('name', line, t('如模型、托管、域名', 'Model, hosting, domain…'), 'text')}
      <label class="cost-field"><span>${t('计费方式', 'Billing')}</span>
        <select data-field="kind">${Object.entries(billing).map(([k, label]) =>
          `<option value="${k}" ${row.kind === k ? 'selected' : ''}>${label}</option>`).join('')}</select>
      </label>
      <button data-cost-remove aria-label="${t('删除', 'Remove ')}${line}">${icon('trash',17)}</button>
    </div>
    <div class="cost-fields cost-rates">
      ${field('price', priceLabel(row.kind), unknown)}
      ${field('unit', t('计费单位', 'Unit'), t('如 GB、次', 'GB, calls…'), 'text')}
      ${field('free', t('每月免费量', 'Free units/mo'), '0')}
    </div>
    <div class="cost-usage">
      <p>${t('预计月用量', 'Estimated monthly usage')}</p>
      <div class="cost-fields">${Object.entries(scenarios).map(([k, label]) => field(k, label, unknown)).join('')}</div>
    </div>
    <p class="cost-error" hidden>${invalid}</p>
    <details>
      <summary>${t('价格来源与日期', 'Price source and date')}</summary>
      <div class="cost-fields cost-source">
        ${field('source', t('价格来源', 'Source'), t('网址或报价单名称', 'URL or quote reference'), 'text')}
        ${field('date', t('核价日期', 'Checked on'), '', 'date')}
      </div>
    </details>
  </section>`
}

function summary(plan) {
  const { currency, months, once } = plan
  const peak = months.reduce((max, m) => m.total > max ? m.total : max, 1n)
  const main = months[1].main
  return `<header><h2>${t('每月支出', 'Monthly costs')}</h2><span>${currency}</span></header>
    ${months.map(m => `<div class="cost-scenario" data-scenario="${m.id}" data-over="${m.over}">
      <div><b>${m.label}</b><strong>${totalLabel(m)}</strong></div>
      <div class="cost-bar" aria-hidden="true"><i style="width:${Number(m.total * 1000n / peak) / 10}%"></i></div>
      ${m.alert ? `<small>${m.alert}</small>` : ''}
    </div>`).join('')}
    <div class="cost-once"><span>${t('另付一次性费用', 'Additional one-time costs')}</span><b>${totalLabel(once)}</b></div>
    ${main.name ? `<p class="cost-driver">${t('常规情景最大已知月支出', 'Largest known typical monthly cost')} · ${esc(main.name)} ${amount(main.fee)}</p>` : ''}
    ${plan.sample ? `<p class="cost-fiction">${sampleNotice}</p>` : ''}`
}

export function showCost(root) {
  reload()
  let draft = load()
  let undo, plan
  const find = selector => root.querySelector(selector)
  root.innerHTML = `
    <a class="kit-back" href="#tools">${icon('back',16)}${t('开发工具箱','Coding toolkit')}</a>
    <header class="kit-heading"><h1>${t('开发成本规划','Cost planner')}</h1>
      <p>${t('对比三种用量下的月费，找出主要开销。价格未知时留空，稍后再核对。', 'Compare monthly costs across three usage scenarios. Leave unknown rates blank to check later.')}</p>
    </header>
    <div class="cost-layout">
      <section class="cost-form">
        <div class="kit-head">
          <h2>${t('费用清单', 'Expenses')}</h2>
          <button id="cost-undo" hidden>${t('撤销','Undo')}</button>
          <button id="cost-example">${t('填入示例','Try example')}</button>
          <button id="cost-reset">${t('重置','Reset')}</button>
        </div>
        <label class="cost-field">${t('项目与估算目标 · 选填','Project and estimate goal · Optional')}
          <input id="cost-task">
        </label>
        <div class="cost-fields cost-settings">
          <label class="cost-field">${t('币种','Currency')}
            <select id="cost-currency">${currencies.map(c => `<option>${c}</option>`).join('')}</select>
          </label>
          <label class="cost-field">${t('月预算 · 选填','Monthly budget · Optional')}
            <input inputmode="decimal" id="cost-budget" placeholder="${t('超出时提醒','Show overages')}">
          </label>
        </div>
        <p class="cost-error" hidden id="cost-budget-error">${invalid}</p>
        <p class="cost-sub">${t('请统一币种，切换时不换算汇率。','Use one currency throughout. Switching does not convert amounts.')}</p>
        <p class="cost-fiction" id="cost-sample" hidden>${sampleNotice}</p>
        <div id="cost-rows"></div>
        <button id="cost-add" class="outline">${icon('plus',16)}${t('添加费用项','Add expense')}</button>
        <p class="cost-sub">${formula}</p>
        <div class="cost-quick"><button id="cost-jump" class="outline">
          <span></span>${t('查看估算','View estimate')}${icon('down',15)}</button></div>
      </section>
      <section class="cost-result" aria-label="${t('支出估算','Cost estimate')}">
        <div id="cost-summary" tabindex="-1" aria-live="polite"></div>
        ${presetPicker('cost-preset', draft.preset)}
        <details>
          <summary>${t('预览提示词','Preview prompt')}</summary>
          <div id="cost-preview" tabindex="0"></div>
        </details>
        <div class="cost-actions">
          <button class="outline" id="cost-copy-report">${t('复制报告','Copy report')}</button>
          <button class="primary" id="cost-copy-prompt">${icon('copy',16)}${t('复制提示词','Copy prompt')}</button>
        </div>
      </section>
    </div>
    <p class="kit-info">${t('仅在本地估算。费用清单保留在当前标签页。复制前请移除来源中的私人信息。', 'Calculated locally. Expenses stay in this tab. Remove private details from sources before copying.')}</p>`

  const rows = find('#cost-rows')
  const task = find('#cost-task')
  const budget = find('#cost-budget')
  const currency = find('#cost-currency')
  const preset = find('#cost-preset')
  const preview = find('#cost-preview')
  function update(rebuild = false) {
    if (rebuild) {
      rows.innerHTML = draft.rows.map(rowForm).join('')
      task.value = draft.task
      budget.value = draft.budget
      currency.value = draft.currency
      preset.value = draft.preset
    }
    plan = estimateCost(draft)
    budget.setAttribute('aria-invalid', plan.invalidBudget)
    find('#cost-budget-error').hidden = !plan.invalidBudget
    find('#cost-sample').hidden = !plan.sample
    find('#cost-undo').hidden = !undo
    for (const [index, row] of plan.rows.entries()) {
      const el = rows.children[index]
      el.querySelector('.cost-error').hidden = !row.invalid.length
      for (const input of el.querySelectorAll('[inputmode=decimal]')) {
        input.setAttribute('aria-invalid', row.invalid.includes(input.dataset.field))
      }
    }
    find('#cost-summary').innerHTML = summary(plan)
    find('#cost-jump span').textContent = t('常规 · ', 'Typical · ') + plan.currency + ' ' + totalLabel(plan.months[1])
    preview.textContent = costPrompt(plan, data.preset)
    cached = draft
    try { sessionStorage.setItem(key, JSON.stringify(draft)) } catch { /* Use in-memory draft. */ }
  }
  update(true)
  function edit(target) {
    if (target === task) draft.task = task.value
    else if (target === budget) draft.budget = budget.value
    else if (target === currency) draft.currency = currency.value
    else if (target === preset) draft.preset = preset.value
    else {
      const el = target.closest('[data-cost-row]')
      if (!el) return
      const row = draft.rows[el.dataset.costRow]
      row[target.dataset.field] = target.value
      if (target.dataset.field === 'kind') {
        el.dataset.usage = row.kind === 'usage'
        el.querySelector('.cost-rates span').textContent = priceLabel(row.kind)
      }
    }
    undo = null
    update()
    preview.scrollTop = target === preset ? preview.scrollHeight : 0
  }
  root.oninput = event => { if (event.target.matches('input')) edit(event.target) }
  root.onchange = event => { if (event.target.matches('select')) edit(event.target) }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    if (button.id === 'cost-copy-report') return copy(costReport(plan), t('已复制报告','Report copied'))
    if (button.id === 'cost-copy-prompt') return copy(preview.textContent, t('已复制提示词','Prompt copied'))
    if (button.id === 'cost-jump') {
      find('.cost-result').scrollIntoView()
      find('#cost-summary').focus({preventScroll:true})
      return
    }
    if (button.id === 'cost-undo' && undo) {
      draft = undo
      undo = null
    } else {
      undo = readCost(draft)
      if (button.id === 'cost-example') draft = { ...sampleCost(), preset:draft.preset }
      else if (button.id === 'cost-reset') draft = readCost()
      else if (button.id === 'cost-add') draft.rows.push(costRow())
      else if (button.hasAttribute('data-cost-remove')) {
        draft.rows.splice(Number(button.closest('[data-cost-row]').dataset.costRow), 1)
        if (!draft.rows.length) draft.rows.push(costRow())
      }
    }
    update(true)
    preview.scrollTop = 0
    if (button.id === 'cost-add') rows.lastElementChild.querySelector('input').focus()
  }
}
