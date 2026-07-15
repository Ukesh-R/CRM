export const ROUTES = {
  login: '/login',
  dashboard: '/',
  customers: '/customers',
  customerDetail: (id: string) => `/customers/${id}`,
  tasks: '/tasks',
  meetings: '/meetings',
  users: '/admin/users',
  settings: '/settings',
  unauthorized: '/unauthorized',
} as const
