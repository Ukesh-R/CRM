import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as noteApi from '@/api/note'

export function useNotes(customerId: string) {
  return useQuery({
    queryKey: ['notes', customerId],
    queryFn: () => noteApi.listNotesByCustomer(customerId),
    enabled: Boolean(customerId),
  })
}

export function useNoteMutations(customerId: string) {
  const queryClient = useQueryClient()
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['notes', customerId] })

  const create = useMutation({
    mutationFn: noteApi.createNote,
    onSuccess: () => {
      invalidate()
      toast.success('Note added.')
    },
    onError: () => toast.error('Could not add note.'),
  })

  const togglePin = useMutation({
    mutationFn: noteApi.togglePinNote,
    onSuccess: invalidate,
  })

  const remove = useMutation({
    mutationFn: noteApi.deleteNote,
    onSuccess: () => {
      invalidate()
      toast.success('Note deleted.')
    },
  })

  return { create, togglePin, remove }
}
