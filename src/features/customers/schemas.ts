import { z } from 'zod'

export const customerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
  phone: z.string().min(1, 'Phone is required.'),
  company: z.string().min(1, 'Company is required.'),
  companyId: z.string().optional().default(''),
  industry: z.string().min(1, 'Industry is required.'),
  city: z.string().min(1, 'City is required.'),
  country: z.string().min(1, 'Country is required.'),
  status: z.enum(['LEAD', 'ACTIVE', 'INACTIVE', 'CHURNED']),
  assignedTo: z.string().min(1, 'Assign an owner.'),
  annualRevenue: z.coerce.number().min(0, 'Revenue must be positive.'),
  tags: z.string().optional().default(''),
  notes: z.string().optional().default(''),
})

export type CustomerFormValues = z.infer<typeof customerSchema>
