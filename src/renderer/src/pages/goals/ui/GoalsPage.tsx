import React from 'react'

import { GoalsSection } from '@/widgets/goals-section'

import { TheText } from '@/shared/ui/TheText'

import type { GoalsPageProps } from '../model'

import styles from './GoalsPage.module.scss'

export const GoalsPage: React.FC<GoalsPageProps> = ({ goalCount }) => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Все цели
        </TheText>
        <TheText size="caption" color="muted">
            {goalCount} целей
        </TheText>
        <GoalsSection />
    </div>
)
