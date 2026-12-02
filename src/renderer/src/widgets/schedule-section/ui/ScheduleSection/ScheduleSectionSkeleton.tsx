import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './ScheduleSection.module.scss'

export const ScheduleSectionSkeleton: React.FC = () => (
    <section className={styles.schedule} aria-hidden="true">
        <div className={styles['section-heading']}>
            <TheTextSkeleton size="heading" width="110px" />
        </div>
        <div className={styles.timeline}>
            {Array.from({ length: 9 }, (_, index) => (
                <div className={styles.hour} key={index}>
                    <TheTextSkeleton size="caption" width="28px" />
                </div>
            ))}
        </div>
    </section>
)
