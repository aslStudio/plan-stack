import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'
import { MemoryRouter, Route, Routes } from 'react-router'

import { AppLayout } from '@/app/ui/AppLayout'

import { HomePageProcess } from '@/processes/home/ui'

import { WorkspaceControlsProvider } from '@/features/workspace-controls'

import { LocalDataProvider } from '@/shared/query'

const meta = {
    title: 'Pages/Home',
    component: HomePageProcess,
    parameters: {
        layout: 'fullscreen'
    }
} satisfies Meta<typeof HomePageProcess>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    render: () => (
        <MemoryRouter initialEntries={['/today']}>
            <LocalDataProvider>
                <WorkspaceControlsProvider>
                    <Routes>
                        <Route element={<AppLayout />}>
                            <Route path="today" element={<HomePageProcess />} />
                        </Route>
                    </Routes>
                </WorkspaceControlsProvider>
            </LocalDataProvider>
        </MemoryRouter>
    )
}
