import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { AuthUser, User, UserRole } from '@/types/user'

function toPublicUser(authUser: AuthUser): User {
  const { password: _password, ...user } = authUser
  return user
}

export async function listUsers(): Promise<User[]> {
  await delay()
  return db.get('users').map(toPublicUser)
}

export async function getUserById(id: string): Promise<User> {
  await delay(250)
  const user = db.get('users').find((u) => u.id === id)
  if (!user) throw new ApiError('User not found.', 404)
  return toPublicUser(user)
}

export interface UserInput {
  name: string
  email: string
  password: string
  role: UserRole
  title: string
  phone: string
  avatar: string
}

export async function createUser(input: UserInput): Promise<User> {
  await delay()
  const users = db.get('users')
  if (users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) {
    throw new ApiError('A user with this email already exists.', 409)
  }
  const user: AuthUser = { ...input, id: generateId('user'), createdAt: new Date().toISOString() }
  db.set('users', [user, ...users])
  return toPublicUser(user)
}

export async function updateUser(
  id: string,
  input: Partial<Omit<UserInput, 'password'>>,
): Promise<User> {
  await delay()
  const users = db.get('users')
  const index = users.findIndex((u) => u.id === id)
  if (index === -1) throw new ApiError('User not found.', 404)
  const updated = { ...users[index], ...input }
  const next = [...users]
  next[index] = updated
  db.set('users', next)
  return toPublicUser(updated)
}

export async function deleteUser(id: string): Promise<void> {
  await delay()
  const users = db.get('users')
  if (!users.some((u) => u.id === id)) throw new ApiError('User not found.', 404)
  db.set(
    'users',
    users.filter((u) => u.id !== id),
  )
}
