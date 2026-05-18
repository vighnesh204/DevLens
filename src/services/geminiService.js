import { GoogleGenerativeAI } from '@google/generative-ai'
import { buildReviewPrompt } from '../utils/promptBuilder'

/**
 * Streams a code review from Gemini 1.5 Flash.
 *
 * @param {string} code - Source code to review
 * @param {string} language - Programming language identifier
 * @param {(chunk: string) => void} onChunk - Called with each streamed text chunk
 * @param {() => void} onComplete - Called when streaming finishes
 * @param {(error: Error) => void} onError - Called on error
 * @returns {Promise<void>}
 */
export async function streamCodeReview({ code, language, onChunk, onComplete, onError }) {
  const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim()
  
  if (!apiKey) {
    onError(new Error('Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.'))
    return
  }

  if (!code || code.trim().length < 5) {
    onError(new Error('Please paste some code to review.'))
    return
  }

  try {
    console.log('[DevLens Debug] Key length:', import.meta.env.VITE_GEMINI_API_KEY ? import.meta.env.VITE_GEMINI_API_KEY.trim().length : 0);
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-flash-latest',
      generationConfig: {
        temperature: 0.2,
        topP: 0.8,
        maxOutputTokens: 8192,
      }
    })

    const prompt = buildReviewPrompt(code, language)

    const result = await model.generateContentStream(prompt)

    let accumulated = ''

    for await (const chunk of result.stream) {
      try {
        const text = chunk.text()
        if (text) {
          accumulated += text
          onChunk(accumulated)
        }
      } catch (chunkErr) {
        console.warn('[DevLens] Stream chunk skipped (possibly due to safety filter):', chunkErr)
      }
    }

    onComplete(accumulated)
  } catch (err) {
    console.error('[DevLens] Gemini API error:', err)

    if (err.message?.includes('API_KEY_INVALID') || err.message?.toLowerCase().includes('api key not valid') || err.status === 400) {
      onError(new Error('Invalid API key. Please check your VITE_GEMINI_API_KEY in .env and ensure there are no extra quotes or spaces.'))
    } else if (err.message?.includes('SAFETY')) {
      onError(new Error('The code triggered a safety filter. Please try different content.'))
    } else if (err.message?.includes('RESOURCE_EXHAUSTED') || err.status === 429) {
      onError(new Error('API rate limit reached. Please wait a moment and try again.'))
    } else {
      onError(err)
    }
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
