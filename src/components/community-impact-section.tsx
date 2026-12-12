import { ArrowUpRightIcon } from 'lucide-react'
import { StatGrid, type Stat } from '@/components/cv-section'
import { Button } from '@/components/ui/button'

const IMPACT_STATS: Stat[] = [
  {
    value: '250K+',
    label: 'Global Readers',
    description: 'Engineers reached worldwide across Hashnode & DEV.to'
  },
  {
    value: '120+',
    label: 'Technical Guides',
    description: 'In-depth architecture blueprints and troubleshooting tutorials'
  },
  {
    value: '40+',
    label: 'Open Source Repos',
    description: 'Production templates, Helm charts, and IaC blueprints'
  },
  {
    value: 'Top Author',
    label: 'Community Awards',
    description: 'Recognized technical voice & DevOps ambassador'
  }
]

const CHANNELS = [
  { label: 'DEV.to Profile', url: 'https://dev.to/notharshhaa' },
  { label: 'Hashnode Blog', url: 'https://hashnode.com/@prodevopsguy' },
  { label: 'GitHub Repositories', url: 'https://github.com/NotHarshhaa' }
]

export function CommunityImpactSection() {
  return (
    <div className="space-y-4">
      <p className="max-w-[70ch] print:max-w-none leading-relaxed text-pretty">
        Sharing practical DevOps, cloud and AI engineering — from Kubernetes and Terraform blueprints to
        MCP servers, AI agents and MLOps tooling — through open-source repositories and in-depth technical
        writing.
      </p>
      <StatGrid stats={IMPACT_STATS} />
      <div className="flex flex-wrap gap-2 print:hidden">
        {CHANNELS.map(({ label, url }) => (
          <Button key={url} variant="outline" asChild>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {label}
              <ArrowUpRightIcon />
            </a>
          </Button>
        ))}
      </div>
    </div>
  )
}
