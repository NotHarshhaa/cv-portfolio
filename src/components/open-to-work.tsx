import type { ReactNode } from 'react'
import { Briefcase } from 'lucide-react'

/**
 * Slim scalloped ring around the portrait, with an "Open to work" chip on its lower edge.
 * The inner square follows the smaller side of the parent, so the ring always hugs the photo.
 */
export function OpenToWork({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 [container-type:size]">
      <div className="absolute inset-0 m-auto size-[100cqmin]">
        <span aria-hidden className="shape-cookie absolute inset-0 bg-primary" />
        <span aria-hidden className="shape-cookie absolute inset-[2%] bg-background" />
        <div className="absolute inset-[4.5%]">{children}</div>
        <p className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-[0.4em] rounded-full bg-primary px-[0.9em] py-[0.4em] text-[clamp(0.8125rem,4.4cqmin,1.25rem)] leading-tight font-medium whitespace-nowrap text-primary-foreground ring-4 ring-background">
          <Briefcase aria-hidden className="size-[1.1em] shrink-0 @max-[11rem]:hidden" />
          Open to work
        </p>
      </div>
    </div>
  )
}
