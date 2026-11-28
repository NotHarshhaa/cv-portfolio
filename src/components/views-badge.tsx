'use client'

import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'
import { Corners } from '@/components/frame'
import { AnimatedNumber } from '@/components/motion/animated-number'

// ── Badge ─────────────────────────────────────────────────────────────────────

export function ViewsBadge({ className }: { className?: string }) {
  const [views, setViews] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        // Count one visit per browser session so refreshes don't inflate it
        let counted: string | null = null
        try {
          counted = sessionStorage.getItem('views-counted')
        } catch {
          // Storage access disabled in strict privacy contexts
        }
        const res = await fetch('/api/views', { method: counted ? 'GET' : 'POST' })
        if (!res.ok) throw new Error(`views API error: ${res.status}`)
        const data = await res.json()
        if (!counted) {
          try {
            sessionStorage.setItem('views-counted', '1')
          } catch {
            // Ignore storage errors
          }
        }
        if (!cancelled && typeof data.views === 'number') setViews(data.views)
      } catch {
        // Leave the badge hidden on failure rather than showing a wrong count
        if (!cancelled) setFailed(true)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (failed) return null

  return (
    <div
      className={`relative inline-flex items-center gap-1.5 px-2 py-1 text-sm text-muted-foreground ${className ?? ''}`}
      title="Total visitors"
    >
      <Corners />
      <Eye className="size-4" />
      {views === null ? (
        <span className="tabular-nums opacity-30">0000</span>
      ) : (
        <AnimatedNumber value={views} delayMs={300} />
      )}
    </div>
  )
}
