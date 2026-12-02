import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router'

import { RightSidebar } from '@/widgets/right-sidebar'
import { Sidebar } from '@/widgets/sidebar'
import { EditorModal, GroupModal } from '@/widgets/today-modals'

import { useTodayContext } from '@/entities/today'

import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './AppLayout.module.scss'
import { AppLayoutSkeleton } from './AppLayoutSkeleton'

export const AppLayout: React.FC = () => {
    const { snapshot, error, setError } = useTodayContext()
    const [showSkeleton, setShowSkeleton] = useState(true)
    const isReady = Boolean(snapshot)

    useEffect(() => {
        if (!isReady) return
        const timeout = window.setTimeout(() => setShowSkeleton(false), 300)
        return () => window.clearTimeout(timeout)
    }, [isReady])

    if (!snapshot && error) {
        return (
            <main className={styles.loading} role="alert">
                <TheText color="danger">{error}</TheText>
            </main>
        )
    }

    return (
        <>
            {showSkeleton && (
                <div
                    className={clsx(styles['skeleton-layer'], snapshot && styles['skeleton-exit'])}
                >
                    <AppLayoutSkeleton />
                </div>
            )}
            {snapshot && (
                <div className={clsx(styles.shell, styles['loaded-layer'])}>
                    <Sidebar />
                    <main className={styles.content}>
                        <Outlet />
                    </main>
                    <RightSidebar />
                </div>
            )}
            {snapshot && error && (
                <div className={styles.error} role="alert">
                    <TheText nativeColor="inherit">{error}</TheText>
                    <Button
                        view="ghost"
                        size={28}
                        onClick={() => setError('')}
                        aria-label="Закрыть сообщение"
                    >
                        <Icon name="close" size={16} />
                    </Button>
                </div>
            )}
            {snapshot && <EditorModal />}
            {snapshot && <GroupModal />}
        </>
    )
}
