import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function CvSection({
  id,
  title,
  children
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-40 lg:scroll-mt-44">
      <h2 id={`${id}-title`} className="mb-4 px-2 text-2xl font-semibold sm:text-3xl print:mb-2 print:px-0 print:text-lg">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** Entries joined by a line, newest first. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="space-y-3 print:space-y-0 print:divide-y print:divide-border">{children}</ol>
}

export function TimelineItem({
  marker,
  current = false,
  children
}: {
  /** Short text or an icon for the badge on the line */
  marker: ReactNode
  current?: boolean
  children: ReactNode
}) {
  return (
    <li className="group relative sm:pl-20 print:pl-0">
      <span
        aria-hidden
        className="absolute top-16 -bottom-6 left-7 hidden w-0.5 bg-border group-last:hidden sm:block print:hidden"
      />
      <span
        aria-hidden
        className={cn(
          'shape-cookie absolute top-5 left-0 hidden size-14.5 items-center justify-center font-heading text-sm font-semibold sm:flex print:hidden',
          current ? 'bg-primary text-primary-foreground' : 'bg-tonal text-tonal-foreground'
        )}
      >
        {marker}
      </span>
      <div
        className={cn(
          'rounded-2xl p-5 sm:p-7 print:bg-transparent print:px-0 print:py-3',
          current
            ? 'bg-primary-container text-primary-container-foreground [--muted-foreground:var(--foreground)]'
            : 'bg-card'
        )}
      >
        {children}
      </div>
    </li>
  )
}

/** Cards in two columns. An odd one at the end takes the full width. */
export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid gap-2 *:rounded-2xl *:bg-card *:p-5 sm:*:p-6 md:grid-cols-2 md:*:last:odd:col-span-2 print:block print:divide-y print:divide-border print:*:bg-transparent print:*:px-0 print:*:py-3">
      {children}
    </ul>
  )
}

/** Small label with the dates or the category of an entry. */
export function Chip({ strong = false, children }: { strong?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium tabular-nums print:bg-transparent print:p-0 print:text-foreground',
        strong ? 'bg-primary text-primary-foreground' : 'bg-tonal text-tonal-foreground'
      )}
    >
      {children}
    </span>
  )
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5 print:gap-x-2 print:gap-y-0">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg bg-muted px-3 py-1 text-sm print:bg-transparent print:p-0 print:not-last:after:content-[',']"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-pretty">
          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <Lead text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Emphasises the topic in "Topic — what was done" bullets so they can be scanned. */
function Lead({ text }: { text: string }) {
  const at = text.indexOf(' — ')
  if (at < 0 || at > 50) return <>{text}</>
  return (
    <>
      <strong className="font-semibold">{text.slice(0, at)}</strong>
      {text.slice(at)}
    </>
  )
}

export interface Stat {
  value: string
  label: string
  description: string
}

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <dl className="tone-cycle grid grid-cols-2 gap-2 xl:grid-cols-4 print:grid-cols-4 print:*:bg-transparent!">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col p-5 print:p-0"
          >
            <dt className="order-2 mt-2 font-medium">{stat.label}</dt>
            <dd
              className={cn(
                'order-1 font-heading leading-9 font-semibold print:text-xl',
                stat.value.length > 6 ? 'text-2xl whitespace-nowrap' : 'text-4xl'
              )}
            >
              {stat.value}
            </dd>
            <dd className="order-3 mt-0.5 text-sm leading-snug text-muted-foreground">
              {stat.description}
            </dd>
          </div>
        ))}
    </dl>
  )
}
