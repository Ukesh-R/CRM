export type UserRole = 'ADMIN' | 'USER'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  title: string
  phone: string
  avatar: string
  createdAt: string
}

export interface AuthUser extends User {
  password: string
}
