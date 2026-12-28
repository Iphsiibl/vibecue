// More specific combinations win. A blank page after publishing and a fix
// that failed three times need different next steps, even if both mention a bug.
export function requestRoutes(query) {
  const compact = query.replaceAll(' ', '')
  const has = (zh, en) => zh.test(compact) || en.test(query)

  const deploy = has(/上线|部署|发布|线上|生产环境|域名/,
    /\b(deploy(?:ed|ing|ment)?|publish(?:ed|ing)?|live site|production|go live|hosting|github pages)\b/)
  const failure = has(/故障|报错|出错|错误|异常|白屏|打不开|崩溃|闪退|点不动|没(?:有)?反[应映]|无响应|不(?:显示|生效|工作|见了)|失效|失败|坏了|不行|修不好|没修好|404/,
    /\b(errors?|bugs?|crash(?:es|ed|ing)?|blank (?:page|screen)|(?:page|site) (?:is|goes) blank|white screen|broken|failed|fails?|failing|not (?:fixed|working|loading|showing)|does(?: not|n't) (?:work|respond|load|show)|can(?:not|'t) (?:log in|sign in|open|save)|nothing happens|does nothing|unresponsive|404)\b/)
  const lost = has(/丢失|丢了|消失|没(?:有)?了|清空了|不保存|没保存|被重置/,
    /\b(lost|gone|disappear(?:ed|s)?|reset(?:s)?|missing|vanish(?:es|ed)?|not saved)\b/)
  const data = has(/刷新|重启|重新打开|收藏|记录|数据|进度|保存|登录|草稿/,
    /\b(refresh(?:ing)?|reload(?:ing)?|restart|favorites?|bookmarks?|records?|data|progress|saved|drafts?)\b/)
  const duplicate = has(/(?:点击?|保存|提交|生成).{0,16}(?:多条|两条|两次|重复)/,
    /\b(duplicate (?:rows?|records?|entries)|(?:two|2) (?:rows|entries|records)|saved twice)\b/)
  const retry = has(/反复|一直|还是|依旧|仍然|总是|依然|又报错|修不好|说修好|改坏|(?:多|几|两|[二三四五六七八九十2-9])(?:次|遍|轮)/,
    /\b(again|still|keeps?|repeatedly|times|attempts?|not fixed)\b/)
  if (deploy && (failure || lost)) return ['deploy','debug']
  if (retry && (failure || lost || duplicate)) return ['rescue','debug']
  if (has(/验收|怎么(?:检查|验证|确认)|是否(?:真的)?(?:完成|做好|生效)|确认.{0,10}有效/,
      /\b(verify|acceptance|how (?:can|do) i (?:check|test)|really (?:done|fixed)|check if)\b/)) return ['acceptance']
  if (failure || duplicate || (lost && data)) return ['debug']
  if (deploy) {
    const website = has(/静态|网页|网站|站点/, /\b(static|website|site|webpage)\b/)
    return website ? ['release','deploy'] : ['deploy','release']
  }

  // Prefer the relevant specialist over a general feature or redesign request.
  if (has(/(?:接入|接上|集成|对接|调用).{0,12}(?:ai|模型|gpt|智能助手)/,
      /\b(integrate|connect|add|use)\b.{0,25}\b(ai (?:model|feature|assistant|api)|llm|gpt|openai)\b/)) return ['api','feature']
  if (has(/卡顿|加载.{0,6}慢|太慢|响应慢|性能优化|优化性能|性能瓶颈|打开.{0,6}慢|优化.{0,10}速度/,
      /\b(slow|speed up|laggy|bottleneck|improve performance|load faster)\b/)) return ['performance']
  if (has(/中英文|双语|国际化|英文版|切换语言/, /\b(bilingual|add english|language switch|locali[zs]e)\b/)) return ['bilingual']
  if (has(/呼吸感|留白|减少干扰|太拥挤|页面太挤|网页太挤/, /\b(breathing room|whitespace|declutter|too busy)\b/)) return ['single-ui-minimal']
  if (has(/手机|移动端|小屏/, /\b(mobile|phone|small screen)\b/) &&
      has(/遮挡|挡住|重叠|挤|溢出|错位|变形|布局/, /\b(overlaps?|overflow|cut off|layout|clipped)\b/)) return ['single-mobile','ui']
  if (has(/(?:截图|首页|页面|参考图).{0,16}(?:不一样|不是|对不上|过时|旧图)|旧截图/,
      /\b(outdated|old|wrong|stale) (?:screenshot|homepage|image)\b/)) return ['single-ui-review']
  if (has(/readme.{0,8}配图/, /\breadme illustration\b/)) return ['single-diagram']
  if (has(/(?:配|加|换|补|添)(?:上一?|一)?[张个幅]?(?:插图|插画|图标|图像|图片|配图|图)|图标风格/,
      /\b(add|replace|give|draw|illustrate)\b.{0,40}\b(illustrations?|images?|icons?|pictures?)\b/)) return ['single-assets','feature']
  if (has(/只改|只修改|只调整|别动|不要动|按钮.{0,5}(?:改成|变成)/,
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
