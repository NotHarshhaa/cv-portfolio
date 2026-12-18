import { ArrowUpRightIcon, AwardIcon } from 'lucide-react'
import { CardGrid, Tags } from '@/components/cv-section'
import type { CertificationEntry } from '@/types'

export function CertificationsSection({ certifications }: { certifications: CertificationEntry[] }) {
  return (
    <CardGrid>
      {certifications.map((cert) => {
        // The issuer is already shown, so skip badges that repeat it
        const tags = [
          ...(cert.badges ?? []).filter((badge) => !cert.issuer.includes(badge)),
          ...(cert.skills ?? [])
        ]
        return (
          <li key={cert.title} className="flex gap-4">
            <span
              aria-hidden
              className="shape-cookie flex size-13 shrink-0 items-center justify-center bg-tertiary-container text-tertiary-container-foreground print:hidden"
            >
              <AwardIcon className="size-5.5" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg leading-snug font-semibold">{cert.title}</h3>
              <p className="mt-0.5 mb-3 text-muted-foreground">
                {cert.issuer} · <span className="tabular-nums">{cert.issueDate}</span>
              </p>
              <Tags items={tags} />
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify credential for ${cert.title}`}
                  className="mt-2 inline-flex min-h-8 items-center gap-1 font-medium text-primary hover:underline"
                >
                  Verify
                  <ArrowUpRightIcon aria-hidden className="size-4" />
                </a>
              )}
            </div>
          </li>
        )
      })}
    </CardGrid>
  )
}
