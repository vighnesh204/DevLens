import { createContext, useContext, useReducer, useCallback } from 'react'

// ─── State Shape ─────────────────────────────────────────────
const initialState = {
  // Editor
  code: '',
  language: 'javascript',

  // Review lifecycle
  status: 'idle',       // 'idle' | 'loading' | 'streaming' | 'success' | 'error'
  rawStream: '',        // Accumulated raw text from Gemini stream

  // Parsed result
  result: null,         // Parsed review JSON object
  error: null,          // Error message string

  // UI state
  activeTab: 'all',     // Filter tab: 'all' | 'critical' | 'warning' | 'suggestion' | 'positive'
}

// ─── Action Types ─────────────────────────────────────────────
export const ACTIONS = {
  SET_CODE: 'SET_CODE',
  SET_LANGUAGE: 'SET_LANGUAGE',
  REVIEW_START: 'REVIEW_START',
  REVIEW_STREAM: 'REVIEW_STREAM',
  REVIEW_SUCCESS: 'REVIEW_SUCCESS',
  REVIEW_ERROR: 'REVIEW_ERROR',
  REVIEW_RESET: 'REVIEW_RESET',
  SET_ACTIVE_TAB: 'SET_ACTIVE_TAB',
}

// ─── Reducer ─────────────────────────────────────────────────
function reviewReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_CODE:
      return { ...state, code: action.payload }

    case ACTIONS.SET_LANGUAGE:
      return { ...state, language: action.payload }

    case ACTIONS.REVIEW_START:
      return {
        ...state,
        status: 'loading',
        rawStream: '',
        result: null,
        error: null,
      }

    case ACTIONS.REVIEW_STREAM:
      return {
        ...state,
        status: 'streaming',
        rawStream: action.payload,
      }

    case ACTIONS.REVIEW_SUCCESS:
      return {
        ...state,
        status: 'success',
        result: action.payload,
        rawStream: '',
        activeTab: 'all',
      }

    case ACTIONS.REVIEW_ERROR:
      return {
        ...state,
        status: 'error',
        error: action.payload,
        rawStream: '',
      }

    case ACTIONS.REVIEW_RESET:
      return {
        ...initialState,
        code: state.code,
        language: state.language,
      }

    case ACTIONS.SET_ACTIVE_TAB:
      return { ...state, activeTab: action.payload }

    default:
      return state
  }
}

// ─── Context ─────────────────────────────────────────────────
const ReviewContext = createContext(null)

// ─── Provider ────────────────────────────────────────────────
export function ReviewProvider({ children }) {
  const [state, dispatch] = useReducer(reviewReducer, initialState)

  const setCode = useCallback((code) => {
    dispatch({ type: ACTIONS.SET_CODE, payload: code })
  }, [])

  const setLanguage = useCallback((lang) => {
    dispatch({ type: ACTIONS.SET_LANGUAGE, payload: lang })
  }, [])

  const setActiveTab = useCallback((tab) => {
    dispatch({ type: ACTIONS.SET_ACTIVE_TAB, payload: tab })
  }, [])

  const reset = useCallback(() => {
    dispatch({ type: ACTIONS.REVIEW_RESET })
  }, [])

  return (
    <ReviewContext.Provider value={{ state, dispatch, setCode, setLanguage, setActiveTab, reset }}>
      {children}
    </ReviewContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────
export function useReviewContext() {
  const ctx = useContext(ReviewContext)
  if (!ctx) {
    throw new Error('useReviewContext must be used within a ReviewProvider')
  }
  return ctx
}
