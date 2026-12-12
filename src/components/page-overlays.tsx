'use client'

import { useEffect, useState } from 'react'
import { PortfolioAIAgent } from '@/components/portfolio-ai-agent'
import { TerminalDrawer } from '@/components/terminal-drawer'

type Overlay = 'agent' | 'terminal' | null

const closeCommandMenu = () => window.dispatchEvent(new CustomEvent('close-command-menu'))

/** Hosts the agent and terminal drawers, opened by shortcut or window event. */
export function PageOverlays() {
  const [overlay, setOverlay] = useState<Overlay>(null)

  useEffect(() => {
    const isDialogOpen = () =>
      Boolean(document.querySelector('[role="dialog"][data-state="open"]'))
    const isTypingTarget = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (['INPUT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable)

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'j') {
        event.preventDefault()
        closeCommandMenu()
        setOverlay((current) => (current === 'agent' ? null : 'agent'))
      } else if (event.key === '`' && !isTypingTarget(event.target) && !isDialogOpen()) {
        event.preventDefault()
        setOverlay('terminal')
      }
    }
    const openAgent = () => {
      closeCommandMenu()
      setOverlay('agent')
    }
    const openTerminal = () => {
      closeCommandMenu()
      setOverlay('terminal')
    }
    const close = () => setOverlay(null)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-ai-agent', openAgent)
    window.addEventListener('open-terminal', openTerminal)
    window.addEventListener('close-overlays', close)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-ai-agent', openAgent)
      window.removeEventListener('open-terminal', openTerminal)
      window.removeEventListener('close-overlays', close)
    }
  }, [])

  return (
    <>
      <TerminalDrawer
        open={overlay === 'terminal'}
        onOpenChange={(open) => setOverlay(open ? 'terminal' : null)}
      />
      <PortfolioAIAgent
        open={overlay === 'agent'}
        onOpenChange={(open) => setOverlay(open ? 'agent' : null)}
      />
    </>
  )
}
