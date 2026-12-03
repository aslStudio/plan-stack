import type { RecordBase } from '@/shared/lib/record'

export type TodayView = 'list' | 'kanban'
export type TodayGrouping = 'status' | 'group'

export type TodayPreferences = RecordBase & {
    view: TodayView
    grouping: TodayGrouping
    backlogGroupId?: string
}
