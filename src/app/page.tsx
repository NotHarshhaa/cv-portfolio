import { data } from '@/constants'
import { RESUME_DATA } from '@/data/resume-data'
import { ROLES } from '@/data/roles'
import { CertificationsSection } from '@/components/certifications-section'
import { CommandMenu } from '@/components/command-menu'
import { CommunityImpactSection } from '@/components/community-impact-section'
import { BulletList, CvRow, CvRows, CvSection } from '@/components/cv-section'
import { CvToolbar } from '@/components/cv-toolbar'
import { PageOverlays } from '@/components/page-overlays'
import { Profile } from '@/components/profile'
import { RoleProvider } from '@/components/role/role-context'
import {
  RoleExperience,
  RoleProjects,
  RoleSkills,
  RoleSummary
} from '@/components/role/role-sections'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: RESUME_DATA.name,
  jobTitle: ROLES.map((r) => r.label).join(' / '),
  url: RESUME_DATA.personalWebsiteUrl.url,
  email: RESUME_DATA.contact.email.at,
  telephone: RESUME_DATA.contact.tel.phoneNumber,
  address: {
    '@type': 'PostalAddress',
    addressLocality: RESUME_DATA.location
  },
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
  knowsAbout: Array.from(
    new Set(ROLES.flatMap((r) => r.skillGroups.flatMap((g) => g.skills)))
  )
}

const commandLinks = [
  { url: data.personalWebsiteUrl.url, title: data.personalWebsiteUrl.name },
  { url: `mailto:${data.contact.email.at}`, title: data.contact.email.name },
  { url: `tel:${data.contact.tel.phoneNumber}`, title: data.contact.tel.name },
  ...data.contact.social.map(({ url, name }) => ({ url, title: name })),
  { url: data.contact.link.url, title: data.contact.link.name }
]

export default function Page() {
  return (
    <RoleProvider>
      <a
        href="#main-content"
        className="sr-only z-60 rounded-xl border border-border bg-card px-4 py-2 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-4 pt-6 sm:px-6 sm:pt-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14 lg:pt-0 print:block print:p-0">
        <div>
          <Profile />
        </div>

        <main id="main-content" className="min-w-0">
          <CvToolbar />
          <div className="space-y-12 pt-5 pb-16 print:space-y-6 print:pb-0">
            <CvSection id="about" title="About">
              <RoleSummary />
            </CvSection>

            <CvSection id="work" title="Work experience">
              <RoleExperience />
            </CvSection>

            <CvSection id="skills" title="Skills">
              <RoleSkills />
            </CvSection>

            <CvSection id="projects" title="Projects">
              <RoleProjects />
            </CvSection>

            <CvSection id="certifications" title="Certifications">
              <CertificationsSection certifications={data.certifications ?? []} />
            </CvSection>

            <CvSection id="education" title="Education">
              <CvRows>
                {data.education.map(({ school, degree, start, end, description }) => (
                  <CvRow
                    key={school}
                    aside={
                      <p className="font-medium text-foreground tabular-nums">
                        {start} – {end}
                      </p>
                    }
                  >
                    <h3 className="text-lg leading-snug font-semibold">{degree}</h3>
                    <p className="mt-0.5 text-muted-foreground">{school}</p>
                    {description.length > 0 && (
                      <div className="mt-3">
                        <BulletList items={description} />
                      </div>
                    )}
                  </CvRow>
                ))}
              </CvRows>
            </CvSection>

            <CvSection id="community" title="Open source & community">
              <CommunityImpactSection />
            </CvSection>
          </div>
        </main>
      </div>

      <PageOverlays />
      <CommandMenu links={commandLinks} />
    </RoleProvider>
  )
}
