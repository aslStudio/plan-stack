import type { RecordBase } from '@/shared/lib/record'

export type LocalData = {
    schemaVersion: 1
    groups: RecordBase[]
    goals: RecordBase[]
    tasks: RecordBase[]
    habits: RecordBase[]
    habitCompletions: RecordBase[]
    calendarBlocks: RecordBase[]
    preferences: RecordBase[]
}

export type LocalCollection = Exclude<keyof LocalData, 'schemaVersion'>

export type LocalPatch<T extends RecordBase> = { id: string } & Partial<Omit<T, 'id' | 'updatedAt'>>

export type LocalChange = { collection: LocalCollection; record: { id: string } }

export type SyncStatus = 'local' | 'unavailable' | 'syncing' | 'synced' | 'error'

export type LocalSnapshot = {
    data: LocalData
    syncStatus: SyncStatus
}

export type LocalRepository = {
    read: () => Promise<LocalSnapshot>
    write: (change: LocalChange) => Promise<LocalSnapshot>
    remove: (collection: LocalCollection, id: string) => Promise<LocalSnapshot>
    subscribe: (listener: (snapshot: LocalSnapshot) => void) => () => void
}

export function createEmptyLocalData(): LocalData {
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
