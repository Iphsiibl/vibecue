import { english, t } from './i18n.js'
import { $, copy, data, escapeText as esc, projectFor, save } from './common.js'
import { presetPicker } from './preset-picker.js'
import { icon } from './icons.js'
import { newRound } from './library.js'
import { designBrief, designDefaults, directions, focusAreas, modes, pages, readDesign } from './design-brief.js'

const key = 'vibecue.design.v1'
const taskPrompts = {
  improve: t('哪个页面不好用？你希望用户更容易完成什么？', 'Which page feels difficult to use? What should be easier?'),
  create: t('要做什么网页？访客来这里想做什么？', 'What are you building? What should visitors be able to do?'),
  review: t('想评审哪个页面？用户需要在这里完成什么？', 'Which page should we review, and what is the user trying to do?'),
  refine: t('上一版还有哪里需要调整？', 'What still needs work in the last version?'),
}
const examples = {
  improve: t('提示词弹窗里的字挤成一片，读到一半就找不到上一步。希望用户一眼看懂每段在讲什么，复制时不用来回滚动。', 'My prompt dialog feels cramped. Readers lose their place. Make each instruction easy to scan and keep the copy action within reach.'),
  create: t('为周末木工体验课做一个官网。第一次来的人要看懂能做出什么、需要多久，并找到可预约的时间。', 'Build a site for weekend woodworking classes. Help first-time visitors see what they can make, how long it takes, and when they can book.'),
  review: t('请对照我附的订单页截图，判断客服能否快速找到待处理订单。筛选和批量操作会不会抢走注意力？', 'Review my order page screenshot. Can support staff spot pending orders quickly, or do the filters and batch actions distract them?'),
  refine: t('上一版的配色和标题我很喜欢。只调整手机上的首图和预约按钮，避免图片占满一屏，保留产品主体。', 'Keep the new colors and heading. Refine only the mobile hero and booking button. Keep the subject visible without letting the image take over the entire screen.'),
}

// These are miniature compositions, not screenshots of third-party sites.
const visuals = {
  minimal: '<b>Forma<br>Studio.</b><small>Discover ↗</small>',
  dark: '<b>Beyond<br>limits.</b><small>Explore →</small>',
  nature: '<em>INTO THE WILD</em><b>Stillwater</b>',
  playful: '<b>Good<br>Days!</b><small>Say hi ↗</small>',
  editorial: '<i>VOL. 07</i><b>The<br>Edition<i>.</i></b><em>FORM &amp; CULTURE</em>',
  precision: `<small>Overview</small><b>24,680</b><em>↗ 18.2%</em>
    <svg viewBox="0 0 200 53" preserveAspectRatio="none">
      <path d="M0 43 16 36 34 39 55 18 72 28 89 22 110 30 122 13 138 19 157 7 173 14 190 9 200 1V53H0Z" fill="#e6ecff"/>
      <path d="M0 43 16 36 34 39 55 18 72 28 89 22 110 30 122 13 138 19 157 7 173 14 190 9 200 1" stroke="#315ded" stroke-width="3" stroke-linejoin="round" fill="none"/>
    </svg>`,
}

function loadDraft() {
  try { return readDesign(JSON.parse(sessionStorage.getItem(key))) }
  catch { return designDefaults() }
}

export function clearDesign() {
  try { sessionStorage.removeItem(key) } catch { /* Storage may be unavailable. */ }
  const root = $('#designer')
  root.replaceChildren()
  if (!root.hidden) showDesigner()
}

function addToWorkflow(form, brief) {
  const template = form.mode === 'create'
    ? (['general','landing'].includes(form.page) ? 'web-design' : 'ui') : 'ui-redesign'
  const project = projectFor(template)
  const task = form.mode === 'refine' ? t('仅精修反馈涉及的区域。','Refine only the areas in the feedback. ') + brief.context : brief.context
  const next = newRound(template, task, brief.notes)
  if (form.preset !== 'default') next.preset = form.preset
  const existing = project.rounds.findIndex(r =>
    r.template === template && r.task === task && r.notes === brief.notes && (r.preset ?? 'default') === form.preset)
  if (existing !== -1) project.active = existing
  else if (project.rounds.length === 1 && JSON.stringify(project.rounds[0]) === JSON.stringify(newRound(template))) {
    project.rounds[0] = next
  } else project.active = project.rounds.push(next) - 1
  save()
  location.hash = template
}

export function showDesigner() {
  const root = $('#designer')
  if (root.childElementCount && root.dataset.fallback === data.preset) return
  root.dataset.fallback = data.preset
  let form = loadDraft()
  let brief
  const press = (name, test) => root.querySelectorAll('[data-' + name + ']').forEach(button => {
    button.setAttribute('aria-pressed', test(button.dataset[name]))
  })
  root.innerHTML = `
    <header class="design-title">
      <h1>${t('前端设计助手','Frontend design studio')}</h1>
      <a href="https://github.com/Iphsiibl/vibecue/blob/main/docs/frontend${english ? '.en' : ''}.md" target="_blank" rel="noopener noreferrer">${t('看改写示例','See examples')}${icon('upRight',14)}</a>
      <p>${t('写下页面目标，选择风格，再把提示词发给 AI 编程助手。','Describe the page, choose a style, then send the prompt to your coding assistant.')}</p>
    </header>
    <div class="design-columns">
      <div class="design-options">
        <div class="design-task">
          <div class="design-modes" role="group" aria-label="${t('本轮操作','Design task')}">
            ${Object.entries(modes).map(([id,label])=>`<button data-mode="${id}">${label}</button>`).join('')}
          </div>
          <label class="design-select">
            <select aria-label="${t('页面类型','Page type')}" id="design-page">${Object.entries(pages).map(([id,[name]])=>
              `<option value="${id}">${id==='general' ? t('页面类型 · 自动','Page type · Auto') : name}</option>`).join('')}</select>${icon('down',15)}
          </label>
        </div>
        <div class="design-label"><label for="design-task">${t('页面与目标','Page and goal')}</label>
          <button class="try-example">${t('填入示例','Try example')}</button></div>
        <textarea rows="3" id="design-task"></textarea>
        <div class="design-label">
          <h2 id="direction-heading">${t('视觉方向','Visual direction')}</h2>
          <button data-style="auto" class="design-auto">${icon('check',15)}<span></span></button>
        </div>
        <div class="direction-grid" role="group" aria-labelledby="direction-heading">
          ${Object.entries(directions).map(([id,[name,rule]])=>`
            <button class="direction" data-style="${id}" title="${rule}">
              <span aria-hidden="true" class="sample ${id}">${visuals[id]}</span>
              <span class="direction-name">${name}${icon('check',14)}</span>
            </button>`).join('')}
        </div>
        <div class="design-label"><h2 id="focus-heading">${t('想改善什么？','What needs attention?')}</h2><small>${t('可多选','Choose any')}</small></div>
        <div class="design-focus" role="group" aria-labelledby="focus-heading">${Object.entries(focusAreas).map(([id,[name]])=>
          `<button data-focus="${id}">${icon('check',16)}${name}</button>`).join('')}</div>
        <div class="design-label"><label for="design-keep">${t('必须保留的内容','What must stay the same')}</label><small>${t('选填','Optional')}</small></div>
        <textarea rows="2" id="design-keep" placeholder="${t('例如保留品牌色、现有组件和结算流程。','For example, keep brand colors, shared components, and checkout behavior.')}" ></textarea>
        ${presetPicker('design-preset', form.preset)}
        <div class="design-quick">
          <button data-preview>${t('查看预览','Preview')}${icon('down',15)}</button>
          <button class="primary" data-quick-copy>${icon('copy',17)}${t('复制提示词','Copy prompt')}</button>
        </div>
      </div>
      <section class="design-output" aria-labelledby="design-preview">
        <header><h2 id="design-preview">${t('提示词预览','Prompt preview')}</h2>
          <button class="design-reset">${t('重置','Reset')}</button>
        </header>
        <div class="design-body" tabindex="0" role="region" aria-labelledby="design-preview"></div>
        <footer>
          <p class="design-hint"></p>
          <button class="primary design-copy">${icon('copy',17)}${t('复制提示词','Copy prompt')}</button>
          <button class="design-next"></button>
        </footer>
      </section>
    </div>
    <h2 class="design-catalog-title">${t('前端设计提示词库','Frontend prompt library')}</h2>`

  const task = $('#design-task')
  const keep = $('#design-keep')
  const type = $('#design-page')
  const preset = $('#design-preset')
  const preview = $('.design-body')
  function syncForm() {
    type.value = form.page
    preset.value = form.preset
    task.value = form.task
    keep.value = form.constraints
  }
  function update(rule) {
    brief = designBrief(form, data.preset)
    task.placeholder = taskPrompts[form.mode]
    const auto = form.mode === 'create' ? t('让 AI 选择','Let AI choose') : t('保留原风格','Keep current style')
    $('.design-auto span').textContent = auto
    $('.try-example').hidden = !!form.task
    press('mode', id => form.mode === id)
    press('style', id => form.style === id)
    press('focus', id => form.focus.includes(id))
    preview.innerHTML = brief.text.split(/\n+/).map(line=>`<p>${esc(line)}</p>`).join('')
    // Show the selected instruction without moving the form or scrolling the mobile page.
    if (rule && preview.scrollHeight > preview.clientHeight) {
      const paragraph = [...preview.children].find(p => p.textContent.endsWith(rule))
      if (paragraph) {
        preview.scrollTop += paragraph.getBoundingClientRect().top - preview.getBoundingClientRect().top - 24
        paragraph.classList.add('design-changed')
      }
    }
    $('.design-hint').textContent = form.mode === 'create'
      ? t('有品牌素材的话，也一并发给 AI。','Include brand assets if you have them.')
      : t('发送时请附上页面截图或路径。','Include a screenshot or page path.')
    $('.design-next').innerHTML = (form.mode === 'review'
      ? t('根据反馈继续精修','Refine after review')
      : t('带入分步工作流','Use in a workflow')) + icon('arrow',16)
    try { sessionStorage.setItem(key, JSON.stringify(form)) } catch { /* The current form still works. */ }
  }
  syncForm()
  update()
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    const {mode,style,focus} = button.dataset
    if (mode) form.mode = mode
    else if (style) form.style = style
    else if (focus) form.focus = form.focus.includes(focus) ? form.focus.filter(x => x !== focus) : [...form.focus, focus]
    else if (button.matches('.try-example')) {
      form.task = task.value = examples[form.mode]
      task.focus()
    } else if (button.matches('.design-reset')) {
      const previous = form
      form = designDefaults()
      syncForm()
      if (previous.task || previous.constraints) {
        const undo = document.createElement('button')
        undo.className = 'design-undo'
        undo.textContent = t('撤销重置','Undo reset')
        undo.onclick = () => { form = previous; syncForm(); update(); undo.remove() }
        button.before(undo)
        setTimeout(() => undo.remove(),10000)
      }
    } else if (button.matches('[data-preview]')) {
      $('.design-output').scrollIntoView()
      preview.focus({ preventScroll:true })
      return
    } else if (button.matches('.design-copy, [data-quick-copy]')) {
      copy(brief.text,t('已复制前端设计提示词','Design prompt copied'))
      return
    } else if (button.matches('.design-next')) {
      if (form.mode !== 'review') return addToWorkflow(form,brief)
      form.mode = 'refine'
      task.focus()
    } else return
    if (!focus && !directions[style]) preview.scrollTop = 0
    update(directions[style]?.[1] ?? focusAreas[focus]?.[1])
  }
  type.onchange = () => { form.page = type.value; update(pages[form.page][1]) }
  preset.onchange = () => { form.preset = preset.value; update(); preview.scrollTop = preview.scrollHeight }
  task.oninput = () => { form.task = task.value; update() }
  keep.oninput = () => { form.constraints = keep.value; update() }
}
