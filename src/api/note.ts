import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { Note } from '@/types/note'

export async function listNotesByCustomer(customerId: string): Promise<Note[]> {
  await delay(250)
  return db
    .get('notes')
    .filter((n) => n.customerId === customerId)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export type NoteInput = Omit<Note, 'id' | 'createdAt' | 'pinned'>

export async function createNote(input: NoteInput): Promise<Note> {
  await delay()
  const note: Note = { ...input, id: generateId('note'), pinned: false, createdAt: new Date().toISOString() }
  db.set('notes', [note, ...db.get('notes')])
  return note
}

export async function togglePinNote(id: string): Promise<Note> {
  await delay(200)
  const notes = db.get('notes')
  const index = notes.findIndex((n) => n.id === id)
  if (index === -1) throw new ApiError('Note not found.', 404)
  const updated = { ...notes[index], pinned: !notes[index].pinned }
  const next = [...notes]
  next[index] = updated
  db.set('notes', next)
  return updated
}

export async function deleteNote(id: string): Promise<void> {
  await delay()
  const notes = db.get('notes')
  if (!notes.some((n) => n.id === id)) throw new ApiError('Note not found.', 404)
  db.set(
    'notes',
    notes.filter((n) => n.id !== id),
  )
}
