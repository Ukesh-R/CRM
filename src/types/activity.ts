export type ActivityType =
  | 'CALL'
  | 'EMAIL'
  | 'MEETING'
  | 'NOTE'
  | 'TASK'
  | 'STATUS_CHANGE'
  | 'CUSTOMER_CREATED'

export interface Activity {
  id: string
  type: ActivityType
  customerId: string
  customerName: string
  userId: string
  description: string
  createdAt: string
}
