import React from 'react'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { type CalendarBlock, useCalendarBlocksQuery } from '@/entities/calendar'
import { useGroupsQuery } from '@/entities/group'
import { useTasksQuery } from '@/entities/task'

import { dateKey } from '@/shared/lib/date'
import { useNow } from '@/shared/lib/useNow'
import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './ScheduleSection.module.scss'

export const ScheduleSection: React.FC = () => {
    const calendarBlocks = useCalendarBlocksQuery()
    const groups = useGroupsQuery()
    const tasks = useTasksQuery()
    const { setActiveBlock, openEditor } = useWorkspaceControls()
    const now = useNow()
    const today = dateKey()
    const timedTasks: CalendarBlock[] =
        tasks.data
            ?.filter(
                (task) =>
                    task.scheduledDate === today &&
                    task.startTime &&
                    task.endTime &&
                    !task.calendarBlockId
            )
            .map((task) => ({
                id: `task:${task.id}`,
                updatedAt: task.updatedAt,
                kind: 'task',
                title: task.title,
                date: today,
                startTime: task.startTime!,
                endTime: task.endTime!,
                groupId: task.groupId,
                taskId: task.id
            })) ?? []
    const blocks = [
        ...(calendarBlocks.data?.filter((block) => block.date === today) ?? []),
        ...timedTasks
    ].sort((a, b) => a.startTime.localeCompare(b.startTime))

    return (
        <section id="schedule" className={styles.schedule}>
            <div className={styles['section-heading']}>
                <TheText as="h2" size="heading">
                    Расписание
                </TheText>
                <Button view="ghost" size={28} onClick={() => openEditor('block')}>
                    <Icon name="plus" size={15} /> Блок
                </Button>
            </div>
            <div className={styles.timeline}>
                {Array.from({ length: 17 }, (_, index) => (
                    <div className={styles.hour} key={index}>
                        <TheText size="mono" color="muted">
                            {String(index + 7).padStart(2, '0')}:00
                        </TheText>
                    </div>
                ))}
                {blocks.map((block) => {
                    const start =
                        Number(block.startTime.slice(0, 2)) * 60 + Number(block.startTime.slice(3))
                    const end =
                        Number(block.endTime.slice(0, 2)) * 60 + Number(block.endTime.slice(3))
                    const group = groups.data?.find((item) => item.id === block.groupId)
                    return (
                        <button
                            key={block.id}
                            className={styles['calendar-block']}
                            style={
                                {
                                    top: `${Math.max(0, ((start - 420) / 60) * 34)}px`,
                                    height: `${Math.max(26, ((end - start) / 60) * 34)}px`,
                                    '--group-color': group
                                        ? `var(--${group.color})`
                                        : 'var(--accent)'
                                } as React.CSSProperties
                            }
                            onClick={() => block.groupId && setActiveBlock(block.groupId)}
                        >
                            <TheText as="strong" size="caption" numberOfLines={1}>
                                {block.title}
                            </TheText>
                            {group && (
                                <TheText
                                    as="small"
                                    size="caption"
                                    nativeColor={`var(--${group.color})`}
                                >
                                    <Dot size={6} color={group.color} /> {group.name}
                                </TheText>
                            )}
                        </button>
                    )
                })}
                {now.getHours() >= 7 && now.getHours() < 23 && (
                    <div
                        className={styles['now-line']}
                        style={{
                            top: `${((now.getHours() * 60 + now.getMinutes() - 420) / 60) * 34}px`
                        }}
                    >
                        <TheText as="span" size="caption">
                            {new Intl.DateTimeFormat('ru-RU', {
                                hour: '2-digit',
                                minute: '2-digit'
                            }).format(now)}
                        </TheText>
                    </div>
                )}
            </div>
        </section>
    )
}
