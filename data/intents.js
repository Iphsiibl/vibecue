// Keep audits and requests to change something separate, even if both describe a bug.
export function readOnlyRoute(query) {
  const compact = query.replaceAll(' ','')
  const has = (zh,en) => zh.test(compact) || en.test(query)
  const readOnly = has(/只读|(?:仅|只)(?:做|想|要|需要|想要)?(?:帮我)?(?:检查|验证|确认|核实|核对|复核|验收|审[查核]|评审|排查|分析|诊断|看看|走查|演示)|只想知道.{0,15}原因|(?:先|暂时)(?:别|不要|不)(?:修改|改动|改|动|修复|动手)(?!其他|别的)|(?:别|不要|不用|不许)(?:改|改动|修改|动)(?:代码|文件|项目)/,
    /\b(read[ -]only|(?:just|only) (?:want to |need to )?(?:review|check|inspect|verify|confirm|diagnose|validate|test|demo|walk through)|(?:review|check|verification|verify|diagnosis|demo|walkthrough) only|(?:don't|do not|without) (?:edit|change|modify|fix|touch|editing|changing|modifying|fixing)(?! (?:anything else|other|any other|the rest))|no (?:code )?(?:edits?|changes?|fixes))\b/)
  const check = has(/检查|验证|复查|验收|确认|核对|核实|复核|是否|到底|真的|了吗|没改坏|有没有改坏/,
    /\b(verify|check|confirm|review|really|actually|double.check)\b/)
  const fixClaim = has(/(?:说|已|是否|是不是|真[的得]?|确认).{0,8}(?:修好|修复|改好|做好|做完)|修好.{0,6}(?:没|吗)/,
    /\b(said|says?|claims?|already|really|actually|was)\b.{0,35}\b(fixed|resolved|done|finished|working)\b/)
  if (readOnly) {
    if (has(/设计|首屏|布局|视觉|审美|样式|排版|配色/,/\b(design|layout|visual|typography|colors?)\b/)) return 'single-ui-review'
    if (has(/上线|部署|发布/,/\b(deploy|ship|release)\b/)) return 'single-release'
    if (has(/影响|需求|新功能/,/\b(impact|requirements?|new feature)\b/)) return 'single-change'
    return 'single-review'
  }
  if ((check || has(/说.{0,6}(?:修好|做好|做完)/,/\b(said|says?|claims?)\b/)) && fixClaim &&
      !has(/怎么|如何|依旧|仍然|还是|又报错|没修好|但.{0,12}(?:报错|失败|不行|不生效)/,/\b(how|still|again|not fixed|but .*(?:failed|fails|broken))\b/)) return 'single-review'
  if (has(/(?:检查|审查|复查|看看|评审).{0,9}(?:修改|改动|变更|修复|代码|改坏)|有没有改坏/,
      /\b(review|check|inspect)\b.{0,24}\b(diff|changes?|edits?|patch|commit|pull request|pr|regressions?)\b/)) return 'single-review'
}

// More specific combinations win. A blank page after publishing and a fix
// that failed three times need different next steps, even if both mention a bug.
export function requestRoutes(query) {
  const compact = query.replaceAll(' ', '')
  const has = (zh, en) => zh.test(compact) || en.test(query)

  // A walkthrough can mention a bug or a redesign as part of the scenario.
  if (has(/作为|代入|扮演|视角.{2}|像.{1,12}一样|体验|走查|试用|演示|演练|computer-?use/,
      /\b(act as|as an?|pretend|walkthrough|walk through|try out|demo|computer[ -]use)\b/)) {
    if (has(/前端设计师|ui设计师|设计师视角/, /\b(front[ -]?end|ui) designer\b/)) return ['single-design-tour']
    if (has(/业务负责人|业务链|业务流程|全公司演示/, /\b(business (owner|lead|demo)|company-wide demo|end-to-end demo)\b/)) return ['single-business-demo']
    if (has(/一线运营|运营专员|运营人员/, /\b(frontline operations|operations (agent|specialist))\b/)) return ['single-ops-shift']
    if (has(/客服专员|一线客服|客服视角|扮演客服|作为客服|像客服/, /\b(customer support|support (agent|specialist))\b/)) return ['single-support-recovery']
    if (has(/键盘用户|只用键盘|不用鼠标/, /\b(keyboard[ -]only|keyboard user|without a mouse)\b/)) return ['single-keyboard']
    if (has(/数据分析师|核对报表/, /\b(data analyst|reconcile reports)\b/)) return ['single-data-check']
  }

  const deploy = has(/上线|部署|发布|线上|生产环境|域名/,
    /\b(deploy(?:ed|ing|ment)?|publish(?:ed|ing)?|live site|production|go live|hosting|github pages)\b/)
  const failure = has(/故障|报错|出错|错误|异常|白屏|打不开|崩溃|闪退|点不动|没(?:有)?反[应映]|无响应|不(?:显示|生效|工作|见了)|失效|失败|坏了|不行|修不好|没修好|没(?:有)?解决|问题.{0,4}(?:还在|依然存在)|404/,
    /\b(errors?|bugs?|crash(?:es|ed|ing)?|blank (?:page|screen)|(?:page|site) (?:is|goes) blank|white screen|broken|failed|fails?|failing|not (?:fixed|working|loading|showing)|does(?: not|n't) (?:work|respond|load|show)|can(?:not|'t) (?:log in|sign in|open|save)|nothing happens|does nothing|unresponsive|404)\b/)
  const lost = has(/丢失|丢了|消失|没(?:有)?了|清空了|不保存|没保存|被重置/,
    /\b(lost|gone|disappear(?:ed|s)?|reset(?:s)?|missing|vanish(?:es|ed)?|not saved)\b/)
  const data = has(/刷新|重启|重新打开|收藏|记录|数据|进度|保存|登录|草稿/,
    /\b(refresh(?:ing)?|reload(?:ing)?|restart|favorites?|bookmarks?|records?|data|progress|saved|drafts?)\b/)
  const duplicate = has(/(?:点|按|保存|提交|生成|列表|记录).{0,25}(?:多条|[两二2](?:条|次|行|遍|份|笔)|重复)|重复(?:保存|提交|下单)/,
    /\b(duplicate (?:rows?|records?|entries|orders?)|(?:two|2) (?:rows|entries|records|copies)|(?:save[ds]?|appears?|shows? up|submitted|same (?:row|entry|record)) twice)\b/)
  const retry = has(/反复|一直|还是|依旧|仍然|总是|依然|又报错|修不好|说修好|改坏|(?:改|试|修).{0,4}(?:多|几|两|[二三四五六七八九十2-9])(?:次|遍|轮)/,
    /\b(again|still|keeps?|repeatedly|times|attempts?|not fixed)\b/)
  const issue = failure || duplicate || (lost && data)
  if (has(/急救箱|急救模式|卡死急救/,/\brescue kit\b/)) return ['rescue']
  if (has(/分步|一步步|一步一步|工作流/,/\b(step by step|step-by-step|workflow)\b/) &&
      (issue || has(/调试|排查|修复/,/\bdebug(?:ging)?\b/))) return ['debug']
  if (has(/上线前|发布前|部署前|能否上线|可以上线|能上线吗|能发布吗/,/\b(before (?:deploy|publish|releas|launch|ship)\w*|ready to (?:deploy|launch|release|ship))\b/)) return ['single-release']
  if (has(/更新日志|发版说明|更新说明|版本说明/,/\b(changelog|release notes)\b/)) return ['single-changelog']
  if (has(/流水线|构建|编译|githubactions/,/\b(ci|build|compilation|pipeline|github actions)\b/) &&
      (failure || has(/挂了|红了|没过|过不了/,/\b(red|breaking|breaks)\b/))) return ['single-ci']
  if (deploy && (failure || lost)) return ['deploy','debug']
  if (has(/切换|切得|连点|连续点|连续选|快速点|快速选|请求|异步|竞态|加载慢/,
      /\b(switch\w*|click\w*|select\w*|requests?|responses?|changing|async)\b/) &&
      has(/上(?:一|个|次)|前一|原来|之前的|旧(?:的|数据|内容|结果|详情)|乱序|显示错|错乱|覆盖|过期|串了|竞态/,
      /\b(stale|previous|old|wrong|out of order|out-of-order|earlier|race condition)\b/)) return ['single-race','single-debug']
  if (has(/验收|(?:怎么|如何)(?:检查|验证|确认|知道|判断)|是否(?:真的)?(?:完成|做好|生效)|确认.{0,10}有效/,
      /\b(verify|acceptance|how (?:can|do) i (?:check|test)|really (?:done|fixed)|check if)\b/)) return ['acceptance']
  if (has(/补(?:充|齐|上)?(?:回归|单元|边界|自动化)?测试|写(?:个|一些)?测试|测试用例|边界条件/,
      /\b(?:add|write|cover|generate)\b.{0,25}\b(?:tests?|test cases|edge cases)\b/)) return ['single-tests']
  if (issue) return retry ? ['single-debug','rescue','debug'] : ['single-debug','debug']
  if (deploy) {
    const website = has(/静态|网页|网站|站点/, /\b(static|website|site|webpage)\b/)
    return website ? ['release','deploy'] : ['deploy','release']
  }

  // Prefer the relevant specialist over a general feature or redesign request.
  if (has(/项目(?:长期)?记忆|长期记忆/, /\bproject memory\b/)) return ['memory']
  if (has(/(?:换|新|下一).{0,4}(?:会话|聊天|对话|窗口).{0,8}(?:继续|接着|交接)|交接摘要|压缩上下文交接|整理项目交接/,
      /\b(handoff|hand off|new chat|another (?:chat|session)|next (?:chat|session))\b/)) return ['single-handoff','memory']
  if (has(/(?:加|新|改).{0,12}(?:影响(?:哪些|什么|范围)|会不会影响|会影响|会破坏|要动哪些)/,
      /\b(?:impact|affect|would .{0,20} break)\b.{0,30}\b(?:adding|new|existing|feature|change)\b|\b(?:new feature|change)\b.{0,16}\b(?:impact|affect)\b/)) return ['single-change','feature']
  if (has(/(?:首版|第一版|mvp).{0,8}(?:范围|做什么|哪些|只做|砍掉|保留)/,
      /\b(scope|trim|prioritize)\b.{0,15}\b(mvp|first (?:version|release))\b/)) return ['single-mvp']
  if (has(/(?:可点击|可交互|能点|能试).{0,6}原型|原型.{0,6}(?:能点|能试|交互)/,
      /\b(clickable|interactive|working) prototype\b/)) return ['single-prototype']
  if (has(/(?:示例数据|模拟数据|假数据|mock).{0,16}(?:真实|接口|后端|api|换掉)|(?:真实|接口|后端).{0,15}(?:假数据|模拟数据)/,
      /\b(mock|dummy|fake)\b.{0,25}\b(real|api|backend)\b/)) return ['single-api']
  if (has(/(?:首屏|首页).{0,10}(?:第一屏|点哪|下一步|主按钮|看不懂)|重做首屏/,
      /\b(hero section|above the fold|homepage.{0,20}where to click)\b/)) return ['single-hero']
  if (has(/(?:首页|页面|界面|网页|网站).{0,16}(?:不够精致|粗糙|不精致|廉价|ai味|ai感|像模板)/,
      /\b(page|site|ui|design)\b.{0,25}\b(generic|cheap|unpolished|more polished|ai.generated)\b/)) return ['single-polish','polish']
  if (has(/(?:文字|段落|行距|文案|正文).{0,8}(?:挤|太密|留白|太紧)/,
      /\b(text|paragraphs?|lines?)\b.{0,15}\b(crowded|tight|dense)\b/)) return ['single-spacing']
  if (has(/截图.{0,8}(?:糊|模糊|看不清)|readme.{0,8}配图/, /\b(readme illustration|blurry screenshot)\b/)) return ['single-diagram']
  if (has(/(?:写|生成|编写|补).{0,10}readme/,/\b(write|create|draft|generate)\b.{0,16}\breadme\b/)) return ['single-readme']
  if (has(/(?:照着|按照|根据|还原).{0,8}(?:截图|参考图)/,
      /\b(?:recreate|build|implement|match)\b.{0,30}\bscreenshot\b/)) return ['single-reference']
  if (has(/(?:讨论|想法|需求|灵感).{0,12}(?:markdown|md文档)/,
      /\b(ideas|discussion|conversation)\b.{0,20}\bmarkdown\b/)) return ['single-roadmap']
  if (has(/(?:代码|模块|函数|组件).{0,8}(?:怎么|如何)(?:工作|调用|运行|实现)/,
      /\bhow\b.{0,24}\b(module|function|component|code) work\b/)) return ['single-trace']
  if (has(/迁移.{0,10}(?:数据|记录)|(?:升级|迁移).{0,10}旧数据/,
      /\bmigrate\b.{0,20}\b(data|records)\b/)) return ['single-migrate']
  if (has(/(?:页面|网页|列表|滚动|滑动|输入|点击).{0,10}(?:很卡|卡顿|会卡|太卡|卡住|变慢|反应慢)/,
      /\b(scrolling|typing|clicking|page)\b.{0,18}\b(laggy|lags?|stutters?|sluggish)\b/)) return ['single-performance','performance']
  if (has(/(?:接入|接上|集成|对接|调用).{0,12}(?:ai|模型|gpt|智能助手)/,
      /\b(integrate|connect|add|use)\b.{0,25}\b(ai (?:model|feature|assistant|api)|llm|gpt|openai)\b/)) return ['api','feature']
  if (has(/卡顿|加载.{0,6}慢|太慢|响应慢|性能优化|优化性能|性能瓶颈|打开.{0,6}慢|优化.{0,10}速度/,
      /\b(slow|speed up|laggy|bottleneck|improve performance|load faster)\b/)) return ['performance']
  if (has(/中英文|双语|国际化|英文版|切换语言/, /\b(bilingual|add english|language switch|locali[zs]e)\b/)) return ['bilingual']
  if (has(/呼吸感|留白|减少干扰|太拥挤|页面太挤|网页太挤/, /\b(breathing room|whitespace|declutter|too busy)\b/)) return ['single-ui-minimal']
  if (has(/手机|移动端|小屏/, /\b(mobile|phone|small screen)\b/) &&
      has(/遮挡|挡住|重叠|挤|溢出|错位|变形|布局|乱了|跑版/, /\b(overlaps?|overflow|cut off|layout|clipped)\b/)) return ['single-mobile','ui']
  if (has(/(?:截图|首页|页面|参考图).{0,16}(?:不一样|不是|对不上|过时|旧图)|旧截图/,
      /\b(outdated|old|wrong|stale) (?:screenshot|homepage|image)\b/)) return ['single-ui-review']
  if (has(/(?:配|加|换|补|添)(?:上一?|一)?[张个幅]?(?:插图|插画|图标|图像|图片|配图|图)|图标风格/,
      /\b(add|replace|give|draw|illustrate)\b.{0,40}\b(illustrations?|images?|icons?|pictures?)\b/)) return ['single-assets','feature']
  if (has(/只改|只修改|只调整|别动|不要动|(?:其他|其它|别的).{0,4}(?:不要|别)改|按钮.{0,5}(?:改成|变成)/,
      /\b(only (?:edit|change|modify)|change only|leave .{1,30} alone)\b/)) return ['scope']

  const build = has(/(?:开发|制作|做|搭建|创建|写|建|弄|实现|生成)(?:出|一)?[个款套张座]|从零|从头|想开发|要开发/,
    /\b(build|create|make|develop|write|code|start|launch)\b/)
  const site = has(/网页|网站|官网|落地页|博客|个人主页/, /\b(website|webpage|site|landing page|blog|portfolio)\b/)
  const product = has(/应用|软件|小程序|系统|平台|工具|游戏|程序|清单|待办|管理器|播放器|计算器|记[账帐]|日历|打卡|助手|书架|笔记|项目|原型|番茄钟|计时器|日记|浏览器插件|小组件/,
    /\b(app|application|software|tool|game|program|list|tracker|calculator|calendar|assistant|bookshelf|project|prototype|dashboard|timer|diary|extension|widget)\b/)
  const existing = has(/现有|已有|原有|原来|已经做/, /\b(existing|current|already have)\b/)
  const add = has(/加(?:上|入|一)?(?:个|种|项|条)?(?:搜索|收藏|筛选|登录|按钮|功能)|新增|添加|增加|加一[个项条]|加个|加上|加到/,
    /\b(add|adding|extend|introduce)\b/)
  const feature = has(/书单|功能|按钮|开关|筛选|搜索|登录|收藏|支持|导出|导入|深色模式/,
    /\b(feature|button|switch|toggle|filter|search|login|favorites?|support|export|import|dark mode)\b/)

  // “Build a tracker that lets me add expenses” starts a new project.
  if (build && product && !existing) return ['mvp','interview','design']
  if (add && (existing || feature || product || site)) return ['feature']
  if (has(/草图|线框图|响应式|设计稿/, /\b(sketch|wireframe|responsive)\b/)) return ['ui']
  if (build && site) return ['web-design','design']
  if (has(/(?:美化|改版|重新设计|优化).{0,10}(?:网站|网页|页面|界面|首页|布局)|(?:网站|页面|网页|首页).{0,8}(?:美化|改版|优化)/,
      /\b(redesign|improve|optimize|revamp|update)\b.{0,20}\b(page|site|website|homepage|ui)\b/)) return ['ui-redesign','design','single-first-visit']
  return []
}
