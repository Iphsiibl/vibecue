import test from 'node:test'
import assert from 'node:assert/strict'
import { isTaskQuery, suggestions } from '../finder.js'
import { singles } from '../data/singles.js'
import { singles as english } from '../data/singles.en.js'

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

test('role names navigate without starting a task and shared tags leave the full group visible', () => {
  for (const [id,...terms] of [
    ['single-design-tour','前端设计师','front-end designer','全站视觉走查'],
    ['single-business-demo','业务负责人','business owner','业务链'],
    ['single-ops-shift','一线运营','operations specialist','连续处理待办'],
    ['single-support-recovery','客服专员','support agent','找回提交结果'],
    ['single-keyboard','键盘用户','keyboard user','keyboard accessibility'],
    ['single-data-check','数据分析师','data analyst','报表核对'],
  ]) {
    for (const term of terms) {
      assert.equal(suggestions(term)[0]?.id,id,term)
      assert.equal(isTaskQuery(term),false,term)
    }
  }
  for (const term of ['角色代入','代入角色','computer-use','Computer Use']) {
    assert.deepEqual(suggestions(term),[],term)
    assert.equal(isTaskQuery(term),false,term)
  }
})

test('a requested role takes precedence over incidental actions during a walkthrough', () => {
  for (const [id,...queries] of [
    ['single-design-tour','作为专业的前端设计师，请用 computer-use 把所有页面体验一遍，问题先记下来，等体验结束再优化网站。','As a front-end designer, review every page before improving the UI.'],
    ['single-business-demo','作为项目的业务负责人，向整个公司演示这个项目，用 computer-use 完整展示业务链，发现业务问题先记下来，讲演结束再优化。','Use Computer Use to give a company-wide demo.'],
    ['single-ops-shift','从一线运营视角连续处理五条待办'],
    ['single-support-recovery','扮演客服专员，复现提交失败后重试的场景'],
    ['single-keyboard','Walk through the checkout as a keyboard user and verify focus.'],
    ['single-data-check','像数据分析师一样核对报表和明细'],
  ]) {
    for (const query of queries) {
      assert.equal(suggestions(query)[0]?.id,id,query)
      assert.equal(isTaskQuery(query),true,query)
    }
  }
  assert.deepEqual(suggestions('以前端设计师视角只检查布局，先别改').map(hit=>hit.id),['single-ui-review'])
  assert.deepEqual(suggestions('作为业务负责人只演示业务链').map(hit=>hit.id),['single-review'])
  assert.deepEqual(suggestions('Business demo only').map(hit=>hit.id),['single-review'])
  assert.deepEqual(suggestions('As a data analyst, just verify the report.').map(hit=>hit.id),['single-review'])
  assert.equal(suggestions('体验客服系统时出现白屏')[0]?.id,'single-debug')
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
    ['single-debug','刷新后收藏丢了','用户反馈按钮点了没有反应','点一次保存，列表多了两条记录','My bookmarks disappear on refresh','Clicking save does nothing','I can’t log in'],
    ['single-debug','AI 说修好了但还是报错','改了三次还是不行','My agent said it was fixed but it still fails'],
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

test('every single can be found by either localized name or its example, but only examples are tasks', () => {
  for (const item of [...singles,...english]) {
    for (const phrase of [item.title, item.example]) {
      const first = suggestions(phrase)[0]
      assert.equal(first?.id, item.id, phrase)
      assert.equal(first.title, singles.find(s=>s.id===item.id).title, phrase)
      assert.equal(isTaskQuery(phrase), phrase === item.example, phrase)
    }
  }
  for (const old of ['定位报错根因','Pinpoint the root cause']) {
    assert.equal(suggestions(old)[0].id, 'single-debug')
    assert.equal(isTaskQuery(old), false)
  }
})

test('everyday requests lead to a copyable prompt with specialist workflows available when requested', () => {
  for (const [id,...queries] of [
    ['single-debug','只按一下保存，结果多了两行','我就按了一下保存，列表里同一条内容出现了两遍','One click on save gives me two rows'],
    ['single-race','切换太快，页面还显示上一条','快速切换两个项目后，偶尔看到旧的详情','When I switch tabs quickly I see the previous result'],
    ['single-tests','帮我补几条测试用例','Write tests for the new behavior'],
    ['single-handoff','换个对话接着做','I want to continue in a new chat'],
    ['single-hero','首页不知道点哪里','Fix the hero section'],
    ['single-polish','这个网页看起来很有 AI 味','My page looks generic'],
    ['single-ci','GitHub Actions 红了','Our CI build failed'],
    ['single-release','上线前还要检查什么','Are we ready to deploy?'],
    ['single-change','增加一个搜索框会影响哪些功能','Would adding this affect existing features?'],
    ['single-prototype','做个可点击的小程序原型','Build a clickable prototype'],
    ['debug','我想分步排查这个报错','Use a step-by-step debugging workflow'],
    ['rescue','打开 AI 卡死急救箱','Open the rescue kit'],
    ['feature','给现有书架加一个收藏功能，不能影响原有搜索'],
    ['scope','只改这一个按钮，其他别动','Only change the button color, do not change anything else'],
  ]) {
    for (const query of queries) assert.equal(suggestions(query)[0]?.id,id,query)
  }
  for (const query of ['这个问题还是没修好','AI修了三次，保存还是会出现两条数据','Tried three times but it still fails']) {
    assert.deepEqual(suggestions(query).map(hit=>hit.id), ['single-debug','rescue','debug'], query)
  }
})

test('verification and explicit no-edit requests never offer an editing shortcut', () => {
  for (const [id,...queries] of [
    ['single-review','AI 说修好了，我想确认一下','帮我检查这次修改','先别改，只检查为什么报错','先别改，帮我看看报错',
      'The assistant says the bug is fixed. Can you confirm?', 'Review my changes', 'Just check the bug, do not edit files'],
    ['single-ui-review','只检查首页布局，先别改','Review only the layout without changing it'],
    ['single-release','只检查上线有没有问题','Just check if this release works'],
  ]) {
    for (const query of queries) assert.deepEqual(suggestions(query).map(hit=>hit.id),[id],query)
  }
})

test('checking a reported failure stays read-only even with a strong repair keyword', () => {
  for (const query of [
    '只想核实，点一次保存，列表多了两条记录', '先别动手，帮我核对保存失败的原因', '只想确认旧功能是不是坏了',
    'I only want to check: one save creates two records', 'Just confirm why Save failed',
    'Check only: login fails', 'This bug persists. No code changes.',
  ]) {
    const hits = suggestions(query)
    assert.deepEqual(hits.map(hit => hit.id), ['single-review'], query)
    assert.equal(hits[0].readOnly, true)
    assert.equal(isTaskQuery(query), true)
  }
  assert.equal(suggestions('请修复保存失败的问题，别动其他功能')[0].id, 'single-debug')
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
