'use client'

import * as React from 'react'
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut
} from '@/components/ui/command'
import { 
	SunIcon, 
	MoonIcon, 
	MailIcon, 
	PhoneIcon, 
	GlobeIcon, 
	LinkIcon,
	ArrowUpIcon,
	CopyIcon,
	CheckIcon,
	ExternalLinkIcon,
	PrinterIcon,
	TerminalIcon,
	BotIcon,
	UserIcon,
	BriefcaseIcon,
	AwardIcon,
	FolderGit2Icon,
	UsersIcon,
	GraduationCapIcon,
	HashIcon,
	DownloadIcon
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon, TelegramIcon } from '@/components/icons'
import { useTheme } from 'next-themes'
import { useRole } from '@/components/role/role-context'
import { ROLE_ICONS } from '@/components/role/role-switcher'
import { resumePdfUrl } from '@/data/roles'

interface Link {
	url: string
	title: string
	tag?: string
}

interface Props {
	links: Link[]
}

const RECENT_STORAGE_KEY = 'recent_pages'

// Portfolio main sections with metadata
const SECTIONS = [
	{ id: 'about', label: 'About & Overview', icon: UserIcon },
	{ id: 'work', label: 'Work Experience', icon: BriefcaseIcon },
	{ id: 'skills', label: 'Technical Skills', icon: TerminalIcon },
	{ id: 'projects', label: 'Selected & Open-Source Projects', icon: FolderGit2Icon },
	{ id: 'certifications', label: 'Certifications & Credentials', icon: AwardIcon },
	{ id: 'education', label: 'Education', icon: GraduationCapIcon },
	{ id: 'community', label: 'Open Source & Community', icon: UsersIcon },
]

// Icon mapping for different link types
const getLinkIcon = (url: string, title: string) => {
	if (url.includes('github.com')) return <GitHubIcon className='mr-2 h-4 w-4 shrink-0' />
	if (url.includes('linkedin.com')) return <LinkedInIcon className='mr-2 h-4 w-4 shrink-0' />
	if (url.includes('t.me') || url.includes('telegram')) return <TelegramIcon className='mr-2 h-4 w-4 shrink-0' />
	if (url.startsWith('mailto:')) return <MailIcon className='mr-2 h-4 w-4 shrink-0' />
	if (url.startsWith('tel:')) return <PhoneIcon className='mr-2 h-4 w-4 shrink-0' />
	if (title.toLowerCase().includes('portfolio') || title.toLowerCase().includes('website')) return <GlobeIcon className='mr-2 h-4 w-4 shrink-0' />
	return <LinkIcon className='mr-2 h-4 w-4 shrink-0' />
}

// Categorize links
const categorizeLink = (link: Link): string => {
	if (link.tag) return link.tag
	if (link.url.includes('github.com')) return 'GitHub'
	if (link.url.includes('linkedin.com')) return 'Professional'
	if (link.url.startsWith('mailto:')) return 'Contact'
	if (link.url.startsWith('tel:')) return 'Contact'
	if (link.title.toLowerCase().includes('portfolio') || link.title.toLowerCase().includes('website')) return 'Portfolio'
	return 'Links'
}

export function CommandMenu({ links }: Props) {
	const [open, setOpen] = React.useState(false)
	const [recentPages, setRecentPages] = React.useState<Link[]>([])
	const [copiedUrl, setCopiedUrl] = React.useState<string | null>(null)
	const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
	const { resolvedTheme, setTheme } = useTheme()
	const { roles, roleId, setRole } = useRole()

	React.useEffect(() => {
		const down = (e: KeyboardEvent) => {
			if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault()
				setOpen((prev) => {
					const next = !prev
					if (next) window.dispatchEvent(new CustomEvent('close-overlays'))
					return next
				})
			}
		}
		const handleOpen = () => {
			window.dispatchEvent(new CustomEvent('close-overlays'))
			setOpen(true)
		}
		const handleClose = () => setOpen(false)
		document.addEventListener('keydown', down)
		window.addEventListener('open-command-menu', handleOpen)
		window.addEventListener('close-command-menu', handleClose)
		return () => {
			document.removeEventListener('keydown', down)
			window.removeEventListener('open-command-menu', handleOpen)
			window.removeEventListener('close-command-menu', handleClose)
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
		}
	}, [])

	React.useEffect(() => {
		try {
			const stored = localStorage.getItem(RECENT_STORAGE_KEY)
			if (stored) {
				const parsed = JSON.parse(stored)
				if (Array.isArray(parsed)) {
					setRecentPages(
						parsed.filter(
							(item): item is Link =>
								Boolean(item) &&
								typeof item.url === 'string' &&
								typeof item.title === 'string'
						)
					)
				}
			}
		} catch {
			// Invalid JSON or storage disabled
		}
	}, [])

	const handleLinkSelect = (link: Link) => {
		setOpen(false)
		if (link.url.startsWith('mailto:') || link.url.startsWith('tel:')) {
			window.location.assign(link.url)
		} else {
			window.open(link.url, '_blank', 'noopener,noreferrer')
		}

		const updated = [link, ...recentPages.filter((l) => l.url !== link.url)].slice(0, 5)
		setRecentPages(updated)
		try {
			localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updated))
		} catch {
			// Ignore storage quota/privacy errors
		}
	}

	const handleSectionSelect = (sectionId: string) => {
		setOpen(false)
		const element = document.getElementById(sectionId)
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' })
		}
	}

	const handleCopyLink = async (e: React.MouseEvent, url: string) => {
		e.stopPropagation()
		const textToCopy = url.replace('mailto:', '').replace('tel:', '')
		try {
			await navigator.clipboard.writeText(textToCopy)
			setCopiedUrl(url)
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
			copyTimerRef.current = setTimeout(() => {
				setCopiedUrl(null)
			}, 2000)
		} catch {
			// Clipboard API unavailable or denied
		}
	}

	const handleScrollToTop = () => {
		setOpen(false)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const grouped = links.reduce<Record<string, Link[]>>((acc, link) => {
		const tag = categorizeLink(link)
		acc[tag] = acc[tag] || []
		acc[tag].push(link)
		return acc
	}, {})

	return (
		<CommandDialog open={open} onOpenChange={setOpen}>
			<CommandInput placeholder='Search sections, actions, and links' />

			<CommandList>
				<CommandEmpty>
					No matches. Try a section name, action, or link.
				</CommandEmpty>

				{/* System Tools & Actions */}
				<CommandGroup heading='Tools'>
					<CommandItem
						onSelect={() => {
							setOpen(false)
							window.dispatchEvent(new CustomEvent('open-ai-agent'))
						}}
					>
						<BotIcon className='text-primary' />
						<span className='flex-1 font-medium'>Ask Harshhaa’s agent</span>
						<CommandShortcut>⌘J</CommandShortcut>
					</CommandItem>

					<CommandItem
						onSelect={() => {
							setOpen(false)
							window.dispatchEvent(new CustomEvent('open-terminal'))
						}}
					>
						<TerminalIcon />
						<span className='flex-1 font-medium'>Open terminal</span>
						<CommandShortcut>`</CommandShortcut>
					</CommandItem>

					<CommandItem
						onSelect={() => {
							setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
							setOpen(false)
						}}
					>
						{resolvedTheme === 'dark' ? (
							<>
								<SunIcon className='text-warning' />
								<span className='flex-1'>Switch to light theme</span>
							</>
						) : (
							<>
								<MoonIcon className='text-muted-foreground' />
								<span className='flex-1'>Switch to dark theme</span>
							</>
						)}
					</CommandItem>

					<CommandItem
						onSelect={() => {
							setOpen(false)
							setTimeout(() => window.print(), 150)
						}}
					>
						<PrinterIcon />
						<span className='flex-1'>Print this CV</span>
						<CommandShortcut>⌘P</CommandShortcut>
					</CommandItem>

					<CommandItem onSelect={handleScrollToTop}>
						<ArrowUpIcon />
						<span className='flex-1'>Back to top</span>
						<CommandShortcut>↑</CommandShortcut>
					</CommandItem>
				</CommandGroup>

				{/* Role tailoring */}
				<CommandSeparator />
				<CommandGroup heading='CV focus'>
					{roles.map((r) => {
						const RoleIcon = ROLE_ICONS[r.id]
						return (
							<CommandItem
								key={r.id}
								value={`role ${r.label} ${r.hint}`}
								onSelect={() => {
									setRole(r.id)
									setOpen(false)
								}}
							>
								<RoleIcon className={r.id === roleId ? 'text-primary' : 'text-muted-foreground'} />
								<span className='flex-1'>{r.label}</span>
								<span className='mr-1 hidden text-sm text-muted-foreground sm:inline'>{r.hint}</span>
								{r.id === roleId && <CheckIcon className='text-primary' />}
							</CommandItem>
						)
					})}
				</CommandGroup>

				{/* Resume downloads */}
				<CommandSeparator />
				<CommandGroup heading='Download resume (PDF)'>
					{roles.map((r) => (
						<CommandItem
							key={`resume-${r.id}`}
							value={`resume download pdf ${r.label}`}
							onSelect={() => {
								window.open(resumePdfUrl(r), '_blank', 'noopener,noreferrer')
								setOpen(false)
							}}
						>
							<DownloadIcon className={r.id === roleId ? 'text-primary' : 'text-muted-foreground'} />
							<span className='flex-1'>{r.resume.title}</span>
							<span className='mr-1 hidden text-sm text-muted-foreground sm:inline'>PDF</span>
						</CommandItem>
					))}
				</CommandGroup>

				{/* Navigation / Page Sections */}
				<CommandSeparator />
				<CommandGroup heading='Go to section'>
					{SECTIONS.map((section) => {
						const SectionIcon = section.icon
						return (
							<CommandItem
								key={section.id}
								onSelect={() => handleSectionSelect(section.id)}
							>
								<SectionIcon className='text-muted-foreground' />
								<span className='flex-1'>{section.label}</span>
							</CommandItem>
						)
					})}
				</CommandGroup>

				{/* Recently Visited */}
				{recentPages.length > 0 && (
					<>
						<CommandSeparator />
						<CommandGroup heading='Recently visited'>
							{recentPages.map((link) => (
								<CommandItem
									key={link.url}
									value={`recent-${link.title}-${link.url}`}
									onSelect={() => handleLinkSelect(link)}
								>
									{getLinkIcon(link.url, link.title)}
									<span className='flex-1'>{link.title}</span>
									<button
										type='button'
										className='inline-flex size-8 items-center justify-center rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors'
										onClick={(e) => handleCopyLink(e, link.url)}
										aria-label={`Copy ${link.title}`}
										title='Copy address'
									>
										{copiedUrl === link.url ? (
											<CheckIcon className='h-3 w-3 text-success' />
										) : (
											<CopyIcon className='h-3 w-3' />
										)}
									</button>
									<ExternalLinkIcon className='ml-1.5 h-3 w-3 opacity-40' />
								</CommandItem>
							))}
						</CommandGroup>
					</>
				)}

				{/* External Links & Socials */}
				{Object.entries(grouped)
					.sort(([a], [b]) => {
						if (a === 'Contact') return -1
						if (b === 'Contact') return 1
						return a.localeCompare(b)
					})
					.map(([tag, tagLinks]) => (
						<React.Fragment key={tag}>
							<CommandSeparator />
							<CommandGroup heading={tag}>
								{tagLinks.map((link) => (
									<CommandItem 
										key={link.url} 
										onSelect={() => handleLinkSelect(link)}
									>
										{getLinkIcon(link.url, link.title)}
										<span className='flex-1'>{link.title}</span>
										<button
											type='button'
											className='inline-flex size-8 items-center justify-center rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors'
											onClick={(e) => handleCopyLink(e, link.url)}
											aria-label={`Copy ${link.title}`}
											title='Copy link'
										>
											{copiedUrl === link.url ? (
												<CheckIcon className='h-3 w-3 text-success' />
											) : (
												<CopyIcon className='h-3 w-3' />
											)}
										</button>
										<ExternalLinkIcon className='ml-1.5 h-3 w-3 opacity-40' />
									</CommandItem>
								))}
							</CommandGroup>
						</React.Fragment>
					))}
			</CommandList>
		</CommandDialog>
	)
}
