import { t } from './i18n.js'
import { findItem, newRound } from './library.js'
import { isPreset } from './data/presets.js'

const key = 'vibecue.local.v1'
const empty = () => ({ saved: [], recent: [], view: 'grid', work: {}, generation: 0, preset: '', records: [] })

function read(raw) {
  const data = empty()
  if (raw === null) return data
  const value = JSON.parse(raw)
  data.generation = value.generation ?? 0
  data.view = value.view === 'list' ? 'list' : 'grid'
  if (isPreset(value.preset)) data.preset = value.preset
  if (Array.isArray(value.records)) data.records = value.records.filter(row =>
    row && typeof row.fields?.project === 'string' && Number.isSafeInteger(row.time))
  for (const list of ['saved', 'recent']) data[list] = value[list].filter(findItem)
  for (const [id, project] of Object.entries(value.work)) {
    if (!findItem(id) || !project?.rounds?.[project.active]) continue
    if (project.rounds.every(round => {
      const item = findItem(round.template)
      return item && [id, 'feature'].includes(round.template) &&
        typeof round.task === 'string' && typeof round.notes === 'string' &&
        Array.isArray(round.done) && Number.isInteger(round.index) && round.index >= 0 &&
        round.index <= (item.steps?.length ?? 0) && round.edits && round.handoffs
    })) data.work[id] = project
  }
  return data
}

// Apply this tab's changes to the latest snapshot. Never replace the object
// being edited while the workspace's input handlers still reference it.
function merge(base, local, latest, active) {
  const work = { ...local.work }
  for (const [id, project] of Object.entries(latest.work)) {
    const saved = JSON.stringify(project)
    const before = JSON.stringify(base.work[id])
    const current = JSON.stringify(local.work[id])
    if (saved === before || saved === current) continue
    if (id === active || before !== current) return null
    work[id] = project
  }
  const added = local.saved.filter(id => !base.saved.includes(id))
  const kept = latest.saved.filter(id => !base.saved.includes(id) || local.saved.includes(id))
  const changedRecords = JSON.stringify(local.records) !== JSON.stringify(base.records)
  if (changedRecords && JSON.stringify(latest.records) !== JSON.stringify(base.records)) return null
  return {
    ...latest, work,
    view: local.view === base.view ? latest.view : local.view,
    preset: local.preset === base.preset ? latest.preset : local.preset,
    records: changedRecords ? local.records : latest.records,
    saved: [...new Set([...added, ...kept])],
  }
}

export function createStore(storage, warn) {
  const data = empty()
  let snapshot = null

  function reload() {
    try {
      const raw = storage().getItem(key)
      if (raw !== snapshot && JSON.stringify(data) === JSON.stringify(read(snapshot))) {
        Object.assign(data, read(raw))
        snapshot = raw
      }
    } catch {
      warn(t('无法读取本地记录，请先复制或导出内容', 'Unable to read local data. Copy or export your work.'))
    }
  }
  reload()

  function save({ active, recent, clear = false } = {}) {
    try {
      const raw = storage().getItem(key)
      let next = data
      if (clear) {
        // Old tabs must not resurrect drafts, even after new work is added.
        next = { ...empty(), view: data.view, generation: Math.max(Date.now(), data.generation + 1) }
      } else if (raw !== snapshot) {
        const remote = read(raw)
        if (raw === null || remote.generation !== data.generation) {
          warn(t('其他页面已清除记录。本页未保存，请先导出或复制，再刷新', 'Data was cleared in another tab. Copy or export unsaved work before reloading.'))
          return false
        }
        next = merge(read(snapshot), data, remote, active)
        if (!next) {
          warn(t('其他页面已修改同一草稿。本页未保存，请先导出或复制，再刷新', 'Another tab edited this draft. Export your unsaved changes before reloading.'))
          return false
        }
      }
      if (recent) next.recent = [recent, ...next.recent.filter(id => id !== recent)]
      const text = JSON.stringify(next)
      storage().setItem(key, text)
      Object.assign(data, next)
      snapshot = text
      return true
    } catch {
      warn(t('无法写入本地存储，请先复制或导出内容', 'Unable to save locally. Copy or export your work.'))
      return false
    }
  }

  function projectFor(id) {
    reload()
    return data.work[id] ??= { active: 0, rounds: [newRound(id)] }
  }

  return {
    data, projectFor, save, reload,
    remember: id => save({ active: id, recent: id }),
    clearData: () => save({ clear: true }),
  }
}
