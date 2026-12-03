import { useLocalDeleteMutation, useLocalMutation } from '@/shared/query'

import type { CalendarBlock } from './model'

export const useUpsertCalendarBlockMutation = () =>
    useLocalMutation<CalendarBlock>('calendarBlocks')
export const useDeleteCalendarBlockMutation = () => useLocalDeleteMutation('calendarBlocks')
