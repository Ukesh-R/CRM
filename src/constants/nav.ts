import type { LucideIcon } from 'lucide-react'
import { CalendarClock, CheckSquare, LayoutDashboard, Settings, UserCog, Users } from 'lucide-react'
import { ROUTES } from './routes'
import type { UserRole } from '@/types/user'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  roles?: UserRole[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'Customers', to: ROUTES.customers, icon: Users },
  { label: 'Tasks', to: ROUTES.tasks, icon: CheckSquare },
  { label: 'Meetings', to: ROUTES.meetings, icon: CalendarClock },
  { label: 'Users', to: ROUTES.users, icon: UserCog, roles: ['ADMIN'] },
  { label: 'Settings', to: ROUTES.settings, icon: Settings },
]
