import { activeRecords } from '@/shared/lib/record'
import { useLocalSnapshotQuery } from '@/shared/query'

import type { CalendarBlock } from './model'

export function useCalendarBlocksQuery() {
    const query = useLocalSnapshotQuery()
    return {
        ...query,
        data: query.data
            ? activeRecords(query.data.data.calendarBlocks as CalendarBlock[]).sort((a, b) =>
                  a.startTime.localeCompare(b.startTime)
              )
            : undefined
    }
}
