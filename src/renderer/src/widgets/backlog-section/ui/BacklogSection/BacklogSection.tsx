import clsx from 'clsx'
import React from 'react'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useGroupsQuery } from '@/entities/group'
import { usePreferencesQuery, useUpsertPreferencesMutation } from '@/entities/preference'
import { useTasksQuery, useUpsertTaskMutation } from '@/entities/task'

import { dateKey } from '@/shared/lib/date'
import { Chip } from '@/shared/ui/Chip'
import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { PriorityFlag } from '@/shared/ui/PriorityFlag'
import { StatusCheck } from '@/shared/ui/StatusCheck'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './BacklogSection.module.scss'

export const BacklogSection: React.FC = () => {
    const tasks = useTasksQuery()
    const groups = useGroupsQuery()
    const preferences = usePreferencesQuery()
    const taskMutation = useUpsertTaskMutation()
    const preferenceMutation = useUpsertPreferencesMutation()
    const { openEditor, setScheduledDate, setError } = useWorkspaceControls()
    const backlog = tasks.data?.filter((task) => !task.scheduledDate) ?? []
    const visible = backlog.filter(
        (task) =>
            !preferences.data?.[0]?.backlogGroupId ||
            task.groupId === preferences.data[0].backlogGroupId
    )

    function updatePreferences(backlogGroupId?: string): void {
        void preferenceMutation
            .mutateAsync({
                id: preferences.data?.[0]?.id ?? 'today-preferences',
                view: preferences.data?.[0]?.view ?? 'list',
                grouping: preferences.data?.[0]?.grouping ?? 'status',
                backlogGroupId
            })
            .catch(() => setError('Не удалось сохранить фильтр'))
    }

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
                        isSelected={!preferences.data?.[0]?.backlogGroupId}
                        onClick={() => updatePreferences()}
                    >
                        Все
                    </Chip>
                    {groups.data?.map((group) => (
                        <Chip
                            key={group.id}
                            view="filter"
                            isSelected={preferences.data?.[0]?.backlogGroupId === group.id}
                            onClick={() => updatePreferences(group.id)}
                        >
                            {group.name}
                        </Chip>
                    ))}
                </div>
            </div>
            {visible.slice(0, 6).map((task) => {
                const group = groups.data?.find((item) => item.id === task.groupId)
                return (
                    <div className={styles['backlog-row']} key={task.id}>
                        <StatusCheck
                            status={task.status === 'done' ? 'done' : 'backlog'}
                            onChange={(status) =>
                                void taskMutation
                                    .mutateAsync({
                                        id: task.id,
                                        status: status === 'done' ? 'done' : 'todo'
                                    })
                                    .catch(() => setError('Не удалось сохранить задачу'))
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
                                void taskMutation
                                    .mutateAsync({ id: task.id, scheduledDate: dateKey() })
                                    .catch(() => setError('Не удалось сохранить задачу'))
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
