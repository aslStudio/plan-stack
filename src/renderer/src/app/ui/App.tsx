import '@fontsource-variable/inter/wght.css'
import React from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router'

import { BacklogRoutes } from '@/processes/backlog'
import { CalendarRoutes } from '@/processes/calendar'
import { GoalsRoutes } from '@/processes/goals'
import { HomeRoutes } from '@/processes/home'

import { WorkspaceControlsProvider } from '@/features/workspace-controls'

import { LocalDataProvider } from '@/shared/query'
import { SpriteInjector } from '@/shared/ui/SpriteInjector'

import '../styles/global.scss'

import { AppLayout } from './AppLayout'

export const App: React.FC = () => (
    <>
        <SpriteInjector />
        <HashRouter>
            <LocalDataProvider>
                <WorkspaceControlsProvider>
                    <Routes>
                        <Route element={<AppLayout />}>
                            <Route index element={<Navigate to="/today" replace />} />
                            <Route path="today/*" element={<HomeRoutes />} />
                            <Route path="backlog/*" element={<BacklogRoutes />} />
                            <Route path="goals/*" element={<GoalsRoutes />} />
                            <Route path="calendar/*" element={<CalendarRoutes />} />
                            <Route path="*" element={<Navigate to="/today" replace />} />
                        </Route>
                    </Routes>
                </WorkspaceControlsProvider>
            </LocalDataProvider>
        </HashRouter>
    </>
)
