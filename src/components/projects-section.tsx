'use client'

import React, { useState, useMemo, useCallback } from 'react'
import { ProjectCard } from '@/components/project-card'
import { ProjectFilter } from '@/components/project-filter'
import { ProjectDeepDive } from '@/components/project-deep-dive'
import type { Project } from '@/types'

interface ProjectsSectionProps {
  projects: Project[]
}

const MemoizedProjectCard = React.memo(ProjectCard)

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isDeepDiveOpen, setIsDeepDiveOpen] = useState(false)

  const safeProjects = useMemo(() => projects || [], [projects])

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    safeProjects.forEach((project) => {
      project?.techStack?.forEach((tag) => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [safeProjects])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return safeProjects.filter((project) => {
      const matchesSearch =
        query === '' ||
        project.title?.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query) ||
        project.techStack?.some((tag) => tag.toLowerCase().includes(query))

      const matchesTag =
        selectedTag === null || project.techStack?.includes(selectedTag)

      return matchesSearch && matchesTag
    })
  }, [safeProjects, searchQuery, selectedTag])

  const handleDeepDive = useCallback(
    (title: string) => {
      const project = safeProjects.find((p) => p.title === title)
      if (!project) return
      setSelectedProject(project)
      setIsDeepDiveOpen(true)
    },
    [safeProjects]
  )

  return (
    <div className="space-y-6">
      <ProjectFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
        allTags={allTags}
        totalCount={safeProjects.length}
        filteredCount={filteredProjects.length}
      />
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <MemoizedProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            tags={project.techStack}
            link={project.link?.href}
            isNew={project.isNew}
            onDeepDive={handleDeepDive}
          />
        ))}
      </ul>
      {filteredProjects.length === 0 && (
        <div className="py-8 text-center space-y-3">
          <p className="text-sm text-muted-foreground">
            No projects found matching your search criteria.
          </p>
          {(searchQuery || selectedTag) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedTag(null)
              }}
              className="border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              Reset filters
            </button>
          )}
        </div>
      )}

      <ProjectDeepDive
        project={selectedProject}
        open={isDeepDiveOpen}
        onOpenChange={setIsDeepDiveOpen}
      />
    </div>
  )
}
