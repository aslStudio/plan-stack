import { createContext, useContext } from 'react'

import type { TodayWorkspaceState } from './useTodayWorkspace'

export const TodayContext = createContext<TodayWorkspaceState | null>(null)

export function useTodayContext(): TodayWorkspaceState {
    const value = useContext(TodayContext)
    if (!value) throw new Error('TodayContext is missing')
    return value
}
