import { useCallback } from 'react'
import { useReviewContext, ACTIONS } from '../context/ReviewContext'
import { streamCodeReview, parseReviewJSON } from '../services/geminiService'

/**
 * Primary review orchestration hook.
 * Triggers Gemini streaming and manages dispatch lifecycle.
 */
export function useReview() {
  const { state, dispatch, setCode, setLanguage, setActiveTab, reset } = useReviewContext()

  const startReview = useCallback(async () => {
    if (!state.code.trim()) return

    dispatch({ type: ACTIONS.REVIEW_START })

    await streamCodeReview({
      code: state.code,
      language: state.language,

      onChunk: (accumulated) => {
        dispatch({ type: ACTIONS.REVIEW_STREAM, payload: accumulated })
      },

      onComplete: (finalRaw) => {
        const { data, error } = parseReviewJSON(finalRaw)
        if (error || !data) {
          dispatch({
            type: ACTIONS.REVIEW_ERROR,
            payload: error ?? 'Failed to parse AI response.',
          })
        } else {
          dispatch({ type: ACTIONS.REVIEW_SUCCESS, payload: data })
        }
      },

      onError: (err) => {
        dispatch({
          type: ACTIONS.REVIEW_ERROR,
          payload: err.message ?? 'An unexpected error occurred.',
        })
      },
    })
  }, [state.code, state.language, dispatch])

  const filteredIssues = useCallback(() => {
    if (!state.result?.issues) return []
    if (state.activeTab === 'all') return state.result.issues
    return state.result.issues.filter((i) => i.severity === state.activeTab)
  }, [state.result, state.activeTab])

  return {
    // State
    code: state.code,
    language: state.language,
    status: state.status,
    result: state.result,
    error: state.error,
    rawStream: state.rawStream,
    activeTab: state.activeTab,

    // Derived
    isLoading: state.status === 'loading' || state.status === 'streaming',
    isSuccess: state.status === 'success',
    isError: state.status === 'error',
    isIdle: state.status === 'idle',
    filteredIssues: filteredIssues(),

    // Actions
    startReview,
    setCode,
    setLanguage,
    setActiveTab,
    reset,
  }
}
