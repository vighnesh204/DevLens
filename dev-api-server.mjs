/**
 * dev-api-server.mjs
 *
 * Zero-dependency local development server that serves api/review.js
 * using Node's built-in `http` module.
 *
 * Why this exists:
 *   `npm run dev` starts only the Vite frontend. Vite has no knowledge of
 *   the /api directory — that is a Vercel runtime concept. This server fills
 *   that gap locally so you don't need the Vercel CLI.
 *
 * Usage:
 *   Terminal 1 → npm run dev        (Vite frontend on :5173)
 *   Terminal 2 → npm run dev:api    (this server on :3001)
 *
 *   Vite's proxy config forwards every /api/* request from :5173 to :3001,
 *   so the browser never sees this port directly.
 *
 * Requirements:
 *   Node.js ≥ 20.6  (for --env-file flag used in the dev:api npm script)
 */

import http from 'http'
import handler from './api/review.js'

const PORT = 3001

// ─── Shim Vercel-style res methods onto Node's http.ServerResponse ────────────
//
// api/review.js uses Express-style:
//   res.status(400).json({ error: '...' })
//   res.setHeader(...)  ← already native
//   res.write(...)      ← already native
//   res.end()           ← already native
//   res.flushHeaders()  ← already native
//
// Only .status() and .json() need to be added.
//
function augmentResponse(res) {
  // res.status(code) — sets statusCode and returns res for chaining
  res.status = function (code) {
    this.statusCode = code
    return this
  }

  // res.json(data) — serialises to JSON, sets content-type, ends response
  res.json = function (data) {
    if (!this.headersSent) {
      this.setHeader('Content-Type', 'application/json; charset=utf-8')
    }
    this.end(JSON.stringify(data))
    return this
  }

  return res
}

// ─── Server ───────────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  augmentResponse(res)

  // CORS headers — allow the Vite dev server origin
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  // Only route POST /api/review — 404 everything else
  if (req.method !== 'POST' || req.url !== '/api/review') {
    res.status(404).json({ error: `No local route for ${req.method} ${req.url}` })
    return
  }

  // Collect request body and parse JSON (Vercel does this automatically;
  // we replicate that behaviour here by setting req.body before calling the handler)
  let raw = ''
  req.on('data', (chunk) => { raw += chunk.toString() })
  req.on('end', async () => {
    try {
      req.body = JSON.parse(raw || '{}')
    } catch {
      req.body = {}
    }

    try {
      await handler(req, res)
    } catch (err) {
      console.error('[DevLens API] Unhandled handler error:', err)
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal server error' })
      } else {
        // SSE stream already started — write an error event and close
        res.write(`data: [ERROR] ${encodeURIComponent('Internal server error')}\n\n`)
        res.end()
      }
    }
  })
})

server.listen(PORT, () => {
  console.log(`\n[DevLens API] Local dev server running on http://localhost:${PORT}`)
  console.log('[DevLens API] Vite proxy: http://localhost:5173/api → http://localhost:3001/api')
  console.log('[DevLens API] GEMINI_API_KEY loaded:', process.env.GEMINI_API_KEY ? '✓' : '✗ (missing!)\n')
})
