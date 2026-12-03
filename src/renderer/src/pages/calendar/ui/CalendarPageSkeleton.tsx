import React from 'react'

import { ScheduleSectionSkeleton } from '@/widgets/schedule-section'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './CalendarPage.module.scss'

export const CalendarPageSkeleton: React.FC = () => (
    <div className={styles.page} aria-hidden="true">
        <TheTextSkeleton size="title-lg" width="165px" />
        <TheTextSkeleton size="caption" width="135px" />
        <ScheduleSectionSkeleton />
    </div>
)
