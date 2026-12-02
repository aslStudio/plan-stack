import React from 'react'
import { useLocation } from 'react-router'

import { HabitsSectionSkeleton } from '@/widgets/habits-section'
import { ScheduleSectionSkeleton } from '@/widgets/schedule-section'

import styles from './RightSidebar.module.scss'

export const RightSidebarSkeleton: React.FC = () => {
    const { pathname } = useLocation()

    return (
        <aside className={styles['right-sidebar']} aria-hidden="true">
            <HabitsSectionSkeleton />
            {pathname !== '/calendar' && <ScheduleSectionSkeleton />}
        </aside>
    )
}
