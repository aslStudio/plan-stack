import type { RecordBase } from '@/shared/lib/record'

export type Habit = RecordBase & {
    title: string
    groupId?: string
    order: number
}

export type HabitCompletion = RecordBase & {
    habitId: string
    date: string
    completed: boolean
}
