import { Link } from 'react-router-dom'
import { ArrowUpDown, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { TableSkeleton } from '@/components/shared/LoadingSkeletons'
import { ROUTES } from '@/constants/routes'
import { formatCurrency, formatDate, initials } from '@/utils/format'
import { Users } from 'lucide-react'
import type { Customer } from '@/types/customer'
import type { User } from '@/types/user'

export type SortKey = 'name' | 'annualRevenue' | 'lastContact'

interface CustomerTableProps {
  customers: Customer[]
  users: User[]
  isLoading: boolean
  sort: { key: SortKey; direction: 'asc' | 'desc' }
  onSortChange: (key: SortKey) => void
  onEdit: (customer: Customer) => void
  onDelete: (customer: Customer) => void
  canManage: boolean
}

function ownerName(users: User[], id: string): string {
  return users.find((u) => u.id === id)?.name ?? 'Unassigned'
}

export function CustomerTable({
  customers,
  users,
  isLoading,
  sort,
  onSortChange,
  onEdit,
  onDelete,
  canManage,
}: CustomerTableProps) {
  if (isLoading) return <TableSkeleton rows={8} />

  if (customers.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No customers found"
        description="Try adjusting your filters or add a new customer to get started."
      />
    )
  }

  const SortButton = ({ label, sortKey }: { label: string; sortKey: SortKey }) => (
    <button
      onClick={() => onSortChange(sortKey)}
      className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground"
    >
      {label}
      <ArrowUpDown className={`h-3 w-3 ${sort.key === sortKey ? 'text-primary' : 'opacity-40'}`} />
    </button>
  )

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <SortButton label="Customer" sortKey="name" />
            </TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>
              <SortButton label="Revenue" sortKey="annualRevenue" />
            </TableHead>
            <TableHead>
              <SortButton label="Last contact" sortKey="lastContact" />
            </TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="group">
              <TableCell>
                <Link to={ROUTES.customerDetail(customer.id)} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={customer.avatar} alt={customer.name} />
                    <AvatarFallback>{initials(customer.name)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                      {customer.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
                  </div>
                </Link>
              </TableCell>
              <TableCell>
                <p className="text-sm text-foreground">{customer.company}</p>
                <p className="text-xs text-muted-foreground">{customer.industry}</p>
              </TableCell>
              <TableCell>
                <StatusBadge status={customer.status} />
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{ownerName(users, customer.assignedTo)}</TableCell>
              <TableCell className="text-sm font-medium text-foreground">
                {formatCurrency(customer.annualRevenue)}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{formatDate(customer.lastContact)}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link to={ROUTES.customerDetail(customer.id)}>View details</Link>
                    </DropdownMenuItem>
                    {canManage && (
                      <>
                        <DropdownMenuItem onClick={() => onEdit(customer)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete(customer)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
