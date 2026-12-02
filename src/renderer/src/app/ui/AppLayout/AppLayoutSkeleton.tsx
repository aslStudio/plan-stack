import React from 'react'
import { useLocation } from 'react-router'

import { HomePageSkeleton } from '@/pages/home'

import { BacklogSectionSkeleton } from '@/widgets/backlog-section'
import { GoalsSectionSkeleton } from '@/widgets/goals-section'
import { RightSidebarSkeleton } from '@/widgets/right-sidebar'
import { ScheduleSectionSkeleton } from '@/widgets/schedule-section'
import { SidebarSkeleton } from '@/widgets/sidebar'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './AppLayout.module.scss'

export const AppLayoutSkeleton: React.FC = () => {
    const { pathname } = useLocation()

    return (
        <div className={styles.shell} aria-hidden="true">
            <SidebarSkeleton />
            <main className={styles.content}>
                {pathname === '/today' || pathname === '/' ? (
                    <HomePageSkeleton />
                ) : (
                    <div className={styles['focused-skeleton']}>
                        <TheTextSkeleton size="title-lg" width="160px" />
                        {pathname === '/backlog' && <BacklogSectionSkeleton />}
                        {pathname === '/goals' && <GoalsSectionSkeleton />}
                        {pathname === '/calendar' && <ScheduleSectionSkeleton />}
                    </div>
                )}
            </main>
            <RightSidebarSkeleton />
        </div>
    )
}
