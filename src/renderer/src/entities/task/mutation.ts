import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { Task } from './model'

export const useUpsertTaskMutation = () => useLocalMutation<Task>('tasks')
export const useDeleteTaskMutation = () => useLocalDeleteMutation('tasks')
