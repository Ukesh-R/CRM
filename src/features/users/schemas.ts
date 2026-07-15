import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  role: z.enum(['ADMIN', 'USER']),
  title: z.string().min(1, 'Title is required.'),
  phone: z.string().min(1, 'Phone is required.'),
})

export type UserFormValues = z.infer<typeof userSchema>
