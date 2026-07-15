export interface RevenueTrendPoint {
  month: string
  revenue: number
  target: number
}

export interface SalesFunnelStage {
  stage: string
  count: number
  value: number
}

export interface DashboardSeries {
  revenueTrend: RevenueTrendPoint[]
  salesFunnel: SalesFunnelStage[]
  monthlyTarget: number
}

export interface DashboardKpis {
  totalCustomers: number
  activeCustomers: number
  totalRevenue: number
  openTasks: number
  upcomingMeetings: number
  customerGrowthPct: number
  revenueGrowthPct: number
}

export interface TaskStatusSummary {
  status: string
  count: number
}

export interface CustomerDistributionSlice {
  label: string
  count: number
}

export interface DashboardOverview {
  kpis: DashboardKpis
  revenueTrend: RevenueTrendPoint[]
  salesFunnel: SalesFunnelStage[]
  taskStatusSummary: TaskStatusSummary[]
  customerDistribution: CustomerDistributionSlice[]
  recentCustomers: import('./customer').Customer[]
  recentActivity: import('./activity').Activity[]
}
