import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { Goal } from './model'

export const useUpsertGoalMutation = () => useLocalMutation<Goal>('goals')
export const useDeleteGoalMutation = () => useLocalDeleteMutation('goals')
