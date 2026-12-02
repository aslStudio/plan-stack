import clsx from 'clsx'
import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './BacklogSection.module.scss'

export const BacklogSectionSkeleton: React.FC = () => (
    <section className={clsx(styles.panel, styles.backlog)} aria-hidden="true">
        <div className={styles['section-heading']}>
            <TheTextSkeleton size="heading" width="95px" />
            <TheTextSkeleton size="caption" width="120px" />
        </div>
        {Array.from({ length: 3 }, (_, index) => (
            <div className={styles['backlog-row']} key={index}>
                <span className={styles['skeleton-check']} />
                <TheTextSkeleton width="52%" />
            </div>
        ))}
    </section>
)
