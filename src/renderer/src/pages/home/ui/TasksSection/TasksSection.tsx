import clsx from 'clsx'
import React from 'react'

import { TaskItem } from '@/widgets/task-item'

import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import type { TasksSectionProps } from '../../model'

import styles from './TasksSection.module.scss'

export const TasksSection: React.FC<TasksSectionProps> = ({
    sections,
    view,
    onDropTask,
    onAddTask
}) => {
    return (
        <section
            aria-label="Задачи на сегодня"
            className={clsx(view === 'kanban' ? styles.board : [styles.panel, styles['task-list']])}
        >
            {sections.length === 0 && (
                <TheText as="p" size="caption" color="muted" className={styles.empty}>
                    На сегодня пока нет задач.
                </TheText>
            )}
            {sections.map((section) => (
                <div
                    className={clsx(
                        view === 'kanban'
                            ? [styles.panel, styles['board-column']]
                            : styles['task-section']
                    )}
                    key={section.id}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => onDropTask(event, section.id)}
                >
                    <div className={styles['task-section-heading']}>
                        <i style={{ backgroundColor: section.color }} />
                        <TheText as="strong" size="body-strong">
                            {section.title}
                        </TheText>
                        <TheText as="small" size="caption" color="muted">
                            {section.items.length}
                        </TheText>
                    </div>
                    {section.items.map((task) => (
                        <TaskItem key={task.id} task={task} card={view === 'kanban'} />
                    ))}
                    {view === 'kanban' && (
                        <Button view="ghost" className={styles['add-row']} onClick={onAddTask}>
                            <Icon name="plus" size={15} /> Добавить
                        </Button>
                    )}
                </div>
            ))}
            {view === 'list' && (
                <Button view="ghost" className={styles['add-row']} onClick={onAddTask}>
                    <Icon name="plus" size={15} /> Добавить задачу · или перетащить из бэклога
                </Button>
            )}
        </section>
    )
}
