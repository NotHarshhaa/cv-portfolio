'use client'

import React from 'react'
import { ArrowUpIcon, SparklesIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled: boolean
  inputRef: React.RefObject<HTMLInputElement>
}

export function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled,
  inputRef
}: ChatInputProps) {
  return (
    <div className="px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="search-bar"
      >
        <span aria-hidden>
          <SparklesIcon />
        </span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask about skills or projects"
          disabled={disabled}
          aria-label="Ask the portfolio agent a question"
          className="disabled:opacity-60"
        />
        <div className="shrink-0">
          <Button
            type="submit"
            size="icon"
            disabled={!value.trim() || disabled}
            aria-label="Send question"
          >
            <ArrowUpIcon className="size-5" />
          </Button>
        </div>
      </form>
    </div>
  )
}
