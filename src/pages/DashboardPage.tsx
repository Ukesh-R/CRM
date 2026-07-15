import { CalendarClock, CheckSquare, DollarSign, UserCheck, Users } from 'lucide-react'
import { useDashboard } from '@/hooks/useDashboard'
import { useAuthStore } from '@/store/authStore'
import { KpiCard } from '@/components/shared/KpiCard'
import { KpiSkeletonRow } from '@/components/shared/LoadingSkeletons'
import { ChartCard } from '@/components/shared/ChartCard'
import { ActivityFeed } from '@/components/shared/ActivityFeed'
import { RevenueTrendChart } from '@/features/dashboard/components/RevenueTrendChart'
import { SalesFunnelChart } from '@/features/dashboard/components/SalesFunnelChart'
import { CustomerDistributionChart } from '@/features/dashboard/components/CustomerDistributionChart'
import { TaskStatusBar } from '@/features/dashboard/components/TaskStatusBar'
import { RecentCustomersList } from '@/features/dashboard/components/RecentCustomersList'
import { formatCurrency, formatNumber } from '@/utils/format'

export function DashboardPage() {
  const { data, isLoading } = useDashboard()
  const user = useAuthStore((s) => s.user)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Welcome back, {user?.name.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-muted-foreground">
          {user?.role === 'ADMIN'
            ? "Here's how the whole team is performing."
            : "Here's what's happening with your customers."}
        </p>
      </div>

      {isLoading || !data ? (
        <KpiSkeletonRow count={5} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <KpiCard
            label="Total customers"
            value={formatNumber(data.kpis.totalCustomers)}
            icon={Users}
            trendPct={data.kpis.customerGrowthPct}
            gradient="bg-gradient-to-br from-violet-500 to-indigo-500"
            index={0}
          />
          <KpiCard
            label="Active customers"
            value={formatNumber(data.kpis.activeCustomers)}
            icon={UserCheck}
            gradient="bg-gradient-to-br from-sky-500 to-cyan-500"
            index={1}
          />
          <KpiCard
            label="Revenue"
            value={formatCurrency(data.kpis.totalRevenue)}
            icon={DollarSign}
            trendPct={data.kpis.revenueGrowthPct}
            gradient="bg-gradient-to-br from-emerald-500 to-teal-500"
            index={2}
          />
          <KpiCard
            label="Open tasks"
            value={formatNumber(data.kpis.openTasks)}
            icon={CheckSquare}
            gradient="bg-gradient-to-br from-amber-500 to-orange-500"
            index={3}
          />
          <KpiCard
            label="Upcoming meetings"
            value={formatNumber(data.kpis.upcomingMeetings)}
            icon={CalendarClock}
            gradient="bg-gradient-to-br from-pink-500 to-rose-500"
            index={4}
          />
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <ChartCard title="Revenue trend" description="Actual vs. target, last 12 months" delay={0.05} className="xl:col-span-2">
              <RevenueTrendChart data={data.revenueTrend} />
            </ChartCard>
            <ChartCard title="Task status" description="Across your open pipeline" delay={0.1}>
              <TaskStatusBar data={data.taskStatusSummary} />
            </ChartCard>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <ChartCard title="Sales funnel" description="Deals by stage" delay={0.15}>
              <SalesFunnelChart data={data.salesFunnel} />
            </ChartCard>
            <ChartCard title="Customer distribution" description="By industry" delay={0.2}>
              <CustomerDistributionChart data={data.customerDistribution} />
            </ChartCard>
            <ChartCard title="Recent activity" delay={0.25}>
              <ActivityFeed activities={data.recentActivity} />
            </ChartCard>
          </div>

          <ChartCard title="Recent customers" delay={0.3}>
            <RecentCustomersList customers={data.recentCustomers} />
          </ChartCard>
        </>
      )}
    </div>
  )
}
