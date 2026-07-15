import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { CustomerStatus } from '@/types/customer'
import type { TaskStatus } from '@/types/task'
import type { MeetingStatus } from '@/types/meeting'

type Status = CustomerStatus | TaskStatus | MeetingStatus

const STYLES: Record<Status, string> = {
  LEAD: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/20',
  ACTIVE: 'bg-success/15 text-success border-success/20',
  INACTIVE: 'bg-muted text-muted-foreground border-border',
  CHURNED: 'bg-destructive/15 text-destructive border-destructive/20',
  PENDING: 'bg-warning/15 text-warning border-warning/20',
  IN_PROGRESS: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/20',
  COMPLETED: 'bg-success/15 text-success border-success/20',
  UPCOMING: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/20',
  CANCELLED: 'bg-destructive/15 text-destructive border-destructive/20',
}

const LABELS: Record<Status, string> = {
  LEAD: 'Lead',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  CHURNED: 'Churned',
  PENDING: 'Pending',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  UPCOMING: 'Upcoming',
  CANCELLED: 'Cancelled',
}

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <Badge variant="outline" className={cn('font-medium', STYLES[status], className)}>
      {LABELS[status]}
    </Badge>
  )
}
