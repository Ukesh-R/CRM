import { useVizPalette } from '@/hooks/useVizPalette'
import { formatNumber } from '@/utils/format'
import type { TaskStatusSummary } from '@/types/dashboard'

const LABELS: Record<string, string> = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
}

export function TaskStatusBar({ data }: { data: TaskStatusSummary[] }) {
  const palette = useVizPalette()
  const colors: Record<string, string> = {
    PENDING: palette.warning,
    IN_PROGRESS: palette.blue,
    COMPLETED: palette.good,
  }
  const total = data.reduce((sum, d) => sum + d.count, 0) || 1

  return (
    <div className="space-y-4">
      <div className="flex h-3 w-full overflow-hidden rounded-full" style={{ background: palette.grid }}>
        {data.map((d, i) => (
          <div
            key={d.status}
            style={{
              width: `${(d.count / total) * 100}%`,
              background: colors[d.status],
              marginLeft: i === 0 ? 0 : 2,
            }}
            className="h-full transition-all duration-500"
          />
        ))}
      </div>
      <ul className="space-y-2.5">
        {data.map((d) => (
          <li key={d.status} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[d.status] }} />
              <span className="text-foreground">{LABELS[d.status] ?? d.status}</span>
            </span>
            <span className="font-medium text-muted-foreground">{formatNumber(d.count)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
