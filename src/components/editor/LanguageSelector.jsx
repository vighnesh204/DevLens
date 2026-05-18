import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, Search } from 'lucide-react'
import { LANGUAGES } from '../../utils/languages'
import { cn } from '../../utils/cn'
import { dropdownMenu } from '../../animations/variants'

export default function LanguageSelector({ value, onChange, className }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const containerRef = useRef(null)
  const searchRef = useRef(null)

  const selected = LANGUAGES.find((l) => l.id === value) ?? LANGUAGES[0]

  const filtered = search.trim()
    ? LANGUAGES.filter((l) => l.label.toLowerCase().includes(search.toLowerCase()))
    : LANGUAGES

  // Close on outside click
  useEffect(() => {
    function handler(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Focus search when opening
  useEffect(() => {
    if (open && searchRef.current) {
      setTimeout(() => searchRef.current?.focus(), 50)
    }
  }, [open])

  function select(lang) {
    onChange(lang.id)
    setOpen(false)
    setSearch('')
  }

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-2 h-9 px-3 rounded-lg text-sm font-medium',
          'bg-surface-700 border border-white/[0.08] text-zinc-300',
          'hover:bg-surface-600 hover:border-white/[0.14] hover:text-zinc-100',
          'transition-all duration-200 cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50',
          open && 'border-white/[0.14] bg-surface-600',
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-base leading-none">{selected.icon}</span>
        <span>{selected.label}</span>
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 text-zinc-500 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'absolute top-full mt-2 left-0 z-50 w-56',
              'glass-card rounded-xl overflow-hidden',
              'shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.07)]',
            )}
            role="listbox"
          >
            {/* Search */}
            <div className="p-2 border-b border-white/[0.07]">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-surface-800 border border-white/[0.07]">
                <Search className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search languages..."
                  className="flex-1 bg-transparent text-xs text-zinc-300 placeholder-zinc-600 outline-none"
                />
              </div>
            </div>

            {/* Options */}
            <div className="max-h-64 overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <p className="px-3 py-2 text-xs text-zinc-500 text-center">No results</p>
              ) : (
                filtered.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    role="option"
                    aria-selected={lang.id === value}
                    onClick={() => select(lang)}
                    className={cn(
                      'w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left',
                      'transition-colors duration-150',
                      lang.id === value
                        ? 'bg-violet-500/10 text-violet-300'
                        : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200',
                    )}
                  >
                    <span className="text-base w-5 text-center">{lang.icon}</span>
                    <span className="flex-1">{lang.label}</span>
                    {lang.id === value && <Check className="w-3.5 h-3.5 text-violet-400" />}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
