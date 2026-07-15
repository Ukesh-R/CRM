import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as userApi from '@/api/user'

export function useUserMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['users'] })

  const create = useMutation({
    mutationFn: userApi.createUser,
    onSuccess: () => {
      invalidate()
      toast.success('User created.')
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : 'Could not create user.'),
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<Omit<userApi.UserInput, 'password'>> }) =>
      userApi.updateUser(id, input),
    onSuccess: () => {
      invalidate()
      toast.success('User updated.')
    },
    onError: () => toast.error('Could not update user.'),
  })

  const remove = useMutation({
    mutationFn: userApi.deleteUser,
    onSuccess: () => {
      invalidate()
      toast.success('User removed.')
    },
    onError: () => toast.error('Could not remove user.'),
  })

  return { create, update, remove }
}
