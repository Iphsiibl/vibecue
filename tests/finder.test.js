import test from 'node:test'
import assert from 'node:assert/strict'
import { suggestions } from '../finder.js'

test('common requests lead to actionable destinations across both languages', () => {
  for (const [id, ...queries] of [
    ['design','网页不好看','make it pretty'], ['rescue','卡死','My agent is stuck!'],
    ['cost','cost planner','预算'], ['memory','记忆','memory'], ['start','不知道怎么开始','newbie'],
    ['enhance','提示词增强器','prompt enhancer'], ['web-design','帮我做一个网站','Build a website'],
    ['single-first-visit','新手视角','全站体验','first-time user walkthrough'],
    ['prompt-lab','项目复盘','从对话提炼','project history'],
    ['bilingual','中英文适配','bilingual'], ['showcase','高星仓库','improve my README'],
    ['roadmap','分批交付','finish the backlog'], ['single-extract','复用提示词','last request'],
    ['single-roadmap','先记下来','capture ideas'], ['single-checkpoints','及时提交','commit often'],
    ['single-name','起名','name my project'], ['single-pain-points','头脑风暴','pain points'],
    ['single-diagram','截图太糊','blurry screenshot'], ['single-navigation','功能太多','navigation'],
    ['single-github-start','创建 GitHub 仓库','first push'],
    ['single-readme-minimal','README 太挤','精简 README','README 感觉字太多了','帮我把 GitHub README 做成极简风格','declutter my README','crowded README','my README has too much text'],
    ['single-ui-minimal','减少视觉干扰','网页太挤','增加页面的呼吸感','reduce visual clutter','more breathing room'],
  ]) {
    for (const q of queries) assert.equal(suggestions(q)[0]?.id,id,q)
  }
})

test('unrelated words and empty searches produce no shortcuts', () => {
  for (const q of ['','  ','digital','breakfast','不存在的工作流','<img src=x>']) assert.deepEqual(suggestions(q),[])
})
