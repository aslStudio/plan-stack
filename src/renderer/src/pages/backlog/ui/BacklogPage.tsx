import React from 'react'

import { BacklogSection } from '@/widgets/backlog-section'

import { TheText } from '@/shared/ui/TheText'

import styles from './BacklogPage.module.scss'

export const BacklogPage: React.FC = () => (
    <div className={styles.page}>
        <TheText as="h1" size="title-lg" weight="bold">
            Бэклог
        </TheText>
        <BacklogSection />
    </div>
)
