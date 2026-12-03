import type { RecordBase } from '@/shared/lib/record'

export type CalendarBlockKind = 'task' | 'group' | 'habit'

export type CalendarBlock = RecordBase & {
    kind: CalendarBlockKind
    title: string
    date: string
    startTime: string
    endTime: string
    groupId?: string
    taskId?: string
    habitId?: string
}
