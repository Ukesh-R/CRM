export type MeetingType = 'VIDEO' | 'PHONE' | 'IN_PERSON'
export type MeetingStatus = 'UPCOMING' | 'COMPLETED' | 'CANCELLED'

export interface Meeting {
  id: string
  title: string
  customerId: string
  customerName: string
  assignedTo: string
  type: MeetingType
  startTime: string
  endTime: string
  status: MeetingStatus
  location: string
  notes: string
  createdAt: string
}
