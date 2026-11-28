'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

function FlipDigit({ digit, index }: { digit: string; index: number }) {
  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
            delay: index * 0.04
          }}
          className="inline-block"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Counts up to `value` with per-digit flip transitions, respecting reduced motion. */
export function AnimatedNumber({
  value,
  delayMs = 200,
  className
}: {
  value: number
  delayMs?: number
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [displayed, setDisplayed] = useState(() => (reduceMotion ? value : 0))
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!value) return
    if (reduceMotion) {
      setDisplayed(value)
      return
    }

    const duration = 1200
    const steps = 30
    const increment = value / steps
    let step = 0

    const tick = () => {
      step++
      setDisplayed(step === steps ? value : Math.floor(increment * step))
      if (step < steps) {
        timerRef.current = setTimeout(tick, duration / steps)
      }
    }

    timerRef.current = setTimeout(tick, delayMs)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [value, delayMs, reduceMotion])

  if (reduceMotion) {
    return (
      <span className={cn('inline-flex tabular-nums', className)}>
        {value.toLocaleString('en')}
      </span>
    )
  }

  const digits = displayed.toLocaleString('en').split('')

  return (
    <span className={cn('inline-flex tabular-nums', className)}>
      {digits.map((char, i) => (
        <FlipDigit key={digits.length - i} digit={char} index={i} />
      ))}
    </span>
  )
}
