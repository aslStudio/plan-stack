import type { RecordBase } from '@/shared/lib/record'

export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type TaskPriority = 'p1' | 'p2' | 'p3'

export type Task = RecordBase & {
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
    groupId?: string
    goalId?: string
    scheduledDate?: string
    startTime?: string
    endTime?: string
    calendarBlockId?: string
    order: number
}
