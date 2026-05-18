import { useLenis } from '../hooks/useLenis'
import Navbar from '../components/navigation/Navbar'
import { cn } from '../utils/cn'

export default function AppLayout({ children, className }) {
  useLenis()

  return (
    <div className={cn('relative min-h-screen bg-surface-900 overflow-x-hidden', className)}>
      {/* Global ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Top-center purple glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px]"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.15) 0%, transparent 70%)',
          }}
        />
        {/* Bottom-right cyan accent */}
        <div
          className="absolute bottom-0 right-0 w-[800px] h-[600px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 100% 100%, rgba(6,182,212,0.12) 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Navbar />

      <main className="relative z-10 pt-14">
        {children}
      </main>
    </div>
  )
}
