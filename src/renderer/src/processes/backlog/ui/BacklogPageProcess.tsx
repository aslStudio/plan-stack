import React from 'react'

import { BacklogPage, BacklogPageSkeleton } from '@/pages/backlog'

import { useGroupsQuery } from '@/entities/group'
import { usePreferencesQuery } from '@/entities/preference'
import { useTasksQuery } from '@/entities/task'

import { TransitionFade } from '@/shared/ui/TransitionFade'

export const BacklogPageProcess: React.FC = () => {
    const tasks = useTasksQuery()
    const groups = useGroupsQuery()
    const preferences = usePreferencesQuery()
    const isLoading = tasks.isLoading || groups.isLoading || preferences.isLoading

    return (
        <TransitionFade animationKey={isLoading ? 'loading' : 'content'}>
            {isLoading ? (
                <BacklogPageSkeleton />
            ) : (
                <BacklogPage
                    taskCount={tasks.data?.filter((task) => !task.scheduledDate).length ?? 0}
                />
            )}
        </TransitionFade>
    )
}
