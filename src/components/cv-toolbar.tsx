'use client'

import { useEffect, useRef, useState } from 'react'
import { RoleSwitcher } from '@/components/role/role-switcher'
import { cn } from '@/lib/utils'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'community', label: 'Community' }
]

/** Sticky bar with the role focus and links to each CV section. */
export function CvToolbar() {
  const [active, setActive] = useState(SECTIONS[0].id)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = SECTIONS.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top < 200
      })
      const current = atEnd ? SECTIONS[SECTIONS.length - 1] : passed[passed.length - 1]
      setActive((current ?? SECTIONS[0]).id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Keep the current section's link visible when the row scrolls sideways
  useEffect(() => {
    const nav = navRef.current
    const link = nav?.querySelector<HTMLElement>('[aria-current]')
    if (nav && link) {
      nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 })
    }
  }, [active])

  return (
    <div className="sticky top-0 z-20 -mx-3 border-b border-border bg-background px-3 pt-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 lg:pt-4 print:hidden">
      <RoleSwitcher />
      <nav
        ref={navRef}
        aria-label="CV sections"
        className="no-scrollbar relative -mx-3 mt-2 -mb-px flex gap-6 overflow-x-auto px-3 sm:mx-0 sm:px-0"
      >
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'true' : undefined}
            className={cn(
              'flex h-11 shrink-0 items-center border-b-2 font-medium transition-colors focus-visible:-outline-offset-2',
              active === id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}
