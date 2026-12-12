'use client'

import { useEffect, useState } from 'react'

async function fetchViews(): Promise<number | null> {
  // Count one visit per browser session so refreshes don't inflate it
  let counted = false
  try {
    counted = sessionStorage.getItem('views-counted') !== null
  } catch {
    // Storage access disabled in strict privacy contexts
  }
  const res = await fetch('/api/views', { method: counted ? 'GET' : 'POST' })
  if (!res.ok) return null
  const body = await res.json()
  try {
    sessionStorage.setItem('views-counted', '1')
  } catch {
    // Ignore storage errors
  }
  return typeof body.views === 'number' ? body.views : null
}

async function fetchFollowers(): Promise<number | null> {
  const res = await fetch('/api/github')
  if (!res.ok) return null
  const body = await res.json()
  return typeof body.followers === 'number' ? body.followers : null
}

/** GitHub followers and page views. A count that fails to load stays hidden. */
export function ProfileCounts() {
  const [followers, setFollowers] = useState<number | null>(null)
  const [views, setViews] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    fetchFollowers()
      .then((n) => active && setFollowers(n))
      .catch(() => {})
    fetchViews()
      .then((n) => active && setViews(n))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <p className="mt-4 flex min-h-5 flex-wrap justify-center gap-x-4 text-sm text-muted-foreground tabular-nums print:hidden">
      {followers !== null && <span>{followers.toLocaleString('en')} GitHub followers</span>}
      {views !== null && <span>{views.toLocaleString('en')} views</span>}
    </p>
  )
}
