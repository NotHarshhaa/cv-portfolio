'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FolderGit2Icon, LayersIcon, StarIcon } from 'lucide-react'
import { FlipWords } from '@/components/flip-words'
import { WorkTimeline } from '@/components/work-timeline'
import { ProjectsSection } from '@/components/projects-section'
import { ProjectDeepDive } from '@/components/project-deep-dive'
import { CountUp } from '@/components/motion/count-up'
import { HoverMark } from '@/components/hover-mark'
import { RESUME_DATA } from '@/data/resume-data'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'
import { useRole } from './role-context'

/** Cross-fades its children whenever the active role changes. */
function RoleFade({ children, className }: { children: ReactNode; className?: string }) {
  const { roleId } = useRole()
  const reduceMotion = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={roleId}
        className={className}
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

/* ---------------- Hero ---------------- */

export function RoleHeadline() {
  const { role } = useRole()
  return (
    <div>
      <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl 2xl:text-4xl">
        <span className="sr-only">Role: </span>
        {role.headline.split(' — ')[0]}
        <span className="hidden text-base font-normal text-muted-foreground print:inline">
          {' — '}
          {role.headline.split(' — ')[1]}
        </span>
      </h2>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2 font-heading text-lg font-medium tracking-tight text-muted-foreground sm:text-xl 2xl:text-2xl print:hidden">
        {/* Keyed so the cycle restarts at the first keyword on role change */}
        <FlipWords key={role.id} words={role.focus} />
      </div>
      <p className="mt-1 hidden font-mono text-xs text-muted-foreground print:block">
        {role.focus.join(' · ')}
      </p>
      <RoleFade>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground 2xl:max-w-4xl 2xl:text-lg">
          {role.tagline}
        </p>
      </RoleFade>
    </div>
  )
}

/* ---------------- About ---------------- */

export function RoleSummary() {
  const { role } = useRole()
  return (
    <RoleFade className="space-y-6">
      <div className="max-w-4xl space-y-4 2xl:max-w-5xl">
        {role.summary
          .split(/\n\n+/)
          .filter(Boolean)
          .map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-sm leading-relaxed text-muted-foreground sm:text-base 2xl:text-lg 2xl:leading-relaxed"
            >
              {paragraph.trim()}
            </p>
          ))}
      </div>
      <div className="grid grid-cols-2 border border-border md:grid-cols-4">
        {role.stats.map((stat, index) => (
          <div
            key={stat.label}
            className={cn(
              'px-4 py-5 transition-colors hover:bg-muted/30 2xl:px-6 2xl:py-6',
              index % 2 === 0 && 'border-r border-border',
              index < 2 && 'border-b border-border md:border-b-0',
              index < 3 ? 'md:border-r md:border-border' : 'md:border-r-0'
            )}
          >
            <p className="font-mono text-2xl font-semibold tracking-tight text-primary tabular-nums sm:text-3xl 2xl:text-4xl">
              <CountUp value={stat.value} />
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground/80">{stat.description}</p>
          </div>
        ))}
      </div>
    </RoleFade>
  )
}

/* ---------------- Experience ---------------- */

export function RoleExperience() {
  const { role } = useRole()
  return (
    <RoleFade>
      <WorkTimeline work={role.work} />
    </RoleFade>
  )
}

/* ---------------- Skills ---------------- */

export function RoleSkills() {
  const { role } = useRole()
  return (
    <RoleFade>
      <ul className="-mx-4 -my-6 sm:-mx-6 sm:-my-8 2xl:-mx-8 2xl:-my-9">
        {role.skillGroups.map((group, index) => (
          <li
            key={group.name}
            className={cn(
              'grid gap-3 px-4 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-6 xl:grid-cols-[16rem_1fr] 2xl:px-8',
              index < role.skillGroups.length - 1 && 'border-b border-border'
            )}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-3xs tracking-wider text-muted-foreground/50 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-sm font-medium">{group.name}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5 2xl:gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="cursor-default border border-border/70 bg-muted/30 px-2 py-1 font-mono text-2xs text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-foreground 2xl:px-2.5 2xl:py-1.5 2xl:text-xs"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </RoleFade>
  )
}

/* ---------------- Projects ---------------- */

type ProjectTab = 'selected' | 'library'

export function RoleProjects() {
  const { role } = useRole()
  const [tab, setTab] = useState<ProjectTab>('selected')
  const [deepDive, setDeepDive] = useState<Project | null>(null)

  const library = useMemo(() => {
    const selected = new Set(role.projects.map((p) => p.title.toLowerCase()))
    return RESUME_DATA.projects.filter((p) => !selected.has(p.title.toLowerCase()))
  }, [role.projects])

  const tabs: { id: ProjectTab; label: string; count: number; icon: typeof StarIcon }[] = [
    { id: 'selected', label: `Selected for ${role.label}`, count: role.projects.length, icon: StarIcon },
    { id: 'library', label: 'Open-Source Library', count: library.length, icon: FolderGit2Icon }
  ]

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Project lists" className="flex flex-wrap gap-px border border-border bg-border print:hidden">
        {tabs.map((t) => {
          const active = tab === t.id
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 bg-background px-3 py-2.5 font-mono text-xs transition-colors',
                active ? 'bg-primary/[0.07] text-primary' : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
              )}
            >
              <Icon className="size-3.5" />
              <span>{t.label}</span>
              <span className="tabular-nums opacity-60">({t.count})</span>
            </button>
          )
        })}
      </div>

      <div className={cn(tab !== 'selected' && 'hidden print:block')}>
        <RoleFade>
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {role.projects.map((project) => (
              <SelectedProjectCard key={project.title} project={project} onDeepDive={() => setDeepDive(project)} />
            ))}
          </ul>
        </RoleFade>
      </div>

      {tab === 'library' && (
        <div className="print:hidden">
          <ProjectsSection projects={library} />
        </div>
      )}

      <ProjectDeepDive
        project={deepDive}
        open={deepDive !== null}
        onOpenChange={(open) => !open && setDeepDive(null)}
      />
    </div>
  )
}

function SelectedProjectCard({ project, onDeepDive }: { project: Project; onDeepDive: () => void }) {
  const link = project.link?.href
  return (
    <HoverMark
      as="li"
      label={link ? 'Open repo' : undefined}
      disabled={!link}
      className="h-full border border-border bg-background/60 transition-colors duration-200 hover:border-primary/40"
      onClick={
        link
          ? (e) => {
              if ((e.target as HTMLElement).closest('a, button')) return
              if (window.getSelection()?.toString()) return
              window.open(link, '_blank', 'noopener,noreferrer')
            }
          : undefined
      }
    >
      <span
        aria-hidden
        className="absolute top-0 left-0 z-20 h-0.5 w-0 bg-primary transition-all duration-300 group-hover/mark:w-full"
      />
      <div className="flex h-full flex-col gap-3 px-4 py-5 sm:px-5 sm:py-6">
        <div className="space-y-1">
          {project.category && (
            <p className="font-mono text-3xs uppercase tracking-[0.14em] text-primary">{project.category}</p>
          )}
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-1.5 text-base font-medium transition-colors hover:text-primary"
            >
              {project.title}
              <ArrowUpRight className="mt-1 size-3.5 shrink-0 opacity-40 transition-opacity group-hover/mark:opacity-100" />
            </a>
          ) : (
            <h3 className="text-base font-medium">{project.title}</h3>
          )}
          {link && (
            <p className="hidden font-mono text-xs text-muted-foreground print:block">
              {link.replace('https://', '')}
            </p>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                <span aria-hidden className="mt-1.5 size-1 shrink-0 bg-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row sm:items-end sm:justify-between">
          <ul className="flex flex-wrap gap-1.5">
            {project.techStack.map((tag) => (
              <li
                key={tag}
                className="border border-border/60 bg-muted/30 px-2 py-0.5 font-mono text-3xs text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
          {project.architecture && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onDeepDive()
              }}
              className="inline-flex shrink-0 items-center gap-1.5 self-start border border-border bg-background px-2.5 py-1.5 font-mono text-2xs font-medium tracking-wide text-muted-foreground transition-all hover:border-primary/60 hover:bg-primary/5 hover:text-primary active:scale-95 sm:self-auto print:hidden"
              aria-label={`View architecture details for ${project.title}`}
            >
              <LayersIcon className="size-3" />
              <span>Architecture</span>
            </button>
          )}
        </div>
      </div>
    </HoverMark>
  )
}
