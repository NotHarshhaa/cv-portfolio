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
      <h2 id={`${id}-title`} className="mb-3 text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function CvCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card print:rounded-none print:border-0 print:bg-transparent',
        className
      )}
    >
      {children}
    </div>
  )
}

/** A card of rows that all share the same two columns. */
export function CvRows({ children }: { children: ReactNode }) {
  return (
    <CvCard>
      <ul className="divide-y divide-border">{children}</ul>
    </CvCard>
  )
}

/** Dates or labels on the left, details on the right. */
export function CvRow({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <li className="grid gap-x-6 gap-y-2 p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:p-6 print:grid-cols-[8.5rem_minmax(0,1fr)] print:px-0 print:py-3">
      <div className="text-sm text-muted-foreground sm:pt-0.5">{aside}</div>
      <div className="min-w-0">{children}</div>
    </li>
  )
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5 print:gap-x-2 print:gap-y-0">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg bg-muted px-2.5 py-1 text-sm print:bg-transparent print:p-0 print:not-last:after:content-[',']"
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
    <CvCard className="overflow-hidden">
      <dl className="-mr-px -mb-px grid grid-cols-2 xl:grid-cols-4 print:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col border-r border-b border-border p-5 print:border-0 print:p-0 print:pr-4"
          >
            <dt className="order-2 mt-1 font-medium">{stat.label}</dt>
            <dd className="order-1 font-heading text-2xl font-semibold text-primary">{stat.value}</dd>
            <dd className="order-3 mt-0.5 text-sm leading-snug text-muted-foreground">
              {stat.description}
            </dd>
          </div>
        ))}
      </dl>
    </CvCard>
  )
}
