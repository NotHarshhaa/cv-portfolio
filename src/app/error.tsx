'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircleIcon } from 'lucide-react'

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <AlertCircleIcon aria-hidden className="mx-auto size-10 text-destructive" />
        <h1 className="mt-4 text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-1 mb-6 text-muted-foreground">An unexpected error occurred. You can try again.</p>
        <Button onClick={reset} variant="outline">
          Try again
        </Button>
      </div>
    </main>
  )
}
