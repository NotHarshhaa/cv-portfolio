'use client'

import { useRef } from 'react'
import { BrainCircuitIcon, CloudCogIcon, SparklesIcon, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { RoleId } from '@/types'
import { useRole } from './role-context'

export const ROLE_ICONS: Record<RoleId, LucideIcon> = {
  'ai-engineer': SparklesIcon,
  'ai-devops': CloudCogIcon,
  'ml-engineer': BrainCircuitIcon
}

const KEY_STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

/**
 * Focus toggle. It doesn't swap identities: it changes which side of the same
 * career the page puts first (summary, bullets, skills and selected projects).
 * Arrow keys move between options.
 */
export function RoleSwitcher() {
  const { roles, roleId, setRole } = useRole()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = KEY_STEP[e.key]
    if (!step) return
    e.preventDefault()
    const next = (index + step + roles.length) % roles.length
    setRole(roles[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label="CV focus"
      className="grid grid-cols-3 gap-0.5 overflow-hidden rounded-full"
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
            title={r.hint}
            className={cn(
              'flex h-12 items-center justify-center gap-2 px-1 text-sm font-medium whitespace-nowrap transition-[background-color,color,border-radius] duration-200 focus-visible:-outline-offset-4 sm:text-base',
              active
                ? 'rounded-3xl bg-primary text-primary-foreground'
                : 'rounded-md bg-tonal text-tonal-foreground hover:bg-tonal/70'
            )}
          >
            <Icon aria-hidden className="hidden size-4.5 sm:block" />
            {r.focusLabel}
          </button>
        )
      })}
    </div>
  )
}
