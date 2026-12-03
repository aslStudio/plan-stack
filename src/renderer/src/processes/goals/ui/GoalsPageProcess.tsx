import React from 'react'

import { GoalsPage, GoalsPageSkeleton } from '@/pages/goals'

import { useGoalsQuery } from '@/entities/goal'
import { useGroupsQuery } from '@/entities/group'
import { useTasksQuery } from '@/entities/task'

import { TransitionFade } from '@/shared/ui/TransitionFade'

export const GoalsPageProcess: React.FC = () => {
    const goals = useGoalsQuery()
    const groups = useGroupsQuery()
    const tasks = useTasksQuery()
    const isLoading = goals.isLoading || groups.isLoading || tasks.isLoading

    return (
        <TransitionFade animationKey={isLoading ? 'loading' : 'content'}>
            {isLoading ? <GoalsPageSkeleton /> : <GoalsPage goalCount={goals.data?.length ?? 0} />}
        </TransitionFade>
    )
}
