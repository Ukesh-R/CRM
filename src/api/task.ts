import { db } from './db'
import { ApiError } from './ApiError'
import { delay } from '@/utils/delay'
import { generateId } from '@/utils/id'
import type { Task, TaskFilters } from '@/types/task'

export interface ListTasksOptions extends TaskFilters {
  ownerId?: string
  customerId?: string
}

function applyFilters(tasks: Task[], filters: ListTasksOptions): Task[] {
  let result = tasks
  if (filters.ownerId) result = result.filter((t) => t.assignedTo === filters.ownerId)
  if (filters.customerId) result = result.filter((t) => t.customerId === filters.customerId)
  if (filters.search) {
    const q = filters.search.trim().toLowerCase()
    result = result.filter((t) => t.title.toLowerCase().includes(q))
  }
  if (filters.status && filters.status !== 'ALL') result = result.filter((t) => t.status === filters.status)
  if (filters.priority && filters.priority !== 'ALL')
    result = result.filter((t) => t.priority === filters.priority)
  if (filters.assignedTo && filters.assignedTo !== 'ALL')
    result = result.filter((t) => t.assignedTo === filters.assignedTo)
  return result
}

export async function listTasks(options: ListTasksOptions = {}): Promise<Task[]> {
  await delay()
  return applyFilters(db.get('tasks'), options).sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
  )
}

export async function getTaskById(id: string): Promise<Task> {
  await delay(250)
  const task = db.get('tasks').find((t) => t.id === id)
  if (!task) throw new ApiError('Task not found.', 404)
  return task
}

export type TaskInput = Omit<Task, 'id' | 'createdAt' | 'completedAt'>

export async function createTask(input: TaskInput): Promise<Task> {
  await delay()
  const task: Task = {
    ...input,
    id: generateId('task'),
    createdAt: new Date().toISOString(),
    completedAt: null,
  }
  db.set('tasks', [task, ...db.get('tasks')])
  return task
}

export async function updateTask(id: string, input: Partial<TaskInput>): Promise<Task> {
  await delay()
  const tasks = db.get('tasks')
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) throw new ApiError('Task not found.', 404)
  const updated = { ...tasks[index], ...input }
  const next = [...tasks]
  next[index] = updated
  db.set('tasks', next)
  return updated
}

export async function setTaskStatus(id: string, status: Task['status']): Promise<Task> {
  await delay()
  const tasks = db.get('tasks')
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) throw new ApiError('Task not found.', 404)
  const updated: Task = {
    ...tasks[index],
    status,
    completedAt: status === 'COMPLETED' ? new Date().toISOString() : null,
  }
  const next = [...tasks]
  next[index] = updated
  db.set('tasks', next)
  return updated
}

export async function deleteTask(id: string): Promise<void> {
  await delay()
  const tasks = db.get('tasks')
  if (!tasks.some((t) => t.id === id)) throw new ApiError('Task not found.', 404)
  db.set(
    'tasks',
    tasks.filter((t) => t.id !== id),
  )
}
