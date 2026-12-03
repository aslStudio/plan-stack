import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { TaskGroup } from './model'

export function useGroupsQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.groups as TaskGroup[]).sort((a, b) => a.order - b.order)
            : undefined
    }
}
