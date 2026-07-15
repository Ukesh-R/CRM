import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as notificationApi from '@/api/notification'
import { useAuthStore } from '@/store/authStore'

export function useNotifications() {
  const userId = useAuthStore((s) => s.user?.id)
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['notifications', userId],
    queryFn: () => notificationApi.listNotifications(userId!),
    enabled: Boolean(userId),
    refetchInterval: 60_000,
  })

  const markRead = useMutation({
    mutationFn: notificationApi.markNotificationRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications', userId] }),
  })

  const markAllRead = useMutation({
    mutationFn: () => notificationApi.markAllNotificationsRead(userId!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications', userId] }),
  })

  const notifications = query.data ?? []
  const unreadCount = notifications.filter((n) => !n.read).length

  return { notifications, unreadCount, isLoading: query.isLoading, markRead, markAllRead }
}
