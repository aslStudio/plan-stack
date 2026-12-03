import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { Goal } from './model'

export function useGoalsQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.goals as Goal[]).sort(
                  (a, b) => Number(b.pinned) - Number(a.pinned) || a.order - b.order
              )
            : undefined
    }
}
