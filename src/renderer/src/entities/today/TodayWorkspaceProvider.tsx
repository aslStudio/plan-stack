import React from 'react'

import { TodayContext } from './context'
import { useTodayWorkspace } from './useTodayWorkspace'

type Props = React.PropsWithChildren

export const TodayWorkspaceProvider: React.FC<Props> = ({ children }) => {
    const state = useTodayWorkspace()

    return <TodayContext.Provider value={state}>{children}</TodayContext.Provider>
}
