import { t } from '../i18n.js'

const choices = {
  preflight: [t('上线前检查', 'Preflight'), t('确认产物、配置和发布目标', 'Check the build, settings, and target')],
  choose: [t('选择平台', 'Choose a platform'), t('比较项目需求、预算和维护成本', 'Compare fit, budget, and upkeep')],
  diagnose: [t('线上故障排查', 'Troubleshoot'), t('追踪本地与线上首次不同的地方', 'Find where local and live behavior diverge')],
  domain: [t('自定义域名', 'Custom domain'), t('核对解析、证书和跳转', 'Review DNS, certificates, and redirects')],
  automation: [t('自动部署', 'Automate delivery'), t('梳理触发条件与发布流程', 'Trace triggers and release stages')],
  rollback: [t('回滚规划', 'Plan a rollback'), t('找出可以安全恢复的版本', 'Identify a safe recovery point')],
}

const stages = {
  preflight: t('核对目标分支、构建方式、运行环境、输出目录和入口文件。对照部署目录检查资源路径、路由和所需配置项名称。列出阻塞项、发布顺序、停止条件及可恢复版本。', 'Check the target branch, build process, runtime, output directory, and entry point. Compare asset paths, routing, and required setting names with the deployment path. List blockers, release order, stop conditions, and a recovery version.'),
  choose: t('按静态或动态内容、数据存储、访问量、预算和运维能力对比最多两个平台。给出首选和改选条件。可变规格和价格须标注官方来源及日期，无法核实时标为待查。', 'Compare up to two platforms for static or dynamic content, storage, traffic, budget, and maintenance. Recommend one and state when to switch. Cite dated official sources for changing features or prices. Mark any unknowns.'),
  diagnose: t('用同一提交、输入和路径对照本地与线上。沿构建产物、发布目标、浏览器请求和服务日志定位首次差异。一次只验证一个假设，说明支持或排除它的证据，再给最小修复建议。', 'Compare local and live behavior using the same revision, input, and path. Trace the first difference through build output, deployment target, browser requests, and service logs. Test one hypothesis at a time. Give supporting or conflicting evidence and the smallest proposed fix.'),
  domain: t('核对域名归属、现有解析记录和平台要求，检查根域与子域的目标、证书覆盖范围、HTTPS 跳转和循环跳转风险。列出需保留的邮件等其他记录、拟议变更和恢复原值的步骤。', 'Check domain ownership, existing DNS records, and host requirements. Review apex and subdomain targets, certificate coverage, HTTPS redirects, and possible loops. Identify mail and other records to preserve, proposed changes, and how to restore previous values.'),
  automation: t('从一次代码变更追踪到线上版本。说明触发分支、构建测试、产物传递、预览与正式环境隔离、最小授权、发布确认和失败通知。说明怎样避免旧构建覆盖新版本，以及检查失败时如何阻止发布。', 'Trace one change through to the live revision. Describe branch triggers, build checks, artifact transfer, preview isolation, minimum permissions, release approval, and failure notifications. Explain how to stop failed checks or stale builds from reaching production.'),
  rollback: t('基于已验证的健康版本制定回滚计划。核对制品可用性、配置差异、数据库兼容性和新写入数据的保护方式。写清触发阈值、负责人、备份与恢复路径、复查顺序和回滚失败时的停止条件。不得把回退代码等同于还原数据。', 'Plan recovery from a verified healthy version. Check artifact availability, config differences, database compatibility, and protection for newer writes. Define triggers, owner, backup and restore steps, post-rollback checks, and when to stop if recovery fails. Treat code rollback and data recovery separately.'),
}

const hosts = {
  auto: [t('待确定', 'Undecided'), t('从项目配置确认托管方式，无法判断时先询问部署目标。', 'Infer the host from project configuration. Ask for the target if it is unclear.')],
  github: ['GitHub Pages', t('检查发布源、构建产物根目录、站点访问前缀和资源引用是否对应。', 'Check the publishing source, artifact root, site path prefix, and asset URLs together.')],
  vercel: ['Vercel', t('核对项目根目录、构建设置、预览与正式环境的配置差异，以及域名指向的部署。', 'Compare project root and build settings, preview and production configuration, and which deployment serves the domain.')],
  netlify: ['Netlify', t('对照构建目录、发布目录、重定向规则顺序和实际发布记录。', 'Compare build and publish directories, redirect rule order, and the actual deploy record.')],
  cloudflare: ['Cloudflare Pages', t('检查生产分支、输出目录、路径规则和边缘缓存，区分预览地址与正式域名。', 'Review the production branch, output path, routing rules, and edge caching. Distinguish preview URLs from the live domain.')],
  docker: ['Docker', t('核对实际镜像标识、容器启动方式、端口映射、健康状态和持久卷。保留现有数据卷。', 'Check the running image ID, startup process, port mapping, health, and persistent volumes. Preserve existing volumes.')],
  server: [t('自有服务器', 'Self-hosted server'), t('对照服务进程、监听端口、反向代理、静态文件根目录和运行用户的访问权限。', 'Compare service state, listening port, reverse proxy, document root, and runtime access permissions.')],
}

const symptoms = {
  none: [t('不指定', 'No specific issue'), ''],
  blank: [t('线上白屏', 'Blank page'), t('从首个脚本加载失败或运行异常开始，核对状态码、内容类型和资源地址。', 'Start at the first script load failure or runtime error. Check status, content type, and asset URL.')],
  env: [t('环境变量缺失', 'Missing settings'), t('区分构建时和运行时注入。对照环境和变量名，不打印值，确保私密配置未进入前端产物。', 'Distinguish build-time from runtime settings. Compare names and environments without printing values. Check that private settings stay out of client assets.')],
  image: [t('图片加载失败', 'Missing images'), t('对照失败请求与产物中的真实文件名，核对大小写、相对路径和站点前缀。', 'Compare the failed request with the built filename. Check case, relative paths, and site prefix.')],
  cors: [t('接口跨域', 'CORS error'), t('核对页面来源、请求目标、预检请求和响应头。限定允许来源，不建议关闭浏览器保护或全局放开权限。', 'Compare browser origin, request target, preflight, and response headers. Keep allowed origins narrow and browser protections enabled.')],
  database: [t('数据库连不上', 'Database connection'), t('从脱敏错误区分配置、网络、认证、连接池和迁移状态。不要重置数据或扩大访问权限。', 'Use redacted errors to distinguish configuration, network, authentication, pooling, and migration issues. Do not reset data or broaden access.')],
  dns: [t('域名访问异常', 'Domain unavailable'), t('对比平台地址与自定义域名，按解析结果、证书、路由绑定的顺序定位差异。', 'Compare the host URL and custom domain. Trace differences through DNS, certificate, and domain routing.')],
  refresh: [t('刷新后 404', '404 on reload'), t('比较站内跳转和直接打开同一路径的响应。区分缺失文件与前端路由回退，保留真实的 404 和接口响应。', 'Compare in-app navigation with a direct request for the same URL. Distinguish missing files from client-side routing. Preserve real 404s and API responses.')],
  stale: [t('更新未生效', 'Stale version'), t('沿提交号、部署记录、域名指向、响应缓存与浏览器离线缓存，找出哪个环节仍在提供旧内容。', 'Trace the revision, deploy record, domain target, response cache, and browser offline cache to locate stale content.')],
}

const controls = [
  { id: 'platform', label: t('部署平台', 'Platform'), initial: 'auto',
    options: Object.fromEntries(Object.entries(hosts).map(([id, [label]]) => [id, label])) },
  { id: 'symptom', label: t('重点问题', 'Issue to check'), initial: 'none',
    options: Object.fromEntries(Object.entries(symptoms).map(([id, [label]]) => [id, label])) },
]

function build(input) {
  const choice = typeof input?.choice === 'string' && Object.hasOwn(choices, input.choice) ? input.choice : 'preflight'
  const platform = typeof input?.platform === 'string' && Object.hasOwn(hosts, input.platform) ? input.platform : 'auto'
  const symptom = typeof input?.symptom === 'string' && Object.hasOwn(symptoms, input.symptom) ? input.symptom : 'none'
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  return [
    t('本轮仅做只读检查和规划。只检查获准的项目与环境，不发布、不更改配置、域名或数据，不执行回滚。日志须脱敏，不展示密钥或个人信息。', 'Use read-only checks and planning in authorized projects and environments only. Do not publish, change settings, DNS, or data, or roll anything back. Redact logs and omit secrets and personal data.'),
    task && t('目标与现象\n', 'Goal and symptoms\n') + task,
    extra && t('环境与线索\n', 'Environment and evidence\n') + extra,
    stages[choice],
    platform !== 'auto' ? hosts[platform].join(' · ') : choice !== 'choose' && hosts.auto[1],
    symptom !== 'none' && symptoms[symptom].join(' · '),
    t('验收时对照目标提交与线上版本，直接打开并刷新深层链接，核对脚本、样式、图片和一条真实业务路径。到提交订单等会产生实际影响的操作前停下。构建成功不能代替线上验证。逐项报告预期、实测与证据。尚未上线或无权验证时标为未测，说明我该打开哪里、怎样复查。', 'Compare the target revision with the live version. Open and reload a deep link, check scripts, styles, images, and one real user journey. Stop before actions with real effects such as placing an order. A successful build alone cannot verify the live site. Give expected and actual results with evidence. Flag unavailable or unauthorized checks as untested and tell me where to go and how to verify them.'),
  ].filter(Boolean).join('\n\n')
}

export const deploy = {
  title: t('上线与运维助手', 'Deployment guide'),
  summary: t('从平台选择到故障排查，确认线上版本真的能用。', 'Choose a host, trace deployment issues, and check the live site.'),
  heading: t('现在在哪个阶段？', 'Which stage are you at?'),
  action: t('检查上线方案', 'Plan a deployment'),
  choices, controls, build,
  taskLabel: t('目标与现象', 'Goal and symptoms'),
  taskHint: t('例如，首页正常，直接打开订单详情却找不到页面。', 'For example, the homepage works but a direct order link fails.'),
  extraLabel: t('环境与线索', 'Environment and evidence'),
  extraHint: t('例如，昨天还能打开，今天更新后手机和电脑都报 404。请去掉私人信息。', 'For example, the page worked yesterday but shows 404 on both phone and desktop after the update. Remove private details.'),
  example: {
    choice: 'diagnose', platform: 'github', symptom: 'refresh',
    task: t('从首页进入 /reader/books/42 正常，刷新同一地址就返回 404。', 'Navigating from home to /reader/books/42 works. Reloading the same URL returns 404.'),
    extra: t('站点发布在 /reader/ 下。首页和图片能打开，本地预览正常。', 'The site is served under /reader/. Home and images load. Local preview works.'),
  },
}
