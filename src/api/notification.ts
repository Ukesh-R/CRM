import { db } from './db'
import { delay } from '@/utils/delay'
import type { Notification } from '@/types/notification'

export async function listNotifications(userId: string): Promise<Notification[]> {
  await delay(300)
  return db
    .get('notifications')
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function markNotificationRead(id: string): Promise<void> {
  await delay(150)
  const notifications = db.get('notifications')
  const index = notifications.findIndex((n) => n.id === id)
  if (index === -1) return
  const next = [...notifications]
  next[index] = { ...next[index], read: true }
  db.set('notifications', next)
}

export async function markAllNotificationsRead(userId: string): Promise<void> {
  await delay(200)
  db.set(
    'notifications',
    db.get('notifications').map((n) => (n.userId === userId ? { ...n, read: true } : n)),
  )
}
