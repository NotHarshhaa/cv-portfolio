'use client'

import React, { useEffect, useState } from 'react'
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  CornerDownRightIcon,
  ExternalLinkIcon,
  LayersIcon,
  BrainIcon
} from 'lucide-react'
import { MarkdownMessage } from './markdown'
import type { Message } from './types'

interface MessageBubbleProps {
  message: Message
  copied: boolean
  onCopy: (id: string, text: string) => void
  onSuggestion: (prompt: string) => void
  /** Follow-up suggestions render only on the latest completed agent message. */
  showSuggestions: boolean
}

export function MessageBubble({
  message,
  copied,
  onCopy,
  onSuggestion,
  showSuggestions
}: MessageBubbleProps) {
  const isAgent = message.role === 'agent'
  const isStreaming = Boolean(message.streaming)
  const [traceOpen, setTraceOpen] = useState(isStreaming)

  // Collapse the reasoning trace once the answer completes; expand again
  // if a re-render starts a new stream on this bubble.
  useEffect(() => {
    setTraceOpen(isStreaming)
  }, [isStreaming])

  const hasTrace = isAgent && Boolean(message.thinkingSteps?.length)
  const trace = message.thinkingSteps ?? []

  return (
    <div
      className={`flex flex-col gap-1.5 ${
        isAgent ? 'items-start' : 'items-end'
      }`}
    >
      <div className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
        <span>{isAgent ? 'Harshhaa Agent' : 'You'}</span>
        <span aria-hidden>•</span>
        <span className="tabular-nums">{message.timestamp}</span>
        {isStreaming && (
          <span className="text-primary">streaming…</span>
        )}
      </div>

      <div
        className={`relative max-w-[92%] rounded-2xl px-5 py-4 text-base leading-relaxed ${
          isAgent
            ? 'rounded-tl-md bg-card text-card-foreground'
            : 'rounded-tr-md bg-primary-container text-primary-container-foreground'
        }`}
      >
        {/* Execution reasoning trace */}
        {hasTrace && (
          <div className="-mx-2 mb-3 rounded-xl bg-muted text-sm">
            <button
              type="button"
              onClick={() => setTraceOpen((v) => !v)}
              className="state-layer flex min-h-11 w-full items-center gap-2 rounded-xl px-4 text-left font-medium"
              aria-expanded={traceOpen}
            >
              <BrainIcon className="size-4 shrink-0 text-primary" />
              <span>Reasoning</span>
              <ChevronDownIcon
                className={`ml-auto size-4 transition-transform duration-200 ${
                  traceOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {traceOpen && (
              <div className="space-y-1.5 px-4 pb-3">
                {trace.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <span className="shrink-0 text-primary/70" aria-hidden>
                      ›
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Content + streaming cursor */}
        <div aria-live={isStreaming ? 'polite' : undefined}>
          <MarkdownMessage content={message.content} />
          {isStreaming && (
            <span
              aria-hidden
              className="ml-0.5 inline-block h-4 w-2 animate-pulse rounded-full bg-primary align-middle"
            />
          )}
        </div>

        {/* Cited projects (revealed once streaming completes) */}
        {isAgent &&
          !isStreaming &&
          message.citedProjects &&
          message.citedProjects.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium">
                Related projects
              </p>
              <div className="flex flex-wrap gap-1.5">
                {message.citedProjects.map((p, idx) => (
                  <a
                    key={idx}
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-10 items-center gap-2 rounded-xl bg-tonal px-3.5 py-1.5 text-sm text-tonal-foreground transition-colors hover:bg-tonal/80"
                  >
                    <LayersIcon className="size-4 shrink-0 text-primary" />
                    <span>{p.title}</span>
                    {p.category && (
                      <span className="hidden text-xs opacity-75 sm:inline">
                        {p.category}
                      </span>
                    )}
                    <ExternalLinkIcon className="size-3.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          )}

        {/* Copy action (completed agent messages only) */}
        {isAgent && !isStreaming && message.id !== 'welcome' && message.id !== 'welcome-reset' && (
          <div className="-mr-3 -mb-2 mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => onCopy(message.id, message.content)}
              className="state-layer inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-primary"
            >
              {copied ? (
                <>
                  <CheckIcon className="size-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="size-4" />
                  <span>Copy response</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Follow-up suggestions */}
      {showSuggestions &&
        !isStreaming &&
        isAgent &&
        message.suggestions &&
        message.suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {message.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onSuggestion(suggestion)}
                className="state-layer inline-flex min-h-10 items-center gap-2 rounded-xl border border-input px-3.5 py-2 text-left text-sm font-medium"
              >
                <CornerDownRightIcon className="size-4 shrink-0 text-primary" />
                <span>{suggestion}</span>
              </button>
            ))}
          </div>
        )}
    </div>
  )
}

interface ThinkingIndicatorProps {
  steps: string[]
  visibleSteps: number
}

/** Staged thinking bubble: steps appear one by one while retrieving. */
export function ThinkingIndicator({
  steps,
  visibleSteps
}: ThinkingIndicatorProps) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="px-2 text-sm text-muted-foreground">
        Harshhaa Agent
      </div>
      <div className="relative w-full max-w-[92%] rounded-2xl rounded-tl-md bg-card px-5 py-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="shape-cookie size-5 shrink-0 animate-spin bg-primary [animation-duration:4s]"
          />
          <span className="text-base font-medium text-foreground">Thinking…</span>
        </div>
        <div className="mt-2 space-y-1">
          {steps.slice(0, visibleSteps).map((step, idx) => (
            <div key={idx} className="flex items-start gap-1.5">
              <span className="shrink-0 text-primary/70" aria-hidden>
                ›
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
