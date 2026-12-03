import clsx from 'clsx'
import React from 'react'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useGoalsQuery } from '@/entities/goal'
import { useGroupsQuery } from '@/entities/group'
import { useUpsertTaskMutation } from '@/entities/task'

import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { PriorityFlag } from '@/shared/ui/PriorityFlag'
import { StatusCheck } from '@/shared/ui/StatusCheck'
import { TheText } from '@/shared/ui/TheText'

import styles from './TaskItem.module.scss'
import type { TaskItemProps } from './model'

export const TaskItem: React.FC<TaskItemProps> = ({ task, card = false }) => {
    const groups = useGroupsQuery()
    const goals = useGoalsQuery()
    const mutation = useUpsertTaskMutation()
    const { setError } = useWorkspaceControls()
    const group = groups.data?.find((item) => item.id === task.groupId)
    const goal = goals.data?.find((item) => item.id === task.goalId)

    return (
        <div
            className={clsx(card ? styles['task-card'] : styles['task-row'])}
            draggable={card}
            onDragStart={(event) => event.dataTransfer.setData('text/plain', task.id)}
        >
            <StatusCheck
                status={task.status === 'in-progress' ? 'progress' : task.status}
                onChange={(status) =>
                    void mutation
                        .mutateAsync({
                            id: task.id,
                            status: status === 'progress' ? 'in-progress' : status
                        })
                        .catch(() => setError('Не удалось сохранить задачу'))
                }
                aria-label={`Изменить статус задачи ${task.title}`}
            />
            <TheText
                size="body-medium"
                className={clsx(styles['task-title'], task.status === 'done' && styles.struck)}
                isCrossed={task.status === 'done'}
            >
                {task.title}
            </TheText>
            {goal && (
                <TheText size="caption" color="muted" className={styles['goal-link']}>
                    <Icon name="target" size={13} /> {goal.title}
                </TheText>
            )}
            {group && (
                <span
                    className={styles['group-tag']}
                    style={{ '--group-color': `var(--${group.color})` } as React.CSSProperties}
                >
                    <Dot size={6} color={group.color} />
                    <TheText size="caption">{group.name}</TheText>
                </span>
            )}
            <TheText size="mono" color="muted" className={styles.time}>
                {task.startTime}
            </TheText>
            <PriorityFlag level={task.priority} />
        </div>
    )
}
