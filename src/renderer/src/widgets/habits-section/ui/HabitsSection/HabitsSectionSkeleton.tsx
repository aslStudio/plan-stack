import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './HabitsSection.module.scss'

export const HabitsSectionSkeleton: React.FC = () => (
    <section className={styles.habits} aria-hidden="true">
        <div className={styles['section-heading']}>
            <TheTextSkeleton size="heading" width="100px" />
        </div>
        {Array.from({ length: 3 }, (_, index) => (
            <div className={styles['habit-row']} key={index}>
                <TheTextSkeleton width="42%" />
                <div className={styles['habit-days']}>
                    {Array.from({ length: 7 }, (_, day) => (
                        <i key={day} />
                    ))}
                </div>
            </div>
        ))}
    </section>
)
