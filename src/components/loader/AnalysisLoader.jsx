import { motion, AnimatePresence } from 'framer-motion'
import { loaderContainer, loaderRing, loaderRingReverse, glowPulse } from '../../animations/variants'

const STAGES = [
  { id: 0, label: 'Parsing syntax tree', icon: '⟳', delay: 0 },
  { id: 1, label: 'Analyzing control flow', icon: '◈', delay: 0.6 },
  { id: 2, label: 'Detecting vulnerabilities', icon: '⬡', delay: 1.2 },
  { id: 3, label: 'Profiling performance', icon: '◇', delay: 1.8 },
  { id: 4, label: 'Generating recommendations', icon: '✦', delay: 2.4 },
]

export default function AnalysisLoader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          variants={loaderContainer}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-900/95 backdrop-blur-xl"
        >
          {/* Ambient background orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              variants={glowPulse}
              animate="animate"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
            />
            <motion.div
              variants={glowPulse}
              animate="animate"
              style={{ animationDelay: '1.5s', background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
              className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full"
            />
          </div>

          {/* Main ring assembly */}
          <div className="relative flex items-center justify-center w-36 h-36 mb-10">
            {/* Outer ring */}
            <motion.div
              variants={loaderRing}
              animate="animate"
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent 70%, rgba(139,92,246,0.8) 100%)',
                mask: 'radial-gradient(transparent 60%, black 61%)',
                WebkitMask: 'radial-gradient(transparent 60%, black 61%)',
              }}
            />

            {/* Middle ring (reverse) */}
            <motion.div
              variants={loaderRingReverse}
              animate="animate"
              className="absolute inset-4 rounded-full"
              style={{
                background: 'conic-gradient(from 180deg, transparent 70%, rgba(6,182,212,0.7) 100%)',
                mask: 'radial-gradient(transparent 55%, black 56%)',
                WebkitMask: 'radial-gradient(transparent 55%, black 56%)',
              }}
            />

            {/* Inner pulse dot */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-5 h-5 rounded-full bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.8)]"
            />
          </div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-lg font-semibold text-zinc-100 mb-1 tracking-tight">
              Analyzing your code
            </h2>
            <p className="text-sm text-zinc-500">
              DevLens is performing a deep inspection
            </p>
          </motion.div>

          {/* Stage indicators */}
          <div className="flex flex-col gap-2.5 w-72">
            {STAGES.map((stage) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: stage.delay, duration: 0.4, ease: 'easeOut' }}
                className="flex items-center gap-3"
              >
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{
                    delay: stage.delay,
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-5 h-5 flex items-center justify-center flex-shrink-0"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500/80" />
                </motion.div>

                <div className="flex-1 h-px bg-gradient-to-r from-violet-500/20 to-transparent">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: stage.delay + 0.1, duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-violet-500/60 to-cyan-500/30 origin-left"
                  />
                </div>

                <span className="text-xs text-zinc-500 font-mono flex-shrink-0">
                  {stage.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Scan line overlay */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ y: ['0%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
