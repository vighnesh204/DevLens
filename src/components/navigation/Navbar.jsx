import { motion } from 'framer-motion'
import { navbarDrop } from '../../animations/variants'
import { Scan, ExternalLink, Zap } from 'lucide-react'
import Separator from '../ui/Separator'
import { cn } from '../../utils/cn'

export default function Navbar({ className }) {
  return (
    <motion.header
      variants={navbarDrop}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed top-0 left-0 right-0 z-40',
        'flex items-center justify-between h-14 px-6',
        'bg-surface-900/80 backdrop-blur-xl',
        'border-b border-white/[0.06]',
        className,
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/25">
          <Scan className="w-4 h-4 text-violet-400" />
          <div className="absolute inset-0 rounded-lg bg-violet-500/5 animate-pulse-slow" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold tracking-tight text-zinc-100">DevLens</span>
          <span className="text-[10px] font-medium text-violet-400/80 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded-full leading-none">
            AI
          </span>
        </div>
      </div>

      {/* Center hint */}
      <div className="hidden md:flex items-center gap-2 text-xs text-zinc-600">
        <Zap className="w-3 h-3" />
        <span>Powered by Gemini 2.0 Flash</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors duration-200"
        >
          Get API Key
        </a>
        <Separator vertical className="h-4" />
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.05] transition-all duration-200"
          aria-label="GitHub"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.header>
  )
}
