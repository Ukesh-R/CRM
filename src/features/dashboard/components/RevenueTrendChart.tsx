import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TooltipProps } from 'recharts'
import { useVizPalette } from '@/hooks/useVizPalette'
import { formatCurrency } from '@/utils/format'
import type { RevenueTrendPoint } from '@/types/dashboard'
import type { VizPalette } from '@/constants/chartColors'

function ChartTooltip({
  active,
  payload,
  label,
  palette,
}: TooltipProps<number, string> & { palette: VizPalette }) {
  if (!active || !payload?.length) return null
  const revenue = payload.find((p) => p.dataKey === 'revenue')?.value
  const target = payload.find((p) => p.dataKey === 'target')?.value
  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-lg"
      style={{ background: palette.surface, borderColor: palette.grid, color: palette.textPrimary }}
    >
      <p className="mb-1 font-medium">{label}</p>
      <p style={{ color: palette.blue }}>Revenue: {formatCurrency(Number(revenue ?? 0))}</p>
      <p style={{ color: palette.muted }}>Target: {formatCurrency(Number(target ?? 0))}</p>
    </div>
  )
}

export function RevenueTrendChart({ data }: { data: RevenueTrendPoint[] }) {
  const palette = useVizPalette()

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.blue} stopOpacity={0.22} />
            <stop offset="100%" stopColor={palette.blue} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={palette.grid} strokeWidth={1} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={{ stroke: palette.baseline }}
          tick={{ fill: palette.muted, fontSize: 12 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: palette.muted, fontSize: 12 }}
          tickFormatter={(v) => formatCurrency(Number(v))}
          width={56}
        />
        <Tooltip content={<ChartTooltip palette={palette} />} cursor={{ stroke: palette.baseline, strokeWidth: 1 }} />
        <Line
          type="monotone"
          dataKey="target"
          stroke={palette.muted}
          strokeWidth={1.5}
          strokeDasharray="4 4"
          dot={false}
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={palette.blue}
          strokeWidth={2}
          fill="url(#revenueFill)"
          dot={false}
          activeDot={{ r: 4, fill: palette.blue, stroke: palette.surface, strokeWidth: 2 }}
          animationDuration={600}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
