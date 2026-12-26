import { t, siteLink, english } from './i18n.js'
import { $, badge, bookmark, clearData, copy, data, escapeText as esc, notify, projectFor, remember, save, utility } from './common.js'
import { compose, editKey, exportRounds, findItem, finishStep, newRound } from './library.js'
import { icon } from './icons.js'
import { clearDesign } from './design.js'
import { presetPicker } from './preset-picker.js'
import { presetText } from './data/presets.js'
import { clearTools } from './toolkit.js'

const panel = $('#panel')
const closeButton = `<button class="quiet locale" data-language aria-label="${t('Switch to English','切换到简体中文')}">${t('EN','中')}</button><button class="quiet" data-action="close" aria-label="${t('关闭','Close')}">${icon('close', 22)}</button>`

function show(type, content) {
  panel.className = type
  panel.innerHTML = content
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector('[data-action=close]').onclick = () => panel.close()
}

export function openGuide() {
  show('guide', `<header class="panel-top">
      <div class="badge orange">${icon('book',23)}</div><h2 id="panel-title">${t('使用指南','Guide')}</h2>${closeButton}
    </header>
    <div class="guide-body">
      <h3>${t('01　先选工作流或独立提示词','01　Choose a workflow or a prompt')}</h3>
      <p>${t('从零开发、修复 Bug 或追加需求，选工作流分步推进。只想审查改动、补测试或压缩上下文，选独立提示词。按 <b>/</b> 搜索，点击书签保存常用条目。','Pick a workflow for a new app, a bug fix, or a feature. Use a standalone prompt for a review, a test, or a handoff. Press <b>/</b> to search and bookmark items you use often.')}</p>
      <h3>${t('02　用一个例子说明验收方式','02　Give one concrete example')}</h3>
      <p>${t('在「本轮任务」里写下谁要做什么。用「项目名 · 要完成的动作」命名，例如「书架 · 收藏后刷新仍保留」。补上不能改变的行为和一条可复现的验收例子。','Describe who needs to do what. Name the task after the project and an observable result, such as “Bookshelf · Keep favorites after a refresh.” Add a behavior to preserve and a way to test it.')}</p>
      <h3>${t('03　复制到 AI 编程助手','03　Paste the prompt into your coding assistant')}</h3>
      <p>${t('复制当前步骤，粘贴到 Codex、Claude Code、Cursor 等工具中。橙色提示只用于说明。已有完整目标时也可复制整套。VibeCue 不会调用模型或运行代码。','Copy a step into Codex, Claude Code, Cursor, or another assistant. The orange tips stay here. If the scope is clear, copy the full workflow. VibeCue does not call a model or run your code.')}</p>
      <h3>${t('04　验证后继续，需要时再交接','04　Verify before moving on')}</h3>
      <p>${t('亲自检查关键路径和测试结果后，点击「完成并继续」。同一会话通常无需重复贴日志。更换会话时，在交接摘要里只写关键决定、文件路径、验证结果和未完成项。','Try the main path and check the tests before choosing Mark done. When changing sessions, include only key decisions, paths, verified outcomes, and unfinished work in the handoff.')}</p>
      <h3>${t('05　追加新需求','05　Add a follow-up')}</h3>
      <p>${t('点击「追加需求」，写出新增行为、要保留的旧行为和新的验收例子。原进度会保留，可在轮次菜单中切换，也能导出 Markdown。','Select Follow-up and describe what should change, what must stay the same, and how to test it. You can switch between rounds or export them as Markdown.')}</p>
      <h3>${t('06　把页面问题说给 Agent 听','06　Describe a design problem')}</h3>
      <p>${t('在「前端设计」选择喜欢的样例，勾选「字和内容太挤」等问题。复制提示词，连同脱敏截图或页面路径发给 Agent。想分步改版时，先选好语言，再点「带入分步工作流」。','In the design studio, pick a visual example and select issues such as crowded text. Send the prompt and a redacted screenshot or page path to your agent. For a guided redesign, choose your language first, then select Use in a workflow.')}</p>
      <h3>${t('07　用工具箱调整协作方式','07　Tailor your prompts with the toolkit')}</h3>
      <p>${t('反复修不好时试试急救箱。需求太泛时用增强器，只想改一处时用精准修改助手。在「Agent 行为预设」选择浏览器默认偏好，每次任务也可单独关闭。工具草稿只留在当前标签页。','Try the rescue kit for debugging loops, the enhancer for vague requests, and precision edits for narrow changes. Set a browser default in Agent presets or override it for one task. Tool drafts stay in this tab.')}</p>
      <h3>${t('08　跨会话继续项目','08　Resume a project in a new session')}</h3>
      <p>${t('在首页打开「项目空间」，选择一轮任务带入项目记忆。写清已排除的方案和下一步，再保存快照或导出 JSON。换设备时重新载入文件即可。','Open Projects on the homepage. Import a previous round, record rejected approaches and the next step, then save a snapshot or export JSON. Load that file on another device to continue.')}</p>
      <div class="privacy"><b>${t('数据留在本机','Stored on this device')}</b><p>${t('设计和工具草稿只留在当前标签页。工作流、收藏、预设和主动保存的项目快照留在当前浏览器。请勿填写密钥或真实用户资料。分享链接只包含语言和模板编号。','Design and tool drafts stay in this tab. Workflows, bookmarks, preferences and saved snapshots stay in this browser. Keep secrets and personal data out of prompts. Shared links only specify the language and template.')}</p></div>
      <div class="guide-links"><a href="https://github.com/Iphsiibl/vibecue/blob/main/docs/tools${english ? '.en' : ''}.md" target="_blank" rel="noopener noreferrer">${t('阅读实战案例','Read the walkthrough')} ${icon('upRight',16)}</a>
        <button id="clear-data">${t('清除本地记录','Clear local data')}</button></div>
    </div>`)
  panel.onclick = null
  panel.oninput = null
  panel.onchange = null
  $('#clear-data').onclick = () => {
    const dialog = utility(t('清除所有本地记录？', 'Clear all local data?'), `<p>${t('将清除本浏览器中的收藏、历史、工作流、预设、项目快照及当前标签页的草稿。此操作无法撤销。','This clears bookmarks, history, workflows, presets, and project snapshots in this browser, plus drafts in this tab. You cannot undo this.')}</p>
      <div class="buttons"><button class="outline" id="cancel">${t('取消','Cancel')}</button><button class="primary" id="confirm">${t('确认清除','Clear data')}</button></div>`)
    $('#cancel').onclick = () => dialog.close()
    $('#confirm').onclick = () => {
      if (!clearData()) return
      clearDesign()
      clearTools()
      dialog.close()
      panel.close()
      notify(t('已清除本地记录', 'Local data cleared'))
    }
  }
}

function stepMenu(project, round, template) {
  const rounds = project.rounds.map((r,i) =>
    `<option value="${i}" ${i === project.active ? 'selected' : ''}>${t(`第 ${i+1} 轮`, `Round ${i+1}`)} · ${r.template === 'feature' ? t('功能迭代','Feature') : t('原始任务','Original task')}</option>`).join('')
  const list = template.steps.map((s,i) => {
    const done = round.done.includes(i)
    return `<button data-step="${i}" ${i === round.index ? 'aria-current="step"' : ''}>
      <span class="${done ? 'checked' : ''}">${done ? icon('check',15) : i+1}</span>${s.title}</button>`
  }).join('')
  return `<aside>
    <select id="rounds" aria-label="${t('切换任务轮次','Switch rounds')}">${rounds}</select>
    <div class="step-caption">${t('工作流步骤','Steps')} <span>${round.done.length} / ${template.steps.length}</span></div>
    <div class="step-menu">${list}</div>
    <div class="side-actions">
      <button data-action="iteration">${icon('plus',17)}${t('追加需求','Follow-up')}</button>
      <button data-action="fresh">${icon('flow',17)}${t('新建任务','New task')}</button>
    </div>
  </aside>`
}

function lengthLabel(round) {
  const length = compose(round, false, data.preset).length
  return t(`复制时包含已填信息 · ${length} 字符`, `Includes your inputs · ${length} characters`)
}

function paragraphs(text) {
  return text.trim().split(/\n+/).map(line => `<p>${esc(line)}</p>`).join('')
}

function roundPicker(round) {
  return presetPicker('round-preset', round.preset) +
    `<p id="round-instruction">${esc(presetText(round.preset, data.preset))}</p>`
}

function editor(round, step, flow) {
  const index = round.index
  const changed = round[editKey]?.[index] != null
  const prompt = round[editKey]?.[index] ?? step.prompt
  const extra = !!(round.notes || round.handoffs[index])
  const title = flow ? `${t(`第 ${index + 1} 步`, `Step ${index + 1}`)} · ${step.title}` : t('使用提示', 'When to use this prompt')
  return `<section class="editor">
      <h3>${title}</h3>
      <div class="tip">${icon('bulb',17)}<p>${step.tip}</p></div>
      <div class="field-head"><label for="task">${t('本轮任务','Task')} <small>${t('选填','Optional')}</small></label>
        <button data-action="example" ${round.task ? 'hidden' : ''}>${t('填入示例','Try example')}</button>
      </div>
      <textarea id="task" rows="1" placeholder="${t('描述你想做的事，以及怎样算完成…','Describe your goal and how to verify it…')}">${esc(round.task)}</textarea>
      <details ${extra ? 'open' : ''}>
        <summary>${icon('down',15)} ${flow ? t('补充约束与交接摘要','Constraints and handoff') : t('补充约束与验收条件','Constraints and acceptance criteria')}</summary>
        <label for="notes">${t('约束与验收','Constraints and acceptance criteria')}</label>
        <textarea id="notes" rows="2" placeholder="${t('哪些行为必须保留？用什么例子验收？','What must keep working? Give one way to verify it.')}">${esc(round.notes)}</textarea>
        ${flow ? `<label for="handoff">${t('当前步骤的交接摘要','Handoff for this step')}</label>
        <textarea id="handoff" rows="2" placeholder="${t('换对话时，只贴关键决定、文件路径、实测结果和未完成项。','When switching chats, include key decisions, paths, test results, and unfinished work.')}">${esc(round.handoffs[index] || '')}</textarea>` : ''}
      </details>
      <div class="field-head prompt-head"><h4 id="prompt-title">${t('提示词正文','Prompt')}</h4>
        <button data-action="restore" ${changed ? '' : 'hidden'}>${t('恢复原文','Restore original')}</button>
        <button data-action="edit" aria-expanded="false" aria-controls="body-text">${icon('edit',15)}${t('编辑','Edit')}</button>
      </div>
      <div id="reading" aria-labelledby="prompt-title">${paragraphs(prompt.trim() || step.prompt)}</div>
      <textarea hidden aria-labelledby="prompt-title" id="body-text" class="body-text" rows="7" spellcheck="false" placeholder="${t('留空将使用原文','Leave blank to use the original prompt')}">${esc(prompt)}</textarea>
      ${roundPicker(round)}
      <div class="meta">${t('仅保存在此浏览器','Saved in this browser')}<span id="length">${lengthLabel(round)}</span></div>
    </section>`
}

function completed(round, template) {
  return `<section class="finished">
      <span class="badge green">${icon('check',28)}</span>
      <h3>${t(`本轮 ${template.steps.length} 个步骤已完成`, `All ${template.steps.length} steps complete`)}</h3>
      <p>${esc(round.task || template.title)}</p>
      <p>${t('保留这轮进度，接着描述想新增的行为和验收方式。','Keep your progress and describe the next feature and how to verify it.')}</p>
      <button class="primary" data-action="iteration">${icon('plus')}${t('追加需求','Follow-up')}</button>
      ${roundPicker(round)}
    </section>`
}

function startRound(item, project, round, iteration, refresh) {
  const dialog = utility(iteration ? t('追加新需求', 'Add a feature request') : t('新建任务', 'New task'), `
    <p>${iteration ? t('保留当前记录，使用「现有项目新增功能」工作流开启下一轮。', 'Keep this round and start the next one with the feature workflow.') : t('使用原工作流重新开始，旧任务仍可在轮次菜单中查看。', 'Start fresh with the original workflow. Your previous rounds will stay available.')}</p>
    <form>
      <label for="new-task">${iteration ? t('新增需求与验收例子', 'New behavior and acceptance example') : t('本轮任务', 'Task')}</label>
      <textarea id="new-task" rows="4" required placeholder="${iteration ? t('例如：给书架增加「只看收藏」开关，保留已有排序。打开开关后，搜索结果只包含已收藏的书。', 'Add a Favorites only filter. Preserve the sort order and limit search results to favorites when enabled.') : esc(item.example)}"></textarea>
      ${iteration ? `<label for="baseline">${t('沿用的上下文','Carry over')} <small>${t('可修改','Editable')}</small></label>
      <textarea id="baseline" rows="2" placeholder="${t('需要保留的行为与验收条件','Behaviors and criteria to preserve')}">${esc(round.notes)}</textarea>
      <label for="previous">${t('首步交接','Handoff')} <small>${t('核对上一轮的实际结果','Check what was verified')}</small></label>
      <textarea id="previous" rows="2" placeholder="${t('关键决定、已验证结果或遗留问题','Key decisions, verified results, or open issues')}">${esc(round.task && t('上轮目标：', 'Previous goal: ') + round.task)}</textarea>` : ''}
      <div class="buttons"><button class="primary" type="submit">${t(`开始第 ${project.rounds.length + 1} 轮`, `Start round ${project.rounds.length + 1}`)} ${icon('arrow',17)}</button></div>
    </form>`)
  const field = $('#new-task')
  field.focus()
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault()
    if (!field.value.trim()) { field.focus(); return }
    const next = newRound(iteration ? 'feature' : item.id, field.value.trim(), $('#baseline')?.value.trim())
    if (iteration && round.preset) next.preset = round.preset
    if (iteration) next.handoffs[0] = $('#previous').value.trim()
    project.active = project.rounds.push(next) - 1
    dialog.close()
    refresh()
  }
}

function download(item, project) {
  const link = document.createElement('a')
  link.download = 'VibeCue-' + item.id + '.md'
  link.href = URL.createObjectURL(new Blob([exportRounds(item,project.rounds,data.preset)], { type: 'text/markdown;charset=utf-8' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}

export function openWorkspace(item) {
  const project = projectFor(item.id)
  const flow = !!item.steps
  function refresh() {
    const round = project.rounds[project.active]
    const template = findItem(round.template)
    const step = flow ? template.steps[round.index] : template
    const remaining = flow && template.steps.length - round.done.length
    remember(item.id)
    show(flow ? 'workflow' : 'single', `<header class="panel-top">
        ${badge(item)}<div class="panel-name"><h2 id="panel-title">${item.title}</h2>
          <p>${item === template ? item.tags.join(' · ') : t('当前工作流 · ', 'Workflow · ') + template.title}</p></div>
        ${bookmark(item)}
        <button class="quiet" aria-label="${t('分享模板链接','Share template')}" title="${t('分享模板链接，不含填写内容','Copy template link without your inputs')}" data-action="link">${icon('share',19)}</button>
        <button class="quiet" aria-label="${t('导出 Markdown','Export Markdown')}" title="${t('导出全部轮次 Markdown','Export all rounds as Markdown')}" data-action="download">${icon('save',19)}</button>
        ${closeButton}
      </header>
      <div class="work-area">
        ${flow ? stepMenu(project, round, template) : ''}
        ${step ? editor(round, step, flow) : completed(round, template)}
      </div>
      <footer class="panel-foot">
        ${flow ? `<button class="text-btn" data-action="all">${icon('copy',16)}${t('复制整套','Copy all')}</button>` : `<button class="text-btn" data-action="reset">${t('重置内容','Reset')}</button>`}
        ${flow && step ? `<button class="outline" data-action="next">${remaining === 0 ? t('查看总结', 'Summary') : remaining === 1 && !round.done.includes(round.index) ? t('完成本轮', 'Finish round') : t('完成并继续', 'Mark done')} ${icon('arrow',16)}</button>` : ''}
        ${step ? `<button class="primary" data-action="copy">${icon('copy',17)}${flow ? t('复制当前步骤', 'Copy step') : t('复制提示词', 'Copy prompt')}</button>` :
          `<button class="outline" data-action="download">${icon('save',17)}${t('导出记录','Export')}</button>`}
      </footer>`)
    panel.querySelector('[aria-current=step]')?.scrollIntoView({block:'nearest',inline:'nearest'})

    panel.onchange = event => {
      if (event.target.id === 'rounds') {
        project.active = Number(event.target.value)
        refresh()
      }
    }
    panel.oninput = event => {
      const {id, value} = event.target
      if (id === 'round-preset') {
        round.preset = value
        $('#round-instruction').textContent = presetText(value, data.preset)
      }
      if (id === 'task') {
        round.task = value
        $('[data-action=example]').hidden = !!value
      }
      if (id === 'notes') round.notes = value
      if (id === 'handoff') round.handoffs[round.index] = value
      if (id === 'body-text') {
        round[editKey] ??= {}
        round[editKey][round.index] = value
        $('[data-action=restore]').hidden = false
      }
      if ($('#length')) $('#length').textContent = lengthLabel(round)
      save()
    }
    panel.onclick = event => {
      const button = event.target.closest('button')
      if (!button) return
      const { step: index, action } = button.dataset
      if (index !== undefined) {
        round.index = Number(index)
        refresh()
        return
      }
      switch (action) {
        case 'copy': copy(compose(round,false,data.preset), flow ? t('当前步骤已复制', 'Step copied') : t('提示词已复制', 'Prompt copied')); break
        case 'all': copy(compose(round,true,data.preset), t('已复制整套工作流', 'Workflow copied')); break
        case 'download': download(item,project); break
        case 'link': copy(siteLink('#' + template.id), t('模板链接已复制，不含个人内容', 'Template link copied without your inputs')); break
        case 'example':
          $('#task').value = template.example
          $('#task').dispatchEvent(new Event('input', {bubbles:true}))
          $('#task').focus()
          break
        case 'edit': {
          const body = $('#body-text')
          const reading = $('#reading')
          const editing = body.hidden
          body.hidden = !editing
          reading.hidden = editing
          button.setAttribute('aria-expanded', editing)
          button.innerHTML = editing ? icon('check',16) + t('完成编辑','Done') : icon('edit',15) + t('编辑','Edit')
          if (editing) body.focus({ preventScroll:true })
          else reading.innerHTML = paragraphs(body.value.trim() || step.prompt)
          $('.prompt-head').scrollIntoView({ block: 'nearest' })
          break
        }
        case 'restore':
          delete round[editKey]?.[round.index]
          refresh()
          break
        case 'next': finishStep(round); refresh(); break
        case 'iteration': case 'fresh':
          startRound(item,project,round,action === 'iteration',refresh)
          break
        case 'reset': {
          const dialog = utility(t('重置这条提示词？', 'Reset this prompt?'), `<p>${t('将移除本条的任务、约束和中英文自定义正文。','The task, constraints, and prompt edits in both languages will be removed.')}</p><div class="buttons"><button class="primary" id="reset-one">${t('确认重置','Reset prompt')}</button></div>`)
          $('#reset-one').onclick = () => {
            project.rounds[0] = newRound(item.id)
            dialog.close()
            refresh()
          }
        }
      }
    }
  }
  refresh()
}
