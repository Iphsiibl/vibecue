import { t } from './i18n.js'
import { flows } from './data/flows.js'
import { flows as enFlows } from './data/flows.en.js'
import { singles } from './data/singles.js'
import { singles as enSingles } from './data/singles.en.js'
import { requestRoutes } from './data/intents.js'

// Ordinary questions rarely include the exact name of a tool. Keep this index local.
const entries = [
  ['single-readme-minimal','精简 GitHub README','Simplify a GitHub README','精简readme|简化readme|极简readme|readme极简|readme排版|readme太挤|readme字太多|readme太长|readme太乱|readme太密|精简文档|示例编号|declutter my readme|declutter readme|simplify my readme|simplify readme|minimal readme|readme is too long|readme layout|crowded readme'],
  ['single-ui-minimal','精简网页，保留原有功能','Simplify a page without losing features','极简|精简网页|简化界面|保留原有功能|保留功能|减少视觉干扰|减少干扰|减少分心|呼吸感|页面留白|页面太挤|网页太挤|太拥挤|界面拥挤|网页太乱|reduce visual clutter|declutter my page|declutter the ui|busy page|too busy|breathing room|more whitespace|minimalism|minimalist redesign|keep all features'],
  ['prompt-lab','从开发记录提炼提示词','Turn project history into prompts','项目复盘|回顾项目|回顾开发过程|从对话提炼|提炼提示词|提示词工厂|整理提示词库|沉淀提示词|项目经验|project retrospective|project history|prompt library|prompt factory|extract prompts'],
  ['roadmap','从用户痛点到分批交付','From user pain points to delivery','路线图|按计划做完|分批交付|分批实现|分批开发|一直做完|全部做完|roadmap|deliver in batches|finish the backlog|work through the list'],
  ['bilingual','网站与文档中英文适配','Localize a site and its docs','中英文|中英双语|双语|国际化|适配英文|加英文版|切换语言|翻译网站|i18n|localization|localisation|bilingual|language switch|add english|translate my site'],
  ['showcase','让 GitHub 仓库更容易上手','Make a GitHub project easy to try','高星仓库|高星项目|开源推广|美化仓库|推广仓库|推广项目|美化readme|仓库首页|readme|github showcase|promote my repo|improve my readme|open source launch'],
  ['single-name','给项目起个好记的名字','Name a project people will remember','项目取名|命名|取名字|起名|取名|起一个名字|起个名字|项目名|name my project|project name|app name|naming'],
  ['single-github-start','把本地项目首次放上 GitHub','Put a local project on GitHub','新建仓库|创建仓库|创建github仓库|上传到github|放到github|首次推送|create a repo|first push|upload to github|new repository'],
  ['single-pain-points','从用户困难里找下一个功能','Find the next feature in user friction','头脑风暴|用户痛点|用户困难|还有哪些困难|下一步做什么|想新功能|brainstorm|pain points|feature ideas|what to build next'],
  ['single-roadmap','把零散想法存成 Markdown','Save scattered ideas as Markdown','想法存档|创意归档|保存想法|记录想法|整理想法|沉淀到|写进文档|先记下来|防止丢失|save ideas|capture ideas|save my ideas|markdown roadmap'],
  ['single-diagram','把模糊截图换成清晰流程图','Replace a blurry screenshot with a diagram','流程图|画个图|截图太糊|截图模糊|截图很糊|截图有的很糊|截图不清楚|readme配图|svg|diagram|blurry screenshot|flowchart|readme illustration'],
  ['single-navigation','功能多了，帮用户找到入口','Make a growing feature set easier to navigate','功能太多|功能多了|找不到入口|优化导航|信息架构|too many features|navigation|hard to find|information architecture'],
  ['single-extract','把刚才的需求变成常用提示词','Turn my last request into a reusable prompt','刚才的需求|这条提示词|变成提示词|上个需求|复用提示词|这句话不错|reusable prompt|last request|turn this into a prompt|reuse this prompt'],
  ['single-checkpoints','每做完一小步就提交','Commit each verified change','小步提交|每步提交|及时提交|就提交|分批提交|随时提交|经常提交|commit often|commit each step|small commits|commit as you go'],
  ['single-first-visit','新手视角全站体验与改进','First-time user walkthrough','新手视角|全站体验|体验一遍|新手体验|全站走查|易用性|可用性测试|用户体验|第一次用网站|试用网站|体验网站|usability|first visit|walkthrough|first-time user|site review|review my site|try my site'],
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
  ['single-ui-review','给页面做一次审美评审','Review the visual design','视觉评审|审美评审|visual review'],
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
const index = entries.map(([id,zh,en,terms]) => {
  const labels = [clean(zh),clean(en)]
  const aliases = terms.split('|').map(clean)
  const spellings = [...aliases,...labels].filter(word => /^[a-z]{6,}$/.test(word))
  return {id, title:t(zh,en), labels, aliases, spellings}
})

// A title or shortcut is a navigation request. Don't turn it into a new task
// or overwrite an existing draft when people just want to open a template.
const titles = new Set([...flows,...enFlows,...singles,...enSingles].map(item => clean(item.title).replaceAll(' ','')))
const shortcuts = new Set()
for (const {labels,aliases} of index) {
  labels.forEach(label => titles.add(label.replaceAll(' ','')))
  aliases.forEach(alias => shortcuts.add(alias))
}

export function isTaskQuery(input) {
  const query = clean(input)
  const compact = query.replaceAll(' ','')
  if (!query || titles.has(compact)) return false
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
  const words = query.split(' ')
  const matches = phrase => /[\u3400-\u9fff]/.test(phrase)
    ? compact.includes(phrase.replaceAll(' ',''))
    : new RegExp('(?:^|[^a-z0-9])' + phrase.replaceAll('.','\\.') + '(?:$|[^a-z0-9])').test(query)
  // Match the document and the problem even when a sentence separates them.
  const denseReadme = matches('readme') && /极简|精简|简化|太多|太长|太密|密度|太挤|拥挤|呼吸感|declutter|simplify|minimal|too long|too much text|crowded|dense/.test(query)
  const routes = denseReadme || titles.has(compact) ? [] : requestRoutes(query)
  const hits = index.map(({id,title,labels,aliases}) => {
    const rank = routes.indexOf(id)
    const score = rank !== -1 ? 8 - rank : labels.includes(query) ? 5 : denseReadme && id === 'single-readme-minimal' ? 4
      : (aliases.includes(query) || aliases.includes(compact)) ? 4
      : query.length > 1 && labels.some(name=>words.every(w=>name.includes(w))) ? 3
      : [...aliases,...labels].some(matches) ? 2 : 0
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
