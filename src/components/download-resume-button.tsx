'use client'

import { Button } from '@/components/ui/button'
import { PrinterIcon } from 'lucide-react'
import { useRole } from '@/components/role/role-context'

/** Prints the CV exactly as tailored for the currently selected role. */
export function DownloadResumeButton() {
  const { role } = useRole()

  return (
    <Button
      onClick={() => window.print()}
      variant="outline"
      className="gap-2"
      aria-label={`Print or save the ${role.label} CV as PDF`}
      title={`Print or save the ${role.label} CV as PDF`}
    >
      <PrinterIcon className="size-4" />
      <span>Save {role.label} CV</span>
    </Button>
  )
}
