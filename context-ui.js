import { t } from './i18n.js'
import { $, copy, data, notify, reload } from './common.js'
import { icon } from './icons.js'
import { presetPicker } from './preset-picker.js'
import { saveRecord, showProjects } from './projects.js'
import { isPreset, withPreset } from './data/presets.js'
import { cleanContext, contextFields, dials, documents, exampleContext, foldLog, memoryDoc, memoryPrompt, modes, tokenPrompt } from './data/context.js'

const key = 'vibecue.context.v1'
const empty = () => ({
  fields: cleanContext(), doc: 'handoff', mode: 'compress', levels: {detail:1,autonomy:1,scope:1,checks:1},
  source:'', include:false, fold:false, preset:'default',
})

function load() {
  const fresh = empty()
  try {
    const raw = JSON.parse(sessionStorage.getItem(key))
    if (!raw) return fresh
    fresh.fields = cleanContext(raw.fields)
    if (Object.hasOwn(documents, raw.doc)) fresh.doc = raw.doc
    if (Object.hasOwn(modes, raw.mode)) fresh.mode = raw.mode
    for (const id of Object.keys(dials)) if ([0,1,2].includes(raw.levels?.[id])) fresh.levels[id] = raw.levels[id]
    if (typeof raw.source === 'string') fresh.source = raw.source
    fresh.include = raw.include === true
    fresh.fold = raw.fold === true
    if (raw.preset === 'none' || isPreset(raw.preset)) fresh.preset = raw.preset
  } catch { /* A new session also works without storage. */ }
  return fresh
}
let state = load()
let beforeLoad
export function projectSpace(root) {
  showProjects(root, record => {
    beforeLoad = structuredClone(state)
    state.fields = cleanContext(record.fields)
    state.preset = isPreset(record.preset) || record.preset === 'none' ? record.preset : 'default'
    state.include = false
    state.doc = 'handoff'
    location.hash = 'memory'
  })
}
export function clearContext() {
  beforeLoad = null
  state = empty()
  try { sessionStorage.removeItem(key) } catch { /* Memory only. */ }
}

function download(name,text,type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text],{type}))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
const field = id => `<label class="ctx-field">${contextFields[id][0]}<textarea rows="${id === 'project' ? 1 : 2}" data-context="${id}" placeholder="${contextFields[id][1]}"></textarea></label>`
function memoryForm() {
  return `<div class="ctx-files project-save">
      <button class="outline" id="ctx-snapshot">${icon('layers',16)}${t('存入项目空间','Save snapshot')}</button>
      <a class="ctx-link" href="#projects">${t('打开项目空间','Open projects')} ${icon('arrow',15)}</a>
    </div>
    <label class="ctx-select">${t('要生成的文件','Document')}
    <select id="ctx-doc">${Object.entries(documents).map(([id,[label,file]])=>`<option value="${id}">${label} · ${file}</option>`).join('')}</select>
    </label>
    <div id="ctx-fields">${Object.keys(contextFields).map(field).join('')}</div>
    <div class="ctx-files">
      <button class="outline" id="ctx-save">${icon('save',16)}${t('保存项目记录','Save project record')}</button>
      <button class="outline" id="ctx-load">${t('载入记录','Load record')}</button>
      <input type="file" id="ctx-file" accept=".json,application/json" hidden>
    </div>
    <p class="ctx-note">${t('记录以 JSON 文件保存全部字段，方便下次继续。导出的 Markdown 只包含所选文档的字段。','Save all fields as JSON to resume later. Markdown includes only the fields for the selected document.')}</p>`
}
function tokenForm() {
  return `<div class="kit-head"><h2>${t('本轮目标','Current goal')}</h2><small>${t('单选','Choose one')}</small></div>
    <div class="ctx-modes">${Object.entries(modes).map(([id,[name]])=>`<button data-mode-id="${id}">${name}</button>`).join('')}</div>
    <div class="ctx-dials">${Object.entries(dials).map(([id,[name]])=>`<label>${name}
      <input type="range" min="0" max="2" step="1" data-dial="${id}"><span></span></label>`).join('')}</div>
    <label class="ctx-field">${t('原任务、对话摘要或脱敏日志','Task, summary, or redacted logs')}
      <textarea rows="5" id="ctx-source" placeholder="${t('在原会话使用时可留空。只粘贴必要片段。','Optional in the current chat. Paste only what is needed.')}"></textarea></label>
    <label class="ctx-box"><input type="checkbox" id="ctx-fold">${t('合并连续重复的日志行','Fold consecutive duplicate log lines')}</label>
    <p id="ctx-count" class="ctx-note"></p>
    <label class="ctx-box"><input type="checkbox" id="ctx-include">${t('附加本标签页的项目记录','Include the project record from this tab')}</label>
    <a class="ctx-link" href="#memory">${t('查看或填写项目记录','View or edit project record')} ${icon('arrow',15)}</a>`
}

export function showContext(root, memory) {
  reload()
  let undo, result, docText
  if (memory && beforeLoad) {
    undo = beforeLoad
    beforeLoad = null
    notify(t('已载入项目记录，可撤销','Project loaded. Undo is available.'))
  }
  const title = memory ? t('项目长期记忆','Project memory') : t('Token 优化中心','Token optimizer')
  const description = memory
    ? t('用一页记录让新会话接手，或按需生成项目文档。下载前请移除敏感信息。','Help a new session pick up your work or prepare specific project files. Remove private data before saving.')
    : t('选好阅读和回复方式，精简交接材料。只统计字符，实际用量取决于模型。','Set reading and reporting preferences. Compare character counts. Actual token usage depends on the model.')
  root.innerHTML = `<a class="kit-back" href="#tools">${icon('back',16)}${t('开发工具箱','Coding toolkit')}</a>
    <header class="kit-heading"><h1>${title}</h1><p>${description}</p></header>
    <div class="kit-columns">
      <div class="kit-form ctx-form">
        <div class="kit-head"><h2>${memory ? t('项目记录','Project record') : t('上下文设置','Context settings')}</h2>
          <button id="ctx-example">${t('填入示例','Try example')}</button><button hidden id="ctx-undo">${t('撤销','Undo')}</button><button id="ctx-reset">${t('重置','Reset')}</button></div>
        ${memory ? memoryForm() : tokenForm()}
        ${presetPicker('ctx-preset',state.preset)}
        <div class="kit-quick"><button id="ctx-jump" class="outline">${t('查看预览','Preview')}${icon('down',15)}</button><button id="ctx-quick" class="primary">${icon('copy',16)}${t('复制提示词','Copy prompt')}</button></div>
      </div>
      <section class="kit-output">
        <div class="kit-head"><h2>${icon('terminal',18)}${memory ? t('预览','Preview') : t('提示词预览','Prompt preview')}</h2>
        ${memory ? `<select id="ctx-view" aria-label="${t('预览内容','Preview content')}"><option value="md">Markdown</option><option value="prompt">${t('提示词','Prompt')}</option></select>` : ''}</div>
        <div id="kit-preview" tabindex="0"></div>
        <footer>
          <p id="kit-length"></p>
          ${memory ? `<button class="outline" id="ctx-download">${icon('save',17)}${t('下载 Markdown','Download Markdown')}</button>` : ''}
          <button class="primary" id="ctx-copy">${icon('copy',17)}${t('复制提示词','Copy prompt')}</button>
        </footer>
      </section>
    </div>
    <p class="kit-info">${t('草稿在当前标签页内共享。主动存入项目空间的快照会保留在当前浏览器。','Drafts are shared in this tab. Snapshots you save in Projects stay in this browser.')}</p>`
  const preview = $('#kit-preview')
  function update(full = false) {
    if (memory) {
      $('#ctx-doc').value = state.doc
      for (const el of root.querySelectorAll('[data-context]')) {
        const id = el.dataset.context
        if (full) el.value = state.fields[id]
        el.parentElement.hidden = id !== 'project' && !documents[state.doc][2].includes(id)
      }
      docText = memoryDoc(state.fields,state.doc)
      result = memoryPrompt(state.fields,state.doc)
      $('#ctx-download').disabled = !documents[state.doc][2].some(id=>state.fields[id].trim())
      $('#kit-length').textContent = documents[state.doc][1] + ' · ' + t('不会修改原文件','Original files stay unchanged')
    } else {
      for (const btn of root.querySelectorAll('[data-mode-id]')) btn.setAttribute('aria-pressed',btn.dataset.modeId === state.mode)
      for (const dial of root.querySelectorAll('[data-dial]')) {
        const id = dial.dataset.dial
        dial.disabled = id === 'scope' && ['brief','compress','transfer','decisions','team'].includes(state.mode)
        dial.value = dial.disabled ? 0 : state.levels[id]
        const label = dials[id][Number(dial.value)+1]
        dial.setAttribute('aria-valuetext',label)
        dial.nextElementSibling.textContent = label
      }
      if (full) $('#ctx-source').value = state.source
      $('#ctx-fold').checked = state.fold
      $('#ctx-include').checked = state.include
      const hasContext = Object.values(state.fields).some(v => v.trim())
      $('#ctx-include').disabled = !hasContext
      if (!hasContext) state.include = $('#ctx-include').checked = false
      const input = state.fold ? foldLog(state.source) : state.source
      $('#ctx-count').textContent = t('材料字符数','Source characters') + ' · ' + state.source.length + ' → ' + input.length
      result = tokenPrompt(state.mode,state.levels,state.include ? state.fields : {},input)
    }
    result = withPreset(result,state.preset,data.preset)
    preview.textContent = memory && $('#ctx-view').value === 'md' ? docText : result
    if (!memory) $('#kit-length').textContent = result.length + t(' 字符',' characters')
    $('#ctx-undo').hidden = !undo
    $('#ctx-preset').value = state.preset
    try { sessionStorage.setItem(key,JSON.stringify(state)) } catch { /* Keep the live form. */ }
  }
  update(true)
  root.oninput = e => {
    const el = e.target
    if (el.dataset.context) state.fields[el.dataset.context] = el.value
    else if (el.dataset.dial) state.levels[el.dataset.dial] = Number(el.value)
    else if (el.id === 'ctx-doc') state.doc = el.value
    else if (el.id === 'ctx-source') state.source = el.value
    else if (el.id === 'ctx-preset') {
      state.preset = el.value
      if (memory) $('#ctx-view').value = 'prompt'
    } else if (el.id === 'ctx-fold') state.fold = el.checked
    else if (el.id === 'ctx-include') state.include = el.checked
    else if (el.id !== 'ctx-view') return
    update()
  }
  root.onchange = async e => {
    if (e.target.id !== 'ctx-file') return
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      if (file.size > 2000000) throw Error()
      const record = JSON.parse(await file.text())
      if (record.format !== 'vibecue-context-v1' || !Object.keys(contextFields).every(id => typeof record.fields?.[id] === 'string')) throw Error()
      if (!root.contains(preview)) return
      undo = structuredClone(state)
      state.fields = cleanContext(record.fields)
      state.doc = 'handoff'
      update(true)
      notify(t('已载入，可撤销','Record loaded. Undo is available.'))
    } catch { notify(t('请选用本工具导出的小于 2 MB 的 JSON 记录','Select a JSON record from this tool under 2 MB.')) }
  }
  root.onclick = e => {
    const btn = e.target.closest('button')
    if (!btn) return
    if (btn.dataset.modeId) state.mode = btn.dataset.modeId
    else if (btn.id === 'ctx-jump') {
      $('.kit-output').scrollIntoView()
      preview.focus({preventScroll:true})
      return
    } else if (['ctx-copy','ctx-quick'].includes(btn.id)) {
      if (memory) { $('#ctx-view').value = 'prompt'; update() }
      return copy(result,t('已复制提示词','Prompt copied'))
    } else if (btn.id === 'ctx-download') return download(documents[state.doc][1].split('/').pop(),docText,'text/markdown')
    else if (btn.id === 'ctx-snapshot') return saveRecord(state)
    else if (btn.id === 'ctx-save') return download('VibeCue-context.json',JSON.stringify({format:'vibecue-context-v1',fields:state.fields},null,2),'application/json')
    else if (btn.id === 'ctx-load') return $('#ctx-file').click()
    else if (btn.id === 'ctx-undo' && undo) { state = undo; undo = null }
    else if (btn.id === 'ctx-example' || btn.id === 'ctx-reset') {
      undo = structuredClone(state)
      const example = btn.id === 'ctx-example'
      if (memory) {
        state.fields = cleanContext(example ? exampleContext : {})
        state.doc = 'handoff'
        $('#ctx-view').value = 'md'
      } else {
        state = {...empty(),fields:state.fields,preset:state.preset}
        if (example) {
          state.source = t('排查书架刷新后收藏丢失的问题。','Investigate missing favorites after reload.') + '\n' + Array(6).fill('shelf.load: missing favoriteId').join('\n')
          state.fold = true
        }
      }
    } else return
    update(true)
    preview.scrollTop = 0
  }
}
