import { GoogleGenerativeAI } from '@google/generative-ai'
import { buildReviewPrompt } from '../src/utils/promptBuilder.js'

// ─── Constants ────────────────────────────────────────────────
const MAX_CODE_LENGTH = 15_000   // Free-tier safety ceiling
const MAX_LANG_LENGTH = 100

/**
 * POST /api/review
 * Body: { code: string, language: string }
 *
 * Streams Gemini output back to the client as Server-Sent Events (SSE).
 * Each event: "data: <encodeURIComponent(chunk)>\n\n"
 * Terminal event: "data: [DONE]\n\n"
 * Error event:    "data: [ERROR] <message>\n\n"
 */
export default async function handler(req, res) {
  // ── Method guard ─────────────────────────────────────────────
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }

  // ── Input validation ─────────────────────────────────────────
  const { code, language } = req.body ?? {}

  if (!code || typeof code !== 'string' || code.trim().length < 5) {
    res.status(400).json({ error: 'Please paste some code to review.' })
    return
  }

  if (code.length > MAX_CODE_LENGTH) {
    res.status(400).json({
      error: `Code exceeds the ${MAX_CODE_LENGTH.toLocaleString()}-character limit. Please trim your input.`,
    })
    return
  }

  if (!language || typeof language !== 'string' || language.trim().length === 0) {
    res.status(400).json({ error: 'Language is required.' })
    return
  }

  if (language.length > MAX_LANG_LENGTH) {
    res.status(400).json({ error: 'Invalid language value.' })
    return
  }

  // ── API key guard ─────────────────────────────────────────────
  const apiKey = (process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey) {
    res.status(500).json({ error: 'Server misconfiguration: GEMINI_API_KEY is not set.' })
    return
  }

  // ── SSE headers ───────────────────────────────────────────────
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('X-Accel-Buffering', 'no')   // Disable Nginx buffering on Vercel
  res.flushHeaders()

  // ── Gemini streaming ──────────────────────────────────────────
  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({
      model: 'gemini-flash-latest',
      generationConfig: {
        temperature: 0.2,
        topP: 0.8,
        maxOutputTokens: 8192,
      },
    })

    const prompt = buildReviewPrompt(code.trim(), language.trim())
    const result = await model.generateContentStream(prompt)

    for await (const chunk of result.stream) {
      try {
        const text = chunk.text()
        if (text) {
          // Encode to safely transmit newlines inside SSE data fields
          res.write(`data: ${encodeURIComponent(text)}\n\n`)
        }
      } catch (chunkErr) {
        // Skip safety-filtered chunks — same behaviour as original frontend code
        console.warn('[DevLens/api] Stream chunk skipped:', chunkErr?.message)
      }
    }

    res.write('data: [DONE]\n\n')
  } catch (err) {
    console.error('[DevLens/api] Gemini error:', err)

    let message = 'An unexpected error occurred. Please try again.'

    if (err.message?.includes('API_KEY_INVALID') || err.message?.toLowerCase().includes('api key not valid')) {
      message = 'Invalid API key configured on the server.'
    } else if (err.message?.includes('SAFETY')) {
      message = 'The code triggered a safety filter. Please try different content.'
    } else if (err.message?.includes('RESOURCE_EXHAUSTED') || err.status === 429) {
      message = 'API rate limit reached. Please wait a moment and try again.'
    }

    res.write(`data: [ERROR] ${encodeURIComponent(message)}\n\n`)
  } finally {
    res.end()
  }
}
