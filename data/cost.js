import { t } from '../i18n.js'
import { isPreset, withPreset } from './presets.js'

export const currencies = ['CNY', 'USD', 'EUR', 'GBP', 'HKD', 'SGD', 'CAD', 'AUD']
export const scenarios = {
  small: t('小规模', 'Small'),
  typical: t('常规', 'Typical'),
  growth: t('增长', 'Growth'),
}
export const billing = {
  usage: t('按量计费', 'Usage based'),
  monthly: t('固定月费', 'Monthly fee'),
  once: t('一次性', 'One-time'),
}
export const sampleNotice = t('示例中的价格、用量及来源均为虚构。', 'All sample prices, usage figures, and sources are fictional.')
export const formula = t('月用量费 = 超出免费额度的用量 × 单价。逐项四舍五入到分。', 'Usage fee = units above the monthly allowance × unit rate. Round each item to cents.')
const pending = t('待查', 'TBD')
const text = value => typeof value === 'string' ? value : ''
const fields = ['name', 'unit', 'price', 'free', ...Object.keys(scenarios), 'source', 'date']

export function costRow(row) {
  const kind = typeof row?.kind === 'string' && Object.hasOwn(billing, row.kind) ? row.kind : 'usage'
  return { kind, ...Object.fromEntries(fields.map(k => [k, text(row?.[k])])) }
}

export function readCost(value) {
  return {
    currency: currencies.includes(value?.currency) ? value.currency : t('CNY', 'USD'),
    budget: text(value?.budget),
    task: text(value?.task),
    preset: isPreset(value?.preset) || value?.preset === 'none' ? value.preset : 'default',
    sample: value?.sample === true,
    rows: Array.isArray(value?.rows) && value.rows.length ? value.rows.map(costRow) : [costRow()],
  }
}

export function sampleCost() {
  const source = { source:'demo.invalid', date:'2026-01-01' }
  return readCost({
    sample:true, currency:'USD', budget:'30',
    rows:[
      { ...source, name:'API', unit:'1K tokens', price:'0.02', free:'100', small:'50', typical:'600', growth:'1600' },
      { ...source, name:'VPS', kind:'monthly', price:'12' },
      { ...source, name:'UI', kind:'once', price:'40' },
    ],
  })
}

// Keep sub-cent rates exact until a complete line item is rounded.
const scale = 10n ** 12n
function decimal(value) {
  const s = value.trim()
  if (!/^(?:\d{1,16}(?:\.\d{0,12})?|\.\d{1,12})$/.test(s)) return null
  const [whole, fraction = ''] = s.split('.')
  return BigInt(whole + fraction.padEnd(12, '0'))
}
function cents(rate, quantity = scale) {
  if (rate === null || quantity === null) return null
  const divisor = scale * scale / 100n
  return (rate * quantity + divisor / 2n) / divisor
}

export function amount(value) {
  if (value === null) return pending
  return (value / 100n).toLocaleString('en-US') + '.' + String(value % 100n).padStart(2, '0')
}

function charge(row, scenario) {
  const rate = decimal(row.price)
  if (row.kind !== 'usage') return cents(rate)
  const free = decimal(row.free.trim() || '0')
  const units = decimal(row[scenario])
  if (free === null || units === null) return null
  return cents(rate, units > free ? units - free : 0n)
}

function subtotal(rows, scenario) {
  const charges = rows.map(row => ({ name:row.name, fee:charge(row, scenario) }))
  const total = charges.reduce((sum, item) => sum + (item.fee ?? 0n), 0n)
  const missing = charges.filter(item => item.fee === null).length
  const main = charges.reduce((largest, item) => item.fee > largest.fee ? item : largest, { name:'', fee:0n })
  return { total, missing, main }
}

export function estimateCost(input) {
  const draft = readCost(input)
  const budget = cents(decimal(draft.budget))
  const rows = draft.rows.map((row, index) => {
    const keys = row.kind === 'usage' ? ['price', 'free', ...Object.keys(scenarios)] : ['price']
    const invalid = keys.filter(key => row[key].trim() && decimal(row[key]) === null)
    const name = row.name.trim() || t('费用项 ', 'Item ') + (index + 1)
    return { ...row, name, invalid }
  })
  const once = subtotal(rows.filter(row => row.kind === 'once'))
  const recurring = rows.filter(row => row.kind !== 'once')
  const months = Object.entries(scenarios).map(([id, label]) => {
    const monthly = subtotal(recurring, id)
    const over = budget !== null && monthly.total > budget
    const alert = over ? t('超预算 ', 'Over by ') + amount(monthly.total - budget)
      : monthly.missing ? t('待补全', 'Incomplete')
      : budget === null ? '' : monthly.total === budget ? t('达到预算', 'At budget')
      : t('剩余 ', 'Left ') + amount(budget - monthly.total)
    return { id, label, ...monthly, over, alert }
  })
  return { ...draft, rows, once, months, budget, invalidBudget: !!draft.budget.trim() && budget === null }
}

export function totalLabel({ total, missing }) {
  return missing ? t('已知 ', 'Known ') + amount(total) + t('，待查 ', ' · TBD ') + missing : amount(total)
}

export function costReport(plan) {
  const { currency, sample, rows, once, months, budget } = plan
  const figures = months.map(month => [
    month.label, totalLabel(month), month.alert,
    month.main.name && t('最大已知支出 ', 'Largest known expense ') + month.main.name + ' ' + amount(month.main.fee),
  ].filter(Boolean).join(' · '))
  const items = rows.map((row, index) => {
    const value = key => decimal(row[key]) === null ? pending : row[key].trim()
    const usage = row.kind === 'usage'
    const details = usage ? [
      t('每单位 ', 'Rate ') + value('price') + ' / ' + (row.unit.trim() || t('单位', 'unit')),
      t('免费额度 ', 'Free allowance ') + (row.free.trim() ? value('free') : '0'),
      ...months.map(m => m.label + ' ' + value(m.id) + ' → ' + amount(charge(row, m.id))),
    ] : [amount(charge(row))]
    return [
      (index + 1) + '. ' + row.name, billing[row.kind], ...details,
      t('来源 ', 'Source ') + (row.source.trim() || pending), t('日期 ', 'Date ') + (row.date.trim() || pending),
    ].join(' · ')
  })
  return [
    t('开发成本估算', 'Project cost estimate') + ' · ' + currency,
    sample && sampleNotice,
    t('一次性支出 ', 'One-time expenses ') + totalLabel(once),
    t('月预算 ', 'Monthly budget ') + (plan.invalidBudget ? pending : budget === null ? t('未设置', 'Not set') : amount(budget)),
    '\n' + t('每月支出（不含一次性费用）', 'Monthly expenses excluding one-time charges'),
    ...figures,
    '\n' + formula,
    ...items,
  ].filter(Boolean).join('\n')
}

export function costPrompt(plan, fallback) {
  const request = t(
    '只做成本评估，不购买服务或更改配置。若缺少用量依据，先问我每天大约多少人使用、每人做几次主要操作，再说明如何推算月用量。\n核对三种情景的用量、免费额度和计费单位。检查模型、托管、数据库、存储、流量、域名、邮件和第三方费用有无遗漏或重复。\n分开列一次性和每月费用、主要支出、预算预警点及超额处理办法，给一种省钱方案和取舍。注明价格来源和日期。示例价格均为虚构，未知项给公式和待查信息，不算作免费。',
    'Review costs only. Do not purchase services or change settings. If usage assumptions are missing, ask how many people use the product daily and how often they perform the main action. Show how to estimate monthly usage.\nCheck usage, free allowances, and billing units in each scenario. Look for missing or duplicate costs for models, hosting, databases, storage, traffic, domains, email, and third-party services.\nSeparate one-time and monthly costs. Identify main expenses, budget alerts, and how to handle overages. Offer a cheaper alternative with trade-offs. Cite price sources and dates. Sample prices are fictional. For unknowns, give formulas and open questions. Never count missing prices as free.'
  )
  return withPreset([plan.task?.trim(), request, costReport(plan)].filter(Boolean).join('\n\n'), plan.preset, fallback)
}
