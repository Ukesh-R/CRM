import { Plus, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { INDUSTRIES, CUSTOMER_STATUSES } from '@/constants/domain'
import type { CustomerFilters } from '@/types/customer'

interface CustomersToolbarProps {
  filters: CustomerFilters
  onChange: (filters: CustomerFilters) => void
  onCreate: () => void
  canCreate: boolean
}

export function CustomersToolbar({ filters, onChange, onCreate, canCreate }: CustomersToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search customers…"
            className="pl-8"
            value={filters.search ?? ''}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
          />
        </div>

        <Select
          value={filters.status ?? 'ALL'}
          onValueChange={(value) => onChange({ ...filters, status: value as CustomerFilters['status'] })}
        >
          <SelectTrigger className="w-full sm:w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All statuses</SelectItem>
            {CUSTOMER_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s.charAt(0) + s.slice(1).toLowerCase()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.industry ?? 'ALL'}
          onValueChange={(value) => onChange({ ...filters, industry: value as CustomerFilters['industry'] })}
        >
          <SelectTrigger className="w-full sm:w-[170px]">
            <SelectValue placeholder="Industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All industries</SelectItem>
            {INDUSTRIES.map((i) => (
              <SelectItem key={i} value={i}>
                {i}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {canCreate && (
        <Button onClick={onCreate} className="shrink-0">
          <Plus className="mr-1.5 h-4 w-4" />
          Add customer
        </Button>
      )}
    </div>
  )
}
