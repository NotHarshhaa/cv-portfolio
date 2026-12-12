'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  BotIcon,
  CheckIcon,
  CommandIcon,
  CopyIcon,
  GlobeIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  MoonIcon,
  PhoneIcon,
  Share2Icon,
  SunIcon,
  TerminalIcon
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { data } from '@/constants'
import { DownloadResumeButton } from '@/components/download-resume-button'
import { ProfileCounts } from '@/components/profile-counts'
import { roleShareUrl, useRole } from '@/components/role/role-context'
import { Button } from '@/components/ui/button'

const bareUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

const { email, tel, link, social } = data.contact

const CONTACTS = [
  { name: email.name, value: email.at, url: `mailto:${email.at}`, icon: MailIcon },
  {
    name: tel.name,
    value: tel.phoneNumber.replace(/^(\+91)(\d{5})(\d{5})$/, '$1 $2 $3'),
    url: `tel:${tel.phoneNumber}`,
    icon: PhoneIcon
  },
  {
    name: data.personalWebsiteUrl.name,
    value: bareUrl(data.personalWebsiteUrl.url),
    url: data.personalWebsiteUrl.url,
    icon: GlobeIcon
  },
  { name: link.name, value: bareUrl(link.url), url: link.url, icon: LinkIcon }
]

const openTool = (event: string) => window.dispatchEvent(new CustomEvent(event))

export function Profile() {
  const { role } = useRole()
  const [title, specialty] = role.headline.split(' — ')

  return (
    <header className="panel no-scrollbar relative flex flex-col overflow-hidden rounded-3xl lg:sticky lg:top-4 lg:h-[calc(100dvh-2rem)] lg:overflow-y-auto print:static print:h-auto print:overflow-visible print:rounded-none">
      {/* The portrait's teal backdrop fades into the panel: sideways on phones, downwards on desktop */}
      <Image
        src={data.avatar}
        alt=""
        width={704}
        height={704}
        priority
        sizes="(min-width: 1024px) 352px, 60vw"
        className="absolute top-0 right-0 h-68 w-3/5 max-w-72 object-cover object-top mask-l-from-60% mask-b-from-70% mask-b-to-97% mask-no-repeat tall:relative tall:h-auto tall:min-h-48 tall:w-full tall:max-w-none tall:flex-1 tall:mask-l-from-100% tall:mask-b-from-60% print:hidden"
      />
      <div className="absolute top-4 left-4 z-10 tall:right-4 tall:left-auto print:hidden">
        <PageActions />
      </div>

      <div className="relative flex min-h-72 flex-col justify-end p-5 pb-0 sm:p-6 sm:pb-0 tall:-mt-16 tall:min-h-0 print:min-h-0 print:p-0">
        <h1 className="max-w-[9ch] text-4xl leading-[1.02] font-semibold tall:max-w-none print:max-w-none">
          {data.name}
        </h1>
        <p className="mt-2.5 text-lg leading-snug font-medium text-primary">{title}</p>
        <p className="text-muted-foreground">{specialty}</p>
      </div>

      <div className="p-5 pt-4 sm:p-6 sm:pt-4 print:p-0">
        <div className="print:hidden">
          <DownloadResumeButton />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <a
            href={data.locationLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground hover:underline"
          >
            <MapPinIcon aria-hidden className="size-4" />
            {data.location}
          </a>
          <span className="print:hidden">Open to new opportunities</span>
        </div>

      <ul className="mt-4 border-t border-border print:mt-2 print:flex print:flex-wrap print:gap-x-5 print:rounded-none print:border-0">
        {CONTACTS.map(({ name, value, url, icon: Icon }) => (
          <li key={url} className="flex border-b border-border print:border-0">
            <a
              href={url}
              target={url.startsWith('http') ? '_blank' : undefined}
              rel={url.startsWith('http') ? 'noreferrer' : undefined}
              title={name}
              className="flex min-h-11 min-w-0 flex-1 items-center gap-3 transition-colors hover:text-primary print:min-h-0"
            >
              <Icon aria-hidden className="size-4.5 shrink-0 text-primary print:hidden" />
              <span className="sr-only">{name}: </span>
              <span className="truncate">{value}</span>
            </a>
            {value === email.at && <CopyEmailButton />}
          </li>
        ))}
      </ul>

      <ul className="mt-4 grid grid-cols-4 gap-2 print:mt-0 print:flex print:flex-wrap print:gap-x-5">
        {social.map(({ name, url, icon: Icon }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="flex h-11 items-center justify-center rounded-full bg-card transition-colors hover:bg-primary hover:text-primary-foreground print:h-auto print:border-0"
            >
              <Icon className="size-4.5 print:hidden" />
              <span className="hidden print:inline">{bareUrl(url)}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-3 grid grid-cols-2 gap-2 print:hidden">
        <Button variant="secondary" onClick={() => openTool('open-ai-agent')}>
          <BotIcon />
          Ask my agent
        </Button>
        <Button variant="secondary" onClick={() => openTool('open-terminal')}>
          <TerminalIcon />
          Terminal
        </Button>
      </div>

      <ProfileCounts />
      </div>
    </header>
  )
}

function useCopy(getText: () => string) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText())
      setCopied(true)
    } catch {
      // Clipboard access was blocked.
    }
  }
  return { copied, copy }
}

function CopyEmailButton() {
  const { copied, copy } = useCopy(() => email.at)
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email copied' : 'Copy email'}
      title="Copy email"
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground print:hidden"
    >
      {copied ? <CheckIcon className="size-4 text-primary" /> : <CopyIcon className="size-4" />}
    </button>
  )
}

function PageActions() {
  const { roleId } = useRole()
  const { resolvedTheme, setTheme } = useTheme()
  const { copied, copy } = useCopy(() => roleShareUrl(roleId))

  return (
    <div className="relative flex gap-2">
      <Button
        variant="ghost"
        size="icon-round"
        className="bg-background/80 text-foreground hover:bg-background dark:hover:bg-background"
        onClick={copy}
        aria-label="Copy link to this CV with the current focus"
        title="Copy link"
      >
        {copied ? <CheckIcon className="text-primary" /> : <Share2Icon />}
      </Button>
      <Button
        variant="ghost"
        size="icon-round"
        className="bg-background/80 text-foreground hover:bg-background dark:hover:bg-background"
        onClick={() => openTool('open-command-menu')}
        aria-label="Open command menu"
        title="Command menu (Ctrl K)"
      >
        <CommandIcon />
      </Button>
      {/* Icons swap through the `dark` class, which avoids a hydration mismatch. */}
      <Button
        variant="ghost"
        size="icon-round"
        className="bg-background/80 text-foreground hover:bg-background dark:hover:bg-background"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
        title="Toggle theme"
      >
        <MoonIcon className="dark:hidden" />
        <SunIcon className="hidden dark:block" />
      </Button>
      <span
        role="status"
        className="absolute top-full left-0 mt-2 tall:right-0 tall:left-auto text-sm whitespace-nowrap text-muted-foreground"
      >
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  )
}
