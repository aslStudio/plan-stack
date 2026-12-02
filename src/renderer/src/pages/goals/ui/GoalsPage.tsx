import React from 'react'

import { GoalsSection } from '@/widgets/goals-section'

import { TheText } from '@/shared/ui/TheText'

import styles from './GoalsPage.module.scss'

export const GoalsPage: React.FC = () => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Цели
        </TheText>
        <GoalsSection />
    </div>
)
