import { Link } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { ROUTES } from '@/constants/routes'
import { initials } from '@/utils/format'
import { Users } from 'lucide-react'
import type { Customer } from '@/types/customer'

export function RecentCustomersList({ customers }: { customers: Customer[] }) {
  if (customers.length === 0) {
    return <EmptyState icon={Users} title="No customers yet" description="New customers will appear here." />
  }

  return (
    <ul className="divide-y divide-border">
      {customers.map((customer) => (
        <li key={customer.id}>
          <Link
            to={ROUTES.customerDetail(customer.id)}
            className="flex items-center gap-3 py-3 transition-colors hover:bg-muted/40 rounded-lg px-2 -mx-2"
          >
            <Avatar className="h-9 w-9">
              <AvatarImage src={customer.avatar} alt={customer.name} />
              <AvatarFallback>{initials(customer.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{customer.name}</p>
              <p className="truncate text-xs text-muted-foreground">{customer.company}</p>
            </div>
            <StatusBadge status={customer.status} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
