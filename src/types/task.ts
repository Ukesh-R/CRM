export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  assignedTo: string
  customerId: string
  customerName: string
  createdAt: string
  completedAt: string | null
}

export interface TaskFilters {
  search?: string
  status?: TaskStatus | 'ALL'
  priority?: TaskPriority | 'ALL'
  assignedTo?: string | 'ALL'
}
