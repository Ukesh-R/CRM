import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { Customer, CustomerFilters } from '@/types/customer'

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export type CustomerSortKey = 'name' | 'annualRevenue' | 'lastContact'

export interface ListCustomersOptions extends CustomerFilters {
  page?: number
  pageSize?: number
  /** Restrict results to a single owner — used for the USER role's "My Customers" view. */
  ownerId?: string
  sortKey?: CustomerSortKey
  sortDirection?: 'asc' | 'desc'
}

function applyFilters(customers: Customer[], filters: ListCustomersOptions): Customer[] {
  let result = customers

  if (filters.ownerId) {
    result = result.filter((c) => c.assignedTo === filters.ownerId)
  }
  if (filters.search) {
    const q = filters.search.trim().toLowerCase()
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q),
    )
  }
  if (filters.status && filters.status !== 'ALL') {
    result = result.filter((c) => c.status === filters.status)
  }
  if (filters.industry && filters.industry !== 'ALL') {
    result = result.filter((c) => c.industry === filters.industry)
  }
  if (filters.assignedTo && filters.assignedTo !== 'ALL') {
    result = result.filter((c) => c.assignedTo === filters.assignedTo)
  }
  if (filters.country && filters.country !== 'ALL') {
    result = result.filter((c) => c.country === filters.country)
  }
  if (typeof filters.minRevenue === 'number') {
    result = result.filter((c) => c.annualRevenue >= filters.minRevenue!)
  }
  if (typeof filters.maxRevenue === 'number') {
    result = result.filter((c) => c.annualRevenue <= filters.maxRevenue!)
  }
  return result
}

export async function listCustomers(
  options: ListCustomersOptions = {},
): Promise<PaginatedResult<Customer>> {
  await delay()
  const { page = 1, pageSize = 10, sortKey = 'name', sortDirection = 'asc' } = options
  const filtered = applyFilters(db.get('customers'), options)
  const sorted = [...filtered].sort((a, b) => {
    const dir = sortDirection === 'asc' ? 1 : -1
    if (sortKey === 'annualRevenue') return (a.annualRevenue - b.annualRevenue) * dir
    if (sortKey === 'lastContact')
      return (new Date(a.lastContact).getTime() - new Date(b.lastContact).getTime()) * dir
    return a.name.localeCompare(b.name) * dir
  })
  const start = (page - 1) * pageSize
  return {
    data: sorted.slice(start, start + pageSize),
    total: sorted.length,
    page,
    pageSize,
  }
}

export async function getCustomerById(id: string): Promise<Customer> {
  await delay(300)
  const customer = db.get('customers').find((c) => c.id === id)
  if (!customer) throw new ApiError('Customer not found.', 404)
  return customer
}

export type CustomerInput = Omit<Customer, 'id' | 'createdAt'>

export async function createCustomer(input: CustomerInput): Promise<Customer> {
  await delay()
  const customer: Customer = {
    ...input,
    id: generateId('customer'),
    createdAt: new Date().toISOString(),
  }
  db.set('customers', [customer, ...db.get('customers')])
  return customer
}

export async function updateCustomer(
  id: string,
  input: Partial<CustomerInput>,
): Promise<Customer> {
  await delay()
  const customers = db.get('customers')
  const index = customers.findIndex((c) => c.id === id)
  if (index === -1) throw new ApiError('Customer not found.', 404)
  const updated = { ...customers[index], ...input }
  const next = [...customers]
  next[index] = updated
  db.set('customers', next)
  return updated
}

export async function deleteCustomer(id: string): Promise<void> {
  await delay()
  const customers = db.get('customers')
  if (!customers.some((c) => c.id === id)) throw new ApiError('Customer not found.', 404)
  db.set(
    'customers',
    customers.filter((c) => c.id !== id),
  )
}

export async function assignCustomer(id: string, userId: string): Promise<Customer> {
  return updateCustomer(id, { assignedTo: userId })
}
