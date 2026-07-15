import { useQuery } from '@tanstack/react-query'
import { getDashboardOverview } from '@/api/dashboard'
import { useAuthStore } from '@/store/authStore'

export function useDashboard() {
  const user = useAuthStore((s) => s.user)
  const ownerId = user?.role === 'USER' ? user.id : undefined

  return useQuery({
    queryKey: ['dashboard', ownerId ?? 'all'],
    queryFn: () => getDashboardOverview({ ownerId }),
    enabled: Boolean(user),
  })
}
