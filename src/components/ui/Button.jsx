import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const variants = {
  primary: [
    'bg-brand-purple hover:bg-violet-500 text-white',
    'shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]',
    'border border-violet-500/30 hover:border-violet-400/50',
  ].join(' '),

  secondary: [
    'bg-surface-700 hover:bg-surface-600 text-zinc-200',
    'border border-white/[0.08] hover:border-white/[0.14]',
  ].join(' '),

  ghost: [
    'bg-transparent hover:bg-white/[0.05] text-zinc-400 hover:text-zinc-200',
    'border border-transparent hover:border-white/[0.08]',
  ].join(' '),

  danger: [
    'bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300',
    'border border-red-500/20 hover:border-red-500/40',
  ].join(' '),

  cyan: [
    'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300',
    'border border-cyan-500/20 hover:border-cyan-500/40',
    'shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]',
  ].join(' '),
}

const sizes = {
  xs: 'h-7 px-3 text-xs gap-1.5',
  sm: 'h-8 px-3.5 text-xs gap-1.5',
  md: 'h-9 px-4 text-sm gap-2',
  lg: 'h-10 px-5 text-sm gap-2',
  xl: 'h-12 px-6 text-base gap-2.5',
}

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className,
  loading = false,
  disabled = false,
  icon,
  iconRight,
  ...props
}, ref) => {
  const isDisabled = disabled || loading

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: isDisabled ? 1 : 0.97 }}
      whileHover={{ scale: isDisabled ? 1 : 1.02 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      disabled={isDisabled}
      className={cn(
        'relative inline-flex items-center justify-center font-medium rounded-lg',
        'transition-all duration-200 ease-out cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
        'select-none',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      )}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-3.5 w-3.5 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {!loading && icon && <span className="flex-shrink-0">{icon}</span>}
      {children && <span>{children}</span>}
      {!loading && iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </motion.button>
  )
})

Button.displayName = 'Button'
export default Button
