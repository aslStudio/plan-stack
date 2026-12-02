import clsx from 'clsx'
import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './TasksSection.module.scss'

export const TasksSectionSkeleton: React.FC = () => (
    <section className={clsx(styles.panel, styles['task-list'])} aria-hidden="true">
        {Array.from({ length: 3 }, (_, section) => (
            <div className={styles['task-section']} key={section}>
                <div className={styles['task-section-heading']}>
                    <TheTextSkeleton size="body-strong" width="110px" />
                </div>
                {Array.from({ length: section === 2 ? 1 : 2 }, (_, row) => (
                    <div className={styles['skeleton-task-row']} key={row}>
                        <span className={styles['skeleton-check']} />
                        <TheTextSkeleton width={row === 0 ? '48%' : '63%'} />
                        <TheTextSkeleton size="caption" width="50px" />
                    </div>
                ))}
            </div>
        ))}
    </section>
)
