import test from 'node:test'
import assert from 'node:assert/strict'
import { suggestions } from '../finder.js'

test('common requests lead to actionable destinations across both languages', () => {
  for (const [id, ...queries] of [
    ['design','网页不好看','make it pretty'], ['rescue','卡死','My agent is stuck!'],
    ['cost','cost planner','预算'], ['memory','记忆','memory'], ['start','不知道怎么开始','newbie'],
    ['enhance','提示词增强器','prompt enhancer'], ['web-design','帮我做一个网站','Build a website'],
    ['single-first-visit','新手视角','全站体验','first-time user walkthrough'],
  ]) {
    for (const q of queries) assert.equal(suggestions(q)[0]?.id,id,q)
  }
})

test('unrelated words and empty searches produce no shortcuts', () => {
  for (const q of ['','  ','digital','breakfast','不存在的工作流','<img src=x>']) assert.deepEqual(suggestions(q),[])
})
