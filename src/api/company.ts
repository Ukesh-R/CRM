import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { Company } from '@/types/company'

export async function listCompanies(): Promise<Company[]> {
  await delay()
  return db.get('companies')
}

export async function getCompanyById(id: string): Promise<Company> {
  await delay(250)
  const company = db.get('companies').find((c) => c.id === id)
  if (!company) throw new ApiError('Company not found.', 404)
  return company
}

export type CompanyInput = Omit<Company, 'id' | 'createdAt'>

export async function createCompany(input: CompanyInput): Promise<Company> {
  await delay()
  const company: Company = {
    ...input,
    id: generateId('company'),
    createdAt: new Date().toISOString(),
  }
  db.set('companies', [company, ...db.get('companies')])
  return company
}

export async function updateCompany(id: string, input: Partial<CompanyInput>): Promise<Company> {
  await delay()
  const companies = db.get('companies')
  const index = companies.findIndex((c) => c.id === id)
  if (index === -1) throw new ApiError('Company not found.', 404)
  const updated = { ...companies[index], ...input }
  const next = [...companies]
  next[index] = updated
  db.set('companies', next)
  return updated
}

export async function deleteCompany(id: string): Promise<void> {
  await delay()
  const companies = db.get('companies')
  if (!companies.some((c) => c.id === id)) throw new ApiError('Company not found.', 404)
  db.set(
    'companies',
    companies.filter((c) => c.id !== id),
  )
}
