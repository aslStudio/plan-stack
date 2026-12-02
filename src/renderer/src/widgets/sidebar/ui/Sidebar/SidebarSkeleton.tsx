import clsx from 'clsx'
import React from 'react'

import { InputSkeleton } from '@/shared/ui/Input'
import { TheTextSkeleton } from '@/shared/ui/TheText'

import styles from './Sidebar.module.scss'

export const SidebarSkeleton: React.FC = () => (
    <aside className={clsx(styles.panel, styles.sidebar)} aria-hidden="true">
        <div className={styles['traffic-space']} />
        <div className={styles.brand}>
            <span className={styles['brand-mark']}>
                <i />
                <i />
                <i />
            </span>
            <TheTextSkeleton width="90px" />
        </div>
        <InputSkeleton className={styles['sidebar-search']} />
        <div className={styles['skeleton-menu']}>
            {Array.from({ length: 4 }, (_, index) => (
                <TheTextSkeleton key={index} width={index === 0 ? '85%' : '70%'} />
            ))}
        </div>
        <TheTextSkeleton width="80px" />
        <div className={styles['skeleton-menu']}>
            {Array.from({ length: 3 }, (_, index) => (
                <TheTextSkeleton key={index} width="72%" />
            ))}
        </div>
    </aside>
)
