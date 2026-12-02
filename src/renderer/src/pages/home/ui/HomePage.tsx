import React from 'react'

import { BacklogSection } from '@/widgets/backlog-section'
import { GoalsSection } from '@/widgets/goals-section'

import type { HomePageProps } from '../model'

import { TasksSection } from './TasksSection'
import { TodayHeader } from './TodayHeader'

export const HomePage: React.FC<HomePageProps> = ({ header, tasks }) => (
    <>
        <TodayHeader {...header} />
        <GoalsSection />
        <TasksSection {...tasks} />
        <BacklogSection />
    </>
)
