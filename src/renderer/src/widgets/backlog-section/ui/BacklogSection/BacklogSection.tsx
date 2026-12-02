import clsx from 'clsx'
import React from 'react'

import { dateKey, useTodayContext } from '@/entities/today'

import { Chip } from '@/shared/ui/Chip'
import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { PriorityFlag } from '@/shared/ui/PriorityFlag'
import { StatusCheck } from '@/shared/ui/StatusCheck'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './BacklogSection.module.scss'

export const BacklogSection: React.FC = () => {
    const {
        backlog,
        groups,
        preferences,
        updatePreferences,
        groupFor,
        change,
        openEditor,
        setScheduledDate
    } = useTodayContext()
    const visible = backlog.filter(
        (task) => !preferences?.backlogGroupId || task.groupId === preferences.backlogGroupId
    )

    return (
        <section id="backlog" className={clsx(styles.panel, styles.backlog)}>
            <div className={styles['section-heading']}>
                <TheText as="h2" size="heading">
                    <Icon name="backlog" size={18} /> Бэклог
                </TheText>
                <TheText size="caption" color="muted">
                    {backlog.length} задач без даты
                </TheText>
                <div className={styles['backlog-filters']}>
                    <Chip
                        view="filter"
                        isSelected={!preferences?.backlogGroupId}
                        onClick={() => updatePreferences({ backlogGroupId: undefined })}
                    >
                        Все
                    </Chip>
                    {groups.map((group) => (
                        <Chip
                            key={group.id}
                            view="filter"
                            isSelected={preferences?.backlogGroupId === group.id}
                            onClick={() => updatePreferences({ backlogGroupId: group.id })}
                        >
                            {group.name}
                        </Chip>
                    ))}
                </div>
            </div>
            {visible.slice(0, 6).map((task) => {
                const group = groupFor(task.groupId)
                return (
                    <div className={styles['backlog-row']} key={task.id}>
                        <StatusCheck
                            status={task.status === 'done' ? 'done' : 'backlog'}
                            onChange={(status) =>
                                void change('tasks', {
                                    id: task.id,
                                    status: status === 'done' ? 'done' : 'todo'
                                })
                            }
                        />
                        <TheText size="body-medium" numberOfLines={1}>
                            {task.title}
                        </TheText>
                        {group && (
                            <span
                                className={styles['group-tag']}
                                style={
                                    {
                                        '--group-color': `var(--${group.color})`
                                    } as React.CSSProperties
                                }
                            >
                                <Dot size={6} color={group.color} />
                                <TheText size="caption">{group.name}</TheText>
                            </span>
                        )}
                        <PriorityFlag level={task.priority} />
                        <Button
                            view="soft"
                            size={28}
                            onClick={() =>
                                void change('tasks', { id: task.id, scheduledDate: dateKey() })
                            }
                        >
                            <Icon name="arrow-up" size={14} /> На сегодня
                        </Button>
                    </div>
                )
            })}
            {visible.length === 0 && (
                <TheText as="p" size="caption" color="muted" className={styles.empty}>
                    В бэклоге пока нет задач.
                </TheText>
            )}
            <Button
                view="ghost"
                className={styles['add-row']}
                onClick={() => {
                    openEditor('task')
                    setScheduledDate('')
                }}
            >
                <Icon name="plus" size={16} /> Добавить в бэклог
            </Button>
        </section>
    )
}
