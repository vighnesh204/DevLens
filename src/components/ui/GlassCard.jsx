import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

/**
 * Glass-morphic card surface.
 * Supports optional hover glow variant (purple | cyan | none).
 */
export default function GlassCard({
  children,
  className,
  glow = 'none',
  interactive = false,
  padding = true,
  ...props
}) {
  const glowMap = {
    purple: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.12),0_0_1px_rgba(139,92,246,0.3)]',
    cyan:   'hover:shadow-[0_0_40px_rgba(6,182,212,0.10),0_0_1px_rgba(6,182,212,0.25)]',
    red:    'hover:shadow-[0_0_40px_rgba(239,68,68,0.10),0_0_1px_rgba(239,68,68,0.2)]',
    amber:  'hover:shadow-[0_0_40px_rgba(245,158,11,0.10),0_0_1px_rgba(245,158,11,0.2)]',
    none:   '',
  }

  const Component = interactive ? motion.div : 'div'
  const motionProps = interactive
    ? { whileHover: { y: -2, scale: 1.005 }, transition: { duration: 0.2, ease: 'easeOut' } }
    : {}

  return (
    <Component
      className={cn(
        'rounded-xl border border-white/10 bg-slate-950/40 backdrop-blur-xl shadow-2xl',
        'transition-all duration-300',
        glowMap[glow] ?? '',
        padding && 'p-4',
        interactive && 'cursor-pointer',
        className,
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  )
}
