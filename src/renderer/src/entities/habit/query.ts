import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { Habit, HabitCompletion } from './model'

export function useHabitsQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.habits as Habit[]).sort((a, b) => a.order - b.order)
            : undefined
    }
}

export function useHabitCompletionsQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.habitCompletions as HabitCompletion[])
            : undefined
    }
}
