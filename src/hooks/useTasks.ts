import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as taskApi from '@/api/task'
import type { ListTasksOptions } from '@/api/task'

export function useTasks(options: ListTasksOptions) {
  return useQuery({
    queryKey: ['tasks', options],
    queryFn: () => taskApi.listTasks(options),
  })
}

export function useTaskMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ['tasks'] })
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  }

  const create = useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      invalidate()
      toast.success('Task created.')
    },
    onError: () => toast.error('Could not create task.'),
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<taskApi.TaskInput> }) =>
      taskApi.updateTask(id, input),
    onSuccess: () => {
      invalidate()
      toast.success('Task updated.')
    },
    onError: () => toast.error('Could not update task.'),
  })

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: taskApi.TaskInput['status'] }) =>
      taskApi.setTaskStatus(id, status),
    onSuccess: invalidate,
    onError: () => toast.error('Could not update task status.'),
  })

  const remove = useMutation({
    mutationFn: taskApi.deleteTask,
    onSuccess: () => {
      invalidate()
      toast.success('Task deleted.')
    },
    onError: () => toast.error('Could not delete task.'),
  })

  return { create, update, setStatus, remove }
}
