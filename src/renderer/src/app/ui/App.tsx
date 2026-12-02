import '@fontsource-variable/inter/wght.css'
import React from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router'

import { HomeRoutes } from '@/processes/home'

import { BacklogPage } from '@/pages/backlog'
import { CalendarPage } from '@/pages/calendar'
import { GoalsPage } from '@/pages/goals'

import { TodayWorkspaceProvider } from '@/entities/today'

import { SpriteInjector } from '@/shared/ui/SpriteInjector'

import '../styles/global.scss'

import { AppLayout } from './AppLayout'

export const App: React.FC = () => (
    <>
        <SpriteInjector />
        <HashRouter>
            <TodayWorkspaceProvider>
                <Routes>
                    <Route element={<AppLayout />}>
                        <Route index element={<Navigate to="/today" replace />} />
                        <Route path="today/*" element={<HomeRoutes />} />
                        <Route path="backlog" element={<BacklogPage />} />
                        <Route path="goals" element={<GoalsPage />} />
                        <Route path="calendar" element={<CalendarPage />} />
                        <Route path="*" element={<Navigate to="/today" replace />} />
                    </Route>
                </Routes>
            </TodayWorkspaceProvider>
        </HashRouter>
    </>
)
