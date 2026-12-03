import clsx from 'clsx'
import React from 'react'

import { useEditorActions, useWorkspaceControls } from '@/features/workspace-controls'

import { useGoalsQuery } from '@/entities/goal'
import { groupColors, useGroupsQuery } from '@/entities/group'
import type { TaskPriority } from '@/entities/task'

import { Chip } from '@/shared/ui/Chip'
import { Icon } from '@/shared/ui/Icon'
import { Input } from '@/shared/ui/Input'
import { Select } from '@/shared/ui/Select'
import { Switch } from '@/shared/ui/Switch'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './EditorModal.module.scss'

const priorityOptions: {
    id: TaskPriority
    label: string
    color: 'prio-high' | 'prio-medium' | 'prio-low'
}[] = [
    { id: 'p1', label: 'P1 · Высокий', color: 'prio-high' },
    { id: 'p2', label: 'P2 · Средний', color: 'prio-medium' },
    { id: 'p3', label: 'P3 · Низкий', color: 'prio-low' }
]

export const EditorModal: React.FC = () => {
    const { create, createGroup } = useEditorActions()
    const groups = useGroupsQuery()
    const goals = useGoalsQuery()
    const {
        editor,
        setEditor,
        title,
        setTitle,
        description,
        setDescription,
        groupId,
        setGroupId,
        goalId,
        setGoalId,
        targetCount,
        setTargetCount,
        priority,
        setPriority,
        scheduledDate,
        setScheduledDate,
        startTime,
        setStartTime,
        endTime,
        setEndTime,
        calendarEnabled,
        setCalendarEnabled,
        color,
        setColor
    } = useWorkspaceControls()

    if (!editor) return null

    const heading = {
        task: 'Новая задача · Сегодня',
        group: 'Новая группа',
        habit: 'Новая привычка',
        goal: 'Новая цель',
        block: 'Новый блок календаря'
    }[editor]

    return (
        <div
            className={styles.scrim}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) setEditor(null)
            }}
        >
            <div
                className={clsx(styles.panel, styles.modal)}
                role="dialog"
                aria-modal="true"
                aria-label={heading}
                onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
                        event.preventDefault()
                        void create()
                    }
                }}
            >
                <div className={styles['modal-heading']}>
                    <TheText size="caption" color="muted">
                        {heading}
                    </TheText>
                    <Button
                        view="secondary"
                        size={28}
                        onClick={() => setEditor(null)}
                        aria-label="Закрыть"
                    >
                        <Icon name="close" size={16} />
                    </Button>
                </div>
                <Input
                    view="title"
                    className={styles['editor-title']}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder={editor === 'task' ? 'Название задачи' : 'Название'}
                    autoFocus
                    required
                />
                {editor === 'task' && (
                    <textarea
                        className={styles['description-input']}
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        placeholder="Описание"
                        rows={2}
                    />
                )}
                {editor !== 'group' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Группа
                        </TheText>
                        <Select
                            data={
                                groups.data?.map((group) => ({
                                    id: group.id,
                                    text: group.name,
                                    color: group.color,
                                    count: 0
                                })) ?? []
                            }
                            value={groupId || null}
                            onChange={(value) => setGroupId(value === null ? '' : String(value))}
                            onCreate={createGroup}
                            placeholder="Без группы"
                        />
                    </div>
                )}
                {editor === 'task' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Цель
                        </TheText>
                        <Select
                            data={
                                goals.data?.map((goal) => ({ id: goal.id, text: goal.title })) ?? []
                            }
                            value={goalId || null}
                            onChange={(value) => setGoalId(value === null ? '' : String(value))}
                            placeholder="Без цели"
                            listLabel="Цели"
                            searchPlaceholder="Найти цель"
                        />
                    </div>
                )}
                {editor === 'task' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Приоритет
                        </TheText>
                        <div className={styles['priority-choices']}>
                            {priorityOptions.map((option) => (
                                <Chip
                                    key={option.id}
                                    size={28}
                                    color={option.color}
                                    isSelected={priority === option.id}
                                    onClick={() => setPriority(option.id)}
                                >
                                    {option.label}
                                </Chip>
                            ))}
                        </div>
                    </div>
                )}
                {editor === 'goal' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            План задач
                        </TheText>
                        <Input
                            type="number"
                            min="1"
                            value={targetCount}
                            onChange={(event) =>
                                setTargetCount(Math.max(1, Number(event.target.value)))
                            }
                        />
                    </div>
                )}
                {(editor === 'task' || editor === 'block') && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Когда
                        </TheText>
                        <Input
                            type="date"
                            value={scheduledDate}
                            onChange={(event) => setScheduledDate(event.target.value)}
                        />
                    </div>
                )}
                {editor === 'task' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            В календарь
                        </TheText>
                        <Switch
                            checked={calendarEnabled}
                            onChange={setCalendarEnabled}
                            aria-label="Добавить время в календарь"
                        />
                    </div>
                )}
                {(editor === 'block' || (editor === 'task' && calendarEnabled)) && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Время
                        </TheText>
                        <div className={styles['time-inputs']}>
                            <Input
                                type="time"
                                value={startTime}
                                onChange={(event) => setStartTime(event.target.value)}
                                aria-label="Начало"
                            />
                            <Icon name="arrow-right" size={16} />
                            <Input
                                type="time"
                                value={endTime}
                                onChange={(event) => setEndTime(event.target.value)}
                                aria-label="Окончание"
                            />
                        </div>
                    </div>
                )}
                {editor === 'group' && (
                    <div className={styles['form-row']}>
                        <TheText size="caption" color="muted">
                            Цвет
                        </TheText>
                        <div className={styles['color-choices']}>
                            {groupColors.map((choice) => (
                                <button
                                    type="button"
                                    key={choice}
                                    className={clsx(color === choice && styles['color-selected'])}
                                    style={{ backgroundColor: `var(--${choice})` }}
                                    onClick={() => setColor(choice)}
                                    aria-label={`Цвет ${choice}`}
                                    aria-pressed={color === choice}
                                />
                            ))}
                        </div>
                    </div>
                )}
                <div className={styles['modal-footer']}>
                    <Button view="secondary" onClick={() => setEditor(null)}>
                        Отмена
                    </Button>
                    <Button view="primary" onClick={() => void create()}>
                        Создать
                    </Button>
                </div>
            </div>
        </div>
    )
}
