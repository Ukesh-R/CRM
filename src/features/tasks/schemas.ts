import { z } from 'zod'

export const taskSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters.'),
  description: z.string().optional().default(''),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
  dueDate: z.string().min(1, 'Due date is required.'),
  assignedTo: z.string().min(1, 'Assign an owner.'),
  customerId: z.string().min(1, 'Select a customer.'),
})

export type TaskFormValues = z.infer<typeof taskSchema>
