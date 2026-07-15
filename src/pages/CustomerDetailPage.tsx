import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ArrowLeft,
  Building2,
  CalendarClock,
  DollarSign,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ActivityFeed } from '@/components/shared/ActivityFeed'
import { MeetingCard } from '@/components/shared/MeetingCard'
import { TaskListItem } from '@/components/shared/TaskListItem'
import { EmptyState } from '@/components/shared/EmptyState'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { CustomerFormModal } from '@/features/customers/components/CustomerFormModal'
import { NotesPanel } from '@/features/customers/components/NotesPanel'
import { useCustomer, useCustomerMutations } from '@/hooks/useCustomers'
import { useUsers } from '@/hooks/useUsers'
import { useMeetings } from '@/hooks/useMeetings'
import { useTasks, useTaskMutations } from '@/hooks/useTasks'
import { useQuery } from '@tanstack/react-query'
import { listActivitiesByCustomer } from '@/api/activity'
import { useAuthStore } from '@/store/authStore'
import { ROUTES } from '@/constants/routes'
import { formatCurrency, formatDate, initials } from '@/utils/format'
import { CalendarClock as MeetingIcon, CheckSquare } from 'lucide-react'
import type { CustomerFormValues } from '@/features/customers/schemas'

export function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const isAdmin = user?.role === 'ADMIN'

  const { data: customer, isLoading } = useCustomer(id)
  const { data: users } = useUsers()
  const { data: meetings } = useMeetings({ customerId: id })
  const { data: tasks } = useTasks({ customerId: id })
  const { data: activities } = useQuery({
    queryKey: ['activities', id],
    queryFn: () => listActivitiesByCustomer(id!),
    enabled: Boolean(id),
  })
  const { update, remove } = useCustomerMutations()
  const { setStatus, remove: removeTask } = useTaskMutations()

  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!customer) {
    return (
      <EmptyState
        title="Customer not found"
        description="This customer may have been deleted."
        actionLabel="Back to customers"
        onAction={() => navigate(ROUTES.customers)}
      />
    )
  }

  const owner = users?.find((u) => u.id === customer.assignedTo)

  async function handleFormSubmit(values: CustomerFormValues) {
    if (!customer) return
    await update.mutateAsync({
      id: customer.id,
      input: {
        ...values,
        tags: values.tags ? values.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        notes: values.notes ?? '',
      },
    })
    setEditOpen(false)
  }

  async function handleDelete() {
    if (!customer) return
    try {
      await remove.mutateAsync(customer.id)
      navigate(ROUTES.customers)
    } catch {
      toast.error('Could not delete customer.')
    } finally {
      setDeleteOpen(false)
    }
  }

  return (
    <div className="space-y-6">
      <Link
        to={ROUTES.customers}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to customers
      </Link>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="h-24 bg-gradient-brand" />
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="-mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
              <Avatar className="h-20 w-20 border-4 border-card shadow-md">
                <AvatarImage src={customer.avatar} alt={customer.name} />
                <AvatarFallback className="text-lg">{initials(customer.name)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-semibold text-foreground">{customer.name}</h1>
                  <StatusBadge status={customer.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  {customer.company} · {customer.industry}
                </p>
              </div>
            </div>
            {isAdmin && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                  <Pencil className="mr-1.5 h-4 w-4" /> Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteOpen(true)}
                >
                  <Trash2 className="mr-1.5 h-4 w-4" /> Delete
                </Button>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoTile icon={Mail} label="Email" value={customer.email} />
            <InfoTile icon={Phone} label="Phone" value={customer.phone} />
            <InfoTile icon={MapPin} label="Location" value={`${customer.city}, ${customer.country}`} />
            <InfoTile icon={DollarSign} label="Annual revenue" value={formatCurrency(customer.annualRevenue)} />
            <InfoTile icon={Building2} label="Owner" value={owner?.name ?? 'Unassigned'} />
            <InfoTile icon={CalendarClock} label="Last contact" value={formatDate(customer.lastContact)} />
            <InfoTile
              icon={MeetingIcon}
              label="Next meeting"
              value={customer.nextMeeting ? formatDate(customer.nextMeeting) : 'None scheduled'}
            />
            <InfoTile icon={CheckSquare} label="Open tasks" value={String(tasks?.filter((t) => t.status !== 'COMPLETED').length ?? 0)} />
          </div>

          {customer.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {customer.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          {customer.notes && <p className="mt-3 text-sm text-muted-foreground">{customer.notes}</p>}
        </div>
      </div>

      <Tabs defaultValue="notes">
        <TabsList>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="tasks">Tasks ({tasks?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="meetings">Meetings ({meetings?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="notes" className="mt-4">
          <NotesPanel customerId={customer.id} />
        </TabsContent>

        <TabsContent value="tasks" className="mt-4 space-y-3">
          {!tasks || tasks.length === 0 ? (
            <EmptyState icon={CheckSquare} title="No tasks yet" description="Tasks for this customer will show here." />
          ) : (
            tasks.map((task) => (
              <TaskListItem
                key={task.id}
                task={task}
                showCustomer={false}
                toggling={setStatus.isPending && setStatus.variables?.id === task.id}
                onToggleComplete={(t) =>
                  setStatus.mutate({ id: t.id, status: t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED' })
                }
                onDelete={(t) => removeTask.mutate(t.id)}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="meetings" className="mt-4 space-y-3">
          {!meetings || meetings.length === 0 ? (
            <EmptyState icon={MeetingIcon} title="No meetings yet" description="Scheduled meetings will show here." />
          ) : (
            meetings.map((meeting, i) => <MeetingCard key={meeting.id} meeting={meeting} showCustomer={false} index={i} />)
          )}
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <ActivityFeed activities={activities ?? []} />
        </TabsContent>
      </Tabs>

      <CustomerFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        customer={customer}
        onSubmit={handleFormSubmit}
        submitting={update.isPending}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete customer"
        description={`This will permanently remove ${customer.name} from your CRM.`}
        confirmLabel="Delete"
        destructive
        loading={remove.isPending}
        onConfirm={() => void handleDelete()}
      />
    </div>
  )
}

function InfoTile({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/30 p-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}
