import { t } from './i18n.js'
import { isPreset, withPreset } from './data/presets.js'

export const modes = {
  improve: t('美化现有页面', 'Redesign'),
  create: t('从零建站', 'Build'),
  review: t('只做评审', 'Review'),
  refine: t('继续精修', 'Refine'),
}

export const pages = {
  general: [t('自动判断', 'Auto detect'),
    t('根据页面内容找出用户最重要的一件事，让布局、视觉重心和操作顺序服务于它。', 'Identify the main user task from the content. Align the composition, visual emphasis, and action order with that task.')],
  landing: [t('网站首页 / 落地页', 'Landing page'),
    t('首屏说清给谁、解决什么问题。用产品实物或真实操作结果做主视觉，让一个具体行动自然承接标题，下方按访客的疑问组织证据。', 'Show who the product is for and what it does above the fold. Pair a real product or outcome with one specific action. Answer visitor questions with evidence in the sections below.')],
  tool: [t('工具 / 应用界面', 'Tool or web app'),
    t('让用户的工作内容占据主区域。分开输入、操作与结果，压低辅助控件的对比度。保留常用动作的位置，长内容下仍能操作。', 'Give the work itself most of the space. Separate inputs, controls, and results. Quiet secondary controls. Keep frequent actions reachable when the content grows.')],
  dashboard: [t('数据看板 / 后台', 'Dashboard'),
    t('先说明要做的判断，再给趋势和明细。对齐数值和单位，图表直接标注关键差异。保留筛选、排序和批量操作，不牺牲横向比较效率。', 'Lead with the decision, then trends and details. Align values and units, label meaningful chart differences, and keep filters, sorting, batch actions, and side-by-side comparisons usable.')],
  reading: [t('文章 / 文档', 'Article or docs'),
    t('控制正文栏宽，按小标题、正文、图注和代码建立阅读节奏。让目录和复制入口随时可找，长代码独立滚动。', 'Set a comfortable text measure and a clear rhythm for headings, paragraphs, captions, and code. Keep navigation and copy actions discoverable. Scroll long code blocks independently.')],
  shop: [t('电商 / 商品详情', 'Product page'),
    t('首屏保留商品主体、价格、规格与购买动作。让图片能比较细节，区分选中与缺货状态，在提交前说明实际费用。', 'Keep the product, price, variants, and purchase action together. Show comparable image details, distinguish selected and unavailable options, and surface actual charges before checkout.')],
  portfolio: [t('作品集 / 个人网站', 'Portfolio'),
    t('让一件代表作主导首屏，标注角色与成果。按项目内容安排图片比例和案例节奏，保持联系入口清晰，让作品本身比装饰更突出。', 'Lead with one signature project, your role, and its outcome. Vary image scale and case study rhythm to fit the work. Keep contact easy to find and let the work carry the page.')],
}

export const directions = {
  minimal: [t('极简留白', 'Quiet minimal'),
    t('用暖白底、墨色文字和一处低饱和强调色。对齐标题、正文与动作起点，放大主角，用留白区分组别。用真实材质或清晰产品细节做焦点。', 'Use warm white, ink text, and one muted accent. Align the title, copy, and action to one edge. Enlarge the subject, separate groups with whitespace, and make a tactile detail or real product the focal point.')],
  dark: [t('深色科技', 'Midnight tech'),
    t('用深蓝黑底、雾白正文与电光蓝强调关键动作。用明度区分表面，只让一件产品图或核心数据发光，避免通屏霓虹、玻璃卡和低对比灰字。', 'Use blue-black surfaces, off-white copy, and electric blue actions. Separate layers with value. Reserve glow for one product visual or key metric. Avoid all-over neon, glass panels, and dim text.')],
  nature: [t('自然沉浸', 'Immersive nature'),
    t('用松绿、岩灰和米白，搭配有景深的真实场景或产品摄影。为标题预留安静区域，按画面焦点做窄屏裁切，检查不同背景上的文字对比度。', 'Pair pine, stone, and ivory with atmospheric photography relevant to the subject. Set the title in a quiet part of the image. Preserve the focal point in portrait crops and verify text contrast against each crop.')],
  playful: [t('活力插画', 'Playful pop'),
    t('用明亮丁香紫、柠檬黄和近黑描边。放大短标题，以同一笔触的原创插画表现产品动作。用一个俏皮细节回应点击，保持正文和表单平静清晰。', 'Pair lilac and lemon with near-black outlines. Set a bold short title and draw the product action in a consistent illustration style. Give one interaction a playful response and keep copy and forms quiet.')],
  editorial: [t('杂志排版', 'Editorial'),
    t('用纸白、墨黑和朱红小标。让衬线大标题与无衬线正文形成对比，沿网格做非对称分栏，图片配短图注。手机按叙事顺序单栏重排。', 'Use paper white, ink, and vermilion captions. Contrast a large serif headline with sans-serif body text. Build asymmetric columns on a shared grid, add short captions, and restore narrative order on mobile.')],
  precision: [t('清晰高效', 'Product clarity'),
    t('用浅灰白工作区、中性分隔线和钴蓝主操作。用稳定列宽、等宽数字和清晰标签组织高密度信息，只给当前状态和异常着重，减少装饰性容器。', 'Use a cool white canvas, neutral dividers, and cobalt actions. Structure dense content with consistent columns, tabular figures, and explicit labels. Emphasize active states and anomalies, and remove decorative containers.')],
}

export const focusAreas = {
  spacing: [t('字和内容太挤', 'Crowded text'),
    t('排版与留白：收窄过长的行，拉开段落和组距，让组内间距小于组间。用实际长文调行高和字距，避免按钮被挤出屏幕。', 'Spacing: shorten long lines, separate paragraphs, and use more space between groups than within them. Tune leading and tracking with real copy. Keep actions reachable.')],
  hierarchy: [t('看不出重点', 'Unclear hierarchy'),
    t('视觉层级：明确第一眼看到的内容与下一步行动。用字号、字重和位置拉开主次，降低次要按钮和重复标题的视觉重量。', 'Hierarchy: establish the first thing to notice and the next action. Use scale, weight, and placement. Reduce the emphasis on secondary controls and repeated headings.')],
  generic: [t('像套模板', 'Generic layout'),
    t('辨识度：从业务内容提取一个独特的视觉元素。按内容组织不同节奏，拆掉没有分组作用的嵌套卡片，少用无意义的渐变和胶囊标签。', 'Identity: draw a signature detail from the subject. Vary the rhythm to fit the content. Remove nested cards without a grouping purpose, arbitrary gradients, and redundant pills.')],
  palette: [t('配色不协调', 'Clashing colors'),
    t('配色：定义背景、正文、弱化信息、主操作及反馈色的角色。同类操作同色，错误和成功同时提供文字或图标。', 'Color: assign roles to canvas, text, secondary text, primary actions, and feedback. Match equivalent actions and pair status colors with text or icons.')],
  imagery: [t('图片没质感', 'Weak imagery'),
    t('图像：统一构图比例、光线和图标笔触，选与内容直接相关且可用的素材。保留主体裁切焦点，素材缺失时说明具体需求。', 'Imagery: coordinate aspect ratios, lighting, and icon strokes. Use relevant permitted assets, preserve the focal point in crops, and list any missing assets.')],
  mobile: [t('手机上不好用', 'Awkward on mobile'),
    t('窄屏：按任务重排信息顺序，给手指留出点击间距。检查长标题、弹窗、软键盘遮挡和横向溢出，保留关键操作。', 'Mobile: reorder content around the task, space touch targets, and check long headings, dialogs, on-screen keyboards, overflow, and access to key actions.')],
  feedback: [t('操作没反馈', 'Missing feedback'),
    t('交互：补全焦点、按下、等待、空内容、失败与重试状态。动效只解释变化，尊重减少动态效果的系统设置。', 'Interaction: cover focus, press, loading, empty, failure, and retry states. Animate only to explain a change and respect reduced-motion preferences.')],
}

export function designDefaults() {
  return { mode:'improve', page:'general', style:'auto', focus:[], task:'', constraints:'', preset:'default' }
}

export function readDesign(value) {
  const clean = designDefaults()
  if (!value || typeof value !== 'object') return clean
  if (isPreset(value.preset) || value.preset === 'none') clean.preset = value.preset
  for (const [key, set] of Object.entries({mode:modes, page:pages, style:directions})) {
    if (typeof value[key] === 'string' && Object.hasOwn(set, value[key])) clean[key] = value[key]
  }
  for (const key of ['task', 'constraints']) if (typeof value[key] === 'string') clean[key] = value[key]
  if (Array.isArray(value.focus)) clean.focus = Object.keys(focusAreas).filter(id => value.focus.includes(id))
  return clean
}

export function designBrief(input, defaultPreset = '') {
  const {mode, page, style, focus, task, constraints, preset} = readDesign(input)
  const review = mode === 'review'
  const create = mode === 'create'
  const goal = {
    improve: t('请优化现有前端。先查看实际页面或截图，选出最多三处有证据、影响主任务的问题，只改相关区域。若只有截图，找不到对应代码，先给改法并询问项目入口。', 'Improve the existing UI. Inspect the page or screenshot, identify up to three visible obstacles to the main task, and change only the affected areas. If you only have a screenshot and cannot locate the code, suggest fixes and ask where to find the project.'),
    create: t('请设计并实现一个可运行的网页。先比较两种构图，选择最能突出核心内容的一种，用真实文案和可用素材完成首屏与后续内容，接通主要操作。', 'Design and implement a working page. Compare two compositions and pick the one that best highlights the main content. Build the first screen and the rest of the page with real copy and available assets. Wire up the primary action.'),
    review: t('只评审现有前端，不修改任何文件。以下要求仅作为评审依据。没有可查看的页面或截图时先向我索要。先说第一眼看到了什么，再对照用户目标判断视觉和交互的偏差。', 'Review the current UI without changing files. Use the following as review criteria only. If the page is unavailable, ask for screenshots first. State what draws attention first, then compare that visual order and interaction path with the user goal.'),
    refine: t('在上一版基础上做一轮局部精修。对照反馈，只改仍有问题的区域，保留已经认可的部分。若缺少反馈，先问我想保留什么、哪一处仍不满意。', 'Refine the previous version. Limit edits to unresolved feedback and preserve approved details. If the feedback is missing, ask what to keep and which part still needs attention.'),
  }[mode]
  const context = task.trim() || (review ? '' : create
    ? t('优先从已有资料确认产品、受众与主要行动。如果无法判断，先向我确认这三点。', 'Infer the product, audience, and primary action from project materials. If unclear, ask me for those details first.')
    : t('优先查看当前页面和相关组件。如果无法访问页面，请先索要截图或入口，不猜测现状。', 'Inspect the current page and relevant components. If unavailable, request a screenshot or entry point before drawing conclusions.'))
  const styleRule = directions[style]
    ? t('视觉方向 · ', 'Art direction · ') + directions[style].join(' — ')
    : create
      ? t('根据受众和产品选定一种有辨识度的视觉语言，说明字体、配色、图像与留白怎样彼此配合。', 'Choose a distinct visual language for the audience and product. Coordinate type, color, imagery, and whitespace.')
      : t('沿用当前品牌与组件。让标题、正文和主要操作沿清晰的网格对齐，用字号与字重区分主次。相关信息靠近，组间留白，去掉不起分组作用的边框和阴影。', 'Keep the brand and existing components. Align headings, copy, and actions to a clear grid. Use type size and weight to establish hierarchy. Keep related details close, separate groups with whitespace, and remove borders and shadows that serve no grouping purpose.')
  const notes = [
    (page === 'general' ? '' : pages[page][0] + ' — ') + pages[page][1],
    styleRule,
    ...focus.map(id => '• ' + focusAreas[id][1]),
    constraints.trim() && t('必须保留（优先于风格建议）：', 'Preserve (takes priority over style suggestions): ') + constraints.trim(),
  ].filter(Boolean).join('\n')
  const verify = review
    ? t('按影响排序，最多给三项建议。每项包含位置、可见证据、具体改法和验收动作。区分审美偏好与使用障碍。标出仅凭截图无法确认的行为，最后写一条可直接交给开发者的修改指令。', 'Prioritize up to three findings. Include location, visible evidence, a specific change, and a way to check each one. Separate taste from usability problems. Flag behavior a screenshot cannot confirm. End with one implementation request.')
    : t('复用已有组件和样式，保留原有数据与功能，不编造评价或业务数据。在 1440px 和 390px 宽度用相同内容检查排版、键盘焦点和主要操作。用测试数据，避免真实下单或发送通知。给出预览入口、我能照做的步骤和预期结果，附截图或实测记录，标出未测项。', 'Reuse existing components and styles. Preserve data and functionality. Never invent testimonials or metrics. Check layout, keyboard focus, and the main action with identical content at 1440px and 390px. Use test data without placing real orders or sending notifications. Give a preview link or launch steps, a check I can repeat, the expected result, screenshots or observations, and anything untested.')
  const boundary = !review && t('若我的要求仅限分析或方案，本轮只给建议，不改文件。', 'If my request is for analysis or a proposal only, give advice without editing files.')
  const body = [goal,context,boundary,notes,verify].filter(Boolean).join('\n\n')
  return { text:withPreset(body,preset,defaultPreset), context, notes }
}
