import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MeetingCard } from '@/components/shared/MeetingCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { CardGridSkeleton } from '@/components/shared/LoadingSkeletons'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { MeetingFormModal, type MeetingFormSubmitValues } from '@/features/meetings/components/MeetingFormModal'
import { useMeetings, useMeetingMutations } from '@/hooks/useMeetings'
import { useAuthStore } from '@/store/authStore'
import { CalendarClock } from 'lucide-react'
import type { Meeting } from '@/types/meeting'

export function MeetingsPage() {
  const user = useAuthStore((s) => s.user)
  const isAdmin = user?.role === 'ADMIN'

  const [tab, setTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING')
  const [formOpen, setFormOpen] = useState(false)
  const [cancelling, setCancelling] = useState<Meeting | null>(null)

  const { data: meetings, isLoading } = useMeetings({
    ownerId: isAdmin ? undefined : user?.id,
    when: tab,
  })
  const { create, remove } = useMeetingMutations()

  const sorted = useMemo(() => {
    if (!meetings) return []
    return tab === 'PAST' ? [...meetings].reverse() : meetings
  }, [meetings, tab])

  async function handleCreate(values: MeetingFormSubmitValues) {
    const start = new Date(`${values.date}T${values.startTime}:00`)
    const end = new Date(start.getTime() + values.durationMinutes * 60000)
    await create.mutateAsync({
      title: values.title,
      customerId: values.customerId,
      customerName: values.customerName,
      assignedTo: values.assignedTo,
      type: values.type,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      status: 'UPCOMING',
      location: values.location,
      notes: '',
    })
    setFormOpen(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Meetings</h1>
          <p className="text-sm text-muted-foreground">
            {isAdmin ? 'Every scheduled meeting across the team.' : 'Your scheduled meetings.'}
          </p>
        </div>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="mr-1.5 h-4 w-4" /> Schedule meeting
        </Button>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as 'UPCOMING' | 'PAST')}>
        <TabsList>
          <TabsTrigger value="UPCOMING">Upcoming</TabsTrigger>
          <TabsTrigger value="PAST">Past</TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading ? (
        <CardGridSkeleton count={6} />
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title={tab === 'UPCOMING' ? 'No upcoming meetings' : 'No past meetings'}
          description="Scheduled meetings will show up here."
        />
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {sorted.map((meeting, i) => (
            <MeetingCard key={meeting.id} meeting={meeting} index={i} onCancel={(m) => setCancelling(m)} />
          ))}
        </div>
      )}

      <MeetingFormModal open={formOpen} onOpenChange={setFormOpen} onSubmit={handleCreate} submitting={create.isPending} />

      <ConfirmDialog
        open={Boolean(cancelling)}
        onOpenChange={(open) => !open && setCancelling(null)}
        title="Cancel meeting"
        description={`This will cancel "${cancelling?.title}".`}
        confirmLabel="Cancel meeting"
        destructive
        loading={remove.isPending}
        onConfirm={() => {
          if (!cancelling) return
          remove.mutate(cancelling.id, { onSuccess: () => setCancelling(null) })
        }}
      />
    </div>
  )
}
