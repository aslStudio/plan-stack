import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { TodayPreferences } from './model'

export function usePreferencesQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.preferences as TodayPreferences[])
            : undefined
    }
}
