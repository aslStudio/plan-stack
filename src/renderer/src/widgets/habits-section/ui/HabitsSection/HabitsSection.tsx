import clsx from 'clsx'
import React from 'react'

import { dateKey, useTodayContext } from '@/entities/today'

import { Checkbox } from '@/shared/ui/Checkbox'
import { Icon } from '@/shared/ui/Icon'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './HabitsSection.module.scss'

export const HabitsSection: React.FC = () => {
    const { habits, data, change, openEditor } = useTodayContext()

    return (
        <section className={styles.habits}>
            <div className={styles['section-heading']}>
                <TheText as="h2" size="heading">
                    Привычки
                </TheText>
                <TheText size="caption" color="muted">
                    {
                        habits.filter((habit) =>
                            data?.habitCompletions.some(
                                (entry) =>
                                    !entry.deletedAt &&
                                    entry.habitId === habit.id &&
                                    entry.date === dateKey() &&
                                    entry.completed
                            )
                        ).length
                    }{' '}
                    из {habits.length}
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
            {habits.map((habit) => {
                const doneToday = data?.habitCompletions.some(
                    (entry) =>
                        !entry.deletedAt &&
                        entry.habitId === habit.id &&
                        entry.date === dateKey() &&
                        entry.completed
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
                                        data?.habitCompletions.some(
                                            (entry) =>
                                                !entry.deletedAt &&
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
                                void change('habitCompletions', {
                                    id: `${habit.id}:${dateKey()}`,
                                    habitId: habit.id,
                                    date: dateKey(),
                                    completed
                                })
                            }
                            aria-label={`${doneToday ? 'Отменить' : 'Отметить'} привычку ${habit.title}`}
                        />
                    </div>
                )
            })}
            {habits.length === 0 && (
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
