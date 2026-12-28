import { createServer } from 'node:http'
import { readFile, realpath } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { publicSummary, reviewBug } from './review.mjs'

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)))
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png',
}
const maxBytes = 10 * 1024
const apiMeta = '<meta name="vibecue-bug-api" content="/api/bug">'

function send(res, status, body, type = 'application/json; charset=utf-8') {
  if (res.destroyed) return
  res.writeHead(status, {'Content-Type':type})
  res.end(typeof body === 'object' && !Buffer.isBuffer(body) ? JSON.stringify(body) : body)
}

async function serveSite(path, res) {
  if (path === '/') path = '/index.html'
  // Raw allowlisted paths only. No traversal, hidden files, directory
  // listings or file aliases. The server and .env are never web assets.
  if (path !== '/index.html' && !/^\/(?:[\w-]+\.(?:js|css)|data\/[\w-]+(?:\.en)?\.js|assets\/(?:flows\/|tools\/)?[\w-]+\.(?:svg|webp|png))$/.test(path)) {
    return send(res,404,{error:'not_found'})
  }
  const filename = join(root, path.slice(1))
  try {
    if (await realpath(filename) !== filename) return send(res,404,{error:'not_found'})
    let body = await readFile(filename)
    if (path === '/index.html') body = body.toString('utf8').replace('</head>', apiMeta + '</head>')
    send(res,200,body,types[extname(filename)])
  } catch {
    send(res,404,{error:'not_found'})
  }
}

async function readBody(req, res) {
  const chunks = []
  let size = 0
  if (Number(req.headers['content-length']) <= maxBytes || !req.headers['content-length']) {
    for await (const chunk of req.iterator({destroyOnReturn:false})) {
      size += chunk.length
      if (size > maxBytes) break
      chunks.push(chunk)
    }
    if (size <= maxBytes) {
      try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { return null }
    }
  }
  req.resume()
  send(res,413,{error:'too_large'})
}

// Bind only to loopback. A cross-site page must not spend the user's key.
export function createBugServer({key='', model='', request=fetch, timeout=30000} = {}) {
  const available = Boolean(key.trim() && model.trim())
  let calls = []
  let active = 0
  return createServer({requestTimeout:15000, headersTimeout:10000}, async (req, res) => {
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")
    const {host,origin} = req.headers
    const port = req.socket.localPort
    const suffix = port === 80 ? '' : ':' + port
    if (!['127.0.0.1'+suffix, 'localhost'+suffix].includes(host)) return send(res,403,{error:'forbidden'})
    const path = req.url.split('?')[0]
    if (!path.startsWith('/api/')) {
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res,405,{error:'method_not_allowed'})
      return serveSite(path,res)
    }
    if ((origin !== undefined || req.method === 'POST') && origin !== 'http://' + host) return send(res,403,{error:'forbidden'})
    if (req.headers['sec-fetch-site'] && !['same-origin','none'].includes(req.headers['sec-fetch-site'])) {
      return send(res,403,{error:'forbidden'})
    }
    if (path === '/api/bug/status' && req.method === 'GET') return send(res,200,{available})
    if (path !== '/api/bug/review') return send(res,404,{error:'not_found'})
    if (req.method !== 'POST') return send(res,405,{error:'method_not_allowed'})
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return send(res,415,{error:'invalid_request'})
    if (!available) return send(res,503,{error:'unavailable'})
    let data
    try { data = await readBody(req,res) } catch { return send(res,400,{error:'invalid_request'}) }
    if (res.writableEnded || res.destroyed) return
    const input = publicSummary(data,key)
    if (input.error) return send(res,400,input)
    const now = Date.now()
    calls = calls.filter(time => now - time < 60000)
    if (active >= 2 || calls.length >= 10) return send(res,429,{error:'busy'})
    calls.push(now)
    active++
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    res.once('close', () => controller.abort())
    try {
      const {status,body} = await reviewBug(input, {key,model,request,signal:controller.signal})
      if (controller.signal.aborted) return send(res,504,{error:'timeout'})
      send(res,status,body)
    } catch {
      if (controller.signal.aborted) return send(res,504,{error:'timeout'})
      send(res,502,{error:'upstream'})
    } finally {
      clearTimeout(timer)
      active--
    }
  })
}

if (import.meta.main) {
  try { process.loadEnvFile(join(root,'.env')) } catch (error) {
    if (error.code !== 'ENOENT') console.warn('Unable to load local model settings.')
  }
  const port = Number(process.env.PORT || 5173)
  const server = createBugServer({
    key:process.env.DEEPSEEK_API_KEY?.trim(),
    model:process.env.DEEPSEEK_MODEL?.trim(),
  })
  server.listen(port, '127.0.0.1', () => {
    console.log('VibeCue http://127.0.0.1:' + server.address().port + '/')
  })
}
