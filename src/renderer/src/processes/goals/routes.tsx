import React from 'react'
import { Route, Routes } from 'react-router'

import { GoalsPageProcess } from './ui'

export const GoalsRoutes: React.FC = () => (
    <Routes>
        <Route index element={<GoalsPageProcess />} />
    </Routes>
)
