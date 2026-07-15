import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { RoleRoute } from '@/routes/RoleRoute'
import { AppLayout } from '@/layouts/AppLayout'
import { ROUTES } from '@/constants/routes'
import { LoginPage } from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { CustomersPage } from '@/pages/CustomersPage'
import { CustomerDetailPage } from '@/pages/CustomerDetailPage'
import { TasksPage } from '@/pages/TasksPage'
import { MeetingsPage } from '@/pages/MeetingsPage'
import { UsersPage } from '@/pages/UsersPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { UnauthorizedPage } from '@/pages/UnauthorizedPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function App() {
  const restore = useAuthStore((s) => s.restore)
  const status = useAuthStore((s) => s.status)

  useEffect(() => {
    void restore()
  }, [restore])

  return (
    <Routes>
      <Route
        path={ROUTES.login}
        element={status === 'authenticated' ? <Navigate to={ROUTES.dashboard} replace /> : <LoginPage />}
      />
      <Route path={ROUTES.unauthorized} element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.dashboard} element={<DashboardPage />} />
          <Route path={ROUTES.customers} element={<CustomersPage />} />
          <Route path="/customers/:id" element={<CustomerDetailPage />} />
          <Route path={ROUTES.tasks} element={<TasksPage />} />
          <Route path={ROUTES.meetings} element={<MeetingsPage />} />
          <Route path={ROUTES.settings} element={<SettingsPage />} />

          <Route element={<RoleRoute allow={['ADMIN']} />}>
            <Route path={ROUTES.users} element={<UsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
