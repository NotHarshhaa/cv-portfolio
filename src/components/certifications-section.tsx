import { ArrowUpRightIcon } from 'lucide-react'
import { CvRow, CvRows, Tags } from '@/components/cv-section'
import type { CertificationEntry } from '@/types'

export function CertificationsSection({ certifications }: { certifications: CertificationEntry[] }) {
  return (
    <CvRows>
      {certifications.map((cert) => {
        // The issuer is already shown, so skip badges that repeat it
        const tags = [
          ...(cert.badges ?? []).filter((badge) => !cert.issuer.includes(badge)),
          ...(cert.skills ?? [])
        ]
        return (
          <CvRow
            key={cert.title}
            aside={<p className="font-medium text-foreground tabular-nums">{cert.issueDate}</p>}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h3 className="text-lg leading-snug font-semibold">{cert.title}</h3>
                <p className="mt-0.5 text-muted-foreground">{cert.issuer}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify credential for ${cert.title}`}
                    className="mt-1 inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    Verify
                    <ArrowUpRightIcon aria-hidden className="size-4" />
                  </a>
                )}
              </div>
              <Tags items={tags} />
            </div>
          </CvRow>
        )
      })}
    </CvRows>
  )
}
