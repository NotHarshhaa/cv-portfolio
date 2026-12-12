'use client'

import React from 'react'
import { SendIcon } from 'lucide-react'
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
    <div className="border-t border-border bg-background p-4 sm:p-5">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ask about skills or projects"
            disabled={disabled}
            aria-label="Ask the portfolio agent a question"
            className="w-full h-11 rounded-xl border border-input bg-background px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground disabled:opacity-60"
          />
        </div>
        <Button
          type="submit"
          disabled={!value.trim() || disabled}
          className="gap-2"
        >
          <SendIcon />
          <span className="hidden sm:inline">Ask</span>
        </Button>
      </form>
    </div>
  )
}
