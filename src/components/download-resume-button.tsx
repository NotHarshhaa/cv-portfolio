'use client'

import { Button } from '@/components/ui/button'
import { PrinterIcon } from 'lucide-react'

/** Prints the CV with the currently selected focus. */
export function DownloadResumeButton() {
  return (
    <Button
      onClick={() => window.print()}
      variant="outline"
      className="gap-2"
      aria-label="Print or save CV as PDF"
      title="Print or save CV as PDF"
    >
      <PrinterIcon className="size-4" />
      <span>Save as PDF</span>
    </Button>
  )
}
