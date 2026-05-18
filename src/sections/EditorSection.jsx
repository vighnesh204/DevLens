import { motion } from 'framer-motion'
import { Play, Loader2, RotateCcw, Copy, Check, FileCode2 } from 'lucide-react'
import { useState } from 'react'
import CodeEditor from '../components/editor/CodeEditor'
import LanguageSelector from '../components/editor/LanguageSelector'
import Button from '../components/ui/Button'
import StatusBar from '../components/navigation/StatusBar'
import { useReview } from '../hooks/useReview'
import { fadeUp } from '../animations/variants'
import { cn } from '../utils/cn'

export default function EditorSection() {
  const {
    code, language, status, result,
    setCode, setLanguage,
    startReview, reset,
    isLoading,
  } = useReview()

  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (!code) return
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const canSubmit = code.trim().length > 5 && !isLoading

  return (
    <motion.section
      id="editor-section"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8"
    >
      {/* Section label */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <FileCode2 className="w-4 h-4 text-zinc-500" />
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
            Code Input
          </span>
        </div>
        <div className="flex-1 h-px bg-white/[0.06]" />
      </div>

      {/* Editor shell */}
      <div
        className={cn(
          'rounded-2xl overflow-hidden',
          'border border-white/[0.08]',
          'shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_60px_rgba(0,0,0,0.5)]',
          'transition-all duration-500',
          isLoading && 'border-violet-500/20 shadow-[0_0_0_1px_rgba(139,92,246,0.15),0_20px_60px_rgba(0,0,0,0.5),0_0_60px_rgba(139,92,246,0.06)]',
        )}
      >
        {/* Toolbar */}
        <div className={cn(
          'flex items-center justify-between gap-3 px-4 h-12',
          'bg-surface-800/80 border-b border-white/[0.07]',
          'backdrop-blur-md',
        )}>
          {/* Traffic lights */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
            <div className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-400 transition-colors shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
            <div className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
          </div>

          {/* Language selector + actions */}
          <div className="flex items-center gap-2 flex-1 justify-end">
            <LanguageSelector
              value={language}
              onChange={setLanguage}
            />

            <div className="w-px h-5 bg-white/[0.08]" />

            {/* Copy button */}
            <button
              type="button"
              onClick={handleCopy}
              disabled={!code}
              className={cn(
                'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium',
                'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06]',
                'border border-transparent hover:border-white/[0.08]',
                'transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed',
              )}
              title="Copy code"
            >
              {copied
                ? <><Check className="w-3.5 h-3.5 text-emerald-400" /><span className="text-emerald-400">Copied</span></>
                : <><Copy className="w-3.5 h-3.5" /><span className="hidden sm:inline">Copy</span></>
              }
            </button>

            {/* Reset */}
            {(status !== 'idle') && (
              <button
                type="button"
                onClick={reset}
                className={cn(
                  'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium',
                  'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06]',
                  'border border-transparent hover:border-white/[0.08]',
                  'transition-all duration-200',
                )}
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

            {/* Primary CTA */}
            <Button
              variant="primary"
              size="sm"
              onClick={startReview}
              disabled={!canSubmit}
              loading={isLoading}
              icon={isLoading ? undefined : <Play className="w-3.5 h-3.5" />}
              id="review-button"
              className={cn(canSubmit && !isLoading && "shadow-[0_0_15px_rgba(139,92,246,0.6)] shadow-violet-500/30 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]")}
            >
              {isLoading ? 'Analyzing...' : 'Review Code'}
            </Button>
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="h-[560px] bg-surface-900">
          <CodeEditor
            value={code}
            onChange={setCode}
            language={language}
            className="h-full"
          />
        </div>

        {/* Status bar */}
        <StatusBar
          status={status}
          result={result}
          language={language}
        />
      </div>

      {/* Keyboard shortcut hint */}
      <p className="text-center text-xs text-zinc-700 mt-3">
        Press{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-surface-700 border border-white/[0.08] font-mono text-zinc-500">
          Review
        </kbd>{' '}
        to run analysis — powered by Gemini 2.0 Flash
      </p>
    </motion.section>
  )
}
