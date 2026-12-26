import { $, badge, bookmark, copy, data, escapeText as esc, notify, projectFor, remember, save, utility } from './common.js'
import { compose, exportRounds, findItem, finishStep, newRound } from './library.js'
import { icon } from './icons.js'

const panel = $('#panel')
const closeButton = `<button class="quiet" data-action="close" aria-label="关闭">${icon('close', 22)}</button>`

function show(type, content) {
  panel.className = type
  panel.innerHTML = content
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector('[data-action=close]').onclick = () => panel.close()
}

export function openGuide() {
  show('guide', `<header class="panel-top">
      <div class="badge orange">${icon('book',23)}</div><h2 id="panel-title">使用指南</h2>${closeButton}
    </header>
    <div class="guide-body">
      <h3>01　先选工作流或独立提示词</h3>
      <p>从零开发、修复 Bug 或追加需求，选工作流分步推进。只想审查改动、补测试或压缩上下文，选独立提示词。按 <b>/</b> 搜索，点击书签保存常用条目。</p>
      <h3>02　用一个例子说明验收方式</h3>
      <p>在「本轮任务」里写下谁要做什么。用「项目名 · 要完成的动作」命名，例如「书架 · 收藏后刷新仍保留」。补上不能改变的行为和一条可复现的验收例子。</p>
      <h3>03　复制到 AI 编程助手</h3>
      <p>复制当前步骤，粘贴到 Codex、Claude Code、Cursor 等工具中。橙色提示只用于说明。已有完整目标时也可复制整套。VibeCue 不会调用模型或运行代码。</p>
      <h3>04　验证后继续，需要时再交接</h3>
      <p>亲自检查关键路径和测试结果后，点击「完成并继续」。同一会话通常无需重复贴日志。更换会话时，在交接摘要里只写关键决定、文件路径、验证结果和未完成项。</p>
      <h3>05　追加新需求</h3>
      <p>点击「追加需求」，写出新增行为、要保留的旧行为和新的验收例子。原进度会保留，可在轮次菜单中切换，也能导出 Markdown。</p>
      <div class="privacy"><b>数据留在本机</b><p>草稿、收藏和进度仅保存在当前浏览器。清除浏览器数据会丢失记录。请勿填写密钥或真实用户资料。分享链接只包含模板编号。</p></div>
      <div class="guide-links"><a href="https://github.com/Iphsiibl/vibecue/blob/main/docs/playbook.md" target="_blank" rel="noopener noreferrer">阅读实战案例 ${icon('upRight',16)}</a>
        <button id="clear-data">清除本地记录</button></div>
    </div>`)
  panel.onclick = null
  panel.oninput = null
  panel.onchange = null
  $('#clear-data').onclick = () => {
    const dialog = utility('清除所有本地记录？', `<p>本浏览器的所有收藏、使用历史、任务草稿和工作流进度都将清除。此操作无法撤销。</p>
      <div class="buttons"><button class="outline" id="cancel">取消</button><button class="primary" id="confirm">确认清除</button></div>`)
    $('#cancel').onclick = () => dialog.close()
    $('#confirm').onclick = () => {
      Object.assign(data, {saved: [], recent: [], work: {}})
      save()
      dialog.close()
      panel.close()
      notify('已清除本地记录')
    }
  }
}

function stepMenu(project, round, template) {
  const rounds = project.rounds.map((r,i) =>
    `<option value="${i}" ${i === project.active ? 'selected' : ''}>第 ${i+1} 轮 · ${esc(r.task.trim().slice(0,22) || findItem(r.template).title)}</option>`).join('')
  const list = template.steps.map((s,i) => {
    const done = round.done.includes(i)
    return `<button data-step="${i}" ${i === round.index ? 'aria-current="step"' : ''}>
      <span class="${done ? 'checked' : ''}">${done ? icon('check',15) : i+1}</span>${s.title}</button>`
  }).join('')
  return `<aside>
    <select id="rounds" aria-label="切换任务轮次">${rounds}</select>
    <div class="step-caption">工作流步骤 <span>${round.done.length} / ${template.steps.length}</span></div>
    <div class="step-menu">${list}</div>
    <div class="side-actions">
      <button data-action="iteration">${icon('plus',17)}追加需求</button>
      <button data-action="fresh">${icon('flow',17)}新建任务</button>
    </div>
  </aside>`
}

function editor(round, step, flow) {
  const index = round.index
  const changed = round.edits[index] != null
  const extra = !!(round.notes || round.handoffs[index])
  const title = flow ? `第 ${index + 1} 步 · ${step.title}` : '使用提示'
  return `<section class="editor">
      <h3>${title}</h3>
      <div class="tip">${icon('bulb',17)}<p>${step.tip}</p></div>
      <div class="field-head"><label for="task">本轮任务 <small>选填</small></label>
        <button data-action="example" ${round.task ? 'hidden' : ''}>填入示例</button>
      </div>
      <textarea id="task" rows="2" placeholder="${esc(findItem(round.template).example)}">${esc(round.task)}</textarea>
      <details ${extra ? 'open' : ''}>
        <summary>${icon('down',15)} 补充约束${flow ? '与交接摘要' : '与验收条件'}</summary>
        <label for="notes">约束与验收</label>
        <textarea id="notes" rows="2" placeholder="哪些行为必须保留？用什么例子验收？">${esc(round.notes)}</textarea>
        ${flow ? `<label for="handoff">当前步骤的交接摘要</label>
        <textarea id="handoff" rows="2" placeholder="换对话时，只贴关键决定、文件路径、实测结果和未完成项。">${esc(round.handoffs[index] || '')}</textarea>` : ''}
      </details>
      <div class="field-head"><label for="body-text">提示词正文 <small>可编辑</small></label>
        <button data-action="restore" ${changed ? '' : 'hidden'}>恢复原文</button>
      </div>
      <textarea id="body-text" class="body-text" rows="7" spellcheck="false" placeholder="留空将使用原文">${esc(round.edits[index] ?? step.prompt)}</textarea>
      <div class="meta">仅保存在此浏览器<span id="length">复制时包含已填信息 · ${compose(round).length} 字符</span></div>
    </section>`
}

function completed(round, template) {
  return `<section class="finished">
      <span class="badge green">${icon('check',28)}</span>
      <h3>本轮 ${template.steps.length} 个步骤已完成</h3>
      <p>${esc(round.task || template.title)}</p>
      <p>保留这轮进度，接着描述想新增的行为和验收方式。</p>
      <button class="primary" data-action="iteration">${icon('plus')}追加需求</button>
    </section>`
}

function startRound(item, project, round, iteration, refresh) {
  const dialog = utility(iteration ? '追加新需求' : '新建任务', `
    <p>${iteration ? '保留当前记录，使用「现有项目新增功能」工作流开启下一轮。' : '使用原工作流重新开始，旧任务仍可在轮次菜单中查看。'}</p>
    <form>
      <label for="new-task">${iteration ? '新增需求与验收例子' : '本轮任务'}</label>
      <textarea id="new-task" rows="4" required placeholder="${iteration ? '例如：给书架增加「只看收藏」开关，保留已有排序。打开开关后，搜索结果只包含已收藏的书。' : esc(item.example)}"></textarea>
      ${iteration ? `<label for="baseline">沿用的上下文 <small>可修改</small></label>
      <textarea id="baseline" rows="2" placeholder="需要保留的行为与验收条件">${esc(round.notes)}</textarea>
      <label for="previous">首步交接 <small>核对上一轮的实际结果</small></label>
      <textarea id="previous" rows="2" placeholder="关键决定、已验证结果或遗留问题">${esc(round.task && '上轮目标：' + round.task)}</textarea>` : ''}
      <div class="buttons"><button class="primary" type="submit">开始第 ${project.rounds.length + 1} 轮 ${icon('arrow',17)}</button></div>
    </form>`)
  const field = $('#new-task')
  field.focus()
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault()
    if (!field.value.trim()) { field.focus(); return }
    const next = newRound(iteration ? 'feature' : item.id, field.value.trim(), $('#baseline')?.value.trim())
    if (iteration) next.handoffs[0] = $('#previous').value.trim()
    project.active = project.rounds.push(next) - 1
    dialog.close()
    refresh()
  }
}

function download(item, project) {
  const link = document.createElement('a')
  link.download = 'VibeCue-' + item.id + '.md'
  link.href = URL.createObjectURL(new Blob([exportRounds(item,project.rounds)], { type: 'text/markdown;charset=utf-8' }))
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
          <p>${item === template ? item.tags.join(' · ') : '当前工作流 · ' + template.title}</p></div>
        ${bookmark(item)}
        <button class="quiet" aria-label="分享模板链接" title="分享模板链接，不含填写内容" data-action="link">${icon('share',19)}</button>
        <button class="quiet" aria-label="导出 Markdown" title="导出全部轮次 Markdown" data-action="download">${icon('save',19)}</button>
        ${closeButton}
      </header>
      <div class="work-area">
        ${flow ? stepMenu(project, round, template) : ''}
        ${step ? editor(round, step, flow) : completed(round, template)}
      </div>
      <footer class="panel-foot">
        ${flow ? `<button class="text-btn" data-action="all">${icon('copy',16)}复制整套</button>` : '<button class="text-btn" data-action="reset">重置内容</button>'}
        ${flow && step ? `<button class="outline" data-action="next">${remaining === 0 ? '查看总结' : remaining === 1 && !round.done.includes(round.index) ? '完成本轮' : '完成并继续'} ${icon('arrow',16)}</button>` : ''}
        ${step ? `<button class="primary" data-action="copy">${icon('copy',17)}${flow ? '复制当前步骤' : '复制提示词'}</button>` :
          `<button class="outline" data-action="download">${icon('save',17)}导出记录</button>`}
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
      if (id === 'task') {
        round.task = value
        $('[data-action=example]').hidden = !!value
      }
      if (id === 'notes') round.notes = value
      if (id === 'handoff') round.handoffs[round.index] = value
      if (id === 'body-text') {
        round.edits[round.index] = value
        $('[data-action=restore]').hidden = false
      }
      if ($('#length')) $('#length').textContent = '复制时包含已填信息 · ' + compose(round).length + ' 字符'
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
        case 'copy': copy(compose(round), flow ? '当前步骤已复制' : '提示词已复制'); break
        case 'all': copy(compose(round,true), '已复制整套工作流'); break
        case 'download': download(item,project); break
        case 'link': copy(location.origin + location.pathname + '#' + template.id, '模板链接已复制，不含个人内容'); break
        case 'example':
          $('#task').value = template.example
          $('#task').dispatchEvent(new Event('input', {bubbles:true}))
          $('#task').focus()
          break
        case 'restore':
          delete round.edits[round.index]
          refresh()
          break
        case 'next': finishStep(round); refresh(); break
        case 'iteration': case 'fresh':
          startRound(item,project,round,action === 'iteration',refresh)
          break
        case 'reset': {
          const dialog = utility('重置这条提示词？', '<p>将移除本条的任务、约束和自定义正文。</p><div class="buttons"><button class="primary" id="reset-one">确认重置</button></div>')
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
