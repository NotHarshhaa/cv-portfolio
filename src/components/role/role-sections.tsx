'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRightIcon, LayersIcon } from 'lucide-react'
import {
  BulletList,
  CardGrid,
  Chip,
  StatGrid,
  Tags,
  Timeline,
  TimelineItem
} from '@/components/cv-section'
import { ProjectDeepDive } from '@/components/project-deep-dive'
import { ProjectsSection } from '@/components/projects-section'
import { Button } from '@/components/ui/button'
import { RESUME_DATA } from '@/data/resume-data'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'
import { useRole } from './role-context'

/* ---------------- About ---------------- */

export function RoleSummary() {
  const { role } = useRole()
  return (
    <div className="space-y-6">
      <p className="px-2 print:px-0 font-heading text-2xl leading-tight font-medium tracking-tight text-balance sm:text-4xl sm:leading-[1.15] print:text-lg">
        {role.tagline}
      </p>
      <div className="max-w-[68ch] px-2 print:px-0 print:max-w-none space-y-3 text-lg print:text-base leading-relaxed text-pretty">
        {role.summary.split(/\n\n+/).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Tags items={role.focus} />
      <StatGrid
        stats={role.stats.map(({ value, suffix = '', label, description }) => ({
          value: `${value}${suffix}`,
          label,
          description
        }))}
      />
    </div>
  )
}

/* ---------------- Experience ---------------- */

/** "Tata Consultancy Services" becomes TCS; names that start with one, such as IBM, keep it */
function monogram(company: string) {
  const [first, ...rest] = company.split(' ')
  return /^[A-Z0-9]+$/.test(first) ? first : [first, ...rest].map((word) => word[0]).join('')
}

export function RoleExperience() {
  const { role } = useRole()
  return (
    <Timeline>
      {role.work.flatMap(({ company, link, badges, jobs }) =>
        jobs.map((job) => {
          const current = job.end === 'Present'
          return (
            <TimelineItem
              key={`${company}-${job.title}`}
              marker={monogram(company)}
              current={current}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-xl leading-snug font-semibold sm:text-2xl">{job.title}</h3>
                  <p className="mt-0.5 text-muted-foreground">
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        {company}
                        <ArrowUpRightIcon aria-hidden className="size-4 print:hidden" />
                      </a>
                    ) : (
                      <span className="font-medium text-primary">{company}</span>
                    )}
                    {badges.map((badge) => ` · ${badge}`)}
                  </p>
                </div>
                <Chip strong={current}>
                  {job.start} – {job.end}
                </Chip>
              </div>
              <div className="mt-4">
                <BulletList items={job.description} />
              </div>
            </TimelineItem>
          )
        })
      )}
    </Timeline>
  )
}

/* ---------------- Skills ---------------- */

export function RoleSkills() {
  const { role } = useRole()
  return (
    <CardGrid>
      {role.skillGroups.map((group) => (
        <li key={group.name}>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h3 className="text-lg leading-snug font-semibold">{group.name}</h3>
            <span aria-hidden className="text-sm text-muted-foreground tabular-nums print:hidden">
              {group.skills.length}
            </span>
          </div>
          <Tags items={group.skills} />
        </li>
      ))}
    </CardGrid>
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

  const tabs: { id: ProjectTab; label: string; count: number }[] = [
    { id: 'selected', label: 'Selected', count: role.projects.length },
    { id: 'library', label: 'Open-source library', count: library.length }
  ]

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Project lists" className="flex flex-wrap gap-2 print:hidden">
        {tabs.map((t) => (
          <Button
            key={t.id}
            variant="secondary"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className="rounded-xl aria-pressed:rounded-[1.75rem] aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {t.label}
            <span className="tabular-nums opacity-70">{t.count}</span>
          </Button>
        ))}
      </div>

      {/* Stays mounted so the selected projects print whichever list is open */}
      <div className={cn(tab !== 'selected' && 'hidden print:block')}>
        <CardGrid>
          {role.projects.map((project) => (
            <li key={project.title}>
              <SelectedProject project={project} onDeepDive={() => setDeepDive(project)} />
            </li>
          ))}
        </CardGrid>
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

function SelectedProject({ project, onDeepDive }: { project: Project; onDeepDive: () => void }) {
  const link = project.link?.href
  // "AegisMCP — Zero-Trust MCP Gateway" has a name and a subtitle
  const [name, subtitle] = project.title.split(' — ')
  return (
    <div className="flex h-full flex-col gap-4 print:block print:space-y-2">
      {project.category && (
        <div>
          <Chip>{project.category}</Chip>
        </div>
      )}
      <div>
        <h3 className="text-2xl leading-tight font-semibold">
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
              {name}
              <ArrowUpRightIcon
                aria-hidden
                className="ml-1 inline size-5 text-muted-foreground print:hidden"
              />
            </a>
          ) : (
            name
          )}
        </h3>
        {subtitle && <p className="mt-0.5 font-medium text-primary">{subtitle}</p>}
        {link && (
          <p className="hidden text-sm text-muted-foreground print:block">
            {link.replace('https://', '')}
          </p>
        )}
        <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
      </div>
      {project.highlights && <BulletList items={project.highlights} />}
      <Tags items={project.techStack} />
      {project.architecture && (
        <Button
          variant="outline"
          size="sm"
          onClick={onDeepDive}
          aria-label={`View architecture of ${project.title}`}
          className="mt-auto self-start print:hidden"
        >
          <LayersIcon />
          Architecture
        </Button>
      )}
    </div>
  )
}
