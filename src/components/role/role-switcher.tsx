'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  BrainCircuitIcon,
  CheckIcon,
  ChevronDownIcon,
  CloudCogIcon,
  LinkIcon,
  SparklesIcon,
  type LucideIcon
} from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { cn } from '@/lib/utils'
import type { RoleId } from '@/types'
import { roleShareUrl, useRole } from './role-context'

export const ROLE_ICONS: Record<RoleId, LucideIcon> = {
  'ai-engineer': SparklesIcon,
  'ai-devops': CloudCogIcon,
  'ml-engineer': BrainCircuitIcon
}

/**
 * Slim "Focus" toggle in the hero. It doesn't swap identities — it changes
 * which side of the same career the page puts first (summary, bullets,
 * skills and selected projects). Arrow keys move between options.
 */
export function RoleSwitcher({ className }: { className?: string }) {
  const { roles, roleId, setRole } = useRole()
  const reduceMotion = useReducedMotion()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + roles.length) % roles.length
    setRole(roles[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-2 print:hidden', className)}>
      <span id="focus-label" className="font-mono text-2xs uppercase tracking-[0.14em] text-muted-foreground">
        Focus
      </span>
      <div
        role="radiogroup"
        aria-labelledby="focus-label"
        className="inline-flex items-stretch border border-border bg-muted/20 p-0.5"
      >
        {roles.map((r, index) => {
          const active = r.id === roleId
          return (
            <button
              key={r.id}
              ref={(el) => {
                refs.current[index] = el
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => setRole(r.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              title={r.hint}
              className={cn(
                'relative px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:px-3',
                active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {active && (
                <motion.span
                  layoutId="role-focus-active"
                  aria-hidden
                  className="absolute inset-0 border border-primary/40 bg-primary/10"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <span className="relative">{r.focusLabel}</span>
            </button>
          )
        })}
      </div>
      <CopyRoleLink />
    </div>
  )
}

function CopyRoleLink() {
  const { roleId } = useRole()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(roleShareUrl(roleId))
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex size-7 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
      aria-label={copied ? 'Link copied' : 'Copy link to this page with the current focus'}
      title={copied ? 'Link copied' : 'Copy link'}
    >
      {copied ? <CheckIcon className="size-3.5 text-primary" /> : <LinkIcon className="size-3.5" />}
    </button>
  )
}

/**
 * Compact dropdown shown in section headers ("Focus: AI DevOps ▾") so
 * the focus can be switched without scrolling back to the top.
 */
export function RoleBadge({ className }: { className?: string }) {
  const { roles, role, roleId, setRole } = useRole()
  const Icon = ROLE_ICONS[roleId]

  return (
    <>
            <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            className={cn(
              'group inline-flex items-center gap-1.5 border border-border bg-muted/30 px-2 py-1 font-mono text-2xs text-muted-foreground outline-none transition-colors hover:border-primary/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50 data-[state=open]:border-primary/50 print:hidden',
              className
            )}
            aria-label={`Focus: ${role.focusLabel}. Change focus`}
          >
            <Icon className="size-3 text-primary" />
            <span className="hidden text-muted-foreground/70 sm:inline">Focus:</span>
            <span className="text-foreground">{role.focusLabel}</span>
            <ChevronDownIcon className="size-3 opacity-60 transition-transform group-data-[state=open]:rotate-180" />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={6}
            className="z-50 min-w-[230px] border border-border bg-background/95 p-1 shadow-2xl backdrop-blur-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          >
            <DropdownMenu.RadioGroup value={roleId} onValueChange={(v) => setRole(v as RoleId)}>
              {roles.map((r) => {
                const ItemIcon = ROLE_ICONS[r.id]
                return (
                  <DropdownMenu.RadioItem
                    key={r.id}
                    value={r.id}
                    className="flex cursor-pointer items-center gap-2.5 px-2.5 py-2 text-xs outline-none transition-colors focus:bg-muted/50 data-[state=checked]:text-primary"
                  >
                    <ItemIcon className="size-3.5 shrink-0" />
                    <span className="flex min-w-0 flex-col">
                      <span className="font-medium">{r.focusLabel}</span>
                      <span className="truncate font-mono text-3xs text-muted-foreground">{r.hint}</span>
                    </span>
                    <DropdownMenu.ItemIndicator className="ml-auto">
                      <CheckIcon className="size-3.5" />
                    </DropdownMenu.ItemIndicator>
                  </DropdownMenu.RadioItem>
                )
              })}
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </>
  )
}
