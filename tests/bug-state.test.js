import assert from 'node:assert/strict'
import test from 'node:test'
import { bugReport, archiveCheck, canAccept, failurePrompt, readBug, recordCheck, reopenBug, retest, verdict } from '../bug-state.js'
import { reviewInput, redact } from '../bug-model.js'
import { localReview } from '../data/bug-rules.js'
import { compose, exportRounds, findItem, finishStep, newRound } from '../library.js'
import { createStore, resumeTarget } from '../storage.js'

function issue() {
  const round = newRound('debug','只点一次保存，却多了两条记录','保留已有订单')
  round.bug = readBug()
  round.bug.checks = readBug({ checks:localReview({task:round.task}).checks }).checks
  round.done = [0,1,2]
  round.index = 3
  return round
}

test('验收只信有实际结果的三次人工记录，不能凭回复、空输入或旧版步骤计数完成', () => {
  const empty = newRound('debug','新问题')
  empty.index = 3
  finishStep(empty)
  assert.deepEqual(empty.done, [])
  const r = issue()
  const reviews = r.bug.checks.map(row=>({...row,status:'pass',actual:'模型模拟通过'}))
  r.bug = readBug({ ...r.bug, reply:'不得保存', review:{summary:'修好了',next:'测试',checks:reviews} })
  const checks = r.bug.checks
  assert.equal(verdict(r.bug.review.checks),'pending')
  assert.ok(!JSON.stringify(r.bug).includes('不得保存'))
  assert.equal(recordCheck(checks[0],'pass'),false)
  assert.equal(recordCheck(checks[0],'fail'),false)
  for (let i=0;i<3;i++) {
    finishStep(r)
    assert.equal(r.index,3)
    assert.equal(canAccept(r),false)
    checks[i].actual = '观察结果 ' + i
    assert.equal(recordCheck(checks[i],'pass'),true)
  }
  finishStep(r)
  assert.equal(r.index,4)
  assert.equal(canAccept(r),true)
  assert.match(bugReport(r),/人工验收 · 通过/)
  assert.match(exportRounds(findItem('debug'),[r]),/观察结果 2/)
})

test('失败后交回排查并保留已通过的对照，新版本重测不沿用旧结论', () => {
  const r = issue()
  const [one,two] = r.bug.checks
  one.actual = '单击新增一条'
  two.actual = '慢网连点出现两笔'
  recordCheck(one,'pass')
  recordCheck(two,'fail')
  finishStep(r)
  assert.equal(r.index,3)
  assert.equal(verdict(r.bug.checks),'fail')
  const follow = failurePrompt(r)
  for (const clue of [r.task,r.notes,two.action,two.expected,two.actual,one.actual]) assert.ok(follow.includes(clue))
  reopenBug(r)
  assert.equal(r.index,1)
  assert.deepEqual(r.done,[0])
  assert.match(compose(r), /慢网连点出现两笔/)
  retest(r.bug)
  assert.equal(failurePrompt(r),'')
  assert.equal(r.bug.checks.every(row=>row.status==='pending' && !row.actual),true)
  assert.equal(r.bug.history.length,2)
  assert.doesNotMatch(compose(r),/慢网连点出现两笔/)
  assert.match(exportRounds(findItem('debug'),[r]),/慢网连点出现两笔/)
  assert.equal(verdict(readBug(r.bug).checks),'pending')
})

test('分步提示保留已回答的具体操作和预期，草稿和未选用的分析不进入提示词',()=>{
  const r = newRound('debug','计算器的结果不对')
  r.bug = readBug({
    answers:[{question:'问题发生前，你最后做了哪一步操作？',answer:'输入 2 加 3'},
      {question:'完成这一步后，你原本希望看到什么？',answer:'显示 5'}],
    draft:{question:'实际显示什么',answer:'草稿文本'},
    review:{summary:'待查证', next:'不可信建议', evidence:['未确认消息']},
  })
  const copy = compose(r)
  assert.match(copy,/使用测试数据重做这一步：输入 2 加 3/)
  assert.match(copy,/预期：显示 5/)
  assert.doesNotMatch(copy,/草稿文本|不可信建议|未确认消息/)
  r.bug.hint = '核对小数精度'
  assert.match(compose(r,true),/核对小数精度/)
  assert.doesNotMatch(compose(newRound('feature',r.task)),/核对小数精度/)
})

test('读取旧记录时保留已做的排查和编辑，不能将未实测的旧完成标记当作已验收',()=>{
  const r = newRound('debug','之前的故障','旧备注')
  r.done = [0,1,2,3]
  r.index = 4
  r.edits[0] = '用户编辑'
  let value = JSON.stringify({version:2,recent:['debug'],saved:[],work:{debug:{active:0,rounds:[r]}}})
  const open = () => createStore(()=>({getItem:()=>value,setItem:(_,s)=>{value=s}}),assert.fail)
  const store = open()
  const saved = store.data.work.debug.rounds[0]
  assert.equal(saved.index,3)
  assert.deepEqual(saved.done,[0,1,2])
  assert.equal(saved.edits[0],'用户编辑')
  saved.bug = readBug({checks:[{},{},{}],draft:{question:'错误内容',answer:'实际出现两次'}})
  store.markActivity('debug')
  store.save()
  assert.equal(resumeTarget(open().data).step,3)
  assert.equal(open().data.work.debug.rounds[0].bug.draft.answer,'实际出现两次')
  store.clearData()
  assert.equal(open().data.work.debug,undefined)
})

test('验收历史有上限，缺失字段、错误枚举或注入的状态都不会误判通过',()=>{
  const malformed = readBug({ checks:[null,{status:'unknown'},{status:'pass',actual:'   '}],review:{next:null},answers:[7,null] })
  assert.equal(malformed.review,null)
  assert.equal(verdict(malformed.checks),'pending')
  for (let i=0;i<16;i++) archiveCheck(malformed,{action:'检查',expected:'通过',actual:String(i),status:'pass'})
  assert.equal(malformed.history.length,12)
  assert.equal(malformed.history[0].actual,'15')
})

test('本地规则处理前过滤常见私密片段和超长文本',()=>{
  const raw = 'Authorization: Bearer test-123\nuser@example.org password=secret123\nhttps://example.org/check?q=sensitive'
  assert.doesNotMatch(redact(raw),/test-123|user@|secret123|sensitive/)
  const {input, clipped} = reviewInput(issue(),raw+'a'.repeat(10000)+'\n'+'b'.repeat(8000))
  assert.ok(clipped)
  assert.ok(input.reply.length <= 6000)
  assert.doesNotMatch(input.reply,/test-123|user@|secret123/)
})
