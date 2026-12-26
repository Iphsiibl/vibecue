import { t } from './i18n.js'

// Ordinary questions rarely include the exact name of a tool. Keep this index local.
const entries = [
  ['single-first-visit','新手视角全站体验与改进','First-time user walkthrough','新手视角|全站体验|体验一遍|新手体验|全站走查|易用性|可用性测试|用户体验|第一次用网站|试用网站|体验网站|usability|first visit|walkthrough|first-time user|site review|review my site|try my site'],
  ['start','新手起步','Quick start','新手|小白|入门|不会编程|不懂代码|从哪开始|不知道怎么开始|新手教程|beginner|newbie|how to start|getting started|never coded'],
  ['interview','需求访谈助手','Product interview','想法|不知道做什么|小程序|做个应用|产品需求|需求分析|访谈|idea|requirements|interview|build an app'],
  ['mvp','做出第一版','Build a first version','从零开始|做个小程序|做一个应用|从头做|做个软件|第一个项目|first app|build an app|from scratch'],
  ['rescue','AI 卡死急救箱','AI rescue kit','卡死|急救|修不好|没修好|反复报错|死循环|一直报错|改坏了|卡住|没反应|闪退|stuck|not fixed|loop|keeps failing|crash|rescue'],
  ['debug','查清报错原因','Fix a bug','闪退|报错|白屏|打不开|不能运行|没反应|崩溃|crash|blank screen|does not work|not working|error'],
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
  ['deploy','上线与运维助手','Deployment guide','上线|发布|部署|域名|404|白屏|部署失败|github pages|deploy|domain|publish|hosting'],
  ['cost','开发成本规划','Cost planner','多贵|成本|预算|多少钱|费用|价格|花费|收费|计费|省钱|cost|price|budget|how much'],
]

const clean = value => value.normalize('NFKC').toLowerCase().replace(/[，,。！!？?]+/g,' ').trim().replace(/\s+/g,' ')
const index = entries.map(([id,zh,en,aliases]) => ({
  id, title:t(zh,en), labels:[clean(zh),clean(en)], aliases:aliases.split('|'),
}))

export function suggestions(input) {
  const query = clean(input)
  if (!query) return []
  const compact = query.replaceAll(' ','')
  const words = query.split(' ')
  const matches = phrase => /[\u3400-\u9fff]/.test(phrase)
    ? compact.includes(phrase.replaceAll(' ',''))
    : new RegExp('(?:^|[^a-z0-9])' + phrase.replaceAll('.','\\.') + '(?:$|[^a-z0-9])').test(query)
  return index.map(({id,title,labels,aliases}) => {
    const score = labels.includes(query) ? 5 : aliases.includes(query) ? 4
      : query.length > 1 && labels.some(name=>words.every(w=>name.includes(w))) ? 3
      : [...aliases,...labels].some(matches) ? 2 : 0
    return { id,title,score }
  }).filter(hit=>hit.score).sort((a,b)=>b.score-a.score).slice(0,3)
}
