import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestionIcon } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <FileQuestionIcon aria-hidden className="mx-auto size-10 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
        <p className="mt-1 mb-6 text-muted-foreground">The page you are looking for does not exist.</p>
        <Button variant="outline" asChild>
          <Link href="/">Back to CV</Link>
        </Button>
      </div>
    </main>
  )
}
