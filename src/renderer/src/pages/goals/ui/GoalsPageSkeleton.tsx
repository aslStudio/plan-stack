import React from 'react'

import { GoalsSectionSkeleton } from '@/widgets/goals-section'

import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './GoalsPage.module.scss'

export const GoalsPageSkeleton: React.FC = () => (
    <div className={styles.page} aria-hidden="true">
        <TheTextSkeleton size="title-lg" width="130px" />
        <TheTextSkeleton size="caption" width="70px" />
        <GoalsSectionSkeleton />
    </div>
)
