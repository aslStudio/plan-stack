export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type TaskPriority = 'p1' | 'p2' | 'p3'
export type CalendarBlockKind = 'task' | 'group' | 'habit'
export type TodayView = 'list' | 'kanban'
export type TodayGrouping = 'status' | 'group'

export type RecordBase = {
    id: string
    updatedAt: string
    deletedAt?: string
}

export type TaskGroup = RecordBase & {
    name: string
    color: GroupColor
    order: number
}

export type Goal = RecordBase & {
    title: string
    groupId?: string
    targetCount: number
    dueDate?: string
    pinned: boolean
    order: number
}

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

export type TodayPreferences = RecordBase & {
    view: TodayView
    grouping: TodayGrouping
    backlogGroupId?: string
}

export type TodayData = {
    schemaVersion: 1
    groups: TaskGroup[]
    goals: Goal[]
    tasks: Task[]
    habits: Habit[]
    habitCompletions: HabitCompletion[]
    calendarBlocks: CalendarBlock[]
    preferences: TodayPreferences[]
}

export type TodayCollection = Exclude<keyof TodayData, 'schemaVersion'>

export type TodayPatch<K extends TodayCollection> = { id: string } & Partial<
    Omit<TodayData[K][number], 'id' | 'updatedAt'>
>

export type TodayChange = {
    [K in TodayCollection]: { collection: K; record: TodayPatch<K> }
}[TodayCollection]

export type SyncStatus = 'local' | 'unavailable' | 'syncing' | 'synced' | 'error'

export type TodaySnapshot = {
    data: TodayData
    syncStatus: SyncStatus
}

export type TodayRepository = {
    read: () => Promise<TodaySnapshot>
    write: (change: TodayChange) => Promise<TodaySnapshot>
    remove: (collection: TodayCollection, id: string) => Promise<TodaySnapshot>
    subscribe: (listener: (snapshot: TodaySnapshot) => void) => () => void
}

export const groupColors = [
    'group-work',
    'group-study',
    'group-health',
    'group-home',
    'group-teal',
    'group-orange',
    'group-sky',
    'group-purple',
    'group-slate'
] as const

export type GroupColor = (typeof groupColors)[number]

export function normalizeGroupColor(color: string): GroupColor {
    const legacy: Record<string, GroupColor> = {
        '#3B82F6': 'group-work',
        '#EC4899': 'group-study',
        '#10B981': 'group-health',
        '#EAB308': 'group-home',
        '#14B8A6': 'group-teal',
        '#F97316': 'group-orange',
        '#A855F7': 'group-purple',
        '#64748B': 'group-slate'
    }
    return (
        groupColors.find((item) => item === color) ?? legacy[color.toUpperCase()] ?? 'group-slate'
    )
}

export function createEmptyTodayData(): TodayData {
    return {
        schemaVersion: 1,
        groups: [],
        goals: [],
        tasks: [],
        habits: [],
        habitCompletions: [],
        calendarBlocks: [],
        preferences: []
    }
}

export function activeRecords<T extends RecordBase>(records: T[]): T[] {
    return records.filter((record) => !record.deletedAt)
}
