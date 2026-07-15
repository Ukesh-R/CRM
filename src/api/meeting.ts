import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { Meeting } from '@/types/meeting'

export interface ListMeetingsOptions {
  ownerId?: string
  customerId?: string
  when?: 'UPCOMING' | 'PAST' | 'ALL'
}

export async function listMeetings(options: ListMeetingsOptions = {}): Promise<Meeting[]> {
  await delay()
  let result = db.get('meetings')
  if (options.ownerId) result = result.filter((m) => m.assignedTo === options.ownerId)
  if (options.customerId) result = result.filter((m) => m.customerId === options.customerId)
  const now = Date.now()
  if (options.when === 'UPCOMING') result = result.filter((m) => new Date(m.startTime).getTime() >= now)
  if (options.when === 'PAST') result = result.filter((m) => new Date(m.startTime).getTime() < now)
  return [...result].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
}

export async function getMeetingById(id: string): Promise<Meeting> {
  await delay(250)
  const meeting = db.get('meetings').find((m) => m.id === id)
  if (!meeting) throw new ApiError('Meeting not found.', 404)
  return meeting
}

export type MeetingInput = Omit<Meeting, 'id' | 'createdAt'>

export async function createMeeting(input: MeetingInput): Promise<Meeting> {
  await delay()
  const meeting: Meeting = { ...input, id: generateId('meeting'), createdAt: new Date().toISOString() }
  db.set('meetings', [meeting, ...db.get('meetings')])
  return meeting
}

export async function updateMeeting(id: string, input: Partial<MeetingInput>): Promise<Meeting> {
  await delay()
  const meetings = db.get('meetings')
  const index = meetings.findIndex((m) => m.id === id)
  if (index === -1) throw new ApiError('Meeting not found.', 404)
  const updated = { ...meetings[index], ...input }
  const next = [...meetings]
  next[index] = updated
  db.set('meetings', next)
  return updated
}

export async function deleteMeeting(id: string): Promise<void> {
  await delay()
  const meetings = db.get('meetings')
  if (!meetings.some((m) => m.id === id)) throw new ApiError('Meeting not found.', 404)
  db.set(
    'meetings',
    meetings.filter((m) => m.id !== id),
  )
}
