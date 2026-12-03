import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { Task } from './model'

export function useTasksQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.tasks as Task[]).sort((a, b) => a.order - b.order)
            : undefined
    }
}
