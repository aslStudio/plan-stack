import clsx from 'clsx'
import React from 'react'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useGoalsQuery, useUpsertGoalMutation } from '@/entities/goal'
import { useGroupsQuery } from '@/entities/group'
import { useTasksQuery } from '@/entities/task'

import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './GoalsSection.module.scss'

export const GoalsSection: React.FC = () => {
    const goals = useGoalsQuery()
    const groups = useGroupsQuery()
    const tasks = useTasksQuery()
    const mutation = useUpsertGoalMutation()
    const { openEditor, setError } = useWorkspaceControls()

    return (
        <section id="goals" className={styles.goals}>
            <div className={styles['section-heading']}>
                <TheText as="h2" size="heading">
                    Цели
                </TheText>
                <TheText size="caption" color="muted">
                    закреплённые сначала
                </TheText>
            </div>
            <div className={styles['goal-strip']}>
                {goals.data?.map((goal) => {
                    const linked = tasks.data?.filter((task) => task.goalId === goal.id) ?? []
                    const done = linked.filter((task) => task.status === 'done').length
                    const group = groups.data?.find((item) => item.id === goal.groupId)
                    return (
                        <article
                            className={clsx(
                                styles.panel,
                                styles['goal-card'],
                                goal.pinned && styles.pinned
                            )}
                            key={goal.id}
                        >
                            <div className={styles['goal-top']}>
                                <TheText
                                    size="overline"
                                    style={{ color: group ? `var(--${group.color})` : undefined }}
                                >
                                    {group && <Dot size={6} color={group.color} />}
                                    {group ? group.name.toUpperCase() : 'ЦЕЛЬ'}
                                </TheText>
                                <Button
                                    view="ghost"
                                    size={28}
                                    onClick={() =>
                                        void mutation
                                            .mutateAsync({ id: goal.id, pinned: !goal.pinned })
                                            .catch(() => setError('Не удалось сохранить цель'))
                                    }
                                    aria-label={goal.pinned ? 'Открепить цель' : 'Закрепить цель'}
                                >
                                    <Icon name={goal.pinned ? 'pin-fill' : 'pin'} size={16} />
                                </Button>
                            </div>
                            <TheText as="strong" size="body-strong">
                                {goal.title}
                            </TheText>
                            <div className={styles['goal-track']}>
                                <i
                                    style={{
                                        width: `${Math.min(100, (done / Math.max(goal.targetCount, 1)) * 100)}%`,
                                        backgroundColor: group
                                            ? `var(--${group.color})`
                                            : 'var(--accent)'
                                    }}
                                />
                            </div>
                            <TheText as="small" size="caption" color="muted">
                                {done} / {goal.targetCount} задач
                            </TheText>
                        </article>
                    )
                })}
                <Button
                    view="ghost"
                    className={styles['new-goal']}
                    onClick={() => openEditor('goal')}
                >
                    <Icon name="plus" size={16} /> Новая цель
                </Button>
            </div>
        </section>
    )
}
