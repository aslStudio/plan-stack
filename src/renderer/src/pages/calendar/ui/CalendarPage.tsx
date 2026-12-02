import React from 'react'

import { ScheduleSection } from '@/widgets/schedule-section'

import { TheText } from '@/shared/ui/TheText'

import styles from './CalendarPage.module.scss'

export const CalendarPage: React.FC = () => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Календарь
        </TheText>
        <ScheduleSection />
    </div>
)
