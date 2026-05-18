import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../utils/cn'

/**
 * Streams text character-by-character from a raw accumulating string.
 * Gives the impression of real-time AI output even from a buffered stream.
 */
export default function StreamingText({ text, className, speed = 6 }) {
  const [displayed, setDisplayed] = useState('')
  const indexRef = useRef(0)
  const prevTextRef = useRef('')

  useEffect(() => {
    // If text resets or new review starts, reset
    if (!text || text.length < prevTextRef.current.length) {
      setDisplayed('')
      indexRef.current = 0
    }
    prevTextRef.current = text
  }, [text])

  useEffect(() => {
    if (!text) return
    if (indexRef.current >= text.length) return

    const interval = setInterval(() => {
      const charsPerTick = Math.max(1, Math.floor(text.length / 200)) * speed
      const next = Math.min(indexRef.current + charsPerTick, text.length)
      indexRef.current = next
      setDisplayed(text.slice(0, next))

      if (next >= text.length) clearInterval(interval)
    }, 16)

    return () => clearInterval(interval)
  }, [text, speed])

  if (!displayed) return null

  return (
    <div className={cn('font-mono text-xs text-zinc-400 leading-relaxed overflow-hidden', className)}>
      <span>{displayed}</span>
      {displayed.length < (text?.length ?? 0) && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="inline-block w-0.5 h-3.5 bg-violet-500 ml-0.5 align-middle"
        />
      )}
    </div>
  )
}
