import { cn } from '../../utils/cn'

const severityConfig = {
  critical: 'bg-red-500/10 text-red-400 border-red-500/20',
  warning:  'bg-amber-500/10 text-amber-400 border-amber-500/20',
  suggestion: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  positive: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  info:     'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
}

const categoryConfig = {
  bug:             'bg-red-500/10 text-red-300 border-red-500/15',
  performance:     'bg-orange-500/10 text-orange-300 border-orange-500/15',
  security:        'bg-amber-500/10 text-amber-300 border-amber-500/15',
  style:           'bg-zinc-500/10 text-zinc-300 border-zinc-500/15',
  maintainability: 'bg-blue-500/10 text-blue-300 border-blue-500/15',
  'best-practice': 'bg-violet-500/10 text-violet-300 border-violet-500/15',
}

export function SeverityBadge({ severity, className }) {
  const label = severity ? severity.charAt(0).toUpperCase() + severity.slice(1) : 'Unknown'
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold',
        'border tracking-wide uppercase',
        severityConfig[severity] ?? severityConfig.info,
        className,
      )}
    >
      {label}
    </span>
  )
}

export function CategoryBadge({ category, className }) {
  const label = category
    ? category.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : 'General'
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium',
        'border tracking-wide',
        categoryConfig[category] ?? categoryConfig.style,
        className,
      )}
    >
      {label}
    </span>
  )
}

export function ScoreBadge({ score, className }) {
  const color =
    score >= 80 ? 'text-emerald-400' :
    score >= 60 ? 'text-amber-400' :
    score >= 40 ? 'text-orange-400' :
                  'text-red-400'
  return (
    <span className={cn('font-bold font-mono tabular-nums', color, className)}>
      {score ?? '—'}
    </span>
  )
}

export default SeverityBadge
