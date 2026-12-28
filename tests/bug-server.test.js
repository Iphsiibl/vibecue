import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createBugServer } from '../server/index.mjs'

const key = 'fixture-credential-not-for-real-use'
const report = {lang:'zh', step:3, consent:true, summary:'给 17 加星，再反转列表。星标落在 42 上。'}
const result = {
  summary:'同名书可能按列表位置保存，原因有待验证。',
  evidence:['星标落在 42 上。','未提供的证据'], gaps:['没有测试记录'], questions:['刷新后星标在哪？'],
  next:'用两本同名书写一个交换顺序的测试。',
  checks:[{action:'收藏 17 并交换顺序', expected:'只有 17 亮星'}],
}
const completion = body => Response.json({choices:[{
  finish_reason:'stop', message:{content:JSON.stringify(body), reasoning_content:'hidden'},
}]})

async function site(t, options = {}) {
  const calls = []
  const server = createBugServer({
    key, model:'example-model',
    request:async (url, init) => {
      calls.push({url,init})
      return completion(result)
    }, ...options,
  })
  server.listen(0, '127.0.0.1')
  await once(server,'listening')
  t.after(() => new Promise(resolve => {
    server.close(resolve)
    server.closeAllConnections()
  }))
  const base = 'http://127.0.0.1:' + server.address().port
  const get = path => fetch(base + path)
  const post = (body = report, headers = {}) => fetch(base + '/api/bug/review', {
    method:'POST', headers:{origin:base, 'content-type':'application/json',...headers},
    body:typeof body === 'string' ? body : JSON.stringify(body),
  })
  return {get, post, calls}
}

test('本地服务只提供站点依赖，首页注入能力标识，不公开配置或其他目录', async t => {
  const {get,calls} = await site(t)
  const home = await (await get('/?lang=en')).text()
  assert.match(home,/<meta name="vibecue-bug-api" content="\/api\/bug">/)
  assert.ok(!home.includes(key))
  for (const path of ['/app.js','/workspace.css','/data/flows.en.js','/assets/flows/debug.svg','/assets/factory.webp']) {
    const response = await get(path)
    assert.equal(response.status,200,path)
    await response.body.cancel()
  }
  for (const path of ['/.env','/.git/config','/server/index.mjs','/tests/browser.py','/tmp/preview.js','/data/.env','/%2eenv','/assets/..%2f.env','/data/','/package.json']) {
    assert.equal((await get(path)).status,404,path)
  }
  assert.deepEqual(await (await get('/api/bug/status')).json(),{available:true})
  assert.equal(calls.length,0)
})

test('只在同源明确同意时向固定接口提交手写摘要，返回摘录必须能在摘要中逐字找到', async t => {
  const {post,calls} = await site(t)
  const response = await post()
  assert.equal(response.status,200)
  assert.equal(response.headers.get('cache-control'),'no-store')
  assert.equal(response.headers.get('access-control-allow-origin'),null)
  assert.deepEqual(await response.json(),{...result,evidence:['星标落在 42 上。']})
  assert.equal(calls.length,1)
  const {url,init} = calls[0]
  assert.equal(url,'https://api.deepseek.com/chat/completions')
  assert.equal(init.redirect,'error')
  assert.equal(init.headers.Authorization,'Bearer ' + key)
  const request = JSON.parse(init.body)
  assert.equal(request.model,'example-model')
  assert.deepEqual(request.messages.map(row => row.role),['system','user'])
  assert.deepEqual(JSON.parse(request.messages[1].content), {lang:'zh',step:3,summary:report.summary})
  assert.ok(!init.body.includes(key))
  await post({...report,lang:'en',step:0})
  assert.match(JSON.parse(calls[1].init.body).messages[0].content,/Respond in English/)
})

test('拒绝自动提交原始字段、未确认的摘要、敏感内容、跨站请求和超长文本', async t => {
  const {post,calls} = await site(t)
  for (const [field,value] of [
    ['task','draft'], ['reply','response'], ['notes','notes'], ['answers','context'], ['messages',[]],
    ['url','example'], ['lang','de'], ['consent',false], ['consent',undefined], ['consent','true'],
    ['step',4], ['step',1.5], ['summary',' '], ['summary','x'.repeat(1501)],
  ]) assert.equal((await post({...report,[field]:value})).status,400,field)
  for (const summary of [
    key, 'API_KEY=sample', 'Cookie: name=value', 'person@example.com', '联系电话 13800000000',
    '密码：sample', 'Bearer fixture', 'https://example.invalid/sample', 'C:\\Users\\Example\\sample',
  ]) {
    const response = await post({...report,summary})
    assert.equal(response.status,400)
    assert.deepEqual(await response.json(),{error:'sensitive'})
  }
  assert.equal((await post('invalid')).status,400)
  assert.equal((await post('x'.repeat(12000))).status,413)
  assert.equal((await post(report,{'content-type':'text/plain'})).status,415)
  assert.equal((await post(report,{origin:'https://example.invalid'})).status,403)
  assert.equal((await post(report,{origin:''})).status,403)
  assert.equal(calls.length,0)
})

test('未配置时保持静态功能，服务异常、格式错误和超时不会回显原始内容', async t => {
  const offline = await site(t,{key:''})
  assert.deepEqual(await (await offline.get('/api/bug/status')).json(),{available:false})
  assert.equal((await offline.get('/')).status,200)
  assert.equal((await offline.post()).status,503)
  assert.equal(offline.calls.length,0)
  for (const [request,code] of [
    [async () => new Response(key,{status:401}),'upstream'],
    [async () => { throw new Error(key) },'upstream'],
    [async () => completion({...result, summary:key}),'invalid_response'],
    [async () => completion({...result, checks:[]}),'invalid_response'],
    [async () => completion({...result, gaps:[{}]}),'invalid_response'],
    [async () => Response.json({choices:[{finish_reason:'stop',message:{content:'   '}}]}),'invalid_response'],
    [async (_, {signal}) => new Promise((_,reject) => signal.addEventListener('abort', () => reject(new Error(key)))),'timeout'],
  ]) {
    const {post} = await site(t,{request,timeout:120})
    const response = await post()
    assert.equal(response.status,code === 'timeout' ? 504 : 502)
    assert.deepEqual(await response.json(),{error:code})
  }
})

test('每分钟最多提交十次，不重复请求上游', async t => {
  const {post,calls} = await site(t)
  for (let i = 0; i < 10; i++) assert.equal((await post()).status,200)
  assert.equal((await post()).status,429)
  assert.equal(calls.length,10)
})
