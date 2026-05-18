import { cn } from '../../utils/cn'

export default function Separator({ className, vertical = false }) {
  return (
    <div
      className={cn(
        vertical
          ? 'w-px self-stretch bg-white/[0.07]'
          : 'h-px w-full bg-white/[0.07]',
        className,
      )}
      role="separator"
      aria-hidden="true"
    />
  )
}
