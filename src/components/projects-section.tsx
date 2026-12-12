'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRightIcon, LayersIcon, SearchIcon } from 'lucide-react'
import { ProjectDeepDive } from '@/components/project-deep-dive'
import { Button } from '@/components/ui/button'
import type { Project } from '@/types'

const fieldClass =
  'h-11 w-full rounded-xl border border-input bg-card text-base placeholder:text-muted-foreground'

/** Searchable open-source library. */
export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)

  const tags = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.techStack))).sort(),
    [projects]
  )

  const term = query.trim().toLowerCase()
  const visible = projects.filter(
    (p) =>
      (!tag || p.techStack.includes(tag)) &&
      [p.title, p.description, ...p.techStack].join(' ').toLowerCase().includes(term)
  )

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-[1fr_14rem]">
        <div className="relative">
          <SearchIcon
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            aria-label="Search projects by name, description, or technology"
            className={`${fieldClass} pr-3 pl-11`}
          />
        </div>
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          aria-label="Filter projects by technology"
          className={`${fieldClass} px-3`}
        >
          <option value="">All technologies</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <p role="status" className="text-sm text-muted-foreground">
        {visible.length === projects.length
          ? `${projects.length} projects`
          : `${visible.length} of ${projects.length} projects`}
      </p>

      <ul className="grid gap-3 sm:grid-cols-2">
        {visible.map((project) => (
          <li
            key={project.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-5"
          >
            <h3 className="leading-snug font-semibold">
              {project.link ? (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary hover:underline"
                >
                  {project.title}
                  <ArrowUpRightIcon
                    aria-hidden
                    className="ml-1 inline size-4 text-muted-foreground"
                  />
                </a>
              ) : (
                project.title
              )}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-pretty">{project.description}</p>
            <p className="mt-2 mb-4 text-sm text-muted-foreground">{project.techStack.join(', ')}</p>
            {project.architecture && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelected(project)}
                aria-label={`View architecture of ${project.title}`}
                className="mt-auto self-start"
              >
                <LayersIcon />
                Architecture
              </Button>
            )}
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border px-6 py-12 text-center">
          <p className="font-medium">No projects match your search</p>
          <Button
            variant="link"
            onClick={() => {
              setQuery('')
              setTag('')
            }}
          >
            Show all projects
          </Button>
        </div>
      )}

      <ProjectDeepDive
        project={selected}
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </div>
  )
}
