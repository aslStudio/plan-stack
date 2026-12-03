import React from 'react'
import { Outlet } from 'react-router'

import { RightSidebar } from '@/widgets/right-sidebar'
import { Sidebar } from '@/widgets/sidebar'
import { EditorModal, GroupModal } from '@/widgets/today-modals'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useLocalSnapshotQuery } from '@/shared/query'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { TransitionFade } from '@/shared/ui/TransitionFade'
import { Button } from '@/shared/ui/buttons'

import styles from './AppLayout.module.scss'
import { AppLayoutSkeleton } from './AppLayoutSkeleton'

export const AppLayout: React.FC = () => {
    const snapshot = useLocalSnapshotQuery()
    const { error, setError } = useWorkspaceControls()

    if (snapshot.isError) {
        return (
            <main className={styles.loading} role="alert">
                <TheText color="danger">Не удалось загрузить данные</TheText>
            </main>
        )
    }

    return (
        <>
            <TransitionFade
                animationKey={snapshot.isLoading ? 'loading' : 'content'}
                isFlex={false}
            >
                {snapshot.isLoading ? (
                    <AppLayoutSkeleton />
                ) : (
                    <div className={styles.shell}>
                        <Sidebar />
                        <main className={styles.content}>
                            <Outlet />
                        </main>
                        <RightSidebar />
                    </div>
                )}
            </TransitionFade>
            {snapshot.data && error && (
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
            {snapshot.data && <EditorModal />}
            {snapshot.data && <GroupModal />}
        </>
    )
}
