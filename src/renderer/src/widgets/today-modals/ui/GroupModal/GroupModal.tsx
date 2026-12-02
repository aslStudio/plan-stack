import clsx from 'clsx'
import React from 'react'

import { TaskItem } from '@/widgets/task-item'

import { dateKey, useTodayContext } from '@/entities/today'

import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './GroupModal.module.scss'

export const GroupModal: React.FC = () => {
    const { activeBlock, setActiveBlock, groupFor, dayTasks, backlog, change } = useTodayContext()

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
                                {groupFor(activeBlock)?.name}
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
                                            void change('tasks', {
                                                id: task.id,
                                                scheduledDate: dateKey()
                                            })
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
