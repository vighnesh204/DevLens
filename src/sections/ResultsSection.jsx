import { AnimatePresence, motion } from 'framer-motion'
import { useReview } from '../hooks/useReview'
import FeedbackPanel from '../components/feedback/FeedbackPanel'
import { fadeUp } from '../animations/variants'

export default function ResultsSection() {
  const {
    status, result, rawStream, error,
    activeTab, filteredIssues,
    setActiveTab, reset,
  } = useReview()

  const visible = status === 'streaming' || status === 'success' || status === 'error'

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key="results-section"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: 20 }}
          className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24"
          id="results-section"
        >
          {/* Section label */}
          <div className="flex items-center gap-3 mb-6 mt-10">
            <div className="flex items-center gap-2">
              <div className={[
                'w-1.5 h-1.5 rounded-full',
                status === 'streaming' ? 'bg-cyan-400 animate-pulse' :
                status === 'success'   ? 'bg-emerald-400' :
                status === 'error'     ? 'bg-red-400' : 'bg-zinc-600',
              ].join(' ')} />
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                {status === 'streaming' ? 'Streaming Analysis' :
                 status === 'success'   ? 'Review Results' :
                 status === 'error'     ? 'Analysis Failed' : 'Results'}
              </span>
            </div>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <FeedbackPanel
            result={result}
            rawStream={rawStream}
            status={status}
            error={error}
            activeTab={activeTab}
            filteredIssues={filteredIssues}
            onTabChange={setActiveTab}
            onReset={reset}
          />
        </motion.section>
      )}
    </AnimatePresence>
  )
}
