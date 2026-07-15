import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TooltipProps } from 'recharts'
import { useVizPalette } from '@/hooks/useVizPalette'
import { formatNumber } from '@/utils/format'
import type { SalesFunnelStage } from '@/types/dashboard'
import type { VizPalette } from '@/constants/chartColors'

function FunnelTooltip({ active, payload, palette }: TooltipProps<number, string> & { palette: VizPalette }) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload as SalesFunnelStage | undefined
  if (!point) return null
  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-lg"
      style={{ background: palette.surface, borderColor: palette.grid, color: palette.textPrimary }}
    >
      <p className="mb-1 font-medium">{point.stage}</p>
      <p style={{ color: palette.textSecondary }}>{formatNumber(point.count)} deals</p>
    </div>
  )
}

export function SalesFunnelChart({ data }: { data: SalesFunnelStage[] }) {
  const palette = useVizPalette()
  const steps = palette.blueSteps

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 0, bottom: 4 }} barSize={20}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="stage"
          tickLine={false}
          axisLine={false}
          width={92}
          tick={{ fill: palette.textSecondary, fontSize: 12 }}
        />
        <Tooltip content={<FunnelTooltip palette={palette} />} cursor={{ fill: palette.grid, opacity: 0.4 }} />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} label={{ position: 'right', fill: palette.muted, fontSize: 12 }}>
          {data.map((entry, i) => (
            <Cell key={entry.stage} fill={steps[Math.min(i, steps.length - 1)]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
