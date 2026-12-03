import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { TodayPreferences } from './model'

export const useUpsertPreferencesMutation = () => useLocalMutation<TodayPreferences>('preferences')
export const useDeletePreferencesMutation = () => useLocalDeleteMutation('preferences')
