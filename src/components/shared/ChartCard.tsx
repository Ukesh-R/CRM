import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface ChartCardProps {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  delay?: number
  className?: string
}

export function ChartCard({ title, description, action, children, delay = 0, className }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className={`rounded-2xl border border-border bg-card p-5 shadow-sm ${className ?? ''}`}
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  )
}
