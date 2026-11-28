import React from 'react'
import Image from 'next/image'
import { ButtonLink } from '@/components/button-link'
import { CommandMenu } from '@/components/command-menu'
import { GlobeIcon } from 'lucide-react'
import { data } from '@/constants'
import { RESUME_DATA } from '@/data/resume-data'
import { NavigationMenu } from '@/components/navigation-menu'
import { Corners } from '@/components/frame'
import { ScrollToTop } from '@/components/scroll-to-top'
import { CopyButton } from '@/components/copy-button'
import { SkillsCategorized } from '@/components/skills-categorized'
import { DownloadResumeButton } from '@/components/download-resume-button'
import { StatsSection } from '@/components/stats-section'
import { ProjectsSection } from '@/components/projects-section'
import { WorkTimeline } from '@/components/work-timeline'
import { ArchitectureVisualizer } from '@/components/architecture-visualizer'
import { CorePillars } from '@/components/core-pillars'
import { FeaturedProducts } from '@/components/featured-products'
import { CertificationsSection } from '@/components/certifications-section'
import { CommunityImpactSection } from '@/components/community-impact-section'
import { ViewsBadge } from '@/components/views-badge'
import { GithubFollowersBadge } from '@/components/github-followers-badge'
import { GitHubIcon } from '@/components/icons'
import { FlipWords } from '@/components/flip-words'
import { Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { SiteFooter } from '@/components/site-footer'
import { ArrowRightIcon } from 'lucide-react'
import {
  BracketTitle,
  Frame,
  FrameBody,
  FrameHeader
} from '@/components/frame'

const MemoizedButtonLink = React.memo(ButtonLink)

const roles = RESUME_DATA.role
  ? RESUME_DATA.role.split('•')
      .map((part) => part.trim())
      .filter(Boolean)
  : []

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: RESUME_DATA.name,
  jobTitle: RESUME_DATA.role || 'Platform Engineer',
  url: RESUME_DATA.personalWebsiteUrl.url,
  email: RESUME_DATA.contact.email.at,
  telephone: RESUME_DATA.contact.tel.phoneNumber,
  address: {
    '@type': 'PostalAddress',
    addressLocality: RESUME_DATA.location
  },
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
  knowsAbout: RESUME_DATA.skills
}

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:border focus:border-border focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NavigationMenu />
      <main
        id="main-content"
        className="site-shell relative scroll-my-12 pt-24 pb-8 xl:pb-12 print:p-12 sm:pt-28"
      >
        <div className="flex w-full flex-col gap-4 print:gap-6">
          <Frame>
            <FrameHeader label="CV / Resume">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 print:hidden">
                <GithubFollowersBadge />
                <ViewsBadge />
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  Print ready
                </span>
              </div>
            </FrameHeader>
            <FrameBody className="py-8 sm:py-10 2xl:py-12">
              <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between 2xl:gap-10">
                <div className="flex-1 space-y-4">
                  <Reveal immediate>
                    <div>
                      <div className="inline-flex items-center gap-2.5 border border-primary/30 bg-primary/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary print:hidden">
                        <span className="relative flex size-2">
                          <span
                            aria-hidden
                            className="absolute inline-flex size-full animate-ping bg-primary opacity-50"
                          />
                          <span
                            aria-hidden
                            className="relative inline-flex size-2 bg-primary"
                          />
                        </span>
                        Open to new opportunities
                      </div>
                      <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl 2xl:text-6xl">
                        <BracketTitle>{data.name}</BracketTitle>
                      </h1>
                      {roles.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 font-heading text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl 2xl:text-4xl">
                          <FlipWords words={roles} />
                        </div>
                      )}
                      <p className="mt-3 max-w-2xl text-base text-muted-foreground 2xl:max-w-4xl 2xl:text-lg">
                        {data.about}
                      </p>
                    </div>
                  </Reveal>

                  <Reveal immediate delay={0.1} className="space-y-4">
                    <a
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-opacity hover:opacity-70 2xl:text-base"
                      href={data.locationLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${data.location} on Google Maps`}
                    >
                      <GlobeIcon className="size-4" aria-hidden="true" />
                      {data.location}
                    </a>

                    <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
                      <Button asChild>
                        <a
                          href={`mailto:${data.contact.email.at}`}
                          aria-label="Email Harshhaa"
                        >
                          <span>Get in Touch</span>
                          <ArrowRightIcon data-icon="inline-end" />
                        </a>
                      </Button>
                      <DownloadResumeButton />
                      <MemoizedButtonLink data={data} />
                    </div>
                    <div className="hidden flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-xs text-muted-foreground print:flex">
                      <span>{data.contact.email.at}</span>
                      <span>{data.contact.tel.phoneNumber}</span>
                      <span>{data.personalWebsiteUrl.url}</span>
                      <span>github.com/NotHarshhaa</span>
                    </div>
                  </Reveal>
                </div>

                <Reveal immediate delay={0.15} className="shrink-0">
                  <div className="flex flex-col items-center">
                    <a
                      href="https://github.com/NotHarshhaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block focus:outline-none"
                      aria-label="Visit GitHub profile"
                    >
                      <span className="relative block box-glow">
                        <Corners />
                        <div className="relative size-28 overflow-hidden border border-border bg-muted sm:size-32 2xl:size-36">
                          <Image
                            src={RESUME_DATA.avatar}
                            alt={RESUME_DATA.name}
                            width={144}
                            height={144}
                            priority
                            className="size-full object-cover grayscale-[30%] transition-all duration-500 hover:grayscale-0"
                          />
                        </div>
                      </span>
                    </a>
                    <a
                      href="https://github.com/NotHarshhaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 border border-border/70 bg-muted/30 px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary print:hidden"
                      title="GitHub Profile"
                    >
                      <GitHubIcon className="size-3" />
                      <span>@NotHarshhaa</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </FrameBody>
          </Frame>

          <Reveal>
            <Frame id="about" className="scroll-mt-28">
            <FrameHeader label="About">
              <CopyButton
                text={data.contact.email.at}
                label={`email (${data.contact.email.at})`}
                className="print:hidden"
              />
            </FrameHeader>
            <FrameBody className="space-y-6">
              <div className="space-y-4 max-w-4xl 2xl:max-w-5xl">
                {data.summary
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
              <StatsSection />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="pillars" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Core Pillars & Capabilities">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums print:hidden">
                Platform • AI Infra • MCP • DevOps
              </span>
            </FrameHeader>
            <FrameBody className="p-0 sm:p-0 2xl:p-0">
              <CorePillars />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="products" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Featured AI Products & Platforms">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums print:hidden">
                Production & Open Source
              </span>
            </FrameHeader>
            <FrameBody className="p-0 sm:p-0 2xl:p-0">
              <FeaturedProducts />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="work" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Work Experience" />
            <WorkTimeline work={data.work} />
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="architecture" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Architecture & Topology">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums print:hidden">
                Interactive Cloud Canvas
              </span>
            </FrameHeader>
            <FrameBody className="py-6 sm:py-8">
              <ArchitectureVisualizer />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="skills" className="scroll-mt-28">
            <FrameHeader label="Skills" />
            <FrameBody>
              <SkillsCategorized skills={data.skills} />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="certifications" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Certifications & Credentials">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums print:hidden">
                Verified Industry Credentials
              </span>
            </FrameHeader>
            <FrameBody className="p-0 sm:p-0 2xl:p-0">
              <CertificationsSection certifications={data.certifications} />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal className="print-force-new-page">
            <Frame
              id="projects"
              className="scroll-mt-28 overflow-visible"
            >
            <FrameHeader label="Projects" />
            <FrameBody>
              <ProjectsSection projects={data.projects} />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="community" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Open Source & Community Impact">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums print:hidden">
                250k+ Readers Worldwide
              </span>
            </FrameHeader>
            <FrameBody>
              <CommunityImpactSection />
            </FrameBody>
          </Frame>
          </Reveal>

          <Reveal>
            <Frame id="education" className="scroll-mt-28 overflow-visible">
            <FrameHeader label="Education" />
            <ul>
              {data.education.map((education, index) => (
                <li
                  key={education.school}
                  className={
                    index < data.education.length - 1
                      ? 'border-b border-border'
                      : undefined
                  }
                >
                  <div className="space-y-3 px-4 py-6 sm:px-6 sm:py-8">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-base font-medium">
                        {education.school}
                      </h3>
                      <time className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                        {education.start} — {education.end}
                      </time>
                    </div>
                    <p className="text-sm text-foreground/90">
                      {education.degree}
                    </p>
                    <ul className="space-y-1.5 max-w-4xl 2xl:max-w-5xl">
                      {education.description.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm leading-relaxed text-muted-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </Frame>
          </Reveal>

          <SiteFooter />
        </div>

        <CommandMenu
          links={[
            {
              url: data.personalWebsiteUrl.url,
              title: data.personalWebsiteUrl.name
            },
            {
              url: `mailto:${data.contact.email.at}`,
              title: data.contact.email.name
            },
            {
              url: `tel:${data.contact.tel.phoneNumber}`,
              title: data.contact.tel.name
            },
            ...data.contact.social.map((socialMediaLink) => ({
              url: socialMediaLink.url,
              title: socialMediaLink.name
            })),
            {
              url: data.contact.link.url,
              title: data.contact.link.name
            }
          ]}
        />
        <ScrollToTop />
      </main>
    </>
  )
}
