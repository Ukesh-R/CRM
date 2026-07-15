import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TooltipProps } from 'recharts'
import { useVizPalette } from '@/hooks/useVizPalette'
import { formatNumber } from '@/utils/format'
import type { CustomerDistributionSlice } from '@/types/dashboard'
import type { VizPalette } from '@/constants/chartColors'

function DistributionTooltip({
  active,
  payload,
  palette,
}: TooltipProps<number, string> & { palette: VizPalette }) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload as CustomerDistributionSlice | undefined
  if (!point) return null
  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-lg"
      style={{ background: palette.surface, borderColor: palette.grid, color: palette.textPrimary }}
    >
      <p className="mb-1 font-medium">{point.label}</p>
      <p style={{ color: palette.textSecondary }}>{formatNumber(point.count)} customers</p>
    </div>
  )
}

export function CustomerDistributionChart({ data }: { data: CustomerDistributionSlice[] }) {
  const palette = useVizPalette()
  const sorted = [...data].sort((a, b) => b.count - a.count)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={sorted} layout="vertical" margin={{ top: 4, right: 24, left: 0, bottom: 4 }} barSize={16}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="label"
          tickLine={false}
          axisLine={false}
          width={100}
          tick={{ fill: palette.textSecondary, fontSize: 12 }}
        />
        <Tooltip content={<DistributionTooltip palette={palette} />} cursor={{ fill: palette.grid, opacity: 0.4 }} />
        <Bar
          dataKey="count"
          radius={[0, 4, 4, 0]}
          fill={palette.blue}
          label={{ position: 'right', fill: palette.muted, fontSize: 12 }}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
