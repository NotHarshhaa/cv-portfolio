export interface SocialLink {
	name: string
	url: string
	icon: React.ComponentType<{ className: string }>
}

export interface ContactLink {
	name: string
	url: string
}

export interface ContactEmail {
	name: string
	at: string
}

export interface ContactTel {
	name: string
	phoneNumber: string
}

export interface ContactInfo {
	link: ContactLink
	email: ContactEmail
	tel: ContactTel
	social: SocialLink[]
}

export interface EducationEntry {
	school: string
	degree: string
	start: string
	end: string
	description: string[]
}

export interface JobsEntry {
	title: string
	start: string
	end: string
	description: string[]
}

export interface WorkEntry {
	company: string
	link?: string
	badges: string[]
	jobs: JobsEntry[]
}

export interface ProjectLink {
	label: string
	href: string
}

export interface PersonalWebsiteUrl {
	name: string
	url: string
}

export interface ProjectMetric {
	label: string
	value: string
}

export interface Project {
	title: string
	techStack: string[]
	description: string
	link?: ProjectLink
	isNew?: boolean
	category?: string
	architecture?: string
	highlights?: string[]
	metrics?: ProjectMetric[]
}

export interface CertificationEntry {
	title: string
	issuer: string
	issueDate: string
	credentialUrl?: string
	badges?: string[]
	skills?: string[]
}

export interface ResumeData {
	name: string
	initials: string
	about: string
	location: string
	locationLink: string
	avatar: string
	personalWebsiteUrl: PersonalWebsiteUrl
	contact: ContactInfo
	education: EducationEntry[]
	projects: Project[]
	certifications?: CertificationEntry[]
}

/* ---------- Role-tailored CV ---------- */

export type RoleId = 'ai-engineer' | 'ai-devops' | 'ml-engineer'

export interface SkillGroup {
	name: string
	skills: string[]
}

export interface RoleStat {
	value: number
	suffix?: string
	label: string
	description: string
}

export interface RoleProfile {
	id: RoleId
	/** Short label used on the switcher, e.g. "AI Engineer". */
	label: string
	/** Short focus name on the toggle, e.g. "GenAI & Agents". */
	focusLabel: string
	/** One-line hint under the switcher label. */
	hint: string
	/** Full headline, e.g. "AI Engineer — Generative AI & Agentic Systems". */
	headline: string
	/** Rotating focus keywords shown under the name. */
	focus: string[]
	/** One-sentence pitch under the headline. */
	tagline: string
	/** Professional summary (paragraphs separated by blank lines). */
	summary: string
	stats: RoleStat[]
	skillGroups: SkillGroup[]
	work: WorkEntry[]
	/** Projects selected for this role (shown first, with details). */
	projects: Project[]
	/** The tailored resume for this role (a public Google Doc). */
	resume: { title: string; docId: string }
}
