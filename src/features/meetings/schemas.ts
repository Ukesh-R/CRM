import { z } from 'zod'

export const meetingSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters.'),
  customerId: z.string().min(1, 'Select a customer.'),
  assignedTo: z.string().min(1, 'Assign an owner.'),
  type: z.enum(['VIDEO', 'PHONE', 'IN_PERSON']),
  date: z.string().min(1, 'Date is required.'),
  startTime: z.string().min(1, 'Start time is required.'),
  durationMinutes: z.coerce.number().min(15).max(240),
  location: z.string().min(1, 'Location is required.'),
})

export type MeetingFormValues = z.infer<typeof meetingSchema>
