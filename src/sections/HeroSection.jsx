import { motion } from 'framer-motion'
import { Scan, ArrowDown, ShieldCheck, Zap, Bug, Sparkles } from 'lucide-react'
import { staggerContainer, staggerItem, glowPulse } from '../animations/variants'
import { cn } from '../utils/cn'

const FEATURES = [
  { icon: Bug, label: 'Bug Detection', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  { icon: ShieldCheck, label: 'Security Audits', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  { icon: Zap, label: 'Performance', color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
  { icon: Sparkles, label: 'Code Quality', color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
]

export default function HeroSection() {
  function scrollToEditor() {
    document.getElementById('editor-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-6 py-12 text-center">
      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <span className={cn(
          'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium',
          'bg-violet-500/10 border border-violet-500/25 text-violet-300',
          'backdrop-blur-sm',
        )}>
          <motion.span
            variants={glowPulse}
            animate="animate"
            className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.8)]"
          />
          Powered by Gemini 2.0 Flash · Free to use
        </span>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mb-6"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-4">
          <span className="gradient-text">Your Code,</span>
          <br />
          <span className="gradient-text-purple">Reviewed by AI.</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed mt-6">
          DevLens performs senior-engineer-level analysis — catching bugs,
          security vulnerabilities, and performance issues before they hit production.
        </p>
      </motion.div>

      {/* Feature pills */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center justify-center gap-2 mb-12"
      >
        {FEATURES.map(({ icon: Icon, label, color, bg, border }) => (
          <motion.div
            key={label}
            variants={staggerItem}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium',
              'border backdrop-blur-sm',
              bg, border, color,
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <button
          type="button"
          onClick={scrollToEditor}
          className={cn(
            'group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-sm font-semibold',
            'bg-violet-600 hover:bg-violet-500 text-white',
            'shadow-[0_0_40px_rgba(139,92,246,0.35)] hover:shadow-[0_0_60px_rgba(139,92,246,0.55)]',
            'border border-violet-400/30 hover:border-violet-400/50',
            'transition-all duration-300 ease-out',
          )}
        >
          <Scan className="w-4 h-4" />
          Start Reviewing Code
          <span className="text-violet-300/60 group-hover:text-violet-300/90 transition-colors text-xs font-normal">
            Free · No signup
          </span>
        </button>

        <motion.button
          type="button"
          onClick={scrollToEditor}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-400 transition-colors mt-2"
        >
          <ArrowDown className="w-3.5 h-3.5" />
          Paste your code below
        </motion.button>
      </motion.div>

      {/* Decorative bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface-900 to-transparent pointer-events-none" />
    </section>
  )
}
