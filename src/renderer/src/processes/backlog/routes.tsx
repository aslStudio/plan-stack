import React from 'react'
import { Route, Routes } from 'react-router'

import { BacklogPageProcess } from './ui'

export const BacklogRoutes: React.FC = () => (
    <Routes>
        <Route index element={<BacklogPageProcess />} />
    </Routes>
)
