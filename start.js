import { t } from './i18n.js'
import { $, projectFor, save } from './common.js'
import { icon } from './icons.js'
import { newRound } from './library.js'

const goals = {
  mvp: [
    t('从零开始','Build'),
    t('你想做个什么？','What would you like to make?'),
    t('给家里做一个家务打卡网页。能勾选今天做完的事，刷新后还看得到。','Make a family chore tracker. Let us tick off chores for today and keep them checked after reloading.'),
    t('先请 AI 帮你定下第一版要做什么。第 3 步才会开始写代码。','First, agree on what belongs in version one. Coding starts at step 3.'),
  ],
  feature: [
    t('加个功能','Add a feature'),
    t('原来能做什么？想加什么？','What works now and what do you want to add?'),
    t('我的书单能按书名搜索。想加一个只看收藏的开关，原来的搜索仍然能用。','My reading list has title search. Add a favorites filter that works alongside search.'),
    t('在编程助手里打开原项目。先让 AI 确认要加什么，哪些旧操作要保留。','Open your existing project in your coding assistant. First, confirm the change and what must keep working.'),
  ],
  debug: [
    t('修个问题','Fix a bug'),
    t('点了哪里？结果和预期有什么不同？','What did you do, expect, and see instead?'),
    t('点一次保存，列表里却多了两条一样的记录。我希望只多一条。','I clicked Save once and two identical entries appeared. I expected just one.'),
    t('先请 AI 找到能重现问题的操作。可以把去掉个人信息的截图一起发给它。','Start by reproducing the issue. You can send your agent a screenshot with personal details removed.'),
  ],
}

const key = 'vibecue.start.v1'
let form
function load() {
  const result = { id:'mvp', values:{}, simple:true }
  try {
    const raw = JSON.parse(sessionStorage.getItem(key))
    result.simple = raw?.simple !== false
    if (typeof raw?.id === 'string' && Object.hasOwn(goals,raw.id)) result.id = raw.id
    for (const id of Object.keys(goals)) {
      const entry = raw?.values?.[id]
      if (entry === true || typeof entry === 'string') result.values[id] = entry
    }
  } catch { /* A blank form works without storage. */ }
  return result
}

export function clearStart() {
  form = null
  try { sessionStorage.removeItem(key) } catch { /* Nothing persisted. */ }
}

export function openStart(show,closeButton) {
  form ??= load()
  show('starter', `<header class="panel-top">
    <div class="badge orange">${icon('rocket',22)}</div>
    <h2 id="panel-title">${t('从第一条提示词开始','Your first prompt')}</h2>${closeButton}</header>
    <form id="start-form">
      <div class="start-body">
        <p>${t('用自己的话写一句，VibeCue 会整理成一段指令。把它复制到 Codex、Cursor 等 AI 编程助手的对话框里，就能开始。','Describe your idea in your own words. VibeCue turns it into instructions you can paste into a coding assistant such as Codex or Cursor.')}</p>
        <div class="start-goals" role="group" aria-label="${t('选择任务','Choose a task')}">
          ${Object.entries(goals).map(([id,[label]])=>`<button type="button" data-goal="${id}">${label}</button>`).join('')}
        </div>
        <div class="field-head"><label for="first-task"></label>
          <button id="first-example" type="button">${t('填入示例','Try example')}</button></div>
        <textarea id="first-task" rows="3" required></textarea>
        <div class="tip">${icon('bulb',17)}<p id="first-tip"></p></div>
        <label class="start-simple"><input type="checkbox" id="first-simple" checked>${t('让 AI 用日常语言解释，告诉我怎么亲自检查','Use plain language and show me how to check the result')}</label>
      </div>
      <footer class="panel-foot"><a class="text-btn" href="#guide">${t('使用指南','Read the guide')}</a>
        <button id="first-go" type="submit" class="primary">${t('打开第一步','Open first step')}${icon('arrow',16)}</button>
      </footer>
    </form>`)
  const root = $('#panel')
  root.onclick = root.oninput = root.onchange = null
  const field = $('#first-task')
  const simple = $('#first-simple')
  simple.checked = form.simple
  simple.onchange = () => { form.simple = simple.checked; sync(false) }
  function sync(loadField = true) {
    const [,label,example,tip] = goals[form.id]
    const value = form.values[form.id]
    for (const btn of root.querySelectorAll('[data-goal]')) btn.setAttribute('aria-pressed',btn.dataset.goal === form.id)
    $('label[for="first-task"]').textContent = label
    $('#first-tip').textContent = tip
    field.placeholder = example
    if (loadField) field.value = value === true ? example : value || ''
    $('#first-example').hidden = !!field.value
    field.setCustomValidity('')
    try { sessionStorage.setItem(key,JSON.stringify(form)) } catch { /* In-memory only. */ }
  }
  sync()
  for (const btn of root.querySelectorAll('[data-goal]')) btn.onclick = () => { form.id = btn.dataset.goal; sync() }
  field.oninput = () => { form.values[form.id] = field.value; sync(false) }
  $('#first-example').onclick = () => { form.values[form.id] = true; sync(); field.focus() }
  $('#start-form').onsubmit = e => {
    e.preventDefault()
    const task = field.value.trim()
    if (!task) {
      field.setCustomValidity(t('写下一句话，或点「填入示例」。','Write a sentence or try the example.'))
      return field.reportValidity()
    }
    const id = form.id
    const project = projectFor(id)
    const round = newRound(id, task)
    if (simple.checked) round.preset = 'beginner'
    const existing = project.rounds.findIndex(r => r.template === id && r.task === task && r.preset === round.preset)
    if (existing !== -1) project.active = existing
    else if (project.rounds.length === 1 && JSON.stringify(project.rounds[0]) === JSON.stringify(newRound(id))) {
      project.rounds[0] = round
    } else project.active = project.rounds.push(round) - 1
    save()
    location.hash = id
  }
}
