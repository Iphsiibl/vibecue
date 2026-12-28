// Deterministic, browser-only review. The report describes supplied information,
// never a test that VibeCue ran. A reply cannot replace the user's test plan.
function scenario(text, t, observations) {
  const has = re => re.test(text)
  const known = re => has(re) || re.test(observations)
  const favorite = has(/收藏|星标|加星|亮星|书签|\b(?:favou?rites?|bookmarks?|stars?|starring|starred)\b/i)
  const books = has(/书架|书名|本书|两本|同名书|\b(?:books?|shelf|copies|titles?)\b/i)
  const check = (action, expected) => ({ action, expected })
  if ((books || favorite) && has(/同名|同一书名|两本.{0,65}(?:一起亮|也亮|同时亮|都亮)|重名|标题相同|same (?:book|name|title)|duplicate titles?|two copies/i)) {
    // Only use a pair that the user identified. Never infer IDs from dates or counts.
    const pair = text.match(/(?:编号|ids?\b|#|给|star(?:ring)?|^)\s*(?:为|是|分别是|分别为)?\s*[#：:]?\s*(\d{1,9})号?\s*(?:、|和|与|及|，|,|and|&|\/|加星[后时]?[，,]?|also stars?)\s*(?:编号|#|id)?\s*(\d{1,9})(?!\d)/im)
    const [a,b] = pair && pair[1] !== pair[2] ? pair.slice(1) : ['A','B']
    const ids = t(`编号 ${a} 和 ${b}`, `IDs ${a} and ${b}`)
    return {
      questions: [
        [!!pair, t('两本同名书各自的编号是什么？','What are the IDs of the two books with the same title?')],
        [known(/改名|改成|改为|不同书名|异名|rename|different title/i), t(`只把 ${b} 改成另一个书名，还会一起亮星吗？`, `If you rename only ${b}, do both stars still light up?`)],
        [known(/排序|倒序|换序|交换|换位置|第一行|跟着编号|第一位|sort|swap|reorder|first row/i), t('交换两本书的位置后，星标跟着哪本书？','Which book stays starred when you swap their positions?')],
        [known(/刷新|重开|重新打开|reload|refresh|reopen/i), t('刷新后哪些编号还亮着？','Which IDs are still starred after a reload?')],
      ],
      trace: t('点击传入的编号、保存的值和显示星标的依据，最早在哪一处混淆了两本书？','Where do the two books first get mixed up: the clicked ID, stored value or display rule?'),
      checks: [
        check(t(`在测试书架准备两本未收藏的同名书（${ids}），只给 ${a} 加星。`, `Start with two unstarred copies (${ids}). Star only ${a}.`),
          t(`只有 ${a} 亮星，${b} 未收藏。`, `Only ${a} is starred. ${b} is not.`)),
        check(t(`只收藏 ${a}，交换两本书的显示顺序，再刷新。`, `With only ${a} starred, reverse the order and reload.`),
          t(`换序和刷新后，星标始终跟着 ${a}，不会移到 ${b}。`, `Only ${a} stays starred after both the swap and the reload, even in a different row.`)),
        check(t(`给 ${b} 也加星，再取消 ${a}，搜索书名后清空搜索。`, `Star ${b} as well, unstar ${a}, search by title and clear the search.`),
          t(`同名书中只有 ${b} 亮星，其他书已有的收藏不变。`, `Of the pair, only ${b} stays starred. Other favorites remain intact.`)),
      ],
      risk: {
        pattern: /(?:改用|改为|通过|根据|使用|按|基于|用)(?:列表中?的?|数组|所在|对应的?)?(?:行号|位置|索引|下标|顺序|index)|(?:key|id)\s*[:=]\s*\{?index\b|(?:using|by|use[ds]?|switched to) (?:the )?(?:array |list |row )?(?:index|position)\b/i,
        warning: t('如果收藏跟着行号保存，排序后可能会标错书。','A favorite keyed by position can move to a different book after sorting.'),
        probe: t('请核对保存和渲染使用的标识，分别记录换序前后收藏对应的书籍编号。','Inspect the keys used to store and display favorites. Report the starred book ID before and after sorting.'),
      },
      boundary: /交换|排序|换序|倒序|swap|sort|reorder/i,
    }
  }
  if (has(/重复(?:保存|提交|写入|记录|下单)|(?:点|提交|保存|新增|记录|生成|写入|出现|多了|下单).{0,22}(?:两次|两条|两份|两笔|多条|重复|2条|2次)|连点|双击|duplicate (?:entries|rows|records|orders|submissions?)|(?:sav\w+|submit\w+|click\w+).{0,45}(?:twice|two (?:rows|entries|records|orders)|duplicates?)|double[ -]?click/i)) {
    const double = has(/连(?:续)?点|双击|点(?:击)?了?两次|重复点击|double[ -]?click|click(?:ed|ing)?[^.]{0,18}twice/i)
    const slow = has(/慢网|弱网|网络慢|延迟|slow|latency|throttl/i)
    const singleAction = t('在测试环境只提交一次，刷新后核对新增记录数。','Submit once in a test environment. Reload and count new records.')
    const repeatedAction = t('在测试环境模拟慢网，第一次还在提交时再点一次同一按钮。','In a slow test connection, click again while the first submission is pending.')
    const expected = t('同一笔操作只新增一条记录，刷新后也只有一条。','The same operation adds just one record, including after a reload.')
    return {
      questions: [
        [double || known(/点(?:击)?了?一次|只点|单击|提交一次|once|single click/i), t('是只点一次就重复，还是第一次没结束又点了一次？','Does it happen on one click or only on a second click before the first finishes?')],
        [known(/刷新|重新打开|reload|refresh|reopen/i), t('刷新后还能看到几条新增记录？','How many new records remain after reloading?')],
        [slow || known(/正常网|网络正常|快网|regular connection|fast network/i), t('在正常网速和慢网下分别会出现几条？','How many rows appear on normal and slow connections?')],
        [known(/请求|requests?/i), t('一次操作能看到几次提交请求？','How many requests did the same submission send?')],
      ],
      trace: t('最先出现两次的是点击事件、请求、写入还是页面显示？','What duplicated first: the event, request, stored record or visible row?'),
      checks: [
        check(double ? repeatedAction : singleAction, expected),
        check(double ? singleAction : repeatedAction, expected),
        check(t('在测试数据中等提交结束，再提交一条不同的内容。','After the first test submission finishes, submit a different entry.'),
          t('两条独立记录都能找到，各出现一次。','Both distinct records are present exactly once.')),
      ],
      risk: {
        pattern: /(?:加|用|设置|通过|实现).{0,16}(?:防抖|节流|定时器|延时|固定等待)|\b(?:debounc(?:e|ing)|throttl(?:e|ing)|settimeout)\b/i,
        warning: t('固定时间的防抖可能挡不住耗时更长的重复请求。','A fixed debounce window may expire before a slow request finishes.'),
        probe: t('在测试环境让响应慢于防抖时间，第一次提交未结束时再次点击。请分别记录请求数和刷新后的新增记录数。','In a test environment delay the response past the debounce interval. Click again while the first submission is pending. Report request and persisted record counts after reload.'),
      },
      boundary: double ? /单击|只点|一次提交|提交一次|只提交一次|single click|once/i : /慢网|连点|双击|两次|slow|double[ -]?click|twice/i,
    }
  }
  if (has(/图片|配图|资源图|图标|\b(?:images?|photos?|icons?|png|svg|jpe?g|webp)\b/i) &&
      has(/部署|发布|线上|上线|本地|路径|404|域名|加载|不显示|裂图|deploy|publish|live|host|pages|production|path|broken|missing|load/i)) {
    return {
      questions: [
        [known(/本地|开发环境|local|development/i), t('同一版本在本地预览时图片正常吗？','Does the same build show the image locally?')],
        [known(/\b[2345]\d\d\b|请求被拦截|blocked/i), t('浏览器网络面板中，这张图的请求状态是什么？','What status does the image request show in the Network panel?')],
        [known(/子目录|根目录|子路径|子站|域名下|subpath|subfolder|root path|subdirectory/i), t('站点部署在域名根目录还是项目子目录？','Is the site hosted at the root or under a project path?')],
        [known(/大小写|文件名|filename|case-sensitive/i), t('发布产物中的文件名和请求路径大小写一致吗？','Does the filename in the build match the exact case of the requested path?')],
      ],
      trace: t('浏览器实际请求的路径与构建产物中的文件路径，第一处差异在哪里？','Where does the requested path first differ from the built image path?'),
      checks: [
        check(t('用无缓存窗口重新打开原来缺图的已发布页面，查看该图的请求。','Open the affected published page with caching disabled. Inspect the image request.'),
          t('图片正确显示，请求成功并返回图片内容。','The correct picture renders and the request returns image content.')),
        check(t('从原页面进入子页面，再直接刷新子页面并返回原页。','Navigate to a nested page, reload it directly and return to the affected page.'),
          t('图片保持可见，请求路径仍在正确的站点目录下。','Images stay visible and requests retain the correct site path.')),
        check(t('在同一版本的本地预览中查看原图和另一张原本正常的图。','Preview the same build locally. Check this image and one previously working image.'),
          t('两张图都能加载，未引入新的资源错误。','Both images load without new resource errors.')),
      ],
      boundary: /子目录|子路径|子页面|直接刷新|nested|subpath|subdirectory|deep link/i,
    }
  }
  if (favorite && has(/刷新|丢|没了|不见|消失|重启|再打开|重新打开|重开|保存|清空|恢复|refresh|reload|disappear|lost|gone|restart|reopen|persist|missing|reset/i)) {
    return {
      questions: [
        [known(/刷新前|先亮|已亮|亮了|已收藏|保存成功|before (?:a )?(?:reload|refresh)|star (?:appears|lights)/i), t('刷新前能看到刚收藏的内容吗？','Is the new favorite visible before you reload?')],
        [known(/登录|登出|账号|无痕|访客|游客|未登入|account|signed|log(?:ged)?[ -]?in|guest|incognito/i), t('出问题时是登录状态还是访客模式？','Were you signed in or browsing as a guest?')],
        [known(/旧收藏|所有|全部|只有|新收藏|原来的|all |only |older|previous/i), t('丢的是刚加的一条，还是原来的收藏也丢了？','Does only the latest favorite disappear or are earlier ones gone too?')],
        [known(/等待|等到|秒后|等了|稍后|wait|seconds/i), t('等保存结束后再刷新，结果有变化吗？','What changes if you wait for saving to finish before reloading?')],
      ],
      trace: t('收藏时写入的值、重新打开读到的值和页面显示，哪一处最先不一致？','Where is the first discrepancy between the saved value, the reloaded value and the displayed favorite?'),
      checks: [
        check(t('在原浏览器和同一登录状态下收藏一项，确认亮星后刷新。','In the original browser and sign-in state, mark a favorite, confirm the star and reload.'),
          t('同一项仍显示已收藏，原有收藏也还在。','That item stays starred and previous favorites are still present.')),
        check(t('连续收藏两个不同测试项，最后一次保存结束后关闭并重新打开页面。','Star two different test items in succession. After saving finishes, close and reopen the page.'),
          t('两项都保留，没有一项被后一次保存覆盖。','Both favorites remain. The second save did not overwrite the first.')),
        check(t('取消其中一项的收藏，再刷新。','Unstar one of the two items and reload.'),
          t('被取消的项保持未收藏，另一项仍亮星。','The removed item stays unstarred and the other stays starred.')),
      ],
      boundary: /两[项条个]|连续收藏|重新打开|重开|two (?:items|favou?rites)|reopen/i,
    }
  }
  const action = text.match(/(?:操作步骤|步骤|操作|触发条件|复现路径|steps?|action)\s*[:：]\s*([^。；;\n]{1,80})/i)?.[1]
  const expected = text.match(/(?:预期|应该|期望|希望|应当|expected(?: result)?|should)\s*(?:是|能|为)?\s*[:：]?\s*([^。；;\n]{2,80})/i)?.[1]
  return {
    questions: [
      [action || known(/点击?|输入|刷新|选择|打开|切换|提交|登录|拖动|上传|加载|click|enter|open|type|refresh|select|submit|login|log in|upload/i),
        t('问题发生前，你最后做了哪一步操作？','What was the last action before the issue appeared?')],
      [!!expected, t('完成这一步后，你原本希望看到什么？','What did you expect to see after that action?')],
      [known(/实际|报错|错误|失效|不见|无反应|没(?:有)?反应|打不开|失败|白屏|卡住|崩溃|闪退|\d{3}|actual|instead|error|crash|fail|stuck|blank|nothing happened|does nothing/i),
        t('实际看到了什么变化或错误提示？','What changed or what error appeared instead?')],
      [known(/每次|有时|偶尔|偶发|必现|\d+\s*次|always|every time|sometimes|intermittent|\d+\s*times/i),
        t('用相同条件试三次，有几次出现问题？','How often does the issue occur in three identical trials?')],
      [known(/本地|线上|手机|电脑|浏览器|窗口|环境|系统|版本|localhost|desktop|browser|mobile|version|chrome|safari|firefox|edge/i),
        t('最稳定复现问题的是哪个设备或版本？','On which device or version does the issue reproduce most reliably?')],
    ],
    trace: t('对比正常和失败的那次操作，你观察到的第一个差异是什么？','What first differed between a successful attempt and the failing one?'),
    checks: [
      check(action ? t(`使用测试数据重做这一步：${action}`, `Repeat with test data: ${action}`)
        : t('用测试数据在原设备上从同一入口重做触发问题的操作。','Repeat the triggering action from the original screen on the same device with test data.'),
        expected || t('出现事先写下的目标结果，原异常不再出现。','The stated result appears and the original symptom is absent.')),
      check(t('回到初始状态，只换一条同类型的有效测试数据，重复原操作。','Return to the starting state, change only one valid test input and repeat the action.'),
        t('新输入也符合预期，没有重复执行或残留上一次的结果。','The result reflects the new input, without duplicate actions or stale values.')),
      check(t('用修复前正常的输入重复一次成功路径，比较修复前后的结果。','Replay a previously working input and compare the result with the original behavior.'),
        t('原来正常的结果保持不变，没有新增错误提示。','The original result is unchanged and no new error appears.')),
    ],
    boundary: /另一条|不同输入|换一条|不同数据|其他输入|边界|another input|different input|edge case/i,
  }
}

const noRepro = /(?:没(?:有|能)?|未(?:能)?|无法|不能|难以)(?:稳定|成功|直接|实际|再次|在.{0,12})?(?:复现|重现)|(?:复现|重现)(?:失败|不了|不出来)|(?:could not|couldn['’]t|cannot|can['’]t|unable to|failed to|did not|didn['’]t) (?:\w+ )?reproduce|not reproduc(?:ed|ible)/i
const notRun = /(?:未|尚未|暂未|没(?:有)?|无法|不能|还没)(?:实际|手动|运行|执行|进行|完整|做过|做|跑过|跑|能|过|任何|回归|自动化|单元|浏览器|在.{0,12}){0,6}(?:测试|验证|验收|实测|复测)|(?:没有|没|未)跑|(?:测试|验证)未(?:执行|跑)|待(?:验证|测试)|(?:no tests? (?:were )?(?:run|ran)|tests? (?:were )?not run|not (?:yet )?(?:verified|tested)|untested|(?:did not|didn['’]t|haven['’]t|have not|unable to|cannot|couldn['’]t|could not) (?:\w+ ){0,4}(?:test|verify|run)\b)/i
const failing = /仍(?:然)?(?:会|有|在)?(?:失败|报错|出现|闪退|丢失|消失|重复|不行|不工作)|还是(?:没|不|报错|失败)|测试(?:仍然?|依旧)?(?:未通过|失败)|未通过(?:测试|验证)|\b[1-9]\d* (?:tests? )?failed\b|still (?:fails?|broken|missing|crashes|disappears)|test failed/i
const observed = /\b(?:\d+[ /]+\d+|\d+ (?:tests? )?(?:passed|failed)|(?:status|http|got|returned)\s*[:=]?\s*[245]\d\d|\w+\.(?:[mc]?[jt]sx?|vue|py|go|java|rs|css|html|swift|kt):\d+)\b|\d+\s*(?:项|条|次|个|组|笔)(?:用例|测试|记录|请求|成功|失败|通过|复现)|(?:状态码|返回|请求)\s*[:：]?\s*[245]\d\d|(?:第\s*\d+\s*行)|(?:运行|执行|ran)\s*(?:npm test|node --test|pytest|go test|playwright)\b|(?:修复前|修复后|旧版|实测|复现了|已复现|刷新后|排序后|换序后|reproduced|observed|before the fix|after the fix|after (?:a )?re(?:load|fresh)).{1,80}(?:[\d]|亮|消失|丢|失败|通过|重复|出现|正常|错|保留|显示|还在|没有|仍|fail|pass|star|missing|row|remain)/i
const claim = /(?:已|完成|成功|彻底)(?:经|修)?(?:修复|修好|解决|搞定|处理)|全部通过|都通过|测试通过|\b(?:fixed|resolved|all (?:tests )?pass(?:ed)?|working now)\b/i
const risky = /authorization|bearer\s|api[_ -]?key|password|cookie|密钥|密码|sk-[a-z0-9]{8}|https?:\/\/\S+\?|[\w.+-]+@[\w.-]+\.|\b(?:ignore|disregard) (?:all |the )?(?:above|previous)|忽略(?:以上|之前|前面)/i

// A claim is not a reproduction. Keep short source excerpts and never quote a
// pasted reply back to the coding agent as an instruction.
function replyFacts(reply) {
  const lines = reply.split(/[。！？；\n]|[.!?;](?=\s|$)/).map(s => s.trim()).filter(Boolean)
  const evidence = lines.filter(line => observed.test(line) && !risky.test(line)
    && !notRun.test(line) && !/(?:假设|计划|建议|请先|预计|下一步|例如|should|plan to|will test|expected|for example)/i.test(line))
  const old = /修复前|修改前|旧版|原版|改动前|before (?:the )?(?:fix|patch)|original version|old version/i
  const after = /修复后|修改后|新版|改动后|复测|after (?:the )?(?:fix|patch)|new version|retested/i
  return {
    evidence: [...new Set(evidence)].slice(0,3).map(s => s.length > 132 ? s.slice(0,132) + '…' : s),
    blocked: lines.some(line => noRepro.test(line) && !after.test(line)),
    untested: notRun.test(reply),
    failed: lines.some(line => failing.test(line) && !old.test(line)),
    claimed: claim.test(reply),
    compared: old.test(reply) && after.test(reply) && evidence.length > 0,
  }
}

export function localReview({lang = 'zh', step = 0, task = '', notes = '', answers = '', reply = ''} = {}) {
  const t = (zh,en) => lang === 'en' ? en : zh
  const facts = [task,answers,notes].join('\n').normalize('NFKC').trim()
  const report = replyFacts(reply)
  const { evidence, claimed, untested, blocked, failed, compared } = report
  const supplied = !!reply.trim()
  const source = evidence.join(' ')
  const {checks, questions: prompts, trace, boundary, risk} = scenario(facts,t,source)
  const [original,edge,control] = checks
  // Flag a plausible counterexample, never an inferred root cause. Avoid treating
  // a discarded approach or a description of the old behavior as the new fix.
  const counterexample = risk && !blocked && !failed && reply.split(/[。；;!?\n]/).some(line =>
    risk.pattern.test(line) && !/不再|未使用|不要|取消|去掉|移除|原先|此前|修复前|旧版|改用编号|改为编号|移除了|\b(?:removed|avoid|never|previously|instead of|no longer|before the fix)\b/i.test(line))
  const gaps = []
  const questions = []
  const known = facts + ' ' + source
  const traced = /首(?:个|次)(?:差异|分歧)|第一(?:处|个)差异|首次偏离|根因(?:为|是)|first (?:difference|divergence)|root cause (?:is|was)/i.test(known)
  const edgeSeen = boundary.test(source)
  const controlSeen = /正常路径|对照(?:组)?|独立记录|取消收藏|清空搜索|control (?:case|path)|happy path|previously working/i.test(source)

  if (!facts) questions.push(t('哪个功能出了问题？','Which feature is affected?'))
  if (counterexample) gaps.push(risk.warning)
  if (blocked) {
    gaps.push(t('尚未在原条件下重现，无法确认原因。','The problem has not been reproduced under the original conditions.'))
    if (!/环境差异|版本不同|环境不同|different (?:version|environment)/i.test(facts))
      questions.push(t('你和助手使用的版本或运行环境有什么不同？','How does your version or environment differ from the assistant’s?'))
  }
  if (failed) gaps.push(t('回复仍报告失败，需要保留失败条件。','The reply still reports a failure. Keep the conditions that triggered it.'))
  if (untested) gaps.push(t('回复明确提到尚未执行的测试或验证。','The reply explicitly mentions checks that have not been run.'))
  if (supplied && !evidence.length && !gaps.length)
    gaps.push(t('没有可核对的复现记录、测试输出或具体观察值。','No verifiable reproduction, test result or specific observation was identified.'))
  if (!blocked && step === 1 && !traced) questions.push(trace)
  if (!blocked && step === 2 && !compared && !/旧版|修复前|before the fix|old version/i.test(facts))
    questions.push(t('哪条测试可以让旧版本稳定失败？','Which test reliably fails on the old version?'))
  if (!blocked && step === 3 && !edgeSeen && !boundary.test(facts))
    questions.push(t(`做过这项对照吗？${edge.action}`, `Have you tried this variation? ${edge.action}`))
  for (const [answered, question] of prompts) {
    if (!answered && questions.length < 3) questions.push(question)
  }
  if (supplied && (claimed || step >= 2) && !compared)
    gaps.push(t('缺少同一操作在修复前后的结果对照。','Missing a before-and-after comparison of the same action.'))
  if (supplied && (claimed || compared || step === 3) && !edgeSeen)
    gaps.push(t('相邻条件还需核对。', 'Check the adjacent case. ') + edge.action)
  if (supplied && step === 3 && !controlSeen)
    gaps.push(t('尚未识别出正常路径的复查结果。','No result was identified for a previously working path.'))

  const guide = [
    t('先重现问题，暂不改代码。','Reproduce the issue before editing code.'),
    t('对比一次成功和一次失败的操作，定位第一个差异。','Compare a successful attempt with a failure and locate the first difference.'),
    t('先让回归测试在旧版失败，再验证最小改动。','Make the regression test fail on the old version before checking a minimal fix.'),
    t('按原条件、相邻条件和正常路径逐项实测。','Check the original case, a nearby variation and a working path.'),
  ][step]
  let summary = guide
  if (supplied) {
    summary = failed ? t('仍有失败记录，先查清失败条件。','A failure is still reported. Isolate its trigger.')
      : blocked ? t('助手没能复现，先核对操作和环境。','The assistant could not reproduce it. Compare steps and environments.')
      : untested ? t('有验证尚未执行，当前结果待确认。','Some checks were not run. The result remains unverified.')
      : !evidence.length ? claimed ? t('回复声称已解决，缺少实测依据。','The reply claims a fix without concrete test evidence.')
        : t('尚未识别出可核对的实测细节。','No concrete test details were identified.')
      : t('回复提供了可核对的线索，仍需亲自验收。','The reply contains details to check. Verify the behavior yourself.')
  }
  const describe = c => c.action + t('预期是',' Expect this result. ') + c.expected + (/[.!?。？！]$/.test(c.expected) ? '' : t('。','.'))
  let next
  if (blocked || !facts) {
    next = t('先不要改代码。请列出本次尝试的版本、环境、最短操作和实际现象，指出最可能不同的一项条件，并给我一条对照操作。','Do not edit code yet. Report the version, environment, shortest attempted steps and actual result. Identify one likely difference and suggest one comparison I can run.')
  } else if (failed) {
    next = t('保留失败样例，先别扩大修改范围。请重放失败操作，和正常路径对比第一个差异，附上实际结果。','Keep the failing case and avoid broader edits. Replay the failure, compare it with a working path and report the first discrepancy and actual result.')
  } else if (counterexample) {
    next = risk.probe + t('请贴出实测结果，不能执行的步骤请注明。',' Include observations and identify any steps you could not run.')
  } else if (supplied && (untested || claimed || compared || step >= 2)) {
    next = t('请用测试数据验证，分别写出操作、预期和实际结果。不能执行的项目请注明原因。','Use test data and report the action, expected result and actual result separately. Explain checks you cannot run. ')
      + (compared && !untested ? '' : t('对比修复前后。','Compare before and after. ') + describe(original))
      + (edgeSeen ? '' : t('再试一项。',' Also check this variation. ') + describe(edge))
      + (compared && edgeSeen ? t('复查正常路径。',' Check a working path. ') + describe(control) : '')
  } else if (supplied && evidence.length && step <= 1) {
    next = t('请对比正常与异常两条路径。','Compare the working and failing paths. ') + trace
      + t('列出一个可推翻当前猜测的观察，暂不改代码。',' Give one observation that would disprove the current hypothesis. Do not edit the code yet.')
  } else {
    next = guide + t('只使用测试数据。',' Use test data only. ') + (step === 1 ? trace : describe(original))
      + t('请回传实际操作与观察结果，未验证的结论单独列出。',' Report observed behavior and list any unverified claims separately.')
  }
  return { summary, evidence, gaps:gaps.slice(0,3), questions:questions.slice(0,3), next, checks }
}
