import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldAlert, Zap, Bug, Sparkles, CheckCircle2,
  AlertTriangle, XCircle, Lightbulb, Code2, BarChart3,
  RefreshCw
} from 'lucide-react'
import { staggerContainer, staggerItem, panelSlideUp, fadeUp } from '../../animations/variants'
import IssueCard from './IssueCard'
import { ScoreBadge } from '../ui/Badge'
import GlassCard from '../ui/GlassCard'
import Separator from '../ui/Separator'
import Button from '../ui/Button'
import StreamingText from './StreamingText'
import { cn } from '../../utils/cn'

const TABS = [
  { id: 'all',        label: 'All',         icon: BarChart3     },
  { id: 'critical',   label: 'Critical',    icon: XCircle       },
  { id: 'warning',    label: 'Warnings',    icon: AlertTriangle },
  { id: 'suggestion', label: 'Suggestions', icon: Lightbulb     },
  { id: 'positive',   label: 'Strengths',   icon: CheckCircle2  },
]

const CATEGORY_ICONS = {
  bug:             Bug,
  security:        ShieldAlert,
  performance:     Zap,
  style:           Sparkles,
  maintainability: Code2,
  'best-practice': CheckCircle2,
}

function ScoreRing({ score }) {
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const pct = Math.max(0, Math.min(100, score ?? 0))
  const offset = circumference * (1 - pct / 100)

  const color =
    pct >= 80 ? '#10B981' :
    pct >= 60 ? '#F59E0B' :
    pct >= 40 ? '#F97316' :
               '#EF4444'

  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        <motion.circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      </svg>
      <div className="text-center">
        <div className={cn('text-3xl font-extrabold font-mono tracking-tighter',
          pct >= 80 ? 'text-emerald-400' :
          pct >= 60 ? 'text-amber-400' :
          pct >= 40 ? 'text-orange-400' : 'text-red-400'
        )}>
          {pct}
        </div>
        <div className="text-[10px] text-zinc-500 font-medium">/100</div>
      </div>
    </div>
  )
}

export default function FeedbackPanel({
  result,
  rawStream,
  status,
  activeTab,
  filteredIssues,
  onTabChange,
  onReset,
}) {
  const isStreaming = status === 'streaming'
  const isSuccess  = status === 'success'
  const isError    = status === 'error'

  const tabCount = (tab) => {
    if (!result?.issues) return 0
    if (tab === 'all') return result.issues.length
    return result.issues.filter((i) => i.severity === tab).length
  }

  if (!isStreaming && !isSuccess && !isError) return null

  return (
    <motion.section
      variants={panelSlideUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full"
      id="results"
    >
      {/* Streaming state — high-tech scanning preview */}
      {isStreaming && (
        <GlassCard className="mb-6 border-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-800/90 pointer-events-none z-10" />
          <div className="relative z-20">
            <div className="flex items-center gap-3 mb-4 border-b border-cyan-500/20 pb-3">
              <div className="relative flex items-center justify-center w-6 h-6">
                <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-full animate-ping" />
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>
              <span className="text-sm font-semibold tracking-wider text-cyan-400 uppercase">Receiving Telemetry</span>
            </div>
            <div className="h-40 overflow-hidden relative">
               <StreamingText text={rawStream} speed={12} className="text-cyan-300/70" />
            </div>
          </div>
        </GlassCard>
      )}

      {/* Error state */}
      {isError && (
        <motion.div variants={fadeUp} className="mb-6">
          <GlassCard className="border-red-500/20 bg-red-500/5">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-red-300 mb-1">Analysis Failed</h3>
                <p className="text-xs text-zinc-400">Something went wrong. Check your API key in .env and try again.</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Success state */}
      {isSuccess && result && (
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">

          {/* ── Summary Header ── */}
          <motion.div variants={staggerItem}>
            <GlassCard padding={false}>
              <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* Score ring */}
                <ScoreRing score={result.score} />

                {/* Summary text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-violet-400/80 uppercase tracking-widest">
                      Code Review Complete
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    {result.summary}
                  </p>
                  {/* Stat pills */}
                  <div className="flex flex-wrap gap-2">
                    {result.stats?.critical > 0 && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                        <XCircle className="w-3 h-3" /> {result.stats.critical} Critical
                      </span>
                    )}
                    {result.stats?.warnings > 0 && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        <AlertTriangle className="w-3 h-3" /> {result.stats.warnings} Warnings
                      </span>
                    )}
                    {result.stats?.suggestions > 0 && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20">
                        <Lightbulb className="w-3 h-3" /> {result.stats.suggestions} Suggestions
                      </span>
                    )}
                    {result.stats?.positives > 0 && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" /> {result.stats.positives} Strengths
                      </span>
                    )}
                  </div>
                </div>

                {/* Reset button */}
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={onReset}
                  className="self-start sm:self-auto"
                >
                  New Review
                </Button>
              </div>

              {/* Highlights bar */}
              {result.highlights?.length > 0 && (
                <>
                  <Separator />
                  <div className="px-6 py-3 flex flex-wrap gap-2">
                    {result.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-400"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400/70" />
                        {h}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </GlassCard>
          </motion.div>

          {/* ── Refactored Snippet ── */}
          {result.refactoredSnippet && (
            <motion.div variants={staggerItem}>
              <GlassCard>
                <div className="flex items-center gap-2 mb-3">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-zinc-200">Suggested Refactor</h3>
                </div>
                <pre className="text-xs bg-surface-900/80 border border-cyan-500/10 rounded-lg p-4 overflow-x-auto font-mono text-cyan-300/80 leading-relaxed">
                  <code>{result.refactoredSnippet}</code>
                </pre>
              </GlassCard>
            </motion.div>
          )}

          {/* ── Issues section ── */}
          {result.issues?.length > 0 && (
            <motion.div variants={staggerItem}>
              {/* Tab bar */}
              <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-1 scrollbar-hide">
                {TABS.map((tab) => {
                  const count = tabCount(tab.id)
                  const Icon = tab.icon
                  const active = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onTabChange(tab.id)}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium',
                        'transition-all duration-200 whitespace-nowrap flex-shrink-0',
                        active
                          ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25'
                          : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.05] border border-transparent',
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                      {count > 0 && (
                        <span className={cn(
                          'ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold',
                          active ? 'bg-violet-500/20 text-violet-300' : 'bg-white/[0.07] text-zinc-500'
                        )}>
                          {count}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Issue cards */}
              <AnimatePresence mode="wait">
                {filteredIssues.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-zinc-600"
                  >
                    <CheckCircle2 className="w-8 h-8 mb-3 text-emerald-500/40" />
                    <p className="text-sm">No issues in this category</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeTab}
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-3"
                  >
                    {filteredIssues.map((issue, i) => (
                      <IssueCard key={issue.id ?? i} issue={issue} index={i} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.section>
  )
}
