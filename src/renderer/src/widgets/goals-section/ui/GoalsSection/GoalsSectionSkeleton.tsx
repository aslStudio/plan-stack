import clsx from 'clsx'
import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './GoalsSection.module.scss'

export const GoalsSectionSkeleton: React.FC = () => (
    <section className={styles.goals} aria-hidden="true">
        <div className={styles['section-heading']}>
            <TheTextSkeleton size="heading" width="65px" />
        </div>
        <div className={styles['goal-strip']}>
            {Array.from({ length: 2 }, (_, index) => (
                <div className={clsx(styles.panel, styles['goal-card'])} key={index}>
                    <TheTextSkeleton size="caption" width="80px" />
                    <TheTextSkeleton width="75%" />
                    <TheTextSkeleton size="caption" width="110px" />
                </div>
            ))}
        </div>
    </section>
)
