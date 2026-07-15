import { db } from './db'
import { delay } from '@/utils/delay'
import type { Activity } from '@/types/activity'

export async function listActivitiesByCustomer(customerId: string): Promise<Activity[]> {
  await delay(250)
  return db
    .get('activities')
    .filter((a) => a.customerId === customerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function listRecentActivity(limit = 10, ownerId?: string): Promise<Activity[]> {
  await delay(250)
  let result = db.get('activities')
  if (ownerId) result = result.filter((a) => a.userId === ownerId)
  return [...result]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}
