import clsx from 'clsx'
import React from 'react'

import { useWorkspaceControls } from '@/features/workspace-controls'

import {
    useHabitCompletionsQuery,
    useHabitsQuery,
    useUpsertHabitCompletionMutation
} from '@/entities/habit'

import { dateKey } from '@/shared/lib/date'
import { Checkbox } from '@/shared/ui/Checkbox'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './HabitsSection.module.scss'

export const HabitsSection: React.FC = () => {
    const habits = useHabitsQuery()
    const completions = useHabitCompletionsQuery()
    const mutation = useUpsertHabitCompletionMutation()
    const { openEditor, setError } = useWorkspaceControls()

    return (
        <section className={styles.habits}>
            <div className={styles['section-heading']}>
                <TheText as="h2" size="heading">
                    Привычки
                </TheText>
                <TheText size="caption" color="muted">
                    {habits.data?.filter((habit) =>
                        completions.data?.some(
                            (entry) =>
                                entry.habitId === habit.id &&
                                entry.date === dateKey() &&
                                entry.completed
                        )
                    ).length ?? 0}{' '}
                    из {habits.data?.length ?? 0}
                </TheText>
            </div>
            <div className={styles['week-labels']}>
                {Array.from({ length: 7 }, (_, index) => (
                    <TheText as="span" size="caption" key={index}>
                        {new Intl.DateTimeFormat('ru-RU', { weekday: 'short' })
                            .format(new Date(Date.now() - (6 - index) * 86400000))
                            .slice(0, 2)}
                    </TheText>
                ))}
            </div>
            {habits.data?.map((habit) => {
                const doneToday = completions.data?.some(
                    (entry) =>
                        entry.habitId === habit.id && entry.date === dateKey() && entry.completed
                )
                return (
                    <div className={styles['habit-row']} key={habit.id}>
                        <TheText size="body-medium" numberOfLines={1}>
                            {habit.title}
                        </TheText>
                        <div className={styles['habit-days']}>
                            {Array.from({ length: 7 }, (_, index) => (
                                <i
                                    key={index}
                                    className={clsx(
                                        completions.data?.some(
                                            (entry) =>
                                                entry.habitId === habit.id &&
                                                entry.date === dateKey(index - 6) &&
                                                entry.completed
                                        ) && styles['habit-done']
                                    )}
                                />
                            ))}
                        </div>
                        <Checkbox
                            size={20}
                            checked={Boolean(doneToday)}
                            onChange={(completed) =>
                                void mutation
                                    .mutateAsync({
                                        id: `${habit.id}:${dateKey()}`,
                                        habitId: habit.id,
                                        date: dateKey(),
                                        completed
                                    })
                                    .catch(() => setError('Не удалось сохранить привычку'))
                            }
                            aria-label={`${doneToday ? 'Отменить' : 'Отметить'} привычку ${habit.title}`}
                        />
                    </div>
                )
            })}
            {habits.data?.length === 0 && (
                <TheText as="p" size="caption" color="muted" className={styles.empty}>
                    Добавьте первую привычку.
                </TheText>
            )}
            <Button
                view="ghost"
                size={28}
                className={styles['add-small']}
                onClick={() => openEditor('habit')}
            >
                <Icon name="plus" size={15} /> Привычка
            </Button>
        </section>
    )
}
