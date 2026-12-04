import express from 'express'
import path from 'node:path'
import fs from 'node:fs'

import { handler as subscriptionHandler } from '../functions/subscription'
import { handler as pluginHandler } from '../functions/plugin'

import { handler as subscriptionHandlerV2 } from '../functions/v2-subscription-eo'
import { handler as pluginHandlerV2 } from '../functions/v2-plugin-eo'

console.log('[INIT] Node.js:', process.version)
console.log('[INIT] PORT env:', process.env.PORT)

process.on('uncaughtException', err => {
  console.error('[CRASH] uncaughtException:', err.message)
  console.error(err.stack)
})
process.on('unhandledRejection', reason => {
  console.error('[CRASH] unhandledRejection:', reason)
})
process.on('exit', code => {
  console.log('[EXIT] Process exit with code:', code)
})
process.on('SIGTERM', () => {
  console.log('[SIGNAL] SIGTERM received, shutting down')
  process.exit(0)
})

process.env.IN_EDGE_ONE = true

const app = express()

const notFoundFilePath = path.join('included_files', '404.html')
const notFoundFile = (() => {
  if (!fs.existsSync(notFoundFilePath)) {
    return null
  }
  return fs.readFileSync(notFoundFilePath).toString()
})()

const favIconFilePath = path.join('included_files', 'favicon.ico')
const favIconFile = (() => {
  if (!fs.existsSync(favIconFilePath)) {
    return null
  }
  return fs.readFileSync(favIconFilePath)
})()

async function callHandler(handler, req, res) {
  const baseUrl = process.env.BASE_URL || process.env.URL || 'https://music.cwo.cc.cd'
  const event = {
    httpMethod: req.method,
    host: req.hostname,
    path: req.path,
    protocol: req.protocol,
    baseUrl: baseUrl,
    rawUrl: req.originalUrl,
    queryStringParameters: req.query,
    headers: req.headers,
  }
  const result = await handler(event, {})
  if (result.headers) {
    Object.entries(result.headers).forEach(([k, v]) => res.set(k, v))
  }
  res.status(result.statusCode).send(result.body)
}

app.use((req, res, next) => {
  console.log(`[REQ] ${req.method} ${req.path}`)
  next()
})

app.get(['/api/v2/subscription', '/api/v2/subscription.json'], (req, res, next) => callHandler(subscriptionHandlerV2, req, res).catch(next))

app.get('/v2/plugins/:plugin', (req, res, next) => callHandler(pluginHandlerV2, req, res).catch(next))

app.get(['/api/subscription', '/api/subscription.json', '/v1/api/subscription', '/v1/api/subscription.json'], (req, res, next) => callHandler(subscriptionHandler, req, res).catch(next))

app.get(['/plugins/:plugin', '/plugin/:plugin', '/v1/plugins/:plugin', '/v1/plugin/:plugin'], (req, res, next) => callHandler(pluginHandler, req, res).catch(next))

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }))

app.get('/favicon.ico', (req, res) => res.send(favIconFile))

app.use((req, res) => {
  notFoundFile ? res.status(404).send(notFoundFile) : res.status(404).json({ error: 'Not Found' })
})

app.use((err, req, res, next) => {
  console.error('[ERR]', err.message)
  res.status(500).json({ error: 'Internal server error' })
})

export default app
