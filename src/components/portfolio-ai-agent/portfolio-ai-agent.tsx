'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
  BotIcon,
  DownloadIcon,
  RotateCcwIcon,
  SparklesIcon,
  XIcon
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChatInput } from './chat-input'
import { PRESET_QUESTIONS, PROJECT_COUNT } from './knowledge-base'
import { MessageBubble, ThinkingIndicator } from './message-bubble'
import { useAgentChat } from './use-agent-chat'

export interface PortfolioAIAgentProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * "Ask Harshhaa's Agent" drawer: a simulated agentic chat that streams
 * reasoned answers about the portfolio, with preset inquiries, follow-up
 * suggestions, and transcript export. Composed from the modules in this
 * folder (knowledge-base, agent-engine, markdown, use-agent-chat, UI parts).
 */
export function PortfolioAIAgent({ open, onOpenChange }: PortfolioAIAgentProps) {
  const {
    messages,
    phase,
    pending,
    copiedId,
    isBusy,
    send,
    reset,
    copyMessage,
    exportTranscript
  } = useAgentChat()

  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 100)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, phase])

  // Latest completed agent message index — suggestions render only there.
  const latestAgentMessageId = [...messages]
    .reverse()
    .find((m) => m.role === 'agent' && !m.streaming)?.id

  const handleSend = (text?: string) => {
    const query = text ?? input
    send(query)
    setInput('')
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 duration-150 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col overflow-hidden bg-background font-sans shadow-2xl duration-300 outline-none sm:inset-y-3 sm:right-3 sm:w-[calc(100%-1.5rem)] sm:max-w-2xl sm:rounded-[2rem] data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
          aria-describedby="portfolio-agent-desc"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3 sm:px-6 sm:pt-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="shape-cookie hidden size-13 shrink-0 place-items-center bg-primary text-primary-foreground min-[480px]:grid">
                <BotIcon className="size-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <DialogPrimitive.Title className="truncate font-heading text-lg font-semibold sm:text-xl">
                    Ask Harshhaa’s Agent
                  </DialogPrimitive.Title>
                </div>
                <p
                  id="portfolio-agent-desc"
                  className="text-sm text-muted-foreground"
                >
                  Answers from {PROJECT_COUNT} projects and this CV
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Button
                variant="secondary"
                size="icon"
                onClick={exportTranscript}
                disabled={isBusy}
                title="Export transcript as Markdown"
                aria-label="Export transcript as Markdown"
              >
                <DownloadIcon className="size-4.5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={reset}
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <RotateCcwIcon className="size-4.5" />
              </Button>
              <DialogPrimitive.Close asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label="Close Agent Drawer"
                >
                  <XIcon className="size-5" />
                </Button>
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div className="pb-2">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-1 sm:px-6">
              {PRESET_QUESTIONS.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => handleSend(q.prompt)}
                  disabled={isBusy}
                  className="inline-flex shrink-0 items-center h-10 gap-2 rounded-xl bg-tonal px-4 text-sm font-medium text-tonal-foreground transition-[background-color,border-radius] hover:bg-tonal/80 active:rounded-2xl disabled:pointer-events-none disabled:opacity-50"
                >
                  <SparklesIcon className="size-4 shrink-0 text-primary" />
                  <span>{q.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages Container */}
          <div
            className="flex-1 space-y-5 overflow-y-auto [scrollbar-color:var(--input)_transparent] [scrollbar-width:thin] px-4 py-4 sm:px-6"
            aria-live="polite"
          >
            {messages.map((m) => (
              <MessageBubble
                key={m.id}
                message={m}
                copied={copiedId === m.id}
                onCopy={copyMessage}
                onSuggestion={handleSend}
                showSuggestions={
                  !isBusy && m.id === latestAgentMessageId && m.id !== 'welcome' && m.id !== 'welcome-reset'
                }
              />
            ))}

            {phase === 'thinking' && pending && (
              <ThinkingIndicator
                steps={pending.steps}
                visibleSteps={pending.visibleSteps}
              />
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={() => handleSend()}
            disabled={isBusy}
            inputRef={inputRef}
          />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
