'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRightIcon, LayersIcon } from 'lucide-react'
import { BulletList, CvRow, CvRows, StatGrid, Tags } from '@/components/cv-section'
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

export function RoleExperience() {
  const { role } = useRole()
  return (
    <CvRows>
      {role.work.flatMap(({ company, link, badges, jobs }) =>
        jobs.map((job) => (
          <CvRow
            key={`${company}-${job.title}`}
            aside={
              <>
                <p
                  className={cn(
                    'font-medium tabular-nums',
                    job.end === 'Present' ? 'text-primary' : 'text-foreground'
                  )}
                >
                  {job.start} – {job.end}
                </p>
                {badges.map((badge) => (
                  <p key={badge}>{badge}</p>
                ))}
              </>
            }
          >
            <h3 className="text-xl leading-snug font-semibold">{job.title}</h3>
            <p className="mt-0.5 mb-3 text-muted-foreground">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary hover:underline"
                >
                  {company}
                  <ArrowUpRightIcon aria-hidden className="size-4 print:hidden" />
                </a>
              ) : (
                company
              )}
            </p>
            <BulletList items={job.description} />
          </CvRow>
        ))
      )}
    </CvRows>
  )
}

/* ---------------- Skills ---------------- */

export function RoleSkills() {
  const { role } = useRole()
  return (
    <CvRows>
      {role.skillGroups.map((group) => (
        <CvRow
          key={group.name}
          aside={
            <h3 className="font-sans text-base leading-snug font-medium tracking-normal text-foreground">
              {group.name}
            </h3>
          }
        >
          <Tags items={group.skills} />
        </CvRow>
      ))}
    </CvRows>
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
        <CvRows>
          {role.projects.map((project) => (
            <CvRow key={project.title} aside={project.category}>
              <SelectedProject project={project} onDeepDive={() => setDeepDive(project)} />
            </CvRow>
          ))}
        </CvRows>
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
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-xl leading-snug font-semibold">
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
              {project.title}
              <ArrowUpRightIcon
                aria-hidden
                className="ml-1 inline size-4 text-muted-foreground print:hidden"
              />
            </a>
          ) : (
            project.title
          )}
        </h3>
        {link && (
          <p className="hidden text-sm text-muted-foreground print:block">
            {link.replace('https://', '')}
          </p>
        )}
        <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
      </div>
      {project.highlights && <BulletList items={project.highlights} />}
      <Tags items={project.techStack} />
      {project.architecture && (
        <Button
          variant="outline"
          size="sm"
          onClick={onDeepDive}
          aria-label={`View architecture of ${project.title}`}
          className="print:hidden"
        >
          <LayersIcon />
          Architecture
        </Button>
      )}
    </div>
  )
}
