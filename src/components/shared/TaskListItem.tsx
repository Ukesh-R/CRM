import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, Loader2, MoreHorizontal, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { PriorityBadge } from './PriorityBadge'
import { ROUTES } from '@/constants/routes'
import { formatDate } from '@/utils/format'
import { cn } from '@/lib/utils'
import type { Task } from '@/types/task'

interface TaskListItemProps {
  task: Task
  onToggleComplete: (task: Task) => void
  onDelete: (task: Task) => void
  toggling?: boolean
  showCustomer?: boolean
}

export function TaskListItem({ task, onToggleComplete, onDelete, toggling, showCustomer = true }: TaskListItemProps) {
  const isDone = task.status === 'COMPLETED'
  const isOverdue = !isDone && new Date(task.dueDate).getTime() < Date.now()

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border bg-card p-3.5 transition-colors',
        isOverdue ? 'border-destructive/30 bg-destructive/[0.03]' : 'border-border',
      )}
    >
      <button
        onClick={() => onToggleComplete(task)}
        disabled={toggling}
        className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-primary"
        aria-label={isDone ? 'Mark as pending' : 'Mark as completed'}
      >
        {toggling ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : isDone ? (
          <CheckCircle2 className="h-5 w-5 text-success" />
        ) : (
          <Circle className="h-5 w-5" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={cn('text-sm font-medium text-foreground', isDone && 'text-muted-foreground line-through')}>
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <PriorityBadge priority={task.priority} />
          <span className={cn(isOverdue && 'font-medium text-destructive')}>
            {isOverdue ? 'Overdue · ' : 'Due '}
            {formatDate(task.dueDate)}
          </span>
          {showCustomer && (
            <>
              <span>·</span>
              <Link to={ROUTES.customerDetail(task.customerId)} className="hover:text-primary hover:underline">
                {task.customerName}
              </Link>
            </>
          )}
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onDelete(task)} className="text-destructive focus:text-destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
