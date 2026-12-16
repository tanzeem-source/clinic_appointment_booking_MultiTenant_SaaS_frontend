import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { PageSkeleton } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { ForbiddenPage } from '@/pages/ForbiddenPage'
import type { Role } from '@/types'

function useLoginRedirect() {
  const location = useLocation()
  return `/login?returnTo=${encodeURIComponent(location.pathname + location.search)}`
}

/** Any logged-in user may pass. Everyone else is sent to log in and brought back afterwards. */
export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const loginUrl = useLoginRedirect()

  if (loading) return <PageSkeleton />
  if (!user) return <Navigate to={loginUrl} replace />
  return <Outlet />
}

/** Only the listed roles may pass. A logged-in user with the wrong role sees the 403 page. */
export function RoleRoute({ roles }: { roles: Role[] }) {
  const { user, loading } = useAuth()
  const loginUrl = useLoginRedirect()

  if (loading) return <PageSkeleton />
  if (!user) return <Navigate to={loginUrl} replace />
  if (!roles.includes(user.role)) return <ForbiddenPage />
  return <Outlet />
}