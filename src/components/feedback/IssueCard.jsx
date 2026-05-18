import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Code2, Wrench, Hash } from 'lucide-react'
import { SeverityBadge, CategoryBadge } from '../ui/Badge'
import { cn } from '../../utils/cn'
import { staggerItem } from '../../animations/variants'

const SEVERITY_GLOW = {
  critical:   'hover:border-red-500/30 hover:shadow-[0_4px_24px_rgba(239,68,68,0.08)]',
  warning:    'hover:border-amber-500/30 hover:shadow-[0_4px_24px_rgba(245,158,11,0.08)]',
  suggestion: 'hover:border-violet-500/30 hover:shadow-[0_4px_24px_rgba(139,92,246,0.08)]',
  positive:   'hover:border-emerald-500/30 hover:shadow-[0_4px_24px_rgba(16,185,129,0.08)]',
  info:       'hover:border-cyan-500/30 hover:shadow-[0_4px_24px_rgba(6,182,212,0.08)]',
}

const SEVERITY_ACCENT = {
  critical:   'bg-red-500',
  warning:    'bg-amber-500',
  suggestion: 'bg-violet-500',
  positive:   'bg-emerald-500',
  info:       'bg-cyan-500',
}

const SEVERITY_BORDER = {
  critical:   'border-l-red-500',
  warning:    'border-l-amber-500',
  suggestion: 'border-l-violet-500',
  positive:   'border-l-emerald-500',
  info:       'border-l-cyan-500',
}

export default function IssueCard({ issue, index }) {
  const [expanded, setExpanded] = useState(false)

  if (!issue) return null

  const hasCode = issue.codeSnippet || issue.fix

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={cn(
        'rounded-xl border border-white/[0.07] border-l-2 bg-slate-950/40 backdrop-blur-md',
        'transition-all duration-300 hover:shadow-lg',
        SEVERITY_GLOW[issue.severity] ?? SEVERITY_GLOW.info,
        SEVERITY_BORDER[issue.severity] ?? 'border-l-zinc-600'
      )}
    >
      {/* Header row */}
      <button
        type="button"
        onClick={() => hasCode && setExpanded((v) => !v)}
        className={cn(
          'w-full flex items-start gap-3 p-4 text-left',
          hasCode ? 'cursor-pointer' : 'cursor-default',
        )}
        aria-expanded={expanded}
      >
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <SeverityBadge severity={issue.severity} />
            <CategoryBadge category={issue.category} />
            {issue.line != null && (
              <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500 font-mono">
                <Hash className="w-3 h-3" />
                Line {issue.line}
              </span>
            )}
          </div>

          <h3 className="text-sm font-semibold text-zinc-100 leading-snug mb-1">
            {issue.title}
          </h3>

          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
            {issue.description}
          </p>
        </div>

        {/* Expand chevron */}
        {hasCode && (
          <ChevronDown
            className={cn(
              'w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5 transition-transform duration-300',
              expanded && 'rotate-180',
            )}
          />
        )}
      </button>

      {/* Expandable code section */}
      <AnimatePresence initial={false}>
        {expanded && hasCode && (
          <motion.div
            key="expand"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 border-t border-white/[0.05] pt-3 ml-3">
              {/* Full description */}
              <p className="text-xs text-zinc-400 leading-relaxed">
                {issue.description}
              </p>

              {/* Code snippet (the problem) */}
              {issue.codeSnippet && (
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Code2 className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">Problematic Code</span>
                  </div>
                  <pre className="text-xs bg-surface-900/80 border border-red-500/10 rounded-lg p-3 overflow-x-auto font-mono text-red-300/90 leading-relaxed">
                    <code>{issue.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Fix */}
              {issue.fix && (
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Wrench className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[11px] font-medium text-emerald-500/80 uppercase tracking-wider">Suggested Fix</span>
                  </div>
                  <pre className="text-xs bg-surface-900/80 border border-emerald-500/10 rounded-lg p-3 overflow-x-auto font-mono text-emerald-300/90 leading-relaxed">
                    <code>{issue.fix}</code>
                  </pre>
                </div>
              )}

              {/* Impact badge */}
              {issue.impact && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-zinc-600">Impact:</span>
                  <span className={cn(
                    'text-[11px] font-semibold uppercase tracking-wide',
                    issue.impact === 'critical' ? 'text-red-400' :
                    issue.impact === 'high' ? 'text-orange-400' :
                    issue.impact === 'medium' ? 'text-amber-400' : 'text-zinc-400'
                  )}>
                    {issue.impact}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
