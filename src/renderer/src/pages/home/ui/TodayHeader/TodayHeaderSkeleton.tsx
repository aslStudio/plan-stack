import React from 'react'

import { TheTextSkeleton } from '@/shared/ui/TheText'
import { ButtonSkeleton } from '@/shared/ui/buttons'

import styles from './TodayHeader.module.scss'

export const TodayHeaderSkeleton: React.FC = () => (
    <header className={styles.header} aria-hidden="true">
        <div className={styles['skeleton-titles']}>
            <TheTextSkeleton size="caption" width="160px" />
            <TheTextSkeleton size="title-lg" width="170px" />
        </div>
        <div className={styles['header-actions']}>
            <ButtonSkeleton className={styles['skeleton-action']} />
            <ButtonSkeleton className={styles['skeleton-action']} />
            <ButtonSkeleton className={styles['skeleton-button']} view="primary" />
        </div>
    </header>
)
