import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as meetingApi from '@/api/meeting'
import type { ListMeetingsOptions } from '@/api/meeting'

export function useMeetings(options: ListMeetingsOptions) {
  return useQuery({
    queryKey: ['meetings', options],
    queryFn: () => meetingApi.listMeetings(options),
  })
}

export function useMeetingMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ['meetings'] })
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  }

  const create = useMutation({
    mutationFn: meetingApi.createMeeting,
    onSuccess: () => {
      invalidate()
      toast.success('Meeting scheduled.')
    },
    onError: () => toast.error('Could not schedule meeting.'),
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<meetingApi.MeetingInput> }) =>
      meetingApi.updateMeeting(id, input),
    onSuccess: () => {
      invalidate()
      toast.success('Meeting updated.')
    },
    onError: () => toast.error('Could not update meeting.'),
  })

  const remove = useMutation({
    mutationFn: meetingApi.deleteMeeting,
    onSuccess: () => {
      invalidate()
      toast.success('Meeting cancelled.')
    },
    onError: () => toast.error('Could not cancel meeting.'),
  })

  return { create, update, remove }
}
