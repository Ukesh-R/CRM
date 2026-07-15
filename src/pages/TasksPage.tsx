import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TaskListItem } from '@/components/shared/TaskListItem'
import { EmptyState } from '@/components/shared/EmptyState'
import { TableSkeleton } from '@/components/shared/LoadingSkeletons'
import { TaskFormModal, type TaskFormSubmitValues } from '@/features/tasks/components/TaskFormModal'
import { useTasks, useTaskMutations } from '@/hooks/useTasks'
import { useAuthStore } from '@/store/authStore'
import { TASK_STATUSES, TASK_PRIORITIES } from '@/constants/domain'
import { CheckSquare } from 'lucide-react'
import type { TaskFilters } from '@/types/task'

export function TasksPage() {
  const user = useAuthStore((s) => s.user)
  const isAdmin = user?.role === 'ADMIN'

  const [filters, setFilters] = useState<TaskFilters>({ status: 'ALL', priority: 'ALL' })
  const [formOpen, setFormOpen] = useState(false)

  const { data: tasks, isLoading } = useTasks({ ...filters, ownerId: isAdmin ? undefined : user?.id })
  const { create, setStatus, remove } = useTaskMutations()

  async function handleCreate(values: TaskFormSubmitValues) {
    await create.mutateAsync({ ...values, description: values.description ?? '' })
    setFormOpen(false)
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Tasks</h1>
        <p className="text-sm text-muted-foreground">
          {isAdmin ? 'Everything on the team’s plate.' : 'Everything on your plate.'}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tasks…"
              className="pl-8"
              value={filters.search ?? ''}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <Select
            value={filters.status ?? 'ALL'}
            onValueChange={(value) => setFilters({ ...filters, status: value as TaskFilters['status'] })}
          >
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              {TASK_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.replace('_', ' ').toLowerCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.priority ?? 'ALL'}
            onValueChange={(value) => setFilters({ ...filters, priority: value as TaskFilters['priority'] })}
          >
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All priorities</SelectItem>
              {TASK_PRIORITIES.map((p) => (
                <SelectItem key={p} value={p}>
                  {p.charAt(0) + p.slice(1).toLowerCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setFormOpen(true)} className="shrink-0">
          <Plus className="mr-1.5 h-4 w-4" /> Add task
        </Button>
      </div>

      {isLoading ? (
        <TableSkeleton rows={6} />
      ) : !tasks || tasks.length === 0 ? (
        <EmptyState icon={CheckSquare} title="No tasks found" description="Try adjusting your filters or add a new task." />
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              toggling={setStatus.isPending && setStatus.variables?.id === task.id}
              onToggleComplete={(t) =>
                setStatus.mutate({ id: t.id, status: t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED' })
              }
              onDelete={(t) => remove.mutate(t.id)}
            />
          ))}
        </div>
      )}

      <TaskFormModal open={formOpen} onOpenChange={setFormOpen} onSubmit={handleCreate} submitting={create.isPending} />
    </div>
  )
}
