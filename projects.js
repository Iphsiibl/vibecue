import { $, data, escapeText as esc, notify, reload, save, utility } from './common.js'
import { findItem } from './library.js'
import { icon } from './icons.js'
import { t, locale } from './i18n.js'
import { isPreset, presets } from './data/presets.js'
import { cleanContext } from './data/context.js'

const name = t('项目空间','Projects')

function storeRecords(records) {
  const previous = data.records
  data.records = records
  if (save()) return true
  data.records = previous
  return false
}

export function saveRecord(state) {
  if (!state.fields.project.trim()) {
    $('[data-context=project]').focus()
    notify(t('先写一个项目名称','Give this project a name first'))
    return
  }
  reload()
  const record = { fields: cleanContext(state.fields), time: Date.now(), preset:state.preset }
  if (storeRecords([record,...data.records])) notify(t('项目快照已保存到此浏览器','Snapshot saved in this browser'))
}

export function showProjects(root, loadRecord) {
  reload()
  const history = [...new Set([...data.recent, ...Object.keys(data.work)])].flatMap(id =>
    (data.work[id]?.rounds ?? []).map((round,i) => ({ round, i, title:findItem(id).title }))
      .filter(({round}) => round.task.trim() || round.notes.trim() || round.done.length).reverse())
  root.innerHTML = `<a class="kit-back" href="#tools">${icon('back',16)}${t('开发工具箱','Coding toolkit')}</a>
    <header class="kit-heading"><h1>${name}</h1>
      <p>${t('从已保存的快照或一轮任务继续。载入后可在项目记忆里撤销。','Pick up a saved snapshot or a previous task. You can undo a load in Project memory.')}</p>
    </header>
    <div class="project-links">
      <a href="#memory" class="primary">${icon('book',17)}${t('打开项目记忆','Open project memory')}</a>
      <a class="outline" href="#presets">${icon('tune',16)}${t('行为预设','Agent presets')}</a>
      <a class="outline" href="#tokens">${t('交接与压缩','Handoff and compression')}</a>
    </div>
    <section class="kit-section"><h2>${t('项目快照','Saved snapshots')}</h2>
      <p class="ctx-note">${t('在项目记忆中点击「存入项目空间」，即可在此浏览器保留全部字段和预设选择。每次保存都会新增一份快照。','Choose Save snapshot in Project memory to keep all fields and the preset selection in this browser. Each save creates a new snapshot.')}</p>
      ${data.records.map((record,i) => `<div class="project-row">
        <div><b>${esc(record.fields.project)}</b><p>${new Date(record.time).toLocaleString(locale)} · ${isPreset(record.preset) ? presets[record.preset][0] : record.preset === 'none' ? t('无预设','Off') : t('跟随默认','Browser default')}</p></div>
        <button class="outline" data-open-record="${i}">${t('载入','Load')}</button>
        <button class="quiet" data-remove-record="${i}" aria-label="${t('删除快照','Delete snapshot')}">${icon('trash',16)}</button>
      </div>`).join('')}
    </section>
    <section class="kit-section"><h2>${t('任务历史','Task history')}</h2>
      <p class="ctx-note">${t('把某一轮的目标、约束和进度带入项目记忆，原始工作流保留不变。','Import the goal, constraints, and progress from a round. Original workflows stay intact.')}</p>
      ${history.map(({round,i,title},index)=>`<div class="project-row">
        <div><b>${title} · ${t('第 ' + (i+1) + ' 轮','Round ' + (i+1))}</b><p>${esc(round.task || round.notes)}</p></div>
        <button class="outline" data-use-round="${index}">${t('带入记录','Import round')}</button>
      </div>`).join('')}
    </section>`
  root.onclick = e => {
    const btn = e.target.closest('button')
    if (!btn) return
    const {openRecord,removeRecord,useRound} = btn.dataset
    if (openRecord != null) loadRecord(data.records[openRecord])
    if (removeRecord != null) {
      const dialog = utility(t('删除这份快照？','Delete this snapshot?'),`<p>${t('只删除这一份记录，其他版本仍会保留。','Other snapshots will stay in this browser.')}</p>
        <div class="buttons"><button id="keep-record" class="outline">${t('取消','Cancel')}</button>
        <button id="delete-record" class="primary">${t('删除','Delete')}</button></div>`)
      $('#keep-record').onclick = () => dialog.close()
      $('#delete-record').onclick = () => {
        const ok = storeRecords(data.records.filter((_,i)=>i !== Number(removeRecord)))
        dialog.close()
        if (ok && root.dataset.page === 'projects') showProjects(root,loadRecord)
      }
    }
    if (useRound != null) {
      const {round,title} = history[useRound]
      const steps = findItem(round.template).steps || []
      loadRecord({ preset:round.preset, fields:{
        project:title, goal:round.task, rules:round.notes,
        progress:round.done.map(i=>steps[i]?.title).filter(Boolean).join(' · '),
        next:[steps[round.index]?.title,round.handoffs[round.index]].filter(Boolean).join('\n'),
      }})
    }
  }
}
