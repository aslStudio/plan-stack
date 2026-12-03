import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { Habit, HabitCompletion } from './model'

export const useUpsertHabitMutation = () => useLocalMutation<Habit>('habits')
export const useDeleteHabitMutation = () => useLocalDeleteMutation('habits')
export const useUpsertHabitCompletionMutation = () =>
    useLocalMutation<HabitCompletion>('habitCompletions')
export const useDeleteHabitCompletionMutation = () => useLocalDeleteMutation('habitCompletions')
