import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { ROUTES } from '@/constants/routes'
import type { UserRole } from '@/types/user'

interface RoleRouteProps {
  allow: UserRole[]
}

export function RoleRoute({ allow }: RoleRouteProps) {
  const { user } = useAuthStore()

  if (!user || !allow.includes(user.role)) {
    return <Navigate to={ROUTES.unauthorized} replace />
  }

  return <Outlet />
}
