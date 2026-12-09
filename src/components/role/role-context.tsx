'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react'
import { DEFAULT_ROLE_ID, getRole, isRoleId, ROLES } from '@/data/roles'
import type { RoleId, RoleProfile } from '@/types'

interface RoleContextValue {
  roleId: RoleId
  role: RoleProfile
  roles: RoleProfile[]
  setRole: (id: RoleId) => void
}

const RoleContext = createContext<RoleContextValue | null>(null)

const PARAM = 'role'

function readRoleFromUrl(): RoleId | null {
  if (typeof window === 'undefined') return null
  const value = new URLSearchParams(window.location.search).get(PARAM)
  return isRoleId(value) ? value : null
}

/**
 * Holds the CV's active role (AI Engineer / AI DevOps / ML Engineer).
 * The role is mirrored to `?role=` so a tailored link can be shared with a
 * recruiter, and it reacts to back / forward navigation.
 */
export function RoleProvider({ children }: { children: ReactNode }) {
  const [roleId, setRoleId] = useState<RoleId>(DEFAULT_ROLE_ID)

  const applyRole = useCallback((id: RoleId) => {
    setRoleId(id)
    const url = new URL(window.location.href)
    if (id === DEFAULT_ROLE_ID) url.searchParams.delete(PARAM)
    else url.searchParams.set(PARAM, id)
    window.history.replaceState(window.history.state, '', url)
  }, [])

  useEffect(() => {
    const fromUrl = readRoleFromUrl()
    if (fromUrl) setRoleId(fromUrl)

    const onPop = () => setRoleId(readRoleFromUrl() ?? DEFAULT_ROLE_ID)
    const onExternal = (e: Event) => {
      const id = (e as CustomEvent<RoleId>).detail
      if (isRoleId(id)) applyRole(id)
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('set-cv-role', onExternal)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('set-cv-role', onExternal)
    }
  }, [applyRole])

  const value = useMemo<RoleContextValue>(
    () => ({ roleId, role: getRole(roleId), roles: ROLES, setRole: applyRole }),
    [roleId, applyRole]
  )

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used inside <RoleProvider>')
  return ctx
}

/** Switch role from anywhere (command menu, terminal) without needing context. */
export function dispatchSetRole(id: RoleId) {
  window.dispatchEvent(new CustomEvent('set-cv-role', { detail: id }))
}

/** Shareable absolute URL for a given role. */
export function roleShareUrl(id: RoleId): string {
  const url = new URL(window.location.href)
  url.hash = ''
  if (id === DEFAULT_ROLE_ID) url.searchParams.delete(PARAM)
  else url.searchParams.set(PARAM, id)
  return url.toString()
}
