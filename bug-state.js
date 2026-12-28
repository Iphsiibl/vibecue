import { t } from './i18n.js'

const text = (value, limit = 1200) => typeof value === 'string' ? value.slice(0, limit) : ''
const list = (items, limit) => Array.isArray(items) ? items.slice(0, limit) : []
export const checkTitles = t(['原问题', '相邻条件', '原有功能'], ['Original issue', 'Boundary case', 'Existing behavior'])
export const statusText = {
  pending:t('未验证','Untested'), pass:t('通过','Passed'), fail:t('失败','Failed'),
}

function readCheck(row) {
  const action = text(row?.action, 600)
  const expected = text(row?.expected, 600)
  const actual = text(row?.actual)
  const valid = [action, expected, actual].every(s => s.trim())
  const status = valid && ['pass','fail'].includes(row?.status) ? row.status : 'pending'
  return { action, expected, actual, status }
}

export function planFrom(rows) {
  return list(rows,3).map(row => readCheck({action:row?.action, expected:row?.expected}))
}

export function readReview(value) {
  if (!text(value?.summary).trim() || !text(value.next).trim()) return null
  const lines = rows => list(rows,6).map(row => text(row,600).trim()).filter(Boolean)
  return {
    source: value.source === 'model' ? 'model' : 'local',
    step: [0,1,2,3].includes(value.step) ? value.step : 0,
    summary:text(value.summary), evidence:lines(value.evidence), gaps:lines(value.gaps),
    questions:lines(value.questions).slice(0,3), next:text(value.next),
    checks:planFrom(value.checks).filter(c => c.action.trim() && c.expected.trim()),
  }
}

// Only structured observations are stored. Never restore an external verdict or a pasted reply.
export function readBug(value) {
  const answer = row => ({ question:text(row?.question,600), answer:text(row?.answer) })
  const checks = list(value?.checks,3).map(readCheck)
  return {
    answers:list(value?.answers,24).map(answer).filter(row => row.question && row.answer.trim()),
    draft:answer(value?.draft),
    skipped:list(value?.skipped,24).map(q=>text(q,600)).filter(Boolean),
    review:readReview(value?.review),
    hint:text(value?.hint,2400),
    lastPanel:/^[0-3]-(clues|review|verify)$/.test(value?.lastPanel) ? value.lastPanel : '',
    checks:checks.length === 3 ? checks : [],
    history:list(value?.history,12).map(readCheck).filter(check=>check.status !== 'pending'),
  }
}

export function verdict(checks = []) {
  if (checks.some(c => c.status === 'fail')) return 'fail'
  return checks.length === 3 && checks.every(c => c.status === 'pass' && readCheck(c).status === 'pass') ? 'pass' : 'pending'
}

export function canAccept(round) {
  return !!round.task.trim() && verdict(round.bug?.checks) === 'pass'
}

export function recordCheck(check, status) {
  if (status !== 'pending' && (!check.action.trim() || !check.expected.trim() || !check.actual.trim())) return false
  if (!Object.hasOwn(statusText, status)) return false
  check.status = status
  return true
}

export function archiveCheck(bug, check) {
  if (check.status !== 'pending') {
    bug.history.unshift({...check})
    bug.history.length = Math.min(bug.history.length,12)
  }
  check.status = 'pending'
}

export function reopenBug(round) {
  round.done = round.done.filter(n => n === 0)
  round.index = 1
}

// A new build invalidates even checks that passed on the previous one.
export function retest(bug) {
  for (const row of bug.checks) {
    archiveCheck(bug,row)
    row.actual = ''
  }
  bug.hint = ''
}

export function checkText(check) {
  return [
    '[' + statusText[check.status] + '] ' + check.action,
    t('预期：','Expected: ') + check.expected,
    check.actual.trim() && t('实测：','Observed: ') + check.actual,
  ].filter(Boolean).join('\n')
}

export function failurePrompt(round) {
  const failures = round.bug?.checks.filter(c => c.status === 'fail') || []
  if (!failures.length) return ''
  return [
    round.task.trim(),
    round.notes.trim(),
    t('以下操作仍然失败，请按记录重现。','These checks still fail. Reproduce the observations below.'),
    ...failures.map(checkText),
    t('先补一条能复现这次失败的回归测试，给出修复前的失败证据。对照已通过的条件定位首次偏差，只修有证据的原因。改完重跑失败项和原有功能，分别报告实测与未验证项。',
      'Add a regression test that reproduces this failure and show it failing before the fix. Compare with the passing case to locate the first divergence. Fix only the evidenced cause. Rerun the failure and the existing behavior. Report observations and untested paths separately.'),
    ...round.bug.checks.filter(c => c.status === 'pass').map(checkText),
  ].filter(Boolean).join('\n\n')
}

export function bugContext(round, suggested = []) {
  const b = round.bug
  if (round.template !== 'debug' || !b) return ''
  const answered = b.answers.map(row => row.question + '\n' + row.answer).join('\n')
  const checks = (b.checks.length ? b.checks : suggested).map(checkText).join('\n')
  return [
    answered && t('已补充的线索\n','Reported details\n') + answered,
    b.hint && t('待核实的分析建议（仅供参考）\n','Unverified review notes (for reference only)\n') + b.hint,
    checks && (b.checks.length
      ? t('验收记录（未验证项不能当作通过）\n','Acceptance record (untested checks are not passes)\n')
      : t('建议用以下条件复查。若与实际项目不符，先确认预期。\n','Suggested checks. Confirm any expectation that does not fit this project.\n')) + checks,
    verdict(b.checks) === 'fail' && t('仍有验收失败项。先对照实测结果复现失败，再修改代码。','Acceptance still fails. Reproduce the observation before editing code.'),
  ].filter(Boolean).join('\n\n')
}

export function bugReport(round) {
  if (round.template !== 'debug') return ''
  const b = round.bug
  return [
    '### ' + t('人工验收','Manual acceptance') + ' · ' + statusText[verdict(b?.checks)],
    b?.history.length && t('此前实测（从新到旧）\n','Earlier observations (newest first)\n') + b.history.map(checkText).join('\n\n'),
  ].filter(Boolean).join('\n\n')
}
