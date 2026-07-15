export type NotificationType =
  | 'TASK_DUE'
  | 'MEETING_REMINDER'
  | 'CUSTOMER_ASSIGNED'
  | 'STATUS_CHANGE'
  | 'MENTION'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  link: string
  read: boolean
  createdAt: string
}
