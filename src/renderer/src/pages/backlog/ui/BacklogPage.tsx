import React from 'react'

import { BacklogSection } from '@/widgets/backlog-section'

import { TheText } from '@/shared/ui/TheText'

import type { BacklogPageProps } from '../model'

import styles from './BacklogPage.module.scss'

export const BacklogPage: React.FC<BacklogPageProps> = ({ taskCount }) => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Задачи без даты
        </TheText>
        <TheText size="caption" color="muted">
            {taskCount} задач
        </TheText>
        <BacklogSection />
    </div>
)
