import { Link } from 'react-router-dom'
import { Phone, Trash2, Users as UsersIcon, Video } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './StatusBadge'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'
import type { Meeting } from '@/types/meeting'

const TYPE_ICONS = { VIDEO: Video, PHONE: Phone, IN_PERSON: UsersIcon } as const

interface MeetingCardProps {
  meeting: Meeting
  onCancel?: (meeting: Meeting) => void
  showCustomer?: boolean
  index?: number
}

export function MeetingCard({ meeting, onCancel, showCustomer = true, index = 0 }: MeetingCardProps) {
  const Icon = TYPE_ICONS[meeting.type]
  const date = new Date(meeting.startTime)
  const isPast = meeting.status !== 'UPCOMING'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.04 }}
      className={cn(
        'flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md',
        isPast && 'opacity-70',
      )}
    >
      <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-brand py-2 text-white">
        <span className="text-[10px] font-medium uppercase">
          {date.toLocaleDateString(undefined, { month: 'short' })}
        </span>
        <span className="text-lg font-semibold leading-none">{date.getDate()}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{meeting.title}</p>
            {showCustomer && (
              <Link
                to={ROUTES.customerDetail(meeting.customerId)}
                className="truncate text-xs text-muted-foreground hover:text-primary hover:underline"
              >
                {meeting.customerName}
              </Link>
            )}
          </div>
          <StatusBadge status={meeting.status} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span>
            {date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })} ·{' '}
            {new Date(meeting.endTime).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
          </span>
          <span className="flex items-center gap-1">
            <Icon className="h-3.5 w-3.5" /> {meeting.location}
          </span>
        </div>
      </div>

      {onCancel && meeting.status === 'UPCOMING' && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
          onClick={() => onCancel(meeting)}
          aria-label="Cancel meeting"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </motion.div>
  )
}
