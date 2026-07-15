import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useUsers } from '@/hooks/useUsers'
import { useCustomers } from '@/hooks/useCustomers'
import { MEETING_TYPES } from '@/constants/domain'
import { meetingSchema, type MeetingFormValues } from '../schemas'

export interface MeetingFormSubmitValues extends MeetingFormValues {
  customerName: string
}

interface MeetingFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: MeetingFormSubmitValues) => Promise<void> | void
  submitting?: boolean
}

function defaultValues(): MeetingFormValues {
  return {
    title: '',
    customerId: '',
    assignedTo: '',
    type: 'VIDEO',
    date: new Date().toISOString().slice(0, 10),
    startTime: '10:00',
    durationMinutes: 30,
    location: 'Google Meet',
  }
}

export function MeetingFormModal({ open, onOpenChange, onSubmit, submitting }: MeetingFormModalProps) {
  const { data: users } = useUsers()
  const { data: customers } = useCustomers({ pageSize: 500 })

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<MeetingFormValues>({ resolver: zodResolver(meetingSchema), defaultValues: defaultValues() })

  useEffect(() => {
    if (open) reset(defaultValues())
  }, [open, reset])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Schedule meeting</DialogTitle>
          <DialogDescription>Book a meeting with a customer.</DialogDescription>
        </DialogHeader>

        <form
          id="meeting-form"
          onSubmit={handleSubmit(async (v) => {
            const customerName = customers?.data.find((c) => c.id === v.customerId)?.name ?? ''
            await onSubmit({ ...v, customerName })
          })}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...register('title')} />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>Customer</Label>
            <Controller
              control={control}
              name="customerId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers?.data.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} — {c.company}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.customerId && <p className="text-xs text-destructive">{errors.customerId.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" {...register('date')} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="startTime">Start time</Label>
              <Input id="startTime" type="time" {...register('startTime')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="durationMinutes">Duration (min)</Label>
              <Input id="durationMinutes" type="number" step={15} min={15} max={240} {...register('durationMinutes')} />
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEETING_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t.replace('_', ' ').toLowerCase()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="location">Location / link</Label>
              <Input id="location" {...register('location')} />
            </div>
            <div className="space-y-1.5">
              <Label>Assigned to</Label>
              <Controller
                control={control}
                name="assignedTo"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Owner" />
                    </SelectTrigger>
                    <SelectContent>
                      {users?.map((u) => (
                        <SelectItem key={u.id} value={u.id}>
                          {u.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.assignedTo && <p className="text-xs text-destructive">{errors.assignedTo.message}</p>}
            </div>
          </div>
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" form="meeting-form" disabled={submitting}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Schedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
