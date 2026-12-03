import React from 'react'

import { CalendarPage, CalendarPageSkeleton } from '@/pages/calendar'

import { useCalendarBlocksQuery } from '@/entities/calendar'
import { useGroupsQuery } from '@/entities/group'
import { useTasksQuery } from '@/entities/task'

import { useNow } from '@/shared/lib/useNow'
import { TransitionFade } from '@/shared/ui/TransitionFade'

export const CalendarPageProcess: React.FC = () => {
    const calendarBlocks = useCalendarBlocksQuery()
    const groups = useGroupsQuery()
    const tasks = useTasksQuery()
    const now = useNow()
    const isLoading = calendarBlocks.isLoading || groups.isLoading || tasks.isLoading

    return (
        <TransitionFade animationKey={isLoading ? 'loading' : 'content'}>
            {isLoading ? (
                <CalendarPageSkeleton />
            ) : (
                <CalendarPage
                    dateLabel={new Intl.DateTimeFormat('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    }).format(now)}
                />
            )}
        </TransitionFade>
    )
}
