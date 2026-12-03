import clsx from 'clsx'
import React from 'react'

import { TaskItem } from '@/widgets/task-item'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useGroupsQuery } from '@/entities/group'
import { useTasksQuery, useUpsertTaskMutation } from '@/entities/task'

import { dateKey } from '@/shared/lib/date'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './GroupModal.module.scss'

export const GroupModal: React.FC = () => {
    const { activeBlock, setActiveBlock, setError } = useWorkspaceControls()
    const tasks = useTasksQuery()
    const groups = useGroupsQuery()
    const mutation = useUpsertTaskMutation()
    const dayTasks = tasks.data?.filter((task) => task.scheduledDate === dateKey()) ?? []
    const backlog = tasks.data?.filter((task) => !task.scheduledDate) ?? []
    const group = groups.data?.find((item) => item.id === activeBlock)

    return (
        <>
            {activeBlock && (
                <div
                    className={styles.scrim}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setActiveBlock('')
                    }}
                >
                    <div
                        className={clsx(styles.panel, styles.modal)}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Задачи группы"
                    >
                        <div className={styles['modal-heading']}>
                            <TheText as="strong" size="heading">
                                {group?.name}
                            </TheText>
                            <Button
                                view="secondary"
                                size={28}
                                onClick={() => setActiveBlock('')}
                                aria-label="Закрыть"
                            >
                                <Icon name="close" size={16} />
                            </Button>
                        </div>
                        <TheText as="h3" size="body-strong">
                            На сегодня
                        </TheText>
                        {dayTasks
                            .filter((task) => task.groupId === activeBlock)
                            .map((task) => (
                                <TaskItem key={task.id} task={task} />
                            ))}
                        <TheText as="h3" size="body-strong">
                            Бэклог группы
                        </TheText>
                        {backlog
                            .filter((task) => task.groupId === activeBlock)
                            .map((task) => (
                                <div className={styles['backlog-row']} key={task.id}>
                                    <TheText size="body-medium">{task.title}</TheText>
                                    <Button
                                        view="soft"
                                        size={28}
                                        onClick={() =>
                                            void mutation
                                                .mutateAsync({
                                                    id: task.id,
                                                    scheduledDate: dateKey()
                                                })
                                                .catch(() =>
                                                    setError('Не удалось сохранить задачу')
                                                )
                                        }
                                    >
                                        <Icon name="plus" size={14} /> В блок
                                    </Button>
                                </div>
                            ))}
                        <div className={styles['modal-footer']}>
                            <Button view="primary" onClick={() => setActiveBlock('')}>
                                Готово
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
