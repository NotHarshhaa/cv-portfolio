'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLinkIcon, XIcon, CheckIcon, CopyIcon, LayersIcon } from 'lucide-react'
import type { Project } from '@/types'

interface ProjectDeepDiveProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectDeepDive({
  project,
  open,
  onOpenChange
}: ProjectDeepDiveProps) {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setCopied(false)
  }, [project?.title, open])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  if (!project) return null

  const handleCopy = async () => {
    if (project.link?.href) {
      try {
        await navigator.clipboard.writeText(project.link.href)
        setCopied(true)
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
        copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
      } catch {
        // Clipboard API unavailable or permission denied
      }
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs duration-150 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl 2xl:max-w-2xl min-[1792px]:max-w-3xl flex-col border-l border-border bg-background p-6 shadow-2xl duration-200 outline-none sm:p-8 2xl:p-10 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
          aria-describedby="project-deep-dive-desc"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {project.category && (
                  <span className="text-sm text-muted-foreground">
                    {project.category}
                  </span>
                )}
                {project.isNew && <Badge variant="secondary">New</Badge>}
              </div>
              <DialogPrimitive.Title className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                {project.title}
              </DialogPrimitive.Title>
            </div>

            <DialogPrimitive.Close asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="shrink-0"
                aria-label="Close deep dive"
              >
                <XIcon className="size-4" />
              </Button>
            </DialogPrimitive.Close>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 space-y-6 overflow-y-auto py-6 pr-1">
            {/* Overview */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold">
                Overview
              </h3>
              <p
                id="project-deep-dive-desc"
                className="leading-relaxed"
              >
                {project.description}
              </p>
            </div>

            {/* Architecture Section */}
            {project.architecture && (
              <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-2 font-heading font-semibold">
                  <LayersIcon className="size-4 text-primary" />
                  <span>Architecture</span>
                </div>
                <p className="leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-base font-semibold">
                  Key metrics
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-border bg-card p-3"
                    >
                      <p className="font-heading text-lg font-semibold">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-base font-semibold">
                  Highlights
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="empty:hidden flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            {project.link?.href && <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="gap-1.5"
            >
              {copied ? (
                <>
                  <CheckIcon className="size-3.5 text-primary" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="size-3.5" />
                  <span>Copy link</span>
                </>
              )}
            </Button>}

            {project.link?.href && (
              <Button size="sm" asChild className="gap-1.5">
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Open project</span>
                  <ExternalLinkIcon className="size-3.5" />
                </a>
              </Button>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
