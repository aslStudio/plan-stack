import React from 'react'

import { Icon } from '@/shared/ui/Icon'
import { SegmentControl } from '@/shared/ui/SegmentControl'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import type { TodayHeaderProps } from '../../model'

import styles from './TodayHeader.module.scss'

export const TodayHeader: React.FC<TodayHeaderProps> = ({
    dayTasks,
    doneCount,
    workCount,
    view,
    grouping,
    onViewChange,
    onGroupingChange,
    onAddTask
}) => {
    const total = dayTasks.length

    return (
        <header className={styles.header}>
            <div>
                <TheText as="p" size="caption" color="muted" className={styles.date}>
                    {new Intl.DateTimeFormat('ru-RU', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long'
                    }).format(new Date())}
                </TheText>
                <div className={styles['heading-line']}>
                    <TheText as="h1" size="title-lg" weight="bold">
                        Сегодня
                    </TheText>
                    <div
                        className={styles.progress}
                        title={`Готово: ${doneCount}, в работе: ${workCount}, осталось: ${total - doneCount - workCount}`}
                    >
                        <div className={styles['progress-track']}>
                            <span style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }} />
                            <em style={{ width: `${total ? (workCount / total) * 100 : 0}%` }} />
                        </div>
                        <TheText as="small" size="caption" color="muted">
                            {doneCount} из {total} ·{' '}
                            {total ? Math.round((doneCount / total) * 100) : 0} %
                        </TheText>
                    </div>
                </div>
            </div>
            <div className={styles['header-actions']}>
                <SegmentControl
                    aria-label="Вид задач"
                    size={32}
                    value={view}
                    setValue={(value) => {
                        if (value === 'list' || value === 'kanban') onViewChange(value)
                    }}
                    data={[
                        { id: 'list', text: 'Список' },
                        { id: 'kanban', text: 'Канбан' }
                    ]}
                />
                <SegmentControl
                    aria-label="Группировка задач"
                    size={32}
                    value={grouping}
                    setValue={(value) => {
                        if (value === 'status' || value === 'group') onGroupingChange(value)
                    }}
                    data={[
                        { id: 'status', text: 'По статусу' },
                        { id: 'group', text: 'По группе' }
                    ]}
                />
                <Button view="primary" onClick={onAddTask}>
                    <Icon name="plus" size={15} /> Задача
                </Button>
            </div>
        </header>
    )
}
