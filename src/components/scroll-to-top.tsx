'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowUpIcon } from 'lucide-react'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }

    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <Button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed right-4 bottom-4 z-50 print:hidden md:bottom-6 xl:bottom-11"
      style={{ right: 'calc(1rem + var(--removed-body-scroll-bar-size, 0px))' }}
      variant="outline"
      size="icon"
      aria-label="Scroll to top"
    >
      <ArrowUpIcon className="size-4" />
    </Button>
  )
}
