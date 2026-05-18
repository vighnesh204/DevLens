import { cn } from '../../utils/cn'
import { CheckCircle, AlertTriangle, XCircle, Info, Lightbulb } from 'lucide-react'

const STATUS_CONFIG = {
  idle:      { label: 'Ready', dot: 'bg-zinc-600', text: 'text-zinc-500' },
  loading:   { label: 'Analyzing...', dot: 'bg-amber-400 animate-pulse', text: 'text-amber-400' },
  streaming: { label: 'Streaming', dot: 'bg-cyan-400 animate-pulse', text: 'text-cyan-400' },
  success:   { label: 'Review complete', dot: 'bg-emerald-400', text: 'text-emerald-400' },
  error:     { label: 'Error', dot: 'bg-red-400', text: 'text-red-400' },
}

export default function StatusBar({ status, result, language, className }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.idle

  return (
    <div
      className={cn(
        'flex items-center justify-between px-4 h-8',
        'border-t border-white/[0.06] bg-surface-900/60',
        'text-xs font-mono',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        {/* Status dot */}
        <div className="flex items-center gap-1.5">
          <div className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />
          <span className={cn(cfg.text)}>{cfg.label}</span>
        </div>

        {/* Language */}
        {language && (
          <span className="text-zinc-600">{language}</span>
        )}
      </div>

      {/* Result stats */}
      {result && (
        <div className="flex items-center gap-3 text-zinc-600">
          {result.stats?.critical > 0 && (
            <span className="flex items-center gap-1 text-red-400/70">
              <XCircle className="w-3 h-3" />
              {result.stats.critical}
            </span>
          )}
          {result.stats?.warnings > 0 && (
            <span className="flex items-center gap-1 text-amber-400/70">
              <AlertTriangle className="w-3 h-3" />
              {result.stats.warnings}
            </span>
          )}
          {result.stats?.suggestions > 0 && (
            <span className="flex items-center gap-1 text-violet-400/70">
              <Lightbulb className="w-3 h-3" />
              {result.stats.suggestions}
            </span>
          )}
          {result.stats?.positives > 0 && (
            <span className="flex items-center gap-1 text-emerald-400/70">
              <CheckCircle className="w-3 h-3" />
              {result.stats.positives}
            </span>
          )}
          {result.score != null && (
            <span className="text-zinc-500">
              Score: <span className={cn(
                'font-semibold',
                result.score >= 80 ? 'text-emerald-400' :
                result.score >= 60 ? 'text-amber-400' : 'text-red-400'
              )}>{result.score}/100</span>
            </span>
          )}
        </div>
      )}
    </div>
  )
}
