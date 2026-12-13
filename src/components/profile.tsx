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
import { OpenToWork } from '@/components/open-to-work'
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
      <div className="relative flex items-center gap-5 p-5 pb-0 sm:p-6 sm:pb-0 tall:min-h-0 tall:flex-1 tall:flex-col tall:items-stretch tall:gap-6 print:p-0">
        <div className="relative size-32 shrink-0 sm:max-lg:size-44 tall:mr-13 tall:size-auto tall:min-h-40 tall:flex-1 print:hidden">
          <OpenToWork>
            <Image
              src={data.avatar}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 304px, 176px"
              className="shape-cookie object-contain"
            />
          </OpenToWork>
        </div>
        <div className="min-w-0 pt-13 tall:pt-0 print:pt-0">
          <h1 className="text-3xl leading-[1.05] font-semibold sm:max-lg:text-4xl tall:text-4xl">{data.name}</h1>
          <p className="mt-2 text-lg leading-snug font-medium text-primary">{title}</p>
          <p className="text-muted-foreground">{specialty}</p>
        </div>
      </div>
      <div className="absolute top-4 right-4 z-10 print:hidden">
        <PageActions />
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

      <ul className="group-list mt-4 print:mt-2 print:flex print:flex-wrap print:gap-x-5 print:rounded-none print:border-0">
        {CONTACTS.map(({ name, value, url, icon: Icon }) => (
          <li key={url} className="flex print:bg-transparent">
            <a
              href={url}
              target={url.startsWith('http') ? '_blank' : undefined}
              rel={url.startsWith('http') ? 'noreferrer' : undefined}
              title={name}
              className="flex min-h-11 min-w-0 flex-1 items-center state-layer gap-3 px-4 print:min-h-0 print:px-0"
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
              className="flex h-11 items-center justify-center rounded-3xl bg-tonal text-tonal-foreground transition-[background-color,color,border-radius] duration-200 hover:rounded-2xl hover:bg-primary hover:text-primary-foreground active:rounded-xl print:bg-transparent print:h-auto print:border-0"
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
    <div className="relative flex items-center gap-2 tall:flex-col tall:items-end">
      <Button
        variant="ghost"
        size="icon-round"
        className="bg-tonal text-tonal-foreground hover:bg-card dark:hover:bg-card"
        onClick={copy}
        aria-label="Copy link to this CV with the current focus"
        title="Copy link"
      >
        {copied ? <CheckIcon className="text-primary" /> : <Share2Icon />}
      </Button>
      <Button
        variant="ghost"
        size="icon-round"
        className="bg-tonal text-tonal-foreground hover:bg-card dark:hover:bg-card"
        onClick={() => openTool('open-command-menu')}
        aria-label="Open command menu"
        title="Command menu (Ctrl K)"
      >
        <CommandIcon />
      </Button>
      {/* The `dark` class moves the switch, which avoids a hydration mismatch. */}
      <button
        type="button"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
        title="Toggle theme"
        className="theme-switch my-1.5"
      >
        <span>
          <SunIcon className="dark:hidden" />
          <MoonIcon className="hidden dark:block" />
        </span>
      </button>
      <span
        role="status"
        className="absolute top-full mt-2 right-0 left-auto text-sm whitespace-nowrap text-muted-foreground"
      >
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  )
}
