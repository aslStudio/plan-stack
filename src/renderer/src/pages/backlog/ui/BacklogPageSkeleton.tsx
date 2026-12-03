import React from 'react'

import { BacklogSectionSkeleton } from '@/widgets/backlog-section'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './BacklogPage.module.scss'

export const BacklogPageSkeleton: React.FC = () => (
    <div className={styles.page} aria-hidden="true">
        <TheTextSkeleton size="title-lg" width="190px" />
        <TheTextSkeleton size="caption" width="75px" />
        <BacklogSectionSkeleton />
    </div>
)
