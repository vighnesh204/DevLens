/**
 * Streams a code review from the secure /api/review serverless function.
 * The Gemini API key never touches the browser — all SDK usage is server-side.
 *
 * Callback contract (unchanged from original):
 *   onChunk(accumulated: string)  — called with full accumulated text on each chunk
 *   onComplete(finalRaw: string)  — called once when the stream is finished
 *   onError(error: Error)         — called on any failure
 *
 * @param {string} code - Source code to review
 * @param {string} language - Programming language identifier
 * @param {(accumulated: string) => void} onChunk
 * @param {(finalRaw: string) => void} onComplete
 * @param {(error: Error) => void} onError
 * @returns {Promise<void>}
 */
export async function streamCodeReview({ code, language, onChunk, onComplete, onError }) {
  // ── Client-side pre-validation (mirrors server checks for fast feedback) ──
  if (!code || code.trim().length < 5) {
    onError(new Error('Please paste some code to review.'))
    return
  }

  // ── POST to serverless function ───────────────────────────────────────────
  let response
  try {
    response = await fetch('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, language }),
    })
  } catch (networkErr) {
    onError(new Error('Network error: could not reach the review service. Please check your connection.'))
    return
  }

  // ── Non-2xx: parse error JSON from server ─────────────────────────────────
  if (!response.ok) {
    let message = `Review service returned an error (${response.status}).`
    try {
      const body = await response.json()
      if (body?.error) message = body.error
    } catch (_) { /* response body may not be JSON */ }
    onError(new Error(message))
    return
  }

  // ── Read SSE stream ────────────────────────────────────────────────────────
  // Server sends:  "data: <encodeURIComponent(chunk)>\n\n"
  // Terminal:      "data: [DONE]\n\n"
  // Error:         "data: [ERROR] <encodeURIComponent(message)>\n\n"

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let accumulated = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })

      // SSE events are delimited by double newlines
      const events = buffer.split('\n\n')
      // Keep the last (possibly incomplete) segment in the buffer
      buffer = events.pop() ?? ''

      for (const event of events) {
        const line = event.trim()
        if (!line.startsWith('data: ')) continue

        const payload = line.slice('data: '.length)

        // ── Terminal signals ───────────────────────────────────────────
        if (payload === '[DONE]') {
          onComplete(accumulated)
          return
        }

        if (payload.startsWith('[ERROR] ')) {
          const message = decodeURIComponent(payload.slice('[ERROR] '.length))
          onError(new Error(message))
          return
        }

        // ── Normal chunk ───────────────────────────────────────────────
        try {
          const text = decodeURIComponent(payload)
          if (text) {
            accumulated += text
            onChunk(accumulated)   // identical contract: pass full accumulated string
          }
        } catch (decodeErr) {
          // Malformed URI component — skip chunk, same as original safety-filter handling
          console.warn('[DevLens] Stream chunk decode skipped:', decodeErr)
        }
      }
    }

    // Stream closed without an explicit [DONE] signal (edge case: connection drop
    // after all data was sent). Treat whatever we have as complete.
    if (accumulated) {
      onComplete(accumulated)
    }
  } catch (streamErr) {
    console.error('[DevLens] Stream read error:', streamErr)
    onError(streamErr instanceof Error ? streamErr : new Error(String(streamErr)))
  }
}

/**
 * Safely parse the accumulated JSON string from Gemini's stream.
 * Handles cases where the model wraps output in markdown fences.
 *
 * @param {string} raw - Raw text accumulated from stream
 * @returns {{ data: object|null, error: string|null }}
 */
export function parseReviewJSON(raw) {
  if (!raw || typeof raw !== 'string') {
    return { data: null, error: 'Empty response from AI.' }
  }

  let cleaned = raw.trim()

  // Strip markdown code fences if model ignores the instruction
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()

  // Find the first { and last } to extract valid JSON
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')

  if (start === -1 || end === -1) {
    return { data: null, error: 'Could not parse response. The AI returned unexpected output.' }
  }

  const jsonStr = cleaned.slice(start, end + 1)

  try {
    const data = JSON.parse(jsonStr)
    return { data, error: null }
  } catch (e) {
    return { data: null, error: `JSON parse error: ${e.message}` }
  }
}
