import clsx from 'clsx'
import React from 'react'

import { useTodayContext } from '@/entities/today'

import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './GoalsSection.module.scss'

export const GoalsSection: React.FC = () => {
    const { goals, tasks, groupFor, change, openEditor } = useTodayContext()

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
                {goals.map((goal) => {
                    const linked = tasks.filter((task) => task.goalId === goal.id)
                    const done = linked.filter((task) => task.status === 'done').length
                    const group = groupFor(goal.groupId)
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
                                        void change('goals', {
                                            id: goal.id,
                                            pinned: !goal.pinned
                                        })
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
