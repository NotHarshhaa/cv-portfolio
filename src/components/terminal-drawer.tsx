'use client'

import React, { useState, useEffect, useRef } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Button } from '@/components/ui/button'
import { ChevronRightIcon, CornerDownLeftIcon, TerminalIcon, XIcon } from 'lucide-react'
import { RESUME_DATA } from '@/data/resume-data'
import { useTheme } from 'next-themes'
import { useRole } from '@/components/role/role-context'
import { resumePdfUrl } from '@/data/roles'

interface TerminalDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface CommandHistoryItem {
  id: number
  command: string
  output: React.ReactNode
}

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'resume',
  'contact',
  'kubectl get pods',
  'docker ps',
  'clear'
]

export function TerminalDrawer({ open, onOpenChange }: TerminalDrawerProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const { role, roles, setRole } = useRole()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<CommandHistoryItem[]>([])
  const [historyIndex, setHistoryIndex] = useState<number>(-1)
  const nextIdRef = useRef(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [open])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const executeCommand = (cmdStr: string) => {
    const raw = cmdStr.trim()
    if (!raw) return

    const [cmd, ...args] = raw.toLowerCase().split(/\s+/)
    let output: React.ReactNode = null

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-sm">
            <p className="text-muted-foreground">Available commands:</p>
            <div className="grid gap-x-4 pt-1 sm:grid-cols-[11rem_1fr] sm:gap-y-2 [&>span:nth-child(even)]:mb-3 [&>span:nth-child(even)]:text-muted-foreground sm:[&>span:nth-child(even)]:mb-0">
              <span className="text-primary font-semibold">whoami</span>
              <span>Display identity and engineer profile</span>
              <span className="text-primary font-semibold">kubectl get pods</span>
              <span>Inspect simulated production Kubernetes workloads</span>
              <span className="text-primary font-semibold">docker ps</span>
              <span>List running microservice and agent containers</span>
              <span className="text-primary font-semibold">role [ai|devops|ml]</span>
              <span>Show or switch the role this CV is tailored for</span>
              <span className="text-primary font-semibold">resume</span>
              <span>Download links for all three resumes (PDF)</span>
              <span className="text-primary font-semibold">skills</span>
              <span>View skills for the current role</span>
              <span className="text-primary font-semibold">projects</span>
              <span>List selected projects for the current role</span>
              <span className="text-primary font-semibold">contact</span>
              <span>Display contact endpoints & social links</span>
              <span className="text-primary font-semibold">theme [light|dark]</span>
              <span>Toggle or set active color theme</span>
              <span className="text-primary font-semibold">clear</span>
              <span>Clear terminal screen buffer</span>
              <span className="text-primary font-semibold">exit</span>
              <span>Close the terminal drawer</span>
            </div>
          </div>
        )
        break

      case 'whoami':
      case 'about':
        output = (
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-foreground">{RESUME_DATA.name}</p>
            <p className="text-primary">{role.headline}</p>
            <p className="text-muted-foreground">Location: {RESUME_DATA.location}</p>
            <p className="text-muted-foreground">{role.tagline}</p>
          </div>
        )
        break

      case 'kubectl':
        if (args[0] === 'get' && args[1] === 'pods') {
          output = (
            <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-2xs leading-relaxed">
              {`NAME                                    READY   STATUS    RESTARTS   AGE
mcp-gateway-service-7d8b59c4-xj92k      1/1     Running   0          18d
mcp-agent-orchestrator-6b8f75-pv82l     1/1     Running   0          6d
argocd-repo-server-5d68d4f9b8-zmn4q     1/1     Running   0          42d
prometheus-k8s-operator-0               2/2     Running   0          94d
grafana-loki-distributor-84c67bf-kx2    1/1     Running   0          94d`}
            </pre>
          )
        } else {
          output = <p className="text-sm text-destructive">kubectl: subcommand not recognized. Try: kubectl get pods</p>
        }
        break

      case 'docker':
        if (args[0] === 'ps') {
          output = (
            <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-2xs leading-relaxed">
              {`CONTAINER ID   IMAGE                   COMMAND                STATUS         PORTS
c3b91a084f72   hashicorp/terraform:1.7 "terraform apply"      Up 3 hours     
e8419b1652f1   langgraph/agent:v2.1    "python agent.py"      Up 5 hours     0.0.0.0:8000->8000/tcp
91a784d852cb   prom/prometheus:latest  "/bin/prometheus..."   Up 14 days     0.0.0.0:9090->9090/tcp`}
            </pre>
          )
        } else {
          output = <p className="text-sm text-destructive">docker: subcommand not recognized. Try: docker ps</p>
        }
        break

      case 'role': {
        const aliases: Record<string, (typeof roles)[number]['id']> = {
          ai: 'ai-engineer',
          genai: 'ai-engineer',
          'ai-engineer': 'ai-engineer',
          devops: 'ai-devops',
          aiops: 'ai-devops',
          'ai-devops': 'ai-devops',
          ml: 'ml-engineer',
          mlops: 'ml-engineer',
          'ml-engineer': 'ml-engineer'
        }
        const target = args[0] ? aliases[args[0]] : undefined
        if (args[0] && !target) {
          output = <p className="text-sm text-destructive">role: unknown role &quot;{args[0]}&quot;. Usage: role [ai|devops|ml]</p>
        } else if (target) {
          setRole(target)
          const next = roles.find((r) => r.id === target)
          output = <p className="text-sm text-primary">CV now tailored for {next?.label}</p>
        } else {
          output = (
            <div className="space-y-1 text-sm">
              {roles.map((r) => (
                <p key={r.id} className={r.id === role.id ? 'text-primary' : 'text-muted-foreground'}>
                  {r.id === role.id ? '●' : '○'} {r.label} <span className="opacity-60">— {r.hint}</span>
                </p>
              ))}
            </div>
          )
        }
        break
      }

      case 'resume':
      case 'resumes':
        output = (
          <div className="space-y-1 text-sm">
            {roles.map((r) => (
              <p key={r.id}>
                <span className={r.id === role.id ? 'text-primary' : 'text-muted-foreground'}>
                  {r.id === role.id ? '●' : '○'} {r.resume.title}:
                </span>{' '}
                <a href={resumePdfUrl(r)} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                  download PDF
                </a>
              </p>
            ))}
          </div>
        )
        break

      case 'skills':
        output = (
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-foreground">{role.label} — Core Skills:</p>
            {role.skillGroups.map((g) => (
              <p key={g.name} className="text-muted-foreground">
                <span className="text-foreground">{g.name}:</span> {g.skills.slice(0, 7).join(', ')}
              </p>
            ))}
          </div>
        )
        break

      case 'projects':
        output = (
          <div className="space-y-2 text-sm">
            {role.projects.map((p, idx) => (
              <div key={p.title} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <span className="font-mono text-primary">[{idx + 1}] {p.title}</span>
                {p.link?.href && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-primary"
                  >
                    {p.link.href}
                  </a>
                )}
              </div>
            ))}
          </div>
        )
        break

      case 'contact':
        output = (
          <div className="space-y-1 text-sm">
            <p>Email: <a href={`mailto:${RESUME_DATA.contact.email.at}`} className="text-primary underline">{RESUME_DATA.contact.email.at}</a></p>
            <p>Phone: {RESUME_DATA.contact.tel.phoneNumber}</p>
            <p>GitHub: <a href="https://github.com/NotHarshhaa" target="_blank" rel="noopener noreferrer" className="text-primary underline">github.com/NotHarshhaa</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/harshhaa-vardhan-reddy" target="_blank" rel="noopener noreferrer" className="text-primary underline">linkedin.com/in/harshhaa-vardhan-reddy</a></p>
          </div>
        )
        break

      case 'theme':
        if (args.length === 0) {
          const next = resolvedTheme === 'dark' ? 'light' : 'dark'
          setTheme(next)
          output = <p className="text-sm text-primary">Theme toggled to {next}</p>
        } else if (args[0] === 'dark' || args[0] === 'light' || args[0] === 'system') {
          setTheme(args[0])
          output = <p className="text-sm text-primary">Theme switched to {args[0]}</p>
        } else {
          output = (
            <p className="text-sm text-destructive">
              theme: invalid argument &quot;{args[0]}&quot;. Usage: theme [light|dark|system]
            </p>
          )
        }
        break

      case 'clear':
        setHistory([])
        setInput('')
        setHistoryIndex(-1)
        return

      case 'exit':
        onOpenChange(false)
        return

      default:
        output = (
          <p className="text-sm text-destructive">
            command not found: {cmd}. Type &quot;help&quot; for a list of valid commands.
          </p>
        )
    }

    const id = nextIdRef.current++
    setHistory((prev) => [...prev, { id, command: raw, output }])
    setInput('')
    setHistoryIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(nextIdx)
        setInput(history[nextIdx]?.command || '')
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1
        if (nextIdx < history.length) {
          setHistoryIndex(nextIdx)
          setInput(history[nextIdx]?.command || '')
        } else {
          setHistoryIndex(-1)
          setInput('')
        }
      }
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 duration-150 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[2rem] bg-background shadow-2xl duration-300 outline-none sm:bottom-6 sm:h-[75dvh] sm:max-h-[44rem] sm:w-[calc(100%-3rem)] sm:rounded-[2rem] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom"
          aria-describedby="terminal-drawer-desc"
        >
          <div className="flex items-center gap-3 px-4 pt-4 pb-3 sm:px-6 sm:pt-5">
            <span className="shape-cookie grid size-13 shrink-0 place-items-center bg-primary text-primary-foreground">
              <TerminalIcon className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <DialogPrimitive.Title className="font-heading text-lg font-semibold sm:text-xl">
                Terminal
              </DialogPrimitive.Title>
              <p id="terminal-drawer-desc" className="truncate text-sm text-muted-foreground">
                Explore this CV with commands
              </p>
            </div>
            <DialogPrimitive.Close asChild>
              <Button variant="secondary" size="icon" aria-label="Close terminal">
                <XIcon className="size-5" />
              </Button>
            </DialogPrimitive.Close>
          </div>

          <div className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto px-4 py-1 sm:px-6">
            {QUICK_COMMANDS.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => executeCommand(command)}
                className="h-10 shrink-0 rounded-xl bg-tonal px-4 font-mono text-sm text-tonal-foreground transition-[background-color,border-radius] hover:bg-tonal/80 active:rounded-2xl"
              >
                {command}
              </button>
            ))}
          </div>

          <div
            className="mx-4 mt-3 flex-1 space-y-6 overflow-y-auto [scrollbar-color:var(--input)_transparent] [scrollbar-width:thin] rounded-2xl bg-card p-4 font-mono text-sm sm:mx-6 sm:p-6"
            aria-live="polite"
          >
            <p className="text-muted-foreground">
              Type <span className="font-semibold text-primary">help</span> to see every command, or tap
              one above.
            </p>

            {history.map((item) => (
              <div key={item.id} className="space-y-3">
                <p className="w-fit max-w-full rounded-xl bg-primary-container px-3 py-1.5 break-words text-primary-container-foreground">
                  <span aria-hidden className="mr-2 opacity-70">$</span>
                  {item.command}
                </p>
                <div className="px-1 break-words">{item.output}</div>
              </div>
            ))}

            <div ref={bottomRef} />
          </div>

          <div className="px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
            <div className="search-bar font-mono">
              <span aria-hidden>
                <ChevronRightIcon />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Terminal command"
                placeholder="Type a command"
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
              />
              <div className="shrink-0">
                <Button
                  size="icon"
                  onClick={() => executeCommand(input)}
                  disabled={!input.trim()}
                  aria-label="Run command"
                >
                  <CornerDownLeftIcon className="size-5" />
                </Button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
