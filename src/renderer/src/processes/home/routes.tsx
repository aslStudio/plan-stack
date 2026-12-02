import React from 'react'
import { Route, Routes } from 'react-router'

import { HomePageProcess } from './ui'

export const HomeRoutes: React.FC = () => (
    <Routes>
        <Route index element={<HomePageProcess />} />
    </Routes>
)
