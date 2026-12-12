'use client'

import { DropdownMenu } from 'radix-ui'
import {
  ChevronDownIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  PrinterIcon
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRole } from '@/components/role/role-context'
import { resumePdfUrl, resumeViewUrl } from '@/data/roles'
import { cn } from '@/lib/utils'

/**
 * "Download Resume" menu: one tailored PDF per role, with the resume that
 * matches the current focus listed first. Each row also opens the resume
 * read-only in Google Docs; printing this page stays available at the bottom.
 */
export function DownloadResumeButton() {
  const { roles, roleId } = useRole()
  const ordered = [...roles].sort((a, b) => Number(b.id === roleId) - Number(a.id === roleId))

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button size="lg" className="group w-full">
          <DownloadIcon className="size-4" />
          Download resume
          <ChevronDownIcon className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={8}
          className="relative z-50 w-[min(92vw,22rem)] rounded-2xl border border-border bg-popover p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[side=bottom]:slide-in-from-top-2"
        >
          <DropdownMenu.Label className="px-2.5 pt-1 pb-2 text-sm text-muted-foreground">
            Tailored resumes
          </DropdownMenu.Label>

          {ordered.map((r) => {
            const current = r.id === roleId
            return (
              <div
                key={r.id}
                className={cn(
                  'flex items-stretch gap-px overflow-hidden rounded-xl',
                  current && 'bg-primary/10'
                )}
              >
                <DropdownMenu.Item asChild>
                  <a
                    href={resumePdfUrl(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-2.5 py-2 outline-none transition-colors hover:bg-muted/50 focus:bg-muted/50"
                    aria-label={`Download ${r.resume.title} (PDF)`}
                  >
                    <FileTextIcon className={cn('size-4 shrink-0', current ? 'text-primary' : 'text-muted-foreground')} />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{r.label}</span>
                      <span className="text-sm text-muted-foreground">
                        {current ? 'Matches current focus · PDF' : 'PDF'}
                      </span>
                    </span>
                    <DownloadIcon className="ml-auto size-3.5 shrink-0 text-muted-foreground" />
                  </a>
                </DropdownMenu.Item>
                <DropdownMenu.Item asChild>
                  <a
                    href={resumeViewUrl(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-muted/50 hover:text-foreground focus:bg-muted/50"
                    aria-label={`View ${r.resume.title} in Google Docs`}
                    title="View in Google Docs"
                  >
                    <ExternalLinkIcon className="size-3.5" />
                  </a>
                </DropdownMenu.Item>
              </div>
            )
          })}

          <DropdownMenu.Separator className="my-1.5 h-px bg-border" />
          <DropdownMenu.Item
            onSelect={() => setTimeout(() => window.print(), 100)}
            className="flex cursor-pointer items-center min-h-11 gap-2.5 rounded-xl px-2.5 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted/50 hover:text-foreground focus:bg-muted/50"
          >
            <PrinterIcon className="size-3.5" />
            <span>Print this page instead</span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
