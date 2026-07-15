import { db } from './db'
import { delay } from '@/utils/delay'
import type { DashboardOverview } from '@/types/dashboard'

export interface DashboardOptions {
  /** Scope KPIs to one owner's book of business — used for the USER role. */
  ownerId?: string
}

export async function getDashboardOverview(options: DashboardOptions = {}): Promise<DashboardOverview> {
  await delay(400)
  const { ownerId } = options

  const customers = ownerId
    ? db.get('customers').filter((c) => c.assignedTo === ownerId)
    : db.get('customers')
  const tasks = ownerId ? db.get('tasks').filter((t) => t.assignedTo === ownerId) : db.get('tasks')
  const meetings = ownerId
    ? db.get('meetings').filter((m) => m.assignedTo === ownerId)
    : db.get('meetings')
  const activities = ownerId
    ? db.get('activities').filter((a) => a.userId === ownerId)
    : db.get('activities')

  const activeCustomers = customers.filter((c) => c.status === 'ACTIVE').length
  const totalRevenue = customers.reduce((sum, c) => sum + c.annualRevenue, 0)
  const openTasks = tasks.filter((t) => t.status !== 'COMPLETED').length
  const upcomingMeetings = meetings.filter((m) => m.status === 'UPCOMING').length

  const { revenueTrend, salesFunnel } = db.dashboardSeries
  const last = revenueTrend[revenueTrend.length - 1]
  const prev = revenueTrend[revenueTrend.length - 2]
  const revenueGrowthPct = prev ? ((last.revenue - prev.revenue) / prev.revenue) * 100 : 0

  const taskStatusSummary = (['PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).map((status) => ({
    status,
    count: tasks.filter((t) => t.status === status).length,
  }))

  const industryCounts = new Map<string, number>()
  for (const c of customers) {
    industryCounts.set(c.industry, (industryCounts.get(c.industry) ?? 0) + 1)
  }
  const customerDistribution = [...industryCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, count]) => ({ label, count }))

  const recentCustomers = [...customers]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const recentActivity = [...activities]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8)

  return {
    kpis: {
      totalCustomers: customers.length,
      activeCustomers,
      totalRevenue,
      openTasks,
      upcomingMeetings,
      customerGrowthPct: 8.4,
      revenueGrowthPct: Math.round(revenueGrowthPct * 10) / 10,
    },
    revenueTrend,
    salesFunnel,
    taskStatusSummary,
    customerDistribution,
    recentCustomers,
    recentActivity,
  }
}
