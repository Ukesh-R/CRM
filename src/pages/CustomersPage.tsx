import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { CustomersToolbar } from '@/features/customers/components/CustomersToolbar'
import { CustomerTable, type SortKey } from '@/features/customers/components/CustomerTable'
import { CustomerFormModal } from '@/features/customers/components/CustomerFormModal'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { AppPagination } from '@/components/shared/AppPagination'
import { useCustomers, useCustomerMutations } from '@/hooks/useCustomers'
import { useUsers } from '@/hooks/useUsers'
import { useAuthStore } from '@/store/authStore'
import type { CustomerFilters, Customer } from '@/types/customer'
import type { CustomerFormValues } from '@/features/customers/schemas'

const PAGE_SIZE = 8

export function CustomersPage() {
  const user = useAuthStore((s) => s.user)
  const isAdmin = user?.role === 'ADMIN'

  const [filters, setFilters] = useState<CustomerFilters>({ status: 'ALL', industry: 'ALL' })
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({
    key: 'name',
    direction: 'asc',
  })
  const [formOpen, setFormOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null)

  const { data: users } = useUsers()
  const { data, isLoading } = useCustomers({
    ...filters,
    page,
    pageSize: PAGE_SIZE,
    sortKey: sort.key,
    sortDirection: sort.direction,
    ownerId: isAdmin ? undefined : user?.id,
  })
  const { create, update, remove } = useCustomerMutations()

  const users_ = useMemo(() => users ?? [], [users])

  function handleFiltersChange(next: CustomerFilters) {
    setFilters(next)
    setPage(1)
  }

  function handleSortChange(key: SortKey) {
    setSort((prev) =>
      prev.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' },
    )
  }

  async function handleFormSubmit(values: CustomerFormValues) {
    const input = {
      ...values,
      companyId: values.companyId || '',
      tags: values.tags
        ? values.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
      notes: values.notes ?? '',
      nextMeeting: editingCustomer?.nextMeeting ?? null,
      lastContact: editingCustomer?.lastContact ?? new Date().toISOString(),
      avatar: editingCustomer?.avatar ?? `https://i.pravatar.cc/150?u=${encodeURIComponent(values.email)}`,
    }

    if (editingCustomer) {
      await update.mutateAsync({ id: editingCustomer.id, input })
    } else {
      await create.mutateAsync(input)
    }
    setFormOpen(false)
    setEditingCustomer(null)
  }

  async function handleDelete() {
    if (!deletingCustomer) return
    try {
      await remove.mutateAsync(deletingCustomer.id)
    } finally {
      setDeletingCustomer(null)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {isAdmin ? 'Customers' : 'My customers'}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isAdmin ? 'Every customer across the organization.' : 'Customers assigned to you.'}
        </p>
      </div>

      <CustomersToolbar
        filters={filters}
        onChange={handleFiltersChange}
        onCreate={() => {
          setEditingCustomer(null)
          setFormOpen(true)
        }}
        canCreate={isAdmin}
      />

      <CustomerTable
        customers={data?.data ?? []}
        users={users_}
        isLoading={isLoading}
        sort={sort}
        onSortChange={handleSortChange}
        onEdit={(customer) => {
          setEditingCustomer(customer)
          setFormOpen(true)
        }}
        onDelete={(customer) => setDeletingCustomer(customer)}
        canManage={isAdmin}
      />

      {data && data.total > 0 && (
        <AppPagination page={page} pageSize={PAGE_SIZE} total={data.total} onPageChange={setPage} />
      )}

      <CustomerFormModal
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open)
          if (!open) setEditingCustomer(null)
        }}
        customer={editingCustomer}
        onSubmit={handleFormSubmit}
        submitting={create.isPending || update.isPending}
      />

      <ConfirmDialog
        open={Boolean(deletingCustomer)}
        onOpenChange={(open) => !open && setDeletingCustomer(null)}
        title="Delete customer"
        description={`This will permanently remove ${deletingCustomer?.name ?? 'this customer'} from your CRM.`}
        confirmLabel="Delete"
        destructive
        loading={remove.isPending}
        onConfirm={() => {
          void handleDelete().catch(() => toast.error('Something went wrong.'))
        }}
      />
    </div>
  )
}
