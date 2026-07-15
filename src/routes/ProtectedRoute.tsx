import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { ROUTES } from '@/constants/routes'
import { PageLoader } from '@/components/shared/PageLoader'

export function ProtectedRoute() {
  const { status } = useAuthStore()
  const location = useLocation()

  if (status === 'idle' || status === 'restoring') {
    return <PageLoader />
  }

  if (status === 'unauthenticated') {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
