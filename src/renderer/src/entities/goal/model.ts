import type { RecordBase } from '@/shared/lib/record'

export type Goal = RecordBase & {
    title: string
    groupId?: string
    targetCount: number
    dueDate?: string
    pinned: boolean
    order: number
}
