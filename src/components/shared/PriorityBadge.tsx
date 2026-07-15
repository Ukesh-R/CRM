import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { TaskPriority } from '@/types/task'

const STYLES: Record<TaskPriority, string> = {
  LOW: 'bg-muted text-muted-foreground border-border',
  MEDIUM: 'bg-warning/15 text-warning border-warning/20',
  HIGH: 'bg-destructive/15 text-destructive border-destructive/20',
}

export function PriorityBadge({ priority, className }: { priority: TaskPriority; className?: string }) {
  return (
    <Badge variant="outline" className={cn('font-medium capitalize', STYLES[priority], className)}>
      {priority.toLowerCase()}
    </Badge>
  )
}
