import { english } from './i18n.js'
import { readReview } from './bug-state.js'

const limits = {task:2000, notes:1500, answers:2500, reply:6000}
export const language = english ? 'en' : 'zh'

export function redact(value) {
  return value
    .replace(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)/gi,'[redacted]')
    .replace(/\b(?:authorization|proxy-authorization|set-cookie|cookie)\s*:\s*[^\r\n]+/gi,'[redacted]')
    .replace(/(?:bearer\s+[^\s,;]+|\b(?:sk-|gh[pousr]_|github_pat_)[a-z0-9_-]{8,})/gi,'[redacted]')
    .replace(/((?:[\w.-]{0,64}(?:api[_-]?key|token|secret|password)|密码|密钥)["']?\s*[:=：]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,'$1[redacted]')
    .replace(/https?:\/\/([^/?#\s]+)@[^\s]+/gi,'[redacted-url]')
    .replace(/(https?:\/\/[^?#\s]+)[?#][^\s]*/gi,'$1?[redacted]')
    .replace(/[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,255}\.[a-z]{2,}/gi,'[email]')
}

export function reviewInput(round, reply) {
  const answered = (round.bug?.answers || []).map(row => {
    if (/原本希望看到什么|what did you expect to see/i.test(row.question)) return 'Expected: ' + row.answer
    if (/最后做了哪一步操作|last action before/i.test(row.question)) return 'Action: ' + row.answer
    return row.answer
  })
  const input = {
    lang:language, step:round.index, task:round.task.trim(), notes:round.notes.trim(),
    answers:answered.join('\n'), reply:reply.trim(),
  }
  let clipped = false
  for (const [key,limit] of Object.entries(limits)) {
    const safe = redact(input[key].slice(0,limit + 128))
    if (input[key].length > limit || safe.length > limit) clipped = true
    input[key] = safe.slice(0,limit)
  }
  return { input, clipped }
}

function apiPath() {
  if (!['localhost','127.0.0.1'].includes(location.hostname)) return ''
  return document.querySelector('meta[name="vibecue-bug-api"]')?.content === '/api/bug' ? '/api/bug' : ''
}

export async function modelAvailable() {
  if (!apiPath()) return false
  try {
    const result = await fetch(apiPath() + '/status', {
      cache:'no-store', redirect:'error', signal:AbortSignal.timeout(4000),
    })
    return result.ok && (await result.json()).available === true
  } catch { return false }
}

export async function requestReview(step, summary, signal) {
  if (!apiPath()) throw new Error('unavailable')
  if (!summary.trim() || summary.length > 1500 || redact(summary) !== summary) throw new Error('sensitive')
  const result = await fetch(apiPath() + '/review', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({lang:language, step, summary, consent:true}), redirect:'error', cache:'no-store', signal,
  })
  if (!result.ok) throw new Error(String(result.status))
  const data = await result.json()
  const review = readReview({...data, step, source:'model'})
  if (!review) throw new Error('invalid')
  return review
}
