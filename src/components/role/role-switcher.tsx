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
 * Large segmented control in the hero: pick which role the CV is tailored to.
 * Arrow keys move between options (radio-group semantics).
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
    <div className={cn('print:hidden', className)}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="whitespace-nowrap font-mono text-2xs uppercase tracking-[0.14em] text-muted-foreground">
          Tailor this CV for
        </p>
        <CopyRoleLink />
      </div>
      <div
        role="radiogroup"
        aria-label="Choose the role this CV is tailored for"
        className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3"
      >
        {roles.map((r, index) => {
          const active = r.id === roleId
          const Icon = ROLE_ICONS[r.id]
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
              className={cn(
                'group relative flex items-center gap-3 bg-background px-3.5 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset sm:py-3.5',
                active ? 'text-foreground' : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
              )}
            >
              {active && (
                <motion.span
                  layoutId="role-switcher-active"
                  aria-hidden
                  className="absolute inset-0 border-b-2 border-primary bg-primary/[0.07]"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span
                className={cn(
                  'relative flex size-8 shrink-0 items-center justify-center border transition-colors',
                  active
                    ? 'border-primary/50 bg-primary/10 text-primary'
                    : 'border-border bg-muted/30 group-hover:border-primary/30'
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="relative min-w-0">
                <span className="block text-sm font-semibold tracking-tight">{r.label}</span>
                <span className="block truncate font-mono text-3xs tracking-wide text-muted-foreground">
                  {r.hint}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function CopyRoleLink() {
  const { roleId, role } = useRole()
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
      className="inline-flex items-center gap-1.5 font-mono text-2xs text-muted-foreground transition-colors hover:text-primary"
      aria-label={`Copy a link to the ${role.label} version of this CV`}
      title={`Copy link to the ${role.label} CV`}
    >
      {copied ? <CheckIcon className="size-3 text-primary" /> : <LinkIcon className="size-3" />}
      <span aria-live="polite" className="whitespace-nowrap">
        {copied ? 'Link copied' : (
          <>
            Copy link<span className="hidden sm:inline"> to this version</span>
          </>
        )}
      </span>
    </button>
  )
}

/**
 * Compact dropdown shown in section headers ("Tailored · AI Engineer ▾") so
 * the role can be switched without scrolling back to the top.
 */
export function RoleBadge({ className }: { className?: string }) {
  const { roles, role, roleId, setRole } = useRole()
  const Icon = ROLE_ICONS[roleId]

  return (
    <>
      <span className="hidden font-mono text-2xs text-muted-foreground print:inline">{role.label}</span>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            className={cn(
              'group inline-flex items-center gap-1.5 border border-border bg-muted/30 px-2 py-1 font-mono text-2xs text-muted-foreground outline-none transition-colors hover:border-primary/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50 data-[state=open]:border-primary/50 print:hidden',
              className
            )}
            aria-label={`Tailored for ${role.label}. Change role`}
          >
            <Icon className="size-3 text-primary" />
            <span className="hidden text-muted-foreground/70 sm:inline">Tailored ·</span>
            <span className="text-foreground">{role.label}</span>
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
                      <span className="font-medium">{r.label}</span>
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
