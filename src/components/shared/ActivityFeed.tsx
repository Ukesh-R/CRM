import { Mail, MessageSquare, Phone, PlusCircle, RefreshCw, Users, Video } from 'lucide-react'
import { formatRelativeTime } from '@/utils/format'
import type { Activity, ActivityType } from '@/types/activity'
import { EmptyState } from './EmptyState'

const ICONS: Record<ActivityType, typeof Mail> = {
  CALL: Phone,
  EMAIL: Mail,
  MEETING: Video,
  NOTE: MessageSquare,
  TASK: RefreshCw,
  STATUS_CHANGE: RefreshCw,
  CUSTOMER_CREATED: PlusCircle,
}

export function ActivityFeed({ activities }: { activities: Activity[] }) {
  if (activities.length === 0) {
    return <EmptyState icon={Users} title="No activity yet" description="Recent actions will show up here." />
  }

  return (
    <ol className="relative space-y-5 before:absolute before:bottom-1 before:left-[15px] before:top-1 before:w-px before:bg-border">
      {activities.map((activity) => {
        const Icon = ICONS[activity.type]
        return (
          <li key={activity.id} className="relative flex gap-3 pl-0">
            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm">
              <Icon className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm text-foreground">{activity.description}</p>
              <p className="text-xs text-muted-foreground">{formatRelativeTime(activity.createdAt)}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
