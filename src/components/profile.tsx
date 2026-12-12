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
    <header className="no-scrollbar lg:sticky lg:top-0 lg:max-h-dvh lg:overflow-y-auto lg:py-8 print:static print:max-h-none print:p-0">
      <div className="flex items-start justify-between gap-4 print:hidden">
        <Image
          src={data.avatar}
          alt=""
          width={88}
          height={88}
          priority
          className="size-22 rounded-3xl object-cover"
        />
        <PageActions />
      </div>

      <h1 className="mt-5 text-3xl leading-tight font-semibold print:mt-0">{data.name}</h1>
      <p className="mt-2 text-lg leading-snug font-medium text-primary">{title}</p>
      <p className="text-muted-foreground">{specialty}</p>
      <a
        href={data.locationLink}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline"
      >
        <MapPinIcon aria-hidden className="size-4" />
        {data.location}
      </a>

      <div className="mt-5 print:hidden">
        <DownloadResumeButton />
        <p className="mt-2 text-center text-sm text-muted-foreground">Open to new opportunities</p>
      </div>

      <ul className="mt-4 overflow-hidden rounded-2xl border border-border bg-card print:mt-2 print:flex print:flex-wrap print:gap-x-5 print:rounded-none print:border-0">
        {CONTACTS.map(({ name, value, url, icon: Icon }) => (
          <li key={url} className="flex border-b border-border last:border-b-0 print:border-0">
            <a
              href={url}
              target={url.startsWith('http') ? '_blank' : undefined}
              rel={url.startsWith('http') ? 'noreferrer' : undefined}
              title={name}
              className="flex min-h-11 min-w-0 flex-1 items-center gap-3 px-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2 print:min-h-0 print:px-0"
            >
              <Icon aria-hidden className="size-4.5 shrink-0 text-primary print:hidden" />
              <span className="sr-only">{name}: </span>
              <span className="truncate">{value}</span>
            </a>
            {value === email.at && <CopyEmailButton />}
          </li>
        ))}
      </ul>

      <ul className="mt-3 grid grid-cols-4 gap-2 print:mt-0 print:flex print:flex-wrap print:gap-x-5">
        {social.map(({ name, url, icon: Icon }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="flex h-11 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary print:h-auto print:border-0"
            >
              <Icon className="size-4.5 print:hidden" />
              <span className="hidden print:inline">{bareUrl(url)}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-3 grid grid-cols-2 gap-2 print:hidden">
        <Button variant="outline" onClick={() => openTool('open-ai-agent')}>
          <BotIcon />
          Ask my agent
        </Button>
        <Button variant="outline" onClick={() => openTool('open-terminal')}>
          <TerminalIcon />
          Terminal
        </Button>
      </div>

      <ProfileCounts />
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
      className="flex size-11 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:-outline-offset-2 print:hidden"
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
        variant="outline"
        size="icon-round"
        onClick={copy}
        aria-label="Copy link to this CV with the current focus"
        title="Copy link"
      >
        {copied ? <CheckIcon className="text-primary" /> : <Share2Icon />}
      </Button>
      <Button
        variant="outline"
        size="icon-round"
        onClick={() => openTool('open-command-menu')}
        aria-label="Open command menu"
        title="Command menu (Ctrl K)"
      >
        <CommandIcon />
      </Button>
      {/* Icons swap through the `dark` class, which avoids a hydration mismatch. */}
      <Button
        variant="outline"
        size="icon-round"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
        title="Toggle theme"
      >
        <MoonIcon className="dark:hidden" />
        <SunIcon className="hidden dark:block" />
      </Button>
      <span
        role="status"
        className="absolute top-full right-0 mt-2 text-sm whitespace-nowrap text-muted-foreground"
      >
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  )
}
