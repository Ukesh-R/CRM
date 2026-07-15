import usersSeed from '@/database/users.json'
import companiesSeed from '@/database/companies.json'
import customersSeed from '@/database/customers.json'
import tasksSeed from '@/database/tasks.json'
import meetingsSeed from '@/database/meetings.json'
import notesSeed from '@/database/notes.json'
import activitiesSeed from '@/database/activities.json'
import notificationsSeed from '@/database/notifications.json'
import dashboardSeed from '@/database/dashboard.json'

import type { AuthUser } from '@/types/user'
import type { Company } from '@/types/company'
import type { Customer } from '@/types/customer'
import type { Task } from '@/types/task'
import type { Meeting } from '@/types/meeting'
import type { Note } from '@/types/note'
import type { Activity } from '@/types/activity'
import type { Notification } from '@/types/notification'
import type { DashboardSeries } from '@/types/dashboard'

const STORAGE_PREFIX = 'crm_db_'

interface Collections {
  users: AuthUser[]
  companies: Company[]
  customers: Customer[]
  tasks: Task[]
  meetings: Meeting[]
  notes: Note[]
  activities: Activity[]
  notifications: Notification[]
}

const seeds: Collections = {
  users: usersSeed as AuthUser[],
  companies: companiesSeed as Company[],
  customers: customersSeed as Customer[],
  tasks: tasksSeed as Task[],
  meetings: meetingsSeed as Meeting[],
  notes: notesSeed as Note[],
  activities: activitiesSeed as Activity[],
  notifications: notificationsSeed as Notification[],
}

function loadCollection<K extends keyof Collections>(key: K): Collections[K] {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    if (raw) return JSON.parse(raw) as Collections[K]
  } catch {
    // corrupt storage — fall back to seed
  }
  return structuredClone(seeds[key]) as Collections[K]
}

function persistCollection<K extends keyof Collections>(key: K, data: Collections[K]) {
  localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data))
}

const state: Collections = {
  users: loadCollection('users'),
  companies: loadCollection('companies'),
  customers: loadCollection('customers'),
  tasks: loadCollection('tasks'),
  meetings: loadCollection('meetings'),
  notes: loadCollection('notes'),
  activities: loadCollection('activities'),
  notifications: loadCollection('notifications'),
}

/**
 * In-memory + localStorage-backed "database". JSON seed files are the
 * initial dataset; mutations from the API layer persist to localStorage so
 * they survive reloads. Only files under src/api/ may import this module —
 * components must go through a service (src/api/*.ts) instead.
 */
export const db = {
  get<K extends keyof Collections>(key: K): Collections[K] {
    return state[key]
  },
  set<K extends keyof Collections>(key: K, data: Collections[K]) {
    state[key] = data
    persistCollection(key, data)
  },
  dashboardSeries: dashboardSeed as DashboardSeries,
  resetAll() {
    for (const key of Object.keys(seeds) as (keyof Collections)[]) {
      localStorage.removeItem(STORAGE_PREFIX + key)
      ;(state[key] as unknown) = structuredClone(seeds[key])
    }
  },
}
