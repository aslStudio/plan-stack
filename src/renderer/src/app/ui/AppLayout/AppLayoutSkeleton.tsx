import React from 'react'
import { useLocation } from 'react-router'

import { BacklogPageSkeleton } from '@/pages/backlog'
import { CalendarPageSkeleton } from '@/pages/calendar'
import { GoalsPageSkeleton } from '@/pages/goals'
import { HomePageSkeleton } from '@/pages/home'

import { RightSidebarSkeleton } from '@/widgets/right-sidebar'
import { SidebarSkeleton } from '@/widgets/sidebar'

import styles from './AppLayout.module.scss'

export const AppLayoutSkeleton: React.FC = () => {
    const { pathname } = useLocation()

    return (
        <div className={styles.shell} aria-hidden="true">
            <SidebarSkeleton />
            <main className={styles.content}>
                {(pathname === '/today' || pathname === '/') && <HomePageSkeleton />}
                {pathname === '/backlog' && <BacklogPageSkeleton />}
                {pathname === '/goals' && <GoalsPageSkeleton />}
                {pathname === '/calendar' && <CalendarPageSkeleton />}
            </main>
            <RightSidebarSkeleton />
        </div>
    )
}
