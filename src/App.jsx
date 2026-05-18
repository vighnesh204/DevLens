import { AnimatePresence } from 'framer-motion'
import { ReviewProvider } from './context/ReviewContext'
import AppLayout from './layouts/AppLayout'
import HeroSection from './sections/HeroSection'
import EditorSection from './sections/EditorSection'
import ResultsSection from './sections/ResultsSection'
import AnalysisLoader from './components/loader/AnalysisLoader'
import { useReview } from './hooks/useReview'

/**
 * Inner component — consumes ReviewContext.
 * Separated so we can use useReview() which requires the Provider above it.
 */
function AppContent() {
  const { isLoading, status } = useReview()

  return (
    <AppLayout>
      {/* Cinematic loader overlay */}
      <AnimatePresence>
        {isLoading && <AnalysisLoader visible={isLoading} key="loader" />}
      </AnimatePresence>

      {/* Page sections */}
      <HeroSection />
      <EditorSection />
      <ResultsSection />

      {/* Footer */}
      <footer className="text-center py-10 px-6 border-t border-white/[0.05]">
        <p className="text-xs text-zinc-600">
          DevLens — AI Code Reviewer · Built with Gemini 2.0 Flash · React · Monaco Editor
        </p>
        <p className="text-xs text-zinc-700 mt-1">
          Add your{' '}
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-500/70 hover:text-violet-400 transition-colors underline underline-offset-2"
          >
            Gemini API key
          </a>
          {' '}to{' '}
          <code className="font-mono text-zinc-500 bg-surface-700 px-1 py-0.5 rounded text-[11px]">
            .env
          </code>
          {' '}to activate
        </p>
      </footer>
    </AppLayout>
  )
}

export default function App() {
  return (
    <ReviewProvider>
      <AppContent />
    </ReviewProvider>
  )
}
