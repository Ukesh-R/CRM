export type CustomerStatus = 'LEAD' | 'ACTIVE' | 'INACTIVE' | 'CHURNED'

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  companyId: string
  company: string
  industry: string
  city: string
  country: string
  status: CustomerStatus
  assignedTo: string
  annualRevenue: number
  lastContact: string
  nextMeeting: string | null
  tags: string[]
  notes: string
  avatar: string
  createdAt: string
}

export interface CustomerFilters {
  search?: string
  status?: CustomerStatus | 'ALL'
  industry?: string | 'ALL'
  assignedTo?: string | 'ALL'
  country?: string | 'ALL'
  minRevenue?: number
  maxRevenue?: number
}
