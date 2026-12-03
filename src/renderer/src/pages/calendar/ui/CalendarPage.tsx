import React from 'react'

import { ScheduleSection } from '@/widgets/schedule-section'

import { TheText } from '@/shared/ui/TheText'

import type { CalendarPageProps } from '../model'

import styles from './CalendarPage.module.scss'

export const CalendarPage: React.FC<CalendarPageProps> = ({ dateLabel }) => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Календарь
        </TheText>
        <TheText size="caption" color="muted">
            {dateLabel}
        </TheText>
        <ScheduleSection />
    </div>
)
