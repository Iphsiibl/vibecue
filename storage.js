import { t } from './i18n.js'
import { findItem, newRound } from './library.js'
import { isPreset } from './data/presets.js'
import { readBug, canAccept } from './bug-state.js'

const key = 'vibecue.local.v1'
const empty = () => ({ version: 2, saved: [], recent: [], view: 'list', work: {}, generation: 0, preset: '', records: [] })

function canResume(round, step) {
  const steps = findItem(round.template)?.steps
  if (!Number.isInteger(step) || !steps?.[step] || round.done.length >= steps.length) return false
  return round.done.length || round.task.trim() || round.notes.trim() || round.bug?.answers.length ||
    round.bug?.review || round.bug?.draft.answer.trim() || round.bug?.checks.some(c=>c.actual.trim()) ||
    [round.handoffs, round.edits, round.editsEn].some(fields =>
      Object.values(fields ?? {}).some(text => typeof text === 'string' && text.trim()))
}

// A round's last edited step is independent of the step currently being viewed.
function recordActivity(round, time) {
  if (canResume(round, round.index)) {
    round.activity = { time, step: round.index }
  } else {
    delete round.activity
  }
}

export function resumeTarget(data) {
  let target
  for (const [id, project] of Object.entries(data.work)) {
    project.rounds.forEach((round, index) => {
      const activity = round.activity
      if (!Number.isSafeInteger(activity?.time) || activity.time <= (target?.time ?? 0)) return
      if (!canResume(round, activity.step)) return
      target = { id, index, step: activity.step, time: activity.time }
    })
  }
  return target
}

function read(raw) {
  const data = empty()
  if (raw === null) return data
  const value = JSON.parse(raw)
  data.generation = value.generation ?? 0
  data.view = value.view === 'grid' ? 'grid' : 'list'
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
    })) {
      for (const round of project.rounds) {
        if (round.template !== 'debug') continue
        if (round.bug) round.bug = readBug(round.bug)
        // Earlier versions recorded step progress only. Preserve the first three
        // steps and make the missing verification visible when the round reopens.
        if ((round.done.includes(3) || round.index === 4) && !canAccept(round)) {
          round.done = round.done.filter(n => n !== 3)
          if (round.index === 4) round.index = 3
        }
      }
      data.work[id] = project
    }
  }
  // Older versions stored visit order only. Freeze that estimate before the next visit.
  if (!value.version) {
    let rank = 0
    for (const id of [...new Set([...data.recent, ...Object.keys(data.work)])].reverse()) {
      const project = data.work[id]
      if (!project || !findItem(id)?.steps) continue
      const active = project.rounds[project.active]
      for (const round of project.rounds) {
        if (round !== active) recordActivity(round, ++rank)
      }
      recordActivity(active, ++rank)
    }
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
  let lastActivity = 0

  function reload() {
    try {
      const raw = storage().getItem(key)
      if (raw !== snapshot && JSON.stringify(data) === JSON.stringify(read(snapshot))) {
        Object.assign(data, read(raw))
        lastActivity = resumeTarget(data)?.time ?? 0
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

  function markActivity(id) {
    const project = data.work[id]
    if (!project || !findItem(id)?.steps) return
    lastActivity = Math.max(Date.now(), lastActivity + 1)
    recordActivity(project.rounds[project.active], lastActivity)
  }

  return {
    data, projectFor, markActivity, save, reload,
    remember: id => save({ active: id, recent: id }),
    clearData: () => save({ clear: true }),
  }
}
