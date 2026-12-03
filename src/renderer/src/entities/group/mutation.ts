import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { TaskGroup } from './model'

export const useUpsertGroupMutation = () => useLocalMutation<TaskGroup>('groups')
export const useDeleteGroupMutation = () => useLocalDeleteMutation('groups')
