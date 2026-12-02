import React from 'react'

import { BacklogSectionSkeleton } from '@/widgets/backlog-section'
import { GoalsSectionSkeleton } from '@/widgets/goals-section'

import { TasksSectionSkeleton } from '../TasksSection'
import { TodayHeaderSkeleton } from '../TodayHeader'

export const HomePageSkeleton: React.FC = () => (
    <div aria-label="Загрузка экрана Сегодня">
        <TodayHeaderSkeleton />
        <GoalsSectionSkeleton />
        <TasksSectionSkeleton />
        <BacklogSectionSkeleton />
    </div>
)
