import React from 'react'
import { Route, Routes } from 'react-router'

import { CalendarPageProcess } from './ui'

export const CalendarRoutes: React.FC = () => (
    <Routes>
        <Route index element={<CalendarPageProcess />} />
    </Routes>
)
