import test from 'node:test'
import assert from 'node:assert/strict'
import { isTaskQuery, suggestions } from '../finder.js'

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
  for (const q of ['','  ','digital','breakfast','不存在的工作流','<img src=x>','build a happy home','blank','get']) assert.deepEqual(suggestions(q),[])
})

test('spelling mistakes only fall back to close long keywords', () => {
  for (const input of ['peformance','performnace','performence','performancee']) {
    assert.equal(suggestions(input)[0]?.id,'performance',input)
    assert.equal(isTaskQuery(input),false)
  }
  assert.equal(suggestions('README 配图')[0]?.id,'single-diagram')
  assert.equal(suggestions('deplyoment')[0]?.id,'deploy')
})

test('unmatched requests offer general help while ordinary unknown keywords remain empty', () => {
  for (const query of ['我需要一份特殊的自定义内容','Help me organize a weekly routine']) {
    const hits = suggestions(query)
    assert.deepEqual(hits.map(item => item.id), ['enhance','interview'])
    assert.ok(hits.every(item => item.score === 0))
  }
  for (const query of ['想做一个番茄钟','Build a study timer']) {
    assert.equal(suggestions(query)[0].id, 'mvp')
  }
})

test('whole requests match a task even when no template contains the sentence', () => {
  for (const [id,...queries] of [
    ['mvp','我想做一个记账工具','用 AI 写一个待办清单','Build an expense tracker with monthly totals'],
    ['feature','给现有项目加一个搜索框','给我的书单加一个只看收藏的开关','Add a favorites-only toggle to my reading list'],
    ['single-assets','为每一个工作流配一个图','Give each card an illustration'],
    ['single-ui-review','我现在的首页已经不是这个图了','The screenshot shows an outdated homepage'],
    ['ui-redesign','帮我优化这个网站','Please redesign the homepage'],
    ['design','网页不好看','Please make my page look pretty'],
    ['debug','刷新后收藏丢了','用户反馈按钮点了没有反应','点一次保存，列表多了两条记录','My bookmarks disappear on refresh','Clicking save does nothing','I can’t log in'],
    ['rescue','AI 说修好了但还是报错','改了三次还是不行','My agent said it was fixed but it still fails'],
    ['deploy','执行部署','部署后图片不显示','上线后白屏','The page is blank after deploying'],
    ['acceptance','怎么验证登录功能真的生效了？','How do I check if login really works?','How can I verify this bug is fixed?'],
  ]) {
    for (const input of queries) {
      const hits = suggestions(input)
      assert.equal(hits[0]?.id, id, input)
      assert.ok(isTaskQuery(input), input)
      assert.ok(hits.length <= 3)
      assert.equal(new Set(hits.map(hit => hit.id)).size, hits.length)
    }
  }
})

test('the object and context disambiguate common actions', () => {
  for (const q of [
    '我想做一个记账软件，可以记录每天的消费，每个月自动统计',
    '我想开发一个记账应用，并添加预算功能',
    'Build an app that lets me add expenses and filter by date',
  ]) assert.deepEqual(suggestions(q).map(r => r.id), ['mvp','interview','design'], q)
  for (const [query,id] of [
    ['请给现有网站接入大模型','api'],
    ['Add English to my site','bilingual'],
    ['请帮我优化这个网站的加载速度','performance'],
    ['手机上标题和按钮重叠','single-mobile'],
    ['只修改登录按钮的颜色','scope'],
    ['帮我把静态网站部署到 GitHub Pages','release'],
    ['Build a website','web-design'],
    ['用设计稿生成响应式页面','ui'],
    ['请从零开发一个个人博客','web-design'],
  ]) assert.equal(suggestions(query)[0]?.id,id,query)
})

test('template names and navigational keywords do not become new drafts', () => {
  for (const input of [
    '', '数字', '不存在的工作流', '  ＭＶＰ  ', 'Bug 定位与修复', 'Bug定位与修复', 'Build an MVP from scratch',
    '新手视角', 'first-time user', 'README 太挤', 'declutter my README', '减少视觉干扰',
    'reduce visual clutter', '前端设计助手', 'Prompt enhancer', '提示词增强器', 'performance',
  ]) assert.equal(isTaskQuery(input),false,input)
  assert.equal(isTaskQuery('我需要一份特殊的自定义内容'), true)
  assert.equal(suggestions(' 请给「现有」项目，加 一个 搜索框！')[0]?.id,'feature')
})
