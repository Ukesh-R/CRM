import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import type { AuthUser, User } from '@/types/user'

export interface LoginResult {
  user: User
  token: string
}

function toPublicUser(authUser: AuthUser): User {
  const { password: _password, ...user } = authUser
  return user
}

function encodeToken(userId: string): string {
  return btoa(`${userId}:${Date.now()}`)
}

function decodeToken(token: string): { userId: string; issuedAt: number } | null {
  try {
    const [userId, issuedAt] = atob(token).split(':')
    if (!userId || !issuedAt) return null
    return { userId, issuedAt: Number(issuedAt) }
  } catch {
    return null
  }
}

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

export async function login(email: string, password: string): Promise<LoginResult> {
  await delay(500)
  const user = db
    .get('users')
    .find((u) => u.email.toLowerCase() === email.trim().toLowerCase())

  if (!user || user.password !== password) {
    throw new ApiError('Invalid email or password.', 401)
  }

  return { user: toPublicUser(user), token: encodeToken(user.id) }
}

export async function restoreSession(token: string): Promise<User> {
  await delay(250)
  const decoded = decodeToken(token)
  if (!decoded || Date.now() - decoded.issuedAt > SESSION_MAX_AGE_MS) {
    throw new ApiError('Session expired.', 401)
  }
  const user = db.get('users').find((u) => u.id === decoded.userId)
  if (!user) {
    throw new ApiError('Session invalid.', 401)
  }
  return toPublicUser(user)
}

export async function logout(): Promise<void> {
  await delay(150)
}
