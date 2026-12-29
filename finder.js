import { t } from './i18n.js'
import { flows } from './data/flows.js'
import { flows as enFlows } from './data/flows.en.js'
import { singles } from './data/singles.js'
import { singles as enSingles } from './data/singles.en.js'
import { requestRoutes, readOnlyRoute } from './data/intents.js'

// Ordinary questions rarely include the exact name of a tool. Keep this index local.
const entries = [
  ['single-design-tour','前端设计师','Front-end designer','设计师视角|全站设计走查|全站视觉走查|ui设计师|frontend designer|front end designer|ui designer|site-wide design review'],
  ['single-business-demo','业务负责人','Business owner','业务演示|业务链|演示业务流程|全公司演示|业务流程演示|business lead|business demo|end-to-end demo|company-wide demo'],
  ['single-ops-shift','一线运营','Operations specialist','运营专员|运营人员|连续处理待办|批量处理待办|frontline operations|operations agent|process a queue'],
  ['single-support-recovery','客服专员','Support agent','一线客服|客服视角|找回提交结果|客服排障|customer support|customer support agent|support specialist|submission recovery'],
  ['single-keyboard','键盘用户','Keyboard user','只用键盘|键盘操作|键盘无障碍|键盘导航|不用鼠标|keyboard only|keyboard-only|keyboard navigation|keyboard accessibility|without a mouse'],
  ['single-data-check','数据分析师','Data analyst','核对报表|报表核对|核对明细|报表与明细|报表和明细|报表对账|reconcile reports|report reconciliation|check report totals'],
  ['single-readme-minimal','精简 GitHub README','Simplify a GitHub README','精简readme|简化readme|极简readme|readme极简|readme排版|readme太挤|readme字太多|readme太长|readme太乱|readme太密|精简文档|示例编号|declutter my readme|declutter readme|simplify my readme|simplify readme|minimal readme|readme is too long|readme layout|crowded readme'],
  ['single-ui-minimal','精简网页，保留原有功能','Simplify a page without losing features','极简|精简网页|简化界面|保留原有功能|保留功能|减少视觉干扰|减少干扰|减少分心|呼吸感|页面留白|页面太挤|网页太挤|太拥挤|界面拥挤|网页太乱|reduce visual clutter|declutter my page|declutter the ui|busy page|too busy|breathing room|more whitespace|minimalism|minimalist redesign|keep all features'],
  ['prompt-lab','从开发记录提炼提示词','Turn project history into prompts','项目复盘|回顾项目|回顾开发过程|从对话提炼|提炼提示词|提示词工厂|整理提示词库|沉淀提示词|项目经验|project retrospective|project history|prompt library|prompt factory|extract prompts'],
  ['roadmap','从用户痛点到分批交付','From user pain points to delivery','路线图|按计划做完|分批交付|分批实现|分批开发|一直做完|全部做完|roadmap|deliver in batches|finish the backlog|work through the list'],
  ['bilingual','网站与文档中英文适配','Localize a site and its docs','中英文|中英双语|双语|国际化|适配英文|加英文版|切换语言|翻译网站|i18n|localization|localisation|bilingual|language switch|add english|translate my site'],
  ['showcase','让 GitHub 仓库更容易上手','Make a GitHub project easy to try','高星仓库|高星项目|开源推广|美化仓库|推广仓库|推广项目|美化readme|仓库首页|readme|github showcase|promote my repo|improve my readme|open source launch'],
  ['single-name','给项目起个好记的名字','Name a project people will remember','项目取名|命名|取名字|取个名字|起名|取名|起一个名字|起个名字|项目名|name my project|project name|app name|naming'],
  ['single-github-start','把本地项目首次放上 GitHub','Put a local project on GitHub','新建仓库|创建仓库|创建github仓库|上传到github|放到github|首次推送|create a repo|first push|upload to github|new repository'],
  ['single-pain-points','从用户困难里找下一个功能','Find the next feature in user friction','头脑风暴|用户痛点|用户困难|还有哪些困难|下一步做什么|想新功能|brainstorm|pain points|feature ideas|what to build next'],
  ['single-roadmap','把零散想法存成 Markdown','Save scattered ideas as Markdown','想法存档|创意归档|保存想法|记录想法|整理想法|沉淀到|写进文档|先记下来|防止丢失|save ideas|capture ideas|save my ideas|markdown roadmap'],
  ['single-diagram','把模糊截图换成清晰流程图','Replace a blurry screenshot with a diagram','流程图|画个图|截图太糊|截图模糊|截图很糊|截图有的很糊|截图不清楚|readme配图|svg|diagram|blurry screenshot|flowchart|readme illustration'],
  ['single-navigation','功能多了，帮用户找到入口','Make a growing feature set easier to navigate','功能太多|功能多了|找不到入口|优化导航|信息架构|too many features|navigation|hard to find|information architecture'],
  ['single-extract','把刚才的需求变成常用提示词','Turn my last request into a reusable prompt','刚才的需求|这条提示词|变成提示词|上个需求|复用提示词|这句话不错|reusable prompt|last request|turn this into a prompt|reuse this prompt'],
  ['single-checkpoints','每做完一小步就提交','Commit each verified change','小步提交|每步提交|及时提交|就提交|分批提交|随时提交|经常提交|commit often|commit each step|small commits|commit as you go'],
  ['single-first-visit','新手视角全站体验与改进','First-time user walkthrough','新手视角|新用户视角|全站体验|体验一遍|新手体验|全站走查|易用性|可用性测试|用户体验|第一次用网站|试用网站|体验网站|usability|first visit|walkthrough|first-time user|site review|review my site|try my site'],
  ['start','新手起步','Quick start','新手|小白|入门|不会编程|不懂代码|从哪开始|不知道怎么开始|新手教程|beginner|newbie|how to start|getting started|never coded'],
  ['interview','需求访谈助手','Product interview','想法|不知道做什么|小程序|做个应用|产品需求|需求分析|访谈|idea|requirements|interview|build an app'],
  ['mvp','做出第一版','Build a first version','mvp|从零开始|做个小程序|做一个应用|从头做|做个软件|第一个项目|first app|build an app|from scratch'],
  ['feature','现有项目新增功能','Extend an existing app','新增功能|加功能|加个功能|功能迭代|增加功能|add a feature|new feature'],
  ['release','静态网站上线','Deploy a static site','静态网站|静态站点|static site|static website'],
  ['performance','性能瓶颈排查与优化','Fix a performance bottleneck','性能|提速|卡顿|performance|speed up'],
  ['api','接入 AI 功能','Integrate an AI feature','接入ai|接入大模型|ai功能|integrate ai|ai feature'],
  ['refactor','小步重构旧代码','Refactor in small steps','重构|简化代码|重写旧代码|refactor|refactoring|simplify code'],
  ['creative','创意互动原型','Prototype an interaction','互动原型|交互原型|互动网页|interactive prototype|interactive page'],
  ['ui','从草图到响应式页面','Design a responsive page','响应式|草图|设计稿|responsive|wireframe'],
  ['ui-redesign','让现有网页更好看','Redesign an existing page','页面改版|网站改版|重新设计|redesign'],
  ['ui-system','统一多页产品的视觉风格','Unify a product’s UI','设计系统|统一风格|统一样式|组件库|design system|component library'],
  ['single-assets','统一图片和图标风格','Unify images and icons','图标|配图|插画|illustrations|icons'],
  ['single-mobile','修好移动端布局','Fix mobile layouts','手机布局|移动端布局|mobile layout'],
  ['single-ui-review','给页面做一次审美评审','Critique a page design','视觉评审|审美评审|visual review|review the visual design'],
  // Keep previous titles searchable. The visible name and examples come from the catalog below.
  ['single-mvp','划定 MVP 范围','Scope the first release','第一版做什么|首版范围|最小可用版本|mvp scope|scope an mvp|first version needs'],
  ['single-change','梳理新增需求','Define a feature request','需求变更|影响范围|变更分析|影响哪些功能|feature impact|impact analysis|requirements change'],
  ['single-polish','精修界面细节','Polish the visual hierarchy','不够精致|视觉层级|精修页面|对齐乱|不够专业|visual hierarchy|polish the ui|looks unpolished'],
  ['single-debug','定位报错根因','Pinpoint the root cause','定位报错|修复报错|帮我修好|复现问题|错误日志|root cause|reproduce the bug|fix this error'],
  ['single-tests','补齐边界用例','Add missing edge cases','补测试|写测试|边界用例|边界条件|测试用例|回归测试|edge cases|write tests|add tests|regression test'],
  ['single-handoff','压缩上下文交接','Prepare a chat handoff','换个对话|换个会话|交接摘要|新对话继续|handoff summary|chat handoff|continue in a new chat'],
  ['single-stack','选择技术栈','Choose your tech stack','技术栈|技术方案选型|用什么框架|tech stack|which framework'],
  ['single-trace','读懂陌生模块','Trace an unfamiliar feature','读懂代码|看懂代码|调用链|代码导读|代码怎么跑|walk me through this code|explain this code|call chain'],
  ['single-reference','按参考图实现页面','Build from a screenshot','按截图|照着截图|参考图还原|截图转代码|照着这张图|match this screenshot|recreate this layout|screenshot to code'],
  ['single-performance','排查页面卡顿','Diagnose a sluggish page','页面卡顿|滚动卡|列表卡|页面很卡|网页很卡|操作很慢|slow scrolling|page is sluggish|laggy page'],
  ['single-review','审查本次改动','Review the current diff','审查代码|代码审查|检查改动|检查这次修改|代码评审|review my changes|review this diff|code review|review this pr'],
  ['single-readme','写一份可跑通的 README','Write a tested README','写readme|写个readme|编写readme|write a readme|create a readme'],
  ['single-model','设计最小数据模型','Design a lean data model','表结构|数据建模|数据模型|数据库设计|字段设计|data model|database schema|table schema'],
  ['single-migrate','让新版本兼容旧数据','Keep older data working','数据迁移|兼容旧数据|升级数据|迁移数据|data migration|migrate data|legacy data'],
  ['single-race','追踪偶发状态错乱','Track down a race condition','竞态条件|请求乱序|数据串了|状态错乱|race condition|stale response|out of order responses'],
  ['single-refactor','拆分复杂逻辑','Untangle a complex function','拆分函数|函数太长|逻辑太复杂|拆分组件|split a function|refactor this function|complex function'],
  ['single-release','发布前检查','Check release readiness','上线前检查|能上线吗|上线检查|发布检查|ready to ship|preflight checks|ready to deploy'],
  ['single-prototype','做一个可点击的原型','Build a clickable prototype','可点击原型|可交互原型|做个原型|clickable prototype|interactive prototype'],
  ['single-api','从模拟数据接入 API','Replace mocks with an API','换成真实数据|接真实接口|前后端联调|替换模拟数据|replace mock data|real api|connect the backend'],
  ['single-states','补齐交互状态','Fill gaps in UI feedback','空状态|加载状态|错误状态|空列表提示|空白状态|empty state|loading state|error state'],
  ['single-ci','排查 CI 构建失败','Debug a failing CI build','ci失败|构建失败|流水线报错|构建报错|ci failed|ci failure|failing build|build fails'],
  ['single-context','缩小代码阅读范围','Narrow the code search','只读相关|只看相关|别读整个|哪些文件|代码阅读范围|代码检索|which files|relevant files|entire repo'],
  ['single-changelog','整理版本更新说明','Write clear release notes','更新日志|发版说明|更新说明|版本说明|changelog|release notes'],
  ['single-spacing','让文字和布局更舒展','Give text room to breathe','文字太挤|行间距|行高|段落间距|排版太密|line height|line spacing|crowded text'],
  ['single-color','把配色用出层次','Give color a clear role','颜色太多|配色太乱|配色优化|颜色对比度|color contrast|too many colors|improve the palette'],
  ['single-hero','重做首页第一屏','Redesign the hero section','首页首屏|首页第一屏|首屏设计|主按钮|hero section|above the fold|call to action'],
  ['single-motion','让动效说清操作结果','Make motion explain change','微交互|操作反馈|交互动效|过渡动画|microinteractions|motion feedback|transition animation'],
  ['single-dashboard','让数据后台一眼可读','Make dashboards scannable','数据看板|数据后台|仪表盘|报表难看|表格太密|dashboard layout|dashboard design|dense table'],
  ['single-form','让长表单更好填','Simplify a long form','表单太长|表单难填|精简表单|长表单|字段太多|form is too long|long form|too many fields'],
  ['rescue','AI 卡死急救箱','AI rescue kit','卡死|急救|修不好|没修好|反复报错|死循环|一直报错|改坏了|卡住|没反应|闪退|stuck|not fixed|loop|keeps failing|crash|rescue'],
  ['debug','查清报错原因','Fix a bug','闪退|报错|白屏|打不开|不能运行|没反应|崩溃|crash|blank screen|does not work|not working|error|bug|debug|debugging'],
  ['design','前端设计助手','Web design','网页不好看|美化|好看|太丑|很丑|做网页|做网站|太挤|配色|前端|网站设计|网页设计|漂亮|pretty|ugly|web design|make it beautiful|color palette|spacing'],
  ['web-design','从零设计产品落地页','Build a landing page','做个网站|做一个网站|建站|搭建网站|做个网页|做一个网页|官网|build a website|make a website|landing page'],
  ['polish','去 AI 味助手','UI polish','像模板|模板感|太挤|不好看|高级感|ai味|ai感|generic|crowded|looks cheap|polish'],
  ['enhance','提示词增强器','Prompt enhancer','增强|优化提示词|提示词优化|不会描述|改写提示词|写提示词|enhance|improve my prompt|rewrite prompt'],
  ['scope','精准修改助手','Precision edits','只改|精准修改|不许动|别改|不要改|改坏|改一点|only change|limit changes|scope|precision'],
  ['presets','Agent 行为预设','Agent presets','行为预设|预设|自主|新手友好|协作方式|working style|preset|autonomy'],
  ['tokens','Token 优化中心','Token optimizer','token|上下文|节省|压缩|太长|省钱|精简|context|compress|shorten'],
  ['memory','项目长期记忆','Project memory','记忆|失忆|忘了|换会话|新会话|交接|接手|换对话|agents.md|claude.md|memory|forgot|new chat|handoff'],
  ['projects','项目空间','Projects','快照|项目空间|找回项目|历史任务|导入|保存项目|previous task|snapshot|restore project'],
  ['decision','技术决策助手','Tech decisions','看不懂|听不懂|怎么选|术语|解释|技术选型|翻译|选哪个|架构选择|jargon|explain|translate|which stack'],
  ['team','多 Agent 编排','Agent teams','多agent|多个agent|团队|分工|并行|协同|multi-agent|multi agent|parallel|teamwork'],
  ['audit','项目体检中心','Project health check','体检|代码质量|屎山|技术债|健康检查|health|audit|tech debt|code quality'],
  ['acceptance','产品验收助手','Acceptance checks','验收|真的做完|完成了吗|测试一下|检查功能|验证结果|verify|acceptance|is it done|check results'],
  ['checkpoint','开发存档助手','Git checkpoints','存档|备份|回退|撤销|回滚|保存进度|版本管理|git|分支|还原|backup|undo|rollback|checkpoint|save progress'],
  ['deploy','上线与运维助手','Deployment guide','上线|发布|部署|域名|404|白屏|部署失败|github pages|deploy|deployment|domain|publish|hosting'],
  ['cost','开发成本规划','Cost planner','多贵|成本|预算|多少钱|费用|价格|花费|收费|计费|省钱|cost|price|budget|how much'],
]

const clean = value => value.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[,。!?、…:;「」『』【】“”"()]+/g,' ').trim().replace(/\s+/g,' ')
const templates = [...flows,...singles]
const english = new Map([...enFlows,...enSingles].map(item => [item.id,item]))
const names = new Map(entries.map(([id,...details]) => [id,details]))
const examples = new Map()
for (const item of templates) {
  const en = english.get(item.id)
  const [zhName,enName,terms] = names.get(item.id) || []
  names.set(item.id,[item.title,en.title,terms,[zhName,enName].filter(Boolean)])
  if (!item.steps) {
    for (const text of [item.example,en.example]) examples.set(clean(text),item.id)
  }
}

const index = [...names].map(([id,[zh,en,terms,legacy=[]]]) => {
  const labels = [...new Set([zh,en,...legacy].map(clean))]
  const aliases = terms ? terms.split('|').map(clean) : []
  const spellings = [...aliases,...labels].filter(word => /^[a-z]{6,}$/.test(word))
  // Precompile once. Chinese phrases ignore whitespace, English words require boundaries.
  const chinese = [], latin = []
  for (const phrase of [...aliases,...labels]) {
    if (/[\u3400-\u9fff]/.test(phrase)) chinese.push(phrase.replaceAll(' ',''))
    else latin.push(phrase.replace(/[.*+?^{}$()|[\]\\]/g,'\\$&'))
  }
  const pattern = latin.length && new RegExp('(?:^|[^a-z0-9])(?:' + latin.join('|') + ')(?:$|[^a-z0-9])')
  const matches = (query,compact) => chinese.some(term => compact.includes(term)) || (pattern && pattern.test(query))
  return {id, title:t(zh,en), labels, aliases, spellings, matches}
})

// A title or shortcut is a navigation request. Don't turn it into a new task
// or overwrite an existing draft when people just want to open a template.
const titles = new Map()
const shortcuts = new Set()
for (const {id,labels,aliases} of index) {
  labels.forEach(label => titles.set(label.replaceAll(' ',''),id))
  aliases.forEach(alias => shortcuts.add(alias))
}

export function isTaskQuery(input) {
  const query = clean(input)
  const compact = query.replaceAll(' ','')
  if (!query || titles.has(compact)) return false
  if (examples.has(query) || readOnlyRoute(query)) return true
  if (shortcuts.has(query) || shortcuts.has(compact)) {
    return /^(?:build|make|create) an? |不好看|^做[个一]/.test(query)
  }
  if (compact.length < 4 || /^[a-z0-9_-]+$/.test(query)) return false
  return requestRoutes(query).length > 0 ||
    /我想|帮我|请|需要|如何|怎么|想要|能否|给我|希望|想做|想让|想加|不好看|不明白|怎么办/.test(compact) ||
    /\b(i|we|my|our|please|can you|could you|how (?:to|do|can)|help me|want to|need to)\b/.test(query)
}

// Last resort for a single long English keyword: allow one missing, extra,
// swapped or mistyped letter. Don't fuzzy-match short names like Git and AI.
function typoOf(query, word) {
  if (Math.abs(query.length - word.length) > 1 || query[0] !== word[0]) return false
  let i = 1
  while (i < query.length && query[i] === word[i]) i++
  if (query.length > word.length) return query.slice(i+1) === word.slice(i)
  if (query.length < word.length) return query.slice(i) === word.slice(i+1)
  return query.slice(i+1) === word.slice(i+1) ||
    (query[i] === word[i+1] && query[i+1] === word[i] && query.slice(i+2) === word.slice(i+2))
}

export function suggestions(input) {
  const query = clean(input)
  if (!query) return []
  const compact = query.replaceAll(' ','')
  // An explicit read-only request must never surface a one-click edit alongside it.
  const direct = titles.get(compact) || examples.get(query)
  if (direct) return [{id:direct, title:index.find(entry => entry.id === direct).title, score:9}]
  const review = readOnlyRoute(query)
  if (review) return [{id:review, title:index.find(entry => entry.id === review).title, score:9, readOnly:true}]
  const words = query.split(' ')
  // Conversational titles contain many common words ("get", "why", "how").
  const partialTitle = query.length > 1 && /[\u3400-\u9fff]|[a-z]{6,}/.test(query)
  // Match the document and the problem even when a sentence separates them.
  const denseReadme = /\breadme\b/.test(query) && /极简|精简|简化|太多|太长|太密|密度|太挤|拥挤|呼吸感|declutter|simplify|minimal|too long|too much text|crowded|dense/.test(query)
  const routes = denseReadme ? [] : requestRoutes(query)
  const hits = index.map(({id,title,labels,aliases,matches}) => {
    const rank = routes.indexOf(id)
    const score = rank !== -1 ? 8 - rank : denseReadme && id === 'single-readme-minimal' ? 4
      : (aliases.includes(query) || aliases.includes(compact)) ? 4
      : partialTitle && labels.some(name=>words.every(w=>/^[a-z0-9]+$/.test(w) ? name.split(' ').includes(w) : name.includes(w))) ? 3
      : matches(query,compact) ? 2 : 0
    return { id,title,score }
  }).filter(hit=>hit.score).sort((a,b)=>b.score-a.score).slice(0,3)
  // For a request with no confident match, offer tools for clarifying the goal.
  if (!hits.length && isTaskQuery(query)) {
    return ['enhance','interview'].map(id => ({ id, title:index.find(entry => entry.id === id).title, score:0 }))
  }
  if (hits.length || !/^[a-z]{5,}$/.test(query)) return hits
  return index.filter(({spellings}) => spellings.some(word => typoOf(query,word)))
    .slice(0,3).map(({id,title}) => ({id,title,score:1}))
}
