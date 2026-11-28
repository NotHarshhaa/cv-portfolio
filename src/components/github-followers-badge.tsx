'use client'

import { useEffect, useState } from 'react'
import { GitHubIcon } from '@/components/icons'
import { Corners } from '@/components/frame'
import { AnimatedNumber } from '@/components/motion/animated-number'

export function GithubFollowersBadge({ className }: { className?: string }) {
  const [followers, setFollowers] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchFollowers() {
      try {
        const res = await fetch('/api/github')
        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
        const data = await res.json()
        if (!cancelled && typeof data.followers === 'number') {
          setFollowers(data.followers)
        }
      } catch {
        // Fallback to initial count
        if (!cancelled) setFollowers(3581)
      }
    }

    fetchFollowers()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <a
      href="https://github.com/NotHarshhaa"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-1.5 px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground ${
        className ?? ''
      }`}
      title="GitHub followers (@NotHarshhaa)"
      aria-label="GitHub followers (@NotHarshhaa)"
    >
      <Corners className="transition-colors group-hover:border-primary/80" />
      <GitHubIcon className="size-3.5 text-foreground transition-transform duration-200 group-hover:scale-110" />
      {followers === null ? (
        <span className="font-mono text-xs tabular-nums opacity-40">3,581</span>
      ) : (
        <span className="inline-flex items-baseline gap-1 text-xs">
          <AnimatedNumber value={followers} className="font-mono font-medium" />
          <span className="text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
            followers
          </span>
        </span>
      )}
    </a>
  )
}
