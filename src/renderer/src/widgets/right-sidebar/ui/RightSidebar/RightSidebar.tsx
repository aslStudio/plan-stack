import React from 'react'
import { useLocation } from 'react-router'

import { HabitsSection } from '@/widgets/habits-section'
import { ScheduleSection } from '@/widgets/schedule-section'

import styles from './RightSidebar.module.scss'

export const RightSidebar: React.FC = () => {
    const { pathname } = useLocation()

    return (
        <aside className={styles['right-sidebar']}>
            <HabitsSection />
            {pathname !== '/calendar' && <ScheduleSection />}
        </aside>
    )
}
